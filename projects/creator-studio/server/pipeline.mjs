// One job, start to finish: normalise the upload, transcribe it, plan the edit, render it.
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import {FPS, makePlan, resolve} from './plan.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const MAX_SECONDS = Number(process.env.MAX_SECONDS || 180);

const run = (cmd, args) => new Promise((ok, ko) => {
  const p = spawn(cmd, args, {stdio: ['ignore', 'pipe', 'pipe']});
  let out = '', err = '';
  p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (err += d));
  p.on('error', ko);
  p.on('close', (code) => (code === 0 ? ok(out) : ko(new Error(`${cmd} failed: ${err.slice(-400)}`))));
});

let bundled;
/** The Remotion bundle is built once per server start. */
export const getBundle = () => (bundled ??= bundle({entryPoint: path.join(ROOT, 'src/remotion/index.ts'), publicDir: path.join(ROOT, 'public')}));

// the product names are new words, so speech recognition spells them its own way
const brand = (t) => t.replace(/\bbuil[dt]?[\s-]?b(?:l?o(?:x|cks?)|ox)(\.com)?/gi, (_m, com) => `Builblox${com ? '.com' : ''}`.replace('Builblox.com', 'builblox.com')).replace(/\btrack[\s-]?bl?o(?:x|cks?)/gi, 'TrackBlox');

async function transcribe(audio) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error('ELEVENLABS_API_KEY is not set');
  const form = new FormData();
  form.append('model_id', 'scribe_v1');
  form.append('timestamps_granularity', 'word');
  form.append('file', new Blob([fs.readFileSync(audio)], {type: 'audio/mpeg'}), 'audio.mp3');
  const r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {method: 'POST', headers: {'xi-api-key': key}, body: form});
  if (!r.ok) throw new Error(`transcription failed (${r.status}): ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  return (j.words ?? []).filter((w) => w.type === 'word' && w.text.trim()).map((w) => ({text: brand(w.text.trim()), start: w.start, end: w.end}));
}

/**
 * @param {{dir: string, input: string, music?: string, mediaUrl: (file: string) => string, onStep: (step: string, progress?: number) => void}} job
 * `mediaUrl` turns a file of the job folder into a URL the renderer can fetch.
 */
export async function runJob({dir, input, music, mediaUrl, onStep = () => {}}) {
  const log = (m) => fs.appendFileSync(path.join(dir, 'log.txt'), `${new Date().toISOString()} ${m}\n`);
  onStep('prepare');
  const seconds = Number((await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', input])).trim());
  if (!(seconds > 1)) throw new Error('This file is not a readable video.');
  if (seconds > MAX_SECONDS) throw new Error(`The video is ${Math.round(seconds)} s long; the limit is ${MAX_SECONDS} s.`);
  const talk = path.join(dir, 'talk.mp4'), audio = path.join(dir, 'audio.mp3');
  // vertical 1080×1920, 30 fps: fill the frame, crop what overflows
  await run('ffmpeg', ['-y', '-v', 'error', '-i', input, '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', talk]);
  await run('ffmpeg', ['-y', '-v', 'error', '-i', talk, '-vn', '-ac', '1', '-ar', '16000', '-b:a', '64k', audio]);
  const durationInFrames = Math.floor(Number((await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', talk])).trim()) * FPS);
  let musicFile = null;
  if (music) { musicFile = path.join(dir, 'music.m4a'); await run('ffmpeg', ['-y', '-v', 'error', '-i', music, '-vn', '-t', String(durationInFrames / FPS), '-af', `afade=t=in:d=0.4,afade=t=out:st=${Math.max(0, durationInFrames / FPS - 1.5)}:d=1.5`, '-c:a', 'aac', '-b:a', '192k', musicFile]); }

  onStep('transcribe');
  const words = await transcribe(audio);
  if (words.length < 3) throw new Error('No speech was found in this video.');
  fs.writeFileSync(path.join(dir, 'words.json'), JSON.stringify(words));

  onStep('plan');
  const {plan, by, error} = await makePlan(words, log);
  log(`plan by ${by}${error ? ` (${error})` : ''}: ${plan.scenes.length} scenes`);
  fs.writeFileSync(path.join(dir, 'plan.json'), JSON.stringify({by, error, plan}, null, 1));
  const inputProps = {video: mediaUrl('talk.mp4'), durationInFrames, music: musicFile ? mediaUrl('music.m4a') : null, ...resolve(plan, words, durationInFrames)};
  fs.writeFileSync(path.join(dir, 'props.json'), JSON.stringify(inputProps));

  onStep('render', 0);
  const serveUrl = await getBundle(), raw = path.join(dir, 'raw.mp4'), out = path.join(dir, 'final.mp4');
  const browserExecutable = process.env.CHROME_PATH || undefined;
  const composition = await selectComposition({serveUrl, id: 'Auto', inputProps, browserExecutable});
  await renderMedia({composition, serveUrl, codec: 'h264', crf: 18, outputLocation: raw, inputProps, browserExecutable, concurrency: Number(process.env.RENDER_CONCURRENCY || 3), onProgress: ({progress}) => onStep('render', progress)});
  onStep('finish');
  await run('ffmpeg', ['-y', '-v', 'error', '-i', raw, '-c:v', 'copy', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out]);
  fs.rmSync(raw, {force: true});
  return {out, by, error, scenes: inputProps.scenes.length, seconds: durationInFrames / FPS};
}
