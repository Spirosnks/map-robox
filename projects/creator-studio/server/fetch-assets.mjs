// Downloads the Apple emoji images the edit can use into public/emo.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {EMOJIS, emojiFile} from './emoji.mjs';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'emo');
fs.mkdirSync(dir, {recursive: true});
const BASE = 'https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-160/';
let ok = 0; const missing = [];
for (const e of EMOJIS) {
  const name = emojiFile(e), out = path.join(dir, `${name}.png`);
  if (fs.existsSync(out)) { ok++; continue; }
  const full = Array.from(e).map((ch) => ch.codePointAt(0).toString(16)).join('-');
  let done = false;
  for (const cand of [...new Set([full, name, `${name}-fe0f`])]) {
    const r = await fetch(`${BASE}${cand}.png`);
    if (r.ok) { fs.writeFileSync(out, Buffer.from(await r.arrayBuffer())); done = true; break; }
  }
  done ? ok++ : missing.push(e);
}
console.log(`emoji images: ${ok}/${EMOJIS.length}${missing.length ? ` — missing: ${missing.join(' ')}` : ''}`);
