import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {SANS} from './Kit';
import {WORDS} from './words_fg';

export const FG_DUR = 1300;
const ci = (f: number, a: number[], b: number[]) => interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/* a gameplay extract, full screen, with a slow push-in and a small punch on the cut */
const Game: React.FC<{n: number; len: number; from?: number}> = ({n, len, from = 0}) => {
  const f = useCurrentFrame();
  const z = 1.0 + 0.05 * (f / len) + 0.05 * ci(f, [0, 4], [1, 0]);
  return <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}><OffthreadVideo muted src={staticFile(`fg/b_${String(n).padStart(2, '0')}.mp4`)} startFrom={from} playbackRate={1.25} style={{width: 1080, height: 1920, transform: `scale(${z})`}} /></AbsoluteFill>;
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

/* the AI being plugged into UEFN: two cards, a cable that draws, a green tick when it connects */
const Plug: React.FC<{len: number; at: number}> = ({len, at}) => {
  const f = useCurrentFrame();
  const inA = ci(f, [0, 6], [0, 1]); const inB = ci(f, [4, 10], [0, 1]);
  const draw = ci(f, [8, at], [0, 1]);
  const ok = ci(f, [at, at + 2, at + 6], [0, 1.18, 1]);
  const on = f >= at;
  const GRN = '#16A34A'; const NAVY = '#0B1B4D';
  const card = (o: number, extra: React.CSSProperties): React.CSSProperties => ({position: 'absolute', left: 190, width: 700, height: 300, borderRadius: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: o, transform: `scale(${0.9 + 0.1 * o})`, boxShadow: on ? `0 0 0 8px ${GRN}, 0 30px 70px rgba(22,163,74,.25)` : '0 30px 70px rgba(11,27,77,.16)', ...extra});
  return (
    <AbsoluteFill style={{background: '#F3F4F6', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.04 * (f / len)})`}}>
        <div style={card(inA, {top: 300, background: '#fff'})}>
          <Img src={staticFile('fg/logo4gen.png')} style={{width: 470}} />
        </div>
        <div style={{position: 'absolute', left: 530, top: 600, width: 20, height: 280 * draw, borderRadius: 10, background: on ? GRN : NAVY}} />
        <div style={{position: 'absolute', left: 500, top: 600 + 280 * draw - 40, width: 80, height: 56, borderRadius: 14, background: on ? GRN : NAVY, opacity: draw > 0 ? 1 : 0}} />
        <div style={card(inB, {top: 880, background: NAVY})}>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 150, letterSpacing: 6, color: '#fff', lineHeight: 1}}>UEFN</div>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 34, color: 'rgba(255,255,255,.7)', marginTop: 14}}>Unreal Editor for Fortnite</div>
        </div>
        <div style={{position: 'absolute', left: 470, top: 670, width: 140, height: 140, borderRadius: 70, background: GRN, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok})`, boxShadow: '0 0 0 12px #F3F4F6'}}>
          <svg width="80" height="80" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* a code editor with Verse code being typed: what you had to learn before */
const CODE = [
  'using { /Fortnite.com/Devices }',
  'using { /Verse.org/Simulation }',
  '',
  'game_manager := class(creative_device):',
  '',
  '    @editable',
  '    Timer : timer_device = timer_device{}',
  '    var Score : int = 0',
  '',
  '    OnBegin<override>()<suspends> : void =',
  '        loop:',
  '            Sleep(1.0)',
  '            set Score += 10',
  '            if (Score >= 100):',
  '                EndRound()',
];
const KW = /(using|class|var|set|loop|if|void|int|override|suspends|editable)/g;
const Code: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const total = CODE.reduce((n, l) => n + l.length + 1, 0);
  let left = Math.floor(ci(f, [0, len - 4], [total * 0.28, total]));
  const MONO = "'DejaVu Sans Mono', 'Liberation Mono', monospace";
  return (
    <AbsoluteFill style={{background: '#1E1E1E', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.05 * (f / len) + 0.04 * ci(f, [0, 4], [1, 0])})`, transformOrigin: '300px 700px'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, height: 84, background: '#252526', display: 'flex', alignItems: 'flex-end'}}>
          <div style={{height: 70, padding: '0 34px', background: '#1E1E1E', borderTop: '4px solid #3B82F6', color: '#fff', fontFamily: MONO, fontSize: 30, display: 'flex', alignItems: 'center'}}>game_manager.verse</div>
          <div style={{height: 70, padding: '0 34px', color: '#8b8b8b', fontFamily: MONO, fontSize: 30, display: 'flex', alignItems: 'center'}}>hud.verse</div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 270, right: 0, fontFamily: MONO, fontSize: 34, lineHeight: '54px'}}>
          {CODE.map((l, i) => {
            const n = Math.max(0, Math.min(l.length, left)); const cur = left >= 0 && left <= l.length; left -= l.length + 1;
            const shown = l.slice(0, n);
            const parts = shown.split(KW);
            return (
              <div key={i} style={{display: 'flex', height: 54, whiteSpace: 'pre'}}>
                <span style={{width: 92, textAlign: 'right', paddingRight: 26, color: '#6e7681'}}>{i + 1}</span>
                <span style={{color: '#D4D4D4'}}>{parts.map((t, k) => <span key={k} style={{color: k % 2 ? '#569CD6' : /^\s*@/.test(t) ? '#DCDCAA' : undefined}}>{t}</span>)}</span>
                {cur && <span style={{width: 4, height: 42, marginTop: 6, background: '#fff', opacity: f % 10 < 6 ? 1 : 0}} />}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

type Cut = {a: number; b: number; el: (len: number) => React.ReactNode};
const H = (n: number, from = 0) => (len: number) => <Game n={n} len={len} from={from} />;
const RAW: Cut[] = [
  {a: 0, b: 97, el: H(1)},
  {a: 97, b: 150, el: (l) => <Page img="creators" len={l} y={[0, 420]} />},
  {a: 150, b: 219, el: (l) => <Page img="creator" len={l} y={[0, 0]} z={[1, 1.1]} />},
  {a: 219, b: 290, el: (l) => <Page img="game" len={l} y={[120, 900]} />},
  {a: 290, b: 365, el: (l) => <Page img="tycoon" len={l} y={[0, 950]} />},
  {a: 365, b: 425, el: (l) => <Page img="genres" len={l} y={[0, 620]} />},
  {a: 425, b: 540, el: H(2)},
  {a: 540, b: 617, el: (l) => <Code len={l} />},
  {a: 617, b: 776, el: H(3)},
  {a: 776, b: 824, el: (l) => <Plug len={l} at={30} />},
  {a: 824, b: 869, el: (l) => <Typing len={l} />},
  {a: 869, b: 1060, el: H(4)},
  {a: 1060, b: 1193, el: H(5)},
  {a: 1193, b: 1237, el: (l) => <Plug len={l} at={23} />},
  {a: 1237, b: FG_DUR, el: (l) => <Typing len={l} hold />},
];

/* one level stays on screen for a long stretch: no cut inside a gameplay block */
const CUTS = RAW;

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
