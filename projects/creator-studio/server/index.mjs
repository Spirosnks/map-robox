// The creators' site: accounts approved by the admin, uploads edited automatically, a b-roll library.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import express from 'express';
import multer from 'multer';
import {MAX_SECONDS, getBundle, runJob} from './pipeline.mjs';
import {backend} from './plan.mjs';
import {LIBRARY} from './library.mjs';
import {COOKIE, MIN_PASSWORD, cleanEmail, limiter, newId, openStore, readCookie, sessionCookie, validEmail} from './auth.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.resolve(process.env.DATA_DIR || path.join(ROOT, 'data'));
const JOBS = path.join(DATA, 'jobs'), BROLLS = path.join(DATA, 'brolls'), TMP = path.join(DATA, 'tmp');
const PORT = Number(process.env.PORT || 3000);
const KEEP_HOURS = Number(process.env.KEEP_HOURS || 14 * 24);
const MAX_BROLLS = 40, MAX_QUEUED = 3;
for (const d of [JOBS, BROLLS, TMP]) fs.mkdirSync(d, {recursive: true});
for (const f of fs.readdirSync(TMP)) fs.rmSync(path.join(TMP, f), {recursive: true, force: true});

const store = openStore(DATA);
setInterval(() => store.sweep(), 3600_000).unref();
// on Railway, files only survive a redeploy when a volume is mounted
const persistent = !process.env.RAILWAY_ENVIRONMENT || Boolean(process.env.RAILWAY_VOLUME_MOUNT_PATH && DATA.startsWith(path.resolve(process.env.RAILWAY_VOLUME_MOUNT_PATH)));

const jobs = new Map(); // id → {id, owner, status, step, progress, error, name, created, result}
const queue = [];
let busy = false;
const hexId = (id, n) => (new RegExp(`^[a-f0-9]{${n}}$`).test(String(id)) ? String(id) : null);
const save = (j) => fs.writeFileSync(path.join(JOBS, j.id, 'job.json'), JSON.stringify(j));
// jobs survive a restart; one that was running is marked as interrupted
for (const id of fs.readdirSync(JOBS)) {
  try { const j = JSON.parse(fs.readFileSync(path.join(JOBS, id, 'job.json'), 'utf8')); if (j.status !== 'done' && j.status !== 'error') { j.status = 'error'; j.error = 'Le serveur a redémarré pendant le montage. Renvoie ta vidéo.'; } jobs.set(id, j); } catch {}
}
const dropJob = (id) => { fs.rmSync(path.join(JOBS, id), {recursive: true, force: true}); jobs.delete(id); };

const run = (cmd, args) => new Promise((ok, ko) => {
  const p = spawn(cmd, args, {stdio: ['ignore', 'pipe', 'pipe']});
  let out = '', err = '';
  p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (err += d));
  p.on('error', ko);
  p.on('close', (code) => (code === 0 ? ok(out) : ko(new Error(err.slice(-300)))));
});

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
      custom: store.db.brolls.filter((b) => b.owner === j.owner),
      mediaUrl: (f) => `http://127.0.0.1:${PORT}/media/${j.id}/${j.token}/${f}`,
      onStep: (step, progress) => { j.step = step; j.progress = progress ?? null; },
    });
    j.status = 'done'; j.result = {by: r.by, look: r.look, scenes: r.scenes, seconds: r.seconds};
    // the normalised upload is kept as the "before"; the raw upload and working files go
    for (const f of [j.input, 'audio.mp3', 'reference-in', 'music-in']) fs.rmSync(path.join(dir, f), {force: true});
    fs.rmSync(path.join(dir, 'ref'), {recursive: true, force: true});
  } catch (e) {
    j.status = 'error';
    const raw = String(e.message ?? e);
    console.error(`job ${j.id} failed:`, raw.slice(0, 1500));
    j.error = /SIGKILL|quit with signal|out of memory/i.test(raw) ? 'Le serveur a manqué de mémoire pendant le rendu. Réessaie ; si ça recommence, préviens l\'équipe Builblox.' : raw.split('\n')[0].slice(0, 240);
    for (const f of [j.input, 'audio.mp3', 'reference-in', 'music-in']) fs.rmSync(path.join(dir, f), {force: true});
    console.error(`[${j.id}]`, e);
  }
  if (jobs.has(j.id)) save(j);
  busy = false;
  next();
}

