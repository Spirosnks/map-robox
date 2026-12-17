import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {SANS} from './Kit';
import {WORDS} from './words_fg';

export const FG_DUR = 1300;
const ci = (f: number, a: [number, number], b: [number, number]) => interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/* a gameplay extract, full screen, with a slow push-in and a small punch on the cut */
const Game: React.FC<{n: number; len: number; from?: number}> = ({n, len, from = 0}) => {
  const f = useCurrentFrame();
  const z = 1.0 + 0.07 * (f / len) + 0.09 * ci(f, [0, 4], [1, 0]);
  return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}><OffthreadVideo muted src={staticFile(`fg/h_${String(n).padStart(2, '0')}.mp4`)} startFrom={from} playbackRate={1.25} style={{width: 1080, height: 1920, transform: `scale(${z})`}} /></AbsoluteFill>;
};
/* a real page of the tool, scrolling */
const Page: React.FC<{img: string; len: number; y: [number, number]; z?: [number, number]}> = ({img, len, y, z = [1, 1]}) => {
  const f = useCurrentFrame();
  const t = ci(f, [0, len], [0, 1]); const e = 1 - (1 - t) * (1 - t);
  const sc = z[0] + (z[1] - z[0]) * e + 0.03 * ci(f, [0, 5], [1, 0]);
  return <AbsoluteFill style={{background: '#F3F4F6', overflow: 'hidden'}}><Img src={staticFile(`fg/t_${img}.png`)} style={{position: 'absolute', left: 0, top: 0, width: 1080, transform: `translateY(${-(y[0] + (y[1] - y[0]) * e)}px) scale(${sc})`, transformOrigin: '540px ' + (y[1] + 700) + 'px'}} /></AbsoluteFill>;
};
/* a capture of the site, full screen, zooming towards a point */
const Shot: React.FC<{img: string; len: number; to?: [number, number]; z?: number; dy?: number; z0?: number}> = ({img, len, to = [540, 960], z = 1.12, dy = 0, z0 = 1}) => {
  const f = useCurrentFrame();
  const s = ci(f, [0, len], [z0, z]) + 0.04 * ci(f, [0, 5], [1, 0]);
  return <AbsoluteFill style={{background: '#0B2E6B', overflow: 'hidden'}}><Img src={staticFile(`fg/${img}.png`)} style={{width: 1080, height: 1920, transform: `translateY(${dy * Math.min(1, (s - 1) / (z - 1))}px) scale(${s})`, transformOrigin: `${to[0]}px ${to[1]}px`}} /></AbsoluteFill>;
};
/* the idea being typed in the real prompt box */
const Typing: React.FC<{len: number; hold?: boolean}> = ({len, hold}) => {
  const f = useCurrentFrame();
  const i = hold ? 19 : Math.min(19, Math.floor(ci(f, [2, len - 6], [0, 19])));
  const s = hold ? ci(f, [0, len], [1.0, 1.05]) : ci(f, [0, len], [1.5, 1.6]);
  return <AbsoluteFill style={{background: '#0B2E6B', overflow: 'hidden'}}><Img src={staticFile(`fg/ty_${String(i).padStart(2, '0')}.png`)} style={{width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: hold ? '540px 1000px' : '0px 1130px'}} /></AbsoluteFill>;
};

type Cut = {a: number; b: number; el: (len: number) => React.ReactNode};
const H = (n: number, from = 0) => (len: number) => <Game n={n} len={len} from={from} />;
const RAW: Cut[] = [
  {a: 0, b: 52, el: H(1)},
  {a: 52, b: 97, el: H(2)},
  {a: 97, b: 150, el: (l) => <Page img="creators" len={l} y={[0, 420]} />},
  {a: 150, b: 219, el: (l) => <Page img="creator" len={l} y={[0, 0]} z={[1, 1.1]} />},
  {a: 219, b: 290, el: (l) => <Page img="game" len={l} y={[120, 900]} />},
  {a: 290, b: 365, el: (l) => <Page img="tycoon" len={l} y={[0, 950]} />},
  {a: 365, b: 425, el: (l) => <Page img="genres" len={l} y={[0, 620]} />},
  {a: 425, b: 465, el: H(3)},
  {a: 465, b: 500, el: H(4)},
  {a: 500, b: 560, el: H(5)},
  {a: 560, b: 617, el: H(6)},
  {a: 617, b: 661, el: H(7)},
  {a: 661, b: 729, el: H(8)},
  {a: 729, b: 778, el: H(9)},
  {a: 778, b: 824, el: H(10)},
  {a: 824, b: 869, el: (l) => <Typing len={l} />},
  {a: 869, b: 900, el: H(11)},
  {a: 900, b: 934, el: H(12)},
  {a: 934, b: 1003, el: H(13)},
  {a: 1003, b: 1072, el: H(14)},
  {a: 1072, b: 1118, el: H(2, 70)},
  {a: 1118, b: 1165, el: H(5, 80)},
  {a: 1165, b: 1237, el: H(8, 90)},
  {a: 1237, b: FG_DUR, el: (l) => <Typing len={l} hold />},
];

/* faster rhythm: a gameplay cut longer than 1.2 s is split in two, the second half on another extract */
const isGame = new Set<number>([0, 1, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22]);
let alt = 0;
const CUTS: Cut[] = RAW.flatMap((c, i) => {
  if (!isGame.has(i) || c.b - c.a <= 36) return [c];
  const m = Math.round((c.a + c.b) / 2);
  alt += 1;
  return [{a: c.a, b: m, el: c.el}, {a: m, b: c.b, el: H(((i * 5 + alt * 3) % 14) + 1, 96)}];
});

/* captions: capitals, two or three words, all white */
type Chunk = {w: [string, number, number][]; a: number; b: number};
const chunks: Chunk[] = (() => {
  const out: Chunk[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({w: cur, a: cur[0][1], b: cur[cur.length - 1][2]}); cur = []; };
  WORDS.forEach((w, i) => {
    cur.push(w);
    const nxt = WORDS[i + 1];
    const len = cur.reduce((n, x) => n + x[0].length + 1, 0);
    if (/[.?!,:]$/.test(w[0]) || (nxt && len + nxt[0].length > 16) || cur.length >= 3 || (nxt && nxt[1] - w[2] > 8)) flush();
  });
  flush();
  out.forEach((c, i) => { c.b = out[i + 1] ? Math.min(out[i + 1].a, c.b + 10) : c.b + 14; });
  return out;
})();
const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const c = chunks.find((k) => f >= k.a - 1 && f < k.b);
  if (!c) return null;
  const pop = ci(f, [c.a - 1, c.a + 1, c.a + 4], [0.78, 1.08, 1]);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1230, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: 940, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 82, lineHeight: 1.12, textTransform: 'uppercase', WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', transform: `scale(${pop})`}}>
        {c.w.map((x, i) => <span key={i} style={{color: '#fff'}}>{x[0].replace(/[.,:]$/, '')}{' '}</span>)}
      </div>
    </div>
  );
};

export const FourGen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {CUTS.map((c, i) => <Sequence key={i} from={c.a} durationInFrames={c.b - c.a} layout="none">{c.el(c.b - c.a)}</Sequence>)}
      <Caption />
      <Audio src={staticFile('fg/vo2.wav')} />
    </AbsoluteFill>
  );
};
