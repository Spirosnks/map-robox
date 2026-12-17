import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {SANS} from './Kit';
import {WORDS} from './words_fg';

export const FG_DUR = 1385;
const YEL = '#FFD60A';
const ci = (f: number, a: [number, number], b: [number, number]) => interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/* a gameplay extract: sharp in the middle, a blurred copy of itself behind, a slow push-in */
const Game: React.FC<{n: number; len: number}> = ({n, len}) => {
  const f = useCurrentFrame();
  const src = staticFile(`fg/g_${String(n).padStart(2, '0')}.mp4`);
  const z = 1.02 + 0.06 * (f / len) + 0.05 * ci(f, [0, 5], [1, 0]);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <OffthreadVideo muted src={src} style={{position: 'absolute', left: -230, top: 0, width: 1540, height: 1920, objectFit: 'cover', filter: 'blur(38px) brightness(0.7)'}} />
      <OffthreadVideo muted src={src} style={{position: 'absolute', left: 0, top: 285, width: 1080, height: 1350, transform: `scale(${z})`}} />
    </AbsoluteFill>
  );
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
  const s = ci(f, [0, len], [1.0, 1.05]);
  return <AbsoluteFill style={{background: '#0B2E6B', overflow: 'hidden'}}><Img src={staticFile(`fg/ty_${String(i).padStart(2, '0')}.png`)} style={{width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: '540px 1000px'}} /></AbsoluteFill>;
};

type Cut = {a: number; b: number; el: (len: number) => React.ReactNode};
const G = (n: number) => (len: number) => <Game n={n} len={len} />;
const CUTS: Cut[] = [
  {a: 0, b: 59, el: G(1)},
  {a: 59, b: 113, el: G(2)},
  {a: 113, b: 166, el: G(3)},
  {a: 166, b: 251, el: (l) => <Shot img="hero" len={l} to={[540, 470]} z={1.22} />},
  {a: 251, b: 334, el: (l) => <Shot img="hero" len={l} to={[540, 1480]} z={1.5} z0={1.36} dy={-215} />},
  {a: 334, b: 395, el: (l) => <Shot img="s_games" len={l} to={[540, 760]} z={1.18} />},
  {a: 395, b: 484, el: (l) => <Shot img="s_gains" len={l} to={[380, 760]} z={1.45} />},
  {a: 484, b: 529, el: G(4)},
  {a: 529, b: 563, el: G(5)},
  {a: 563, b: 628, el: G(6)},
  {a: 628, b: 688, el: G(7)},
  {a: 688, b: 738, el: G(8)},
  {a: 738, b: 806, el: G(9)},
  {a: 806, b: 851, el: (l) => <Shot img="s_how" len={l} to={[540, 220]} z={1.2} />},
  {a: 851, b: 900, el: (l) => <Shot img="s_steps" len={l} to={[540, 1080]} z={1.5} />},
  {a: 900, b: 930, el: (l) => <Typing len={l} />},
  {a: 930, b: 972, el: (l) => <Shot img="s_how" len={l} to={[540, 880]} z={1.2} />},
  {a: 972, b: 1021, el: (l) => <Shot img="s_steps" len={l} to={[540, 1200]} z={1.45} />},
  {a: 1021, b: 1088, el: G(10)},
  {a: 1088, b: 1155, el: G(11)},
  {a: 1155, b: 1202, el: G(2)},
  {a: 1202, b: 1242, el: G(6)},
  {a: 1242, b: FG_DUR, el: (l) => <Typing len={l} hold />},
];

/* captions: capitals, two or three words, key words in yellow */
const KEY = /riches|chiffres|millions|milliers|dollars|000|euros|tomber|ia|tout|aujourd|4gen/i;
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
  const pop = ci(f, [c.a - 1, c.a + 3], [0.86, 1]);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1230, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: 940, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 82, lineHeight: 1.12, textTransform: 'uppercase', WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', transform: `scale(${pop})`}}>
        {c.w.map((x, i) => <span key={i} style={{color: KEY.test(x[0]) ? YEL : '#fff'}}>{x[0].replace(/[.,:]$/, '')}{' '}</span>)}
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
      <Audio src={staticFile('fg/vo.wav')} />
    </AbsoluteFill>
  );
};
