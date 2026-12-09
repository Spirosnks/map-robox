// Accounts, sessions and the small JSON database of the creators' site.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const SCRYPT = {N: 32768, r: 8, p: 1, maxmem: 96 * 1024 * 1024};
const SESSION_DAYS = 30;
export const COOKIE = 'bbx_session';

const hashPassword = (password, salt) => new Promise((ok, ko) => crypto.scrypt(password.normalize('NFKC'), salt, 64, SCRYPT, (e, key) => (e ? ko(e) : ok(key.toString('hex')))));
const sha = (t) => crypto.createHash('sha256').update(t).digest('hex');
const DUMMY_SALT = crypto.randomBytes(16).toString('hex');
export const newId = (bytes = 8) => crypto.randomBytes(bytes).toString('hex');
export const cleanEmail = (e) => String(e ?? '').trim().toLowerCase().slice(0, 160);
export const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
export const MIN_PASSWORD = 10;

export function openStore(dir) {
  const file = path.join(dir, 'db.json');
  let db = {users: [], sessions: {}, brolls: []};
  try { db = {...db, ...JSON.parse(fs.readFileSync(file, 'utf8'))}; } catch {}
  // written to a temporary file first, so a crash never leaves half a database
  const save = () => { const tmp = `${file}.${process.pid}.tmp`; fs.writeFileSync(tmp, JSON.stringify(db), {mode: 0o600}); fs.renameSync(tmp, file); };
  const pub = (u) => u && {id: u.id, email: u.email, name: u.name, role: u.role, status: u.status, created: u.created};

  const store = {
    db, save, pub,
    user: (id) => db.users.find((u) => u.id === id),
    byEmail: (email) => db.users.find((u) => u.email === email),

    async createUser({email, name, password, role = 'creator', status = 'pending'}) {
      const salt = crypto.randomBytes(16).toString('hex');
      const u = {id: newId(), email, name: String(name ?? '').trim().slice(0, 60), salt, hash: await hashPassword(password, salt), role, status, created: Date.now()};
      db.users.push(u); save();
      return u;
    },
    async setPassword(u, password) { u.salt = crypto.randomBytes(16).toString('hex'); u.hash = await hashPassword(password, u.salt); store.dropSessions(u.id); save(); },
    /** Same work whether or not the account exists, so the answer time gives nothing away. */
    async check(email, password) {
      const u = store.byEmail(email);
      const got = Buffer.from(await hashPassword(String(password ?? ''), u ? u.salt : DUMMY_SALT), 'hex');
      return u && crypto.timingSafeEqual(got, Buffer.from(u.hash, 'hex')) ? u : null;
    },

    /** The admin account comes from the environment: it exists, is approved, and its password is the configured one. */
    async bootstrapAdmin(email, password) {
      email = cleanEmail(email);
      if (!validEmail(email) || !password) return false;
      let u = store.byEmail(email);
      if (!u) u = await store.createUser({email, name: 'Admin', password, role: 'admin', status: 'approved'});
      else { const same = await store.check(email, password); u.role = 'admin'; u.status = 'approved'; if (!same) await store.setPassword(u, password); else save(); }
      return true;
    },

    openSession(uid) {
      const token = crypto.randomBytes(32).toString('base64url');
      db.sessions[sha(token)] = {uid, exp: Date.now() + SESSION_DAYS * 86400_000};
      save();
      return token;
    },
    session(token) {
      if (!token) return null;
      const s = db.sessions[sha(token)];
      if (!s || s.exp < Date.now()) return null;
      const u = store.user(s.uid);
      return u && u.status === 'approved' ? u : null;
    },
    closeSession(token) { if (token && db.sessions[sha(token)]) { delete db.sessions[sha(token)]; save(); } },
    dropSessions(uid) { for (const [k, s] of Object.entries(db.sessions)) if (s.uid === uid) delete db.sessions[k]; },
    sweep() { let n = 0; for (const [k, s] of Object.entries(db.sessions)) if (s.exp < Date.now()) { delete db.sessions[k]; n++; } if (n) save(); },
  };
  return store;
}

export const readCookie = (req, name) => {
  for (const part of String(req.headers.cookie ?? '').split(';')) { const i = part.indexOf('='); if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim()); }
  return null;
};
export const sessionCookie = (token, secure) => `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${token ? SESSION_DAYS * 86400 : 0}${secure ? '; Secure' : ''}`;

/** A small in-memory limiter: at most `max` hits per `windowMs` for a key. */
export function limiter(max, windowMs) {
  const hits = new Map();
  setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (v.reset < now) hits.delete(k); }, 60_000).unref();
  return {
    blocked(key) { const v = hits.get(key); return Boolean(v && v.reset > Date.now() && v.n >= max); },
    hit(key) { const now = Date.now(), v = hits.get(key); if (!v || v.reset < now) hits.set(key, {n: 1, reset: now + windowMs}); else v.n++; },
    clear(key) { hits.delete(key); },
  };
}
