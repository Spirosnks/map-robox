// Edit one video from the command line: node server/cli.mjs input.mp4 [music.mp3]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {runJob} from './pipeline.mjs';

const [input, music] = process.argv.slice(2);
if (!input) { console.error('usage: node server/cli.mjs input.mp4 [music.mp3]'); process.exit(1); }
const dir = path.resolve('data/jobs', `cli-${Date.now()}`);
fs.mkdirSync(dir, {recursive: true});
// the renderer fetches the job's files over HTTP
const srv = http.createServer((req, res) => {
  const file = path.join(dir, path.basename(decodeURIComponent(req.url)));
  if (!fs.existsSync(file)) { res.writeHead(404).end(); return; }
  const size = fs.statSync(file).size, m = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
  const a = m ? Number(m[1]) : 0, b = m && m[2] ? Number(m[2]) : size - 1;
  res.writeHead(m ? 206 : 200, {'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'content-length': b - a + 1, ...(m ? {'content-range': `bytes ${a}-${b}/${size}`} : {})});
  fs.createReadStream(file, {start: a, end: b}).pipe(res);
}).listen(0);
let last = '';
try {
  const r = await runJob({dir, input: path.resolve(input), music: music && music !== '-' ? path.resolve(music) : undefined, reference: process.argv[4] && path.resolve(process.argv[4]), look: process.env.LOOK || 'builblox', mediaUrl: (f) => `http://127.0.0.1:${srv.address().port}/${f}`, onStep: (s, p) => { const t = p == null ? s : `${s} ${Math.round(p * 100)}%`; if (t !== last && (p == null || Math.round(p * 100) % 10 === 0)) console.log((last = t)); }});
  console.log(JSON.stringify(r));
} finally { srv.close(); }