// old jobs are deleted so the disk does not fill up
setInterval(() => { for (const [id, j] of jobs) if (Date.now() - j.created > KEEP_HOURS * 3600_000 && j.status !== 'running' && j.status !== 'queued') dropJob(id); }, 600_000).unref();

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use((req, res, nxt) => {
  res.set({'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin', 'Cross-Origin-Opener-Policy': 'same-origin',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self' blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"});
  if (req.secure) res.set('Strict-Transport-Security', 'max-age=15552000');
  if (req.path.startsWith('/api/')) res.set('Cache-Control', 'no-store');
  nxt();
});
// every request that changes something must come from our own page
app.use((req, res, nxt) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method) || req.path.startsWith('/media/')) return nxt();
  const origin = req.get('origin');
  let sameOrigin = true;
  if (origin) { try { sameOrigin = new URL(origin).host === req.get('host'); } catch { sameOrigin = false; } }
  if (!sameOrigin || req.get('x-bbx') !== '1') return res.status(403).json({error: 'Requête refusée.'});
  nxt();
});
app.use(express.json({limit: '20kb'}));

const me = (req) => store.session(readCookie(req, COOKIE));
const auth = (req, res, nxt) => { const u = me(req); if (!u) return res.status(401).json({error: 'Connecte-toi pour continuer.'}); req.user = u; nxt(); };
const admin = (req, res, nxt) => auth(req, res, () => (req.user.role === 'admin' ? nxt() : res.status(403).json({error: 'Réservé à l\'administrateur.'})));
const loginLimit = limiter(8, 15 * 60_000), signupLimit = limiter(5, 60 * 60_000), uploadLimit = limiter(30, 60 * 60_000);

app.get('/', (_q, res) => res.sendFile(path.join(ROOT, 'server/page.html')));
app.get('/healthz', (_q, res) => res.json({ok: true}));
app.get('/api/config', (_q, res) => res.json({ok: true}));
app.get('/api/me', (req, res) => {
  const u = me(req);
  res.json({user: store.pub(u), maxSeconds: MAX_SECONDS, minPassword: MIN_PASSWORD, keepDays: Math.round(KEEP_HOURS / 24),
    ...(u?.role === 'admin' ? {pending: store.db.users.filter((x) => x.status === 'pending').length, persistent, ai: backend()} : {})});
});

app.post('/api/signup', async (req, res) => {
  if (signupLimit.blocked(req.ip)) return res.status(429).json({error: 'Trop de demandes. Réessaie dans une heure.'});
  const email = cleanEmail(req.body?.email), password = String(req.body?.password ?? ''), name = String(req.body?.name ?? '').trim();
  if (!validEmail(email)) return res.status(400).json({error: 'Adresse e-mail invalide.'});
  if (name.length < 2) return res.status(400).json({error: 'Indique ton nom ou ton pseudo.'});
  if (password.length < MIN_PASSWORD || password.length > 200) return res.status(400).json({error: `Le mot de passe doit faire au moins ${MIN_PASSWORD} caractères.`});
  signupLimit.hit(req.ip);
  // the same answer whether or not the address is already used
  if (!store.byEmail(email) && store.db.users.length < 2000) await store.createUser({email, name, password});
  res.json({ok: true});
});

app.post('/api/login', async (req, res) => {
  const email = cleanEmail(req.body?.email), key = `${req.ip}|${email}`;
  if (loginLimit.blocked(key) || loginLimit.blocked(req.ip + '|*')) return res.status(429).json({error: 'Trop de tentatives. Réessaie dans 15 minutes.'});
  const u = await store.check(email, req.body?.password);
  if (!u) { loginLimit.hit(key); loginLimit.hit(req.ip + '|*'); loginLimit.hit(req.ip + '|*'); return res.status(401).json({error: 'E-mail ou mot de passe incorrect.'}); }
  if (u.status === 'pending') return res.status(403).json({error: 'Ton compte attend la validation de l\'administrateur.'});
  if (u.status !== 'approved') return res.status(403).json({error: 'Ce compte est désactivé.'});
  loginLimit.clear(key);
  res.set('Set-Cookie', sessionCookie(store.openSession(u.id), req.secure));
  res.json({user: store.pub(u)});
});
app.post('/api/logout', (req, res) => { store.closeSession(readCookie(req, COOKIE)); res.set('Set-Cookie', sessionCookie('', req.secure)); res.json({ok: true}); });
app.post('/api/password', auth, async (req, res) => {
  if (req.user.role === 'admin' && process.env.ADMIN_PASSWORD) return res.status(400).json({error: 'Le mot de passe administrateur se change dans les variables du serveur (ADMIN_PASSWORD).'});
  const next = String(req.body?.next ?? '');
  if (loginLimit.blocked(`pw|${req.user.id}`)) return res.status(429).json({error: 'Trop de tentatives. Réessaie plus tard.'});
  if (!(await store.check(req.user.email, req.body?.current))) { loginLimit.hit(`pw|${req.user.id}`); return res.status(400).json({error: 'Mot de passe actuel incorrect.'}); }
  if (next.length < MIN_PASSWORD || next.length > 200) return res.status(400).json({error: `Le nouveau mot de passe doit faire au moins ${MIN_PASSWORD} caractères.`});
  await store.setPassword(req.user, next);
  res.set('Set-Cookie', sessionCookie(store.openSession(req.user.id), req.secure));
  res.json({ok: true});
});

