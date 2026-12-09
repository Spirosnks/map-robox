// The creators' mini site: drop a video, get it back edited.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import express from 'express';
import multer from 'multer';
import {MAX_SECONDS, getBundle, runJob} from './pipeline.mjs';
import {backend} from './plan.mjs';
import {LIBRARY} from './library.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.resolve(process.env.DATA_DIR || path.join(ROOT, 'data'));
const JOBS = path.join(DATA, 'jobs');
const PORT = Number(process.env.PORT || 3000);
const CODE = process.env.ACCESS_CODE || '';
const KEEP_HOURS = Number(process.env.KEEP_HOURS || 48);
fs.mkdirSync(JOBS, {recursive: true});

const jobs = new Map(); // id → {id, status, step, progress, error, name, created, result}
const queue = [];
let busy = false;
const safeId = (id) => /^[a-f0-9]{24}$/.test(id) ? id : null;
const save = (j) => fs.writeFileSync(path.join(JOBS, j.id, 'job.json'), JSON.stringify(j));
// jobs survive a restart; one that was running is marked as interrupted
for (const id of fs.readdirSync(JOBS)) {
  try { const j = JSON.parse(fs.readFileSync(path.join(JOBS, id, 'job.json'), 'utf8')); if (j.status !== 'done' && j.status !== 'error') { j.status = 'error'; j.error = 'Le serveur a redémarré pendant le montage. Renvoie ta vidéo.'; } jobs.set(id, j); } catch {}
}

async function next() {
  if (busy) return;
  const j = queue.shift();
  if (!j) return;
  busy = true;
  const dir = path.join(JOBS, j.id);
  try {
    j.status = 'running';
    const r = await runJob({
      dir, input: path.join(dir, j.input), music: j.music ? path.join(dir, j.music) : undefined, reference: j.reference ? path.join(dir, j.reference) : undefined, look: j.look,
      mediaUrl: (f) => `http://127.0.0.1:${PORT}/media/${j.id}/${j.token}/${f}`,
      onStep: (step, progress) => { j.step = step; j.progress = progress ?? null; },
    });
    j.status = 'done'; j.result = {by: r.by, look: r.look, scenes: r.scenes, seconds: r.seconds};
  } catch (e) {
    j.status = 'error'; j.error = String(e.message ?? e).slice(0, 400);
    console.error(`[${j.id}]`, e);
  }
  save(j);
  busy = false;
  next();
}

// old jobs are deleted so the disk does not fill up
setInterval(() => {
  for (const [id, j] of jobs) if (Date.now() - j.created > KEEP_HOURS * 3600_000 && j.status !== 'running' && j.status !== 'queued') { fs.rmSync(path.join(JOBS, id), {recursive: true, force: true}); jobs.delete(id); }
}, 600_000).unref();

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, _f, cb) => { req.jobId ??= crypto.randomBytes(12).toString('hex'); const d = path.join(JOBS, req.jobId); fs.mkdirSync(d, {recursive: true}); cb(null, d); },
    filename: (_r, f, cb) => cb(null, f.fieldname === 'music' ? 'music-in' : f.fieldname === 'reference' ? 'reference-in' : 'input'),
  }),
  limits: {fileSize: Number(process.env.MAX_MB || 300) * 1024 * 1024, files: 3},
});

const app = express();
app.disable('x-powered-by');
app.get('/', (_q, res) => res.sendFile(path.join(ROOT, 'server/page.html')));
app.use('/lib/trailers', express.static(path.join(ROOT, 'public/clips/trailers'), {maxAge: '7d'}));
app.use('/lib', express.static(path.join(ROOT, 'public/lib'), {maxAge: '7d'}));
app.get('/api/library', (_q, res) => res.json(LIBRARY));
app.get('/api/config', (_q, res) => res.json({code: Boolean(CODE), maxSeconds: MAX_SECONDS, ai: backend() !== 'keywords'}));

app.post('/api/jobs', upload.fields([{name: 'video', maxCount: 1}, {name: 'music', maxCount: 1}, {name: 'reference', maxCount: 1}]), (req, res) => {
  const drop = () => req.jobId && fs.rmSync(path.join(JOBS, req.jobId), {recursive: true, force: true});
  const given = String(req.body.code ?? '');
  if (CODE && !(given.length === CODE.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(CODE)))) { drop(); return res.status(401).json({error: "Code d'accès incorrect."}); }
  const video = req.files?.video?.[0];
  if (!video) { drop(); return res.status(400).json({error: 'Ajoute une vidéo.'}); }
  const j = {id: req.jobId, token: crypto.randomBytes(8).toString('hex'), status: 'queued', step: 'queued', progress: null, name: String(video.originalname).slice(0, 80), created: Date.now(), input: 'input', music: req.files?.music?.[0] ? 'music-in' : null, reference: req.files?.reference?.[0] ? 'reference-in' : null, look: req.body.look === 'varied' ? 'varied' : 'builblox'};
  jobs.set(j.id, j); save(j); queue.push(j); next();
  res.json({id: j.id});
});

app.get('/api/jobs/:id', (req, res) => {
  const j = jobs.get(safeId(req.params.id));
  if (!j) return res.status(404).json({error: 'Montage introuvable (il a peut-être expiré).'});
  res.json({id: j.id, status: j.status, step: j.step, progress: j.progress, error: j.error, name: j.name, result: j.result, ahead: j.status === 'queued' ? queue.indexOf(j) + (busy ? 1 : 0) : 0});
});
app.get('/api/jobs/:id/video', (req, res) => {
  const j = jobs.get(safeId(req.params.id));
  if (!j || j.status !== 'done') return res.status(404).end();
  const file = path.join(JOBS, j.id, 'final.mp4');
  if (req.query.dl) res.download(file, `builblox-${j.name.replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '_') || 'video'}.mp4`);
  else res.sendFile(file);
});
// the renderer's own access to a job's files; the token keeps them private
app.get('/media/:id/:token/:file', (req, res) => {
  const j = jobs.get(safeId(req.params.id));
  if (!j || j.token !== req.params.token || !['talk.mp4', 'music.m4a'].includes(req.params.file)) return res.status(404).end();
  res.sendFile(path.join(JOBS, j.id, req.params.file));
});
app.use((err, _q, res, _n) => res.status(err.code === 'LIMIT_FILE_SIZE' ? 413 : 500).json({error: err.code === 'LIMIT_FILE_SIZE' ? 'Fichier trop lourd.' : 'Erreur du serveur.'}));

app.listen(PORT, () => {
  console.log(`Creator studio on http://localhost:${PORT} — AI: ${backend()}, access code: ${CODE ? 'on' : 'OFF'}`);
  getBundle().then(() => console.log('renderer ready'), (e) => console.error('bundle failed', e));
});
