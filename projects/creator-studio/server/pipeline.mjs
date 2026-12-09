import os from 'node:os';
// One job, start to finish: normalise the upload, transcribe it, plan the edit, render it.
import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import {FPS, makePlan, resolve, LOOKS, safeStyle, setCustomClips} from './plan.mjs';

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
const memoryLimitGb = () => {
  for (const f of ['/sys/fs/cgroup/memory.max', '/sys/fs/cgroup/memory/memory.limit_in_bytes']) {
    try { const n = Number(fs.readFileSync(f, 'utf8').trim()); if (n > 0 && n < 1e14) return n / 2 ** 30; } catch {}
  }
  return os.totalmem() / 2 ** 30;
};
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
/** Contact sheets of a reference video: 6 frames a sheet, up to 30 frames spread over its first 3 minutes. */
export async function referenceSheets(file, dir) {
  const d = Math.min(180, Number((await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file])).trim()));
  if (!(d > 1)) throw new Error('The example is not a readable video.');
  const n = Math.min(30, Math.max(6, Math.ceil(d / 1.5 / 6) * 6)), step = d / n;
  const out = path.join(dir, 'ref'); fs.mkdirSync(out, {recursive: true});
  await run('ffmpeg', ['-y', '-v', 'error', '-t', String(d), '-i', file, '-vf', `fps=${(n / d).toFixed(5)},scale=360:640:force_original_aspect_ratio=decrease,pad=360:640:(ow-iw)/2:(oh-ih)/2,tile=3x2`, '-frames:v', String(n / 6), '-q:v', '4', path.join(out, 'sheet-%d.jpg')]);
  const sheets = fs.readdirSync(out).filter((f) => f.endsWith('.jpg')).sort((a, b) => parseInt(a.slice(6)) - parseInt(b.slice(6))).map((f) => path.join(out, f));
  if (!sheets.length) throw new Error('The example could not be read.');
  return {sheets, step};
}

export async function runJob({dir, input, music, reference, look = 'builblox', custom = [], mediaUrl, onStep = () => {}}) {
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
  let ref = null;
  if (reference) {
    try { ref = await referenceSheets(reference, dir); log(`reference: ${ref.sheets.length} sheets, one frame every ${ref.step.toFixed(1)} s`); }
    catch (e) { log(`reference ignored: ${e.message}`); }
  }
  setCustomClips(custom);
  let made;
  try { made = await makePlan(words, log, ref); } finally { setCustomClips([]); }
  const {plan, by, error} = made;
  // the look: the reference's when the AI read one, a drawn one when the creator asked for variety, else Builblox
  const style = safeStyle(ref && by !== 'keywords' ? plan.style : look === 'varied' ? LOOKS[1 + Math.floor(Math.random() * (LOOKS.length - 1))] : null);
  const usedLook = ref && by !== 'keywords' ? 'reference' : look === 'varied' ? 'varied' : 'builblox';
  log(`plan by ${by}${error ? ` (${error})` : ''}: ${plan.scenes.length} scenes`);
  fs.writeFileSync(path.join(dir, 'plan.json'), JSON.stringify({by, error, plan}, null, 1));
  const inputProps = {video: mediaUrl('talk.mp4'), durationInFrames, music: musicFile ? mediaUrl('music.m4a') : null, style, ...resolve(plan, words, durationInFrames)};
  // the creator's own clips: only theirs, fetched through the job's private URL
  inputProps.scenes = inputProps.scenes.flatMap((sc) => {
    if (sc.kind !== 'broll' || sc.clip !== 'custom') return [sc];
    const c = custom.find((x) => x.id === sc.custom);
    return c ? [{...sc, src: mediaUrl(`broll-${c.id}.mp4`), tall: Boolean(c.tall), frames: Math.max(15, Math.floor(c.seconds * FPS) - 2)}] : [];
  });
  fs.writeFileSync(path.join(dir, 'props.json'), JSON.stringify(inputProps));

  onStep('render', 0);
  const serveUrl = await getBundle(), raw = path.join(dir, 'raw.mp4'), out = path.join(dir, 'final.mp4');
  const browserExecutable = process.env.CHROME_PATH || undefined;
  const composition = await selectComposition({serveUrl, id: 'Auto', inputProps, browserExecutable});
  // The renderer is killed by the host when it outgrows the container's memory, so size it to what is there.
  const gb = memoryLimitGb();
  const want = Number(process.env.RENDER_CONCURRENCY) || (gb >= 7 ? 3 : gb >= 3.5 ? 2 : 1);
  const render = (concurrency) => renderMedia({composition, serveUrl, codec: 'h264', crf: 21, outputLocation: raw, inputProps, browserExecutable, concurrency,
    offthreadVideoCacheSizeInBytes: (gb >= 7 ? 512 : 192) * 1024 * 1024, offthreadVideoThreads: 2, x264Preset: 'veryfast',
    onProgress: ({progress}) => onStep('render', progress)});
  try { await render(want); }
  catch (e) {
    if (want === 1 || !/SIGKILL|quit with signal|Target closed|out of memory/i.test(String(e?.message))) throw e;
    onStep('render', 0);
    await render(1);
  }
  onStep('finish');
  await run('ffmpeg', ['-y', '-v', 'error', '-i', raw, '-c:v', 'copy', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out]);
  fs.rmSync(raw, {force: true});
  return {out, by, error, look: usedLook, scenes: inputProps.scenes.length, seconds: durationInFrames / FPS};
}