/* ───────── admin: who may use the site ───────── */
app.get('/api/admin/users', admin, (_q, res) => {
  const count = (id) => [...jobs.values()].filter((j) => j.owner === id).length;
  res.json(store.db.users.map((u) => ({...store.pub(u), jobs: count(u.id), brolls: store.db.brolls.filter((b) => b.owner === u.id).length})).sort((a, b) => (a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1) || b.created - a.created));
});
app.post('/api/admin/users/:id', admin, (req, res) => {
  const u = store.user(hexId(req.params.id, 16)), action = req.body?.action;
  if (!u) return res.status(404).json({error: 'Compte introuvable.'});
  if (u.role === 'admin') return res.status(400).json({error: 'Le compte administrateur ne se modifie pas ici.'});
  if (action === 'approve') u.status = 'approved';
  else if (action === 'disable') { u.status = 'disabled'; store.dropSessions(u.id); }
  else if (action === 'delete') {
    store.dropSessions(u.id);
    for (const b of store.db.brolls.filter((x) => x.owner === u.id)) for (const ext of ['mp4', 'jpg']) fs.rmSync(path.join(BROLLS, `${b.id}.${ext}`), {force: true});
    store.db.brolls = store.db.brolls.filter((x) => x.owner !== u.id);
    for (const [id, j] of jobs) if (j.owner === u.id && j.status !== 'running') { const q = queue.indexOf(j); if (q >= 0) queue.splice(q, 1); dropJob(id); }
    store.db.users = store.db.users.filter((x) => x !== u);
  } else return res.status(400).json({error: 'Action inconnue.'});
  store.save();
  res.json({ok: true});
});

/* ───────── edits ───────── */
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, _f, cb) => { req.jobId ??= crypto.randomBytes(12).toString('hex'); const d = path.join(JOBS, req.jobId); fs.mkdirSync(d, {recursive: true}); cb(null, d); },
    filename: (_r, f, cb) => cb(null, f.fieldname === 'music' ? 'music-in' : f.fieldname === 'reference' ? 'reference-in' : 'input'),
  }),
  limits: {fileSize: Number(process.env.MAX_MB || 300) * 1024 * 1024, files: 3},
});
const mayUpload = (req, res, nxt) => { if (uploadLimit.blocked(req.user.id)) return res.status(429).json({error: 'Trop d\'envois. Réessaie dans une heure.'}); uploadLimit.hit(req.user.id); nxt(); };
const view = (j) => ({id: j.id, status: j.status, step: j.step, progress: j.progress, error: j.error, name: j.name, created: j.created, look: j.look, result: j.result, ahead: j.status === 'queued' ? queue.indexOf(j) + (busy ? 1 : 0) : 0});
const own = (req, res) => { const j = jobs.get(hexId(req.params.id, 24)); if (!j || (j.owner !== req.user.id && req.user.role !== 'admin')) { res.status(404).json({error: 'Montage introuvable (il a peut-être expiré).'}); return null; } return j; };

app.post('/api/jobs', auth, mayUpload, upload.fields([{name: 'video', maxCount: 1}, {name: 'music', maxCount: 1}, {name: 'reference', maxCount: 1}]), (req, res) => {
  const drop = () => req.jobId && fs.rmSync(path.join(JOBS, req.jobId), {recursive: true, force: true});
  const video = req.files?.video?.[0];
  if (!video) { drop(); return res.status(400).json({error: 'Ajoute une vidéo.'}); }
  if ([...jobs.values()].filter((j) => j.owner === req.user.id && (j.status === 'queued' || j.status === 'running')).length >= MAX_QUEUED) { drop(); return res.status(429).json({error: `Tu as déjà ${MAX_QUEUED} montages en cours. Attends qu'un se termine.`}); }
  const j = {id: req.jobId, owner: req.user.id, token: crypto.randomBytes(16).toString('hex'), status: 'queued', step: 'queued', progress: null, name: String(video.originalname).slice(0, 80), created: Date.now(), input: 'input', music: req.files?.music?.[0] ? 'music-in' : null, reference: req.files?.reference?.[0] ? 'reference-in' : null, look: ['builblox', 'varied', 'reference'].includes(req.body.look) ? req.body.look : 'builblox'};
  jobs.set(j.id, j); save(j); queue.push(j); next();
  res.json({id: j.id});
});
app.get('/api/jobs', auth, (req, res) => {
  const all = req.user.role === 'admin' && req.query.all === '1';
  res.json([...jobs.values()].filter((j) => all || j.owner === req.user.id).sort((a, b) => b.created - a.created).slice(0, 200).map((j) => ({...view(j), ...(all ? {by: store.user(j.owner)?.name || store.user(j.owner)?.email || 'compte supprimé'} : {})})));
});
app.get('/api/jobs/:id', auth, (req, res) => { const j = own(req, res); if (j) res.json(view(j)); });
const sendVideo = (res, file, dlName) => { if (!fs.existsSync(file)) return res.status(404).end(); res.type('video/mp4'); if (dlName) res.download(file, dlName); else res.sendFile(file); };
const dlName = (j, tag) => `builblox-${j.name.replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '_').slice(0, 60) || 'video'}${tag}.mp4`;
app.get('/api/jobs/:id/video', auth, (req, res) => { const j = own(req, res); if (!j) return; if (j.status !== 'done') return res.status(404).end(); sendVideo(res, path.join(JOBS, j.id, 'final.mp4'), req.query.dl ? dlName(j, '') : null); });
app.get('/api/jobs/:id/original', auth, (req, res) => { const j = own(req, res); if (!j) return; sendVideo(res, path.join(JOBS, j.id, 'talk.mp4'), req.query.dl ? dlName(j, '-avant') : null); });
app.delete('/api/jobs/:id', auth, (req, res) => {
  const j = own(req, res); if (!j) return;
  if (j.status === 'running') return res.status(409).json({error: 'Ce montage est en cours. Attends qu\'il se termine.'});
  const q = queue.indexOf(j); if (q >= 0) queue.splice(q, 1);
  dropJob(j.id); res.json({ok: true});
});

/* ───────── b-rolls: the Builblox library and each creator's own clips ───────── */
const gate = (req, res, nxt) => (me(req) ? nxt() : res.status(401).end());
app.use('/lib/trailers', gate, express.static(path.join(ROOT, 'public/clips/trailers'), {maxAge: '1d'}));
app.use('/lib', gate, express.static(path.join(ROOT, 'public/lib'), {maxAge: '1d'}));
const mineView = (b, u) => ({id: b.id, group: 'Mes b-rolls', title: b.title, text: b.when, seconds: b.seconds, tall: b.tall, mine: true, video: `/api/brolls/${b.id}/video`, poster: `/api/brolls/${b.id}/poster`, ...(u.role === 'admin' && b.owner !== u.id ? {group: 'B-rolls des créateurs', by: store.user(b.owner)?.name ?? '?'} : {})});
app.get('/api/library', auth, (req, res) => res.json([...store.db.brolls.filter((b) => b.owner === req.user.id || req.user.role === 'admin').sort((a, b) => b.created - a.created).map((b) => mineView(b, req.user)), ...LIBRARY]));

const clipUpload = multer({dest: TMP, limits: {fileSize: 150 * 1024 * 1024, files: 1, fieldSize: 2000}});
const line = (t, max) => String(t ?? '').replace(/[\u0000-\u001f\u007f<>`]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
app.post('/api/brolls', auth, mayUpload, clipUpload.single('video'), async (req, res) => {
  const tmp = req.file?.path, id = newId(), out = path.join(BROLLS, `${id}.mp4`), poster = path.join(BROLLS, `${id}.jpg`);
  const fail = (code, error) => { for (const f of [tmp, out, poster]) if (f) fs.rmSync(f, {force: true}); res.status(code).json({error}); };
  const title = line(req.body?.title, 60), when = line(req.body?.when, 160);
  if (!tmp) return fail(400, 'Ajoute une vidéo.');
  if (title.length < 2) return fail(400, 'Donne un titre à ce b-roll.');
  if (when.length < 4) return fail(400, 'Décris ce qu\'on y voit, pour que l\'IA sache quand le placer.');
  if (store.db.brolls.filter((b) => b.owner === req.user.id).length >= MAX_BROLLS) return fail(400, `Tu as atteint la limite de ${MAX_BROLLS} b-rolls. Supprimes-en un.`);
  try {
    const probe = JSON.parse(await run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:stream_side_data=rotation:format=duration', '-of', 'json', tmp]));
    const st = probe.streams?.[0], seconds = Number(probe.format?.duration);
    if (!st || !(seconds > 0.5)) return fail(400, 'Ce fichier n\'est pas une vidéo lisible.');
    const turned = Math.abs(Number(st.side_data_list?.[0]?.rotation ?? 0)) % 180 === 90, tall = (turned ? st.width : st.height) > (turned ? st.height : st.width);
    // re-encoded here: what we store and serve is our own file, capped at 30 s, without sound
    await run('ffmpeg', ['-y', '-v', 'error', '-i', tmp, '-t', '30', '-an', '-vf', `fps=30,scale=${tall ? '720:-2' : '1280:-2'}`, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
    await run('ffmpeg', ['-y', '-v', 'error', '-ss', String(Math.min(seconds, 30) * 0.4), '-i', out, '-frames:v', '1', '-vf', 'scale=640:-2', '-q:v', '4', poster]);
    fs.rmSync(tmp, {force: true});
    const b = {id, owner: req.user.id, title, when, seconds: Math.round(Math.min(seconds, 30) * 10) / 10, tall, created: Date.now()};
    store.db.brolls.push(b); store.save();
    res.json(mineView(b, req.user));
  } catch (e) { console.error('broll', e.message); fail(400, 'Cette vidéo n\'a pas pu être lue. Essaie un fichier MP4.'); }
});
const ownClip = (req, res) => { const b = store.db.brolls.find((x) => x.id === hexId(req.params.id, 16)); if (!b || (b.owner !== req.user.id && req.user.role !== 'admin')) { res.status(404).end(); return null; } return b; };
app.get('/api/brolls/:id/video', auth, (req, res) => { const b = ownClip(req, res); if (b) sendVideo(res, path.join(BROLLS, `${b.id}.mp4`), req.query.dl ? `broll-${b.id}.mp4` : null); });
app.get('/api/brolls/:id/poster', auth, (req, res) => { const b = ownClip(req, res); if (b) res.type('image/jpeg').sendFile(path.join(BROLLS, `${b.id}.jpg`)); });
app.delete('/api/brolls/:id', auth, (req, res) => {
  const b = ownClip(req, res); if (!b) return;
  for (const ext of ['mp4', 'jpg']) fs.rmSync(path.join(BROLLS, `${b.id}.${ext}`), {force: true});
  store.db.brolls = store.db.brolls.filter((x) => x !== b); store.save();
  res.json({ok: true});
});

// the renderer's own access to a job's files; the token keeps them private
app.get('/media/:id/:token/:file', (req, res) => {
  const j = jobs.get(hexId(req.params.id, 24)), f = req.params.file;
  if (!j || !crypto.timingSafeEqual(Buffer.from(String(req.params.token).padEnd(32).slice(0, 32)), Buffer.from(j.token.padEnd(32).slice(0, 32)))) return res.status(404).end();
  if (['talk.mp4', 'music.m4a'].includes(f)) return res.sendFile(path.join(JOBS, j.id, f));
  const clip = /^broll-([a-f0-9]{16})\.mp4$/.exec(f), b = clip && store.db.brolls.find((x) => x.id === clip[1] && x.owner === j.owner);
  if (b) return res.sendFile(path.join(BROLLS, `${b.id}.mp4`));
  res.status(404).end();
});
app.use((err, _q, res, _n) => { if (!err.code) console.error(err); res.status(err.code === 'LIMIT_FILE_SIZE' ? 413 : err.type === 'entity.parse.failed' ? 400 : 500).json({error: err.code === 'LIMIT_FILE_SIZE' ? 'Fichier trop lourd.' : 'Erreur du serveur.'}); });

const ready = await store.bootstrapAdmin(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD);
app.listen(PORT, () => {
  console.log(`Creator studio on http://localhost:${PORT} — AI: ${backend()}, admin account: ${ready ? 'ready' : 'MISSING (set ADMIN_EMAIL and ADMIN_PASSWORD)'}, storage: ${persistent ? 'kept' : 'NOT persistent (mount a volume on the data folder)'}`);
  getBundle().then(() => console.log('renderer ready'), (e) => console.error('bundle failed', e));
});
