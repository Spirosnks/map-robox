import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring as rspring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';

/* Shared kit for the illustrated talking-head shorts (1080×1920).
   FULL  – the speaker fills the frame, an icon and a capital title sit above the head;
   SPLIT – the speaker slides down and a dark panel takes the top (cards, or a Builblox window).
   Subtitles run two words at a time, key words in blue italics. */
export const SANS = 'Geist', SERIF = 'Playfair Display';
[400, 500, 600, 700].forEach((w) => loadFont({family: SANS, url: staticFile(`geist-latin-${w}-normal.woff2`), weight: String(w)}));
loadFont({family: SERIF, url: staticFile('playfair-display-latin-500-italic.woff2'), weight: '500', style: 'italic'});
export const EXPO = Easing.bezier(0.16, 1, 0.3, 1), IN = Easing.bezier(0.7, 0, 0.84, 0), INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const ci = (f: number, a: number[], b: number[], easing?: (n: number) => number) => interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const sp = (f: number, at: number, damping = 16, stiffness = 170) => (f < at ? 0 : rspring({frame: f - at, fps: 30, config: {damping, stiffness, mass: 0.7}}));
export const BG = '#15161D', CARD = '#21222C', EDGE = 'rgba(255,255,255,0.07)', MUTE = '#8D91A6', SKY = '#9DB4FF', BLUE = '#4F74FF', GREEN = '#63E6A4', RED = '#FF7A6B', INK = '#0B0D12', AMBER = '#FFC857';
export const nb = (n: number) => Math.round(n).toLocaleString('en-US').replace(/,/g, ' ');
export const SEAM = 860, SHIFT = 440;
export type W = [string, number, number];

export const In: React.FC<{f: number; at: number; out?: number; children: React.ReactNode; style?: React.CSSProperties; y?: number; hold?: boolean}> = ({f, at, out = 99999, children, style, y = 26, hold}) => {
  if (f < at && hold) return <div style={{...style, visibility: 'hidden'}}>{children}</div>;
  if (f < at || f >= out) return null;
  const p = sp(f, at, 15, 200), o = ci(f, [out - 5, out], [0, 1], IN);
  return <div style={{...style, opacity: Math.min(1, p * 2.2) * (1 - o), filter: p < 0.98 ? `blur(${(1 - Math.min(1, p)) * 12}px)` : undefined, transform: `${style?.transform ?? ''} translateY(${(1 - p) * y - o * 14}px) scale(${0.9 + 0.1 * p})`}}>{children}</div>;
};
export const Beam: React.FC<{r?: number; color?: string; speed?: number; w?: number}> = ({r = 26, color = SKY, speed = 4, w = 2.5}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', inset: 0, borderRadius: r, padding: w, background: `conic-gradient(from ${f * speed}deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,0) 240deg, ${color} 315deg, #fff 350deg, rgba(255,255,255,0) 360deg)`, WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', pointerEvents: 'none', boxSizing: 'border-box'} as React.CSSProperties} />;
};
export const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties; light?: boolean; beam?: string | false}> = ({children, style, light, beam}) => (
  <div style={{position: 'relative', borderRadius: 26, background: light ? 'linear-gradient(180deg, #FFFFFF, #EEF1FA)' : 'linear-gradient(180deg, #2B2D3B 0%, #1A1B24 100%)', border: `1.5px solid ${light ? '#fff' : 'rgba(255,255,255,0.09)'}`, color: light ? INK : '#fff', boxShadow: light ? '0 30px 80px -24px rgba(79,116,255,0.55), inset 0 -3px 0 rgba(11,13,18,0.06)' : '0 30px 80px -28px rgba(79,116,255,0.5), 0 24px 60px -24px rgba(0,0,0,0.9), inset 0 1.5px 0 rgba(255,255,255,0.13)', fontFamily: SANS, boxSizing: 'border-box', ...style}}>
    {children}
    {beam === false ? null : <Beam r={Number(style?.borderRadius ?? 26)} color={beam || (light ? BLUE : SKY)} />}
  </div>
);
/* digits that roll into place, column by column (adapted from 21st.dev Number Ticker) */
export const Roll: React.FC<{text: string; f: number; at: number; gap?: number; dur?: number}> = ({text, f, at, gap = 2, dur = 24}) => (
  <span style={{display: 'inline-flex', height: '1.1em', overflow: 'hidden', verticalAlign: 'bottom', lineHeight: 1.1}}>
    {Array.from(text).map((ch, i) => {
      if (!/\d/.test(ch)) return <span key={i} style={{whiteSpace: 'pre', opacity: ci(f, [at, at + 6], [0, 1])}}>{ch}</span>;
      const d = Number(ch), p = ci(f, [at + i * gap, at + i * gap + dur], [0, 1], EXPO), n = 10 + d;
      return <span key={i} style={{display: 'inline-flex', flexDirection: 'column', transform: `translateY(${-p * n * 1.1}em)`, filter: p < 0.9 ? `blur(${(1 - p) * 3}px)` : undefined}}>{Array.from({length: n + 1}, (_, k) => <span key={k} style={{height: '1.1em'}}>{k % 10}</span>)}</span>;
    })}
  </span>
);
export const Tag: React.FC<{children: React.ReactNode; style?: React.CSSProperties; light?: boolean}> = ({children, style, light = true}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, height: 50, padding: '0 22px', borderRadius: 25, boxShadow: light ? '0 10px 30px -10px rgba(79,116,255,0.7), inset 0 -2px 0 rgba(11,13,18,0.08)' : 'inset 0 1.5px 0 rgba(255,255,255,0.12)', background: light ? 'linear-gradient(180deg,#fff,#E9EDFA)' : 'linear-gradient(180deg,#2B2D3B,#1D1E28)', color: light ? INK : '#fff', border: light ? undefined : `1.5px solid ${EDGE}`, fontFamily: SANS, fontSize: 25, fontWeight: 600, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
export const Cap: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{fontFamily: SANS, fontSize: 21, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: MUTE, ...style}}>{children}</div>;
/* a stamp that slams in, slightly tilted */
export const Stamp: React.FC<{f: number; at: number; out?: number; children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({f, at, out = 99999, children, color = RED, style}) => {
  if (f < at || f >= out) return null;
  const p = sp(f, at, 9, 260);
  return <div style={{display: 'inline-flex', alignItems: 'center', height: 58, padding: '0 24px', borderRadius: 14, border: `4px solid ${color}`, color, background: 'rgba(21,22,29,0.85)', fontFamily: SANS, fontSize: 30, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap', opacity: Math.min(1, p * 3) * (1 - ci(f, [out - 5, out], [0, 1])), transform: `rotate(-4deg) scale(${2.2 - 1.2 * p})`, ...style}}>{children}</div>;
};
/* emojis are always the Apple drawings, as images */
export const Emo: React.FC<{c: string; size: number; style?: React.CSSProperties}> = ({c, size, style}) => {
  const code = Array.from(c).map((ch) => ch.codePointAt(0)!.toString(16)).filter((x) => x !== 'fe0f').join('-');
  return <Img src={staticFile(`cap/emo/${code}.png`)} style={{width: size, height: size, display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style}} />;
};
export const Roblox: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0}}><g transform="rotate(15 50 50)"><path fill={color} fillRule="evenodd" d="M10 10h80v80H10Z M39 39v22h22V39Z" /></g></svg>
);
/* real brand marks, on an app-icon tile */
export type Brand = 'chatgpt' | 'claude' | 'builblox' | 'tiktok' | 'roblox';
export const Logo: React.FC<{b: Brand; size: number; style?: React.CSSProperties; flat?: boolean}> = ({b, size, style, flat}) => {
  const bg = b === 'tiktok' || b === 'roblox' ? INK : '#fff', r = size * 0.235, k = size * 0.6;
  const inner = b === 'chatgpt' ? <Img src={staticFile('cap/openai.svg')} style={{width: k, height: k}} />
    : b === 'claude' ? <Img src={staticFile('cap/claude.svg')} style={{width: k, height: k}} />
    : b === 'builblox' ? <Img src={staticFile('cap/bb-app.png')} style={{width: size, height: size, borderRadius: r}} />
    : b === 'tiktok' ? <Img src={staticFile('cap/tiktok.svg')} style={{width: k, height: k, filter: 'invert(1)'}} />
    : <Roblox size={k} />;
  return <div style={{width: size, height: size, borderRadius: r, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: flat ? undefined : '0 14px 36px -10px rgba(0,0,0,0.75), 0 0 0 1.5px rgba(255,255,255,0.12)', ...style}}>{inner}</div>;
};
/* widgets live in the dark panel, centred on its middle */
export const Stage: React.FC<{children: React.ReactNode; top?: number; scale?: number}> = ({children, top = 170, scale = 1.2}) => <div style={{position: 'absolute', left: 0, right: 0, top, height: SEAM - top - 130, transform: `scale(${scale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>{children}</div>;

/* line icons that draw themselves, with a capital title: the FULL layout */
const ICONS: Record<string, string[]> = {
  trend: ['M14 86h72', 'M18 70l20-22 16 12 26-34', 'M64 26h18v18'],
  bolt: ['M56 8 22 56h24l-6 36 38-50H54z'],
  pad: ['M26 34h48a18 18 0 0 1 17 22l-5 22a10 10 0 0 1-18 3l-7-11H39l-7 11a10 10 0 0 1-18-3l-5-22a18 18 0 0 1 17-22z', 'M30 48v14M23 55h14', 'M66 50h.1M76 58h.1'],
  code: ['M36 30 14 50l22 20', 'M64 30l22 20-22 20', 'M10 90 90 10'],
  ban: ['M50 10a40 40 0 1 0 .1 0z', 'M22 22l56 56'],
  gift: ['M16 44h68v44H16z', 'M10 28h80v16H10z', 'M50 28v60', 'M50 28c-8-18-30-14-22-2 4 4 14 2 22 2zM50 28c8-18 30-14 22-2-4 4-14 2-22 2z'],
  eye: ['M6 50c14-24 30-34 44-34s30 10 44 34c-14 24-30 34-44 34S20 74 6 50z', 'M50 34a16 16 0 1 0 .1 0z'],
  coin: ['M50 10a40 40 0 1 0 .1 0z', 'M62 36c-3-6-22-8-22 3 0 12 22 6 22 18 0 11-20 9-24 2', 'M50 24v8M50 68v8'],
  bell: ['M24 70V46a26 26 0 0 1 52 0v24l8 10H16z', 'M42 86a8 8 0 0 0 16 0', 'M50 12v8'],
  check: ['M50 10a40 40 0 1 0 .1 0z', 'M32 52l12 12 24-28'],
};
/* fast punch-in for an opening title: big and blurred, lands in ~6 frames with a small overshoot */
export const punch = (f: number, a = 0): React.CSSProperties => {
  const bl = ci(f, [a, a + 5], [16, 0]);
  return {opacity: ci(f, [a, a + 3], [0, 1]), transform: `scale(${ci(f, [a, a + 5, a + 9], [1.5, 0.95, 1])})`, transformOrigin: '50% 30%', filter: bl > 0.1 ? `blur(${bl}px)` : undefined};
};
export const Mark: React.FC<{f: number; a: number; b: number; icon?: string; logo?: Brand; small?: string; big: string; hot?: boolean; emo?: string; sub?: string; color?: string; now?: boolean}> = ({f: f0, a, b, icon, logo, small, big, hot, emo, sub, color, now}) => {
  if (f0 < a || f0 >= b) return null;
  const f = now ? f0 + 60 : f0;
  const o = (now ? 1 : ci(f, [a, a + 5], [0, 1])) * (1 - ci(f0, [b - 5, b], [0, 1]));
  const d = ci(f, [a + 1, a + 20], [1, 0], INOUT), p = sp(f, a + 4, 13, 190);
  const red = (i: number) => (icon === 'code' && i === 2) || (icon === 'ban');
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 84, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o, fontFamily: SANS, textShadow: '0 4px 24px rgba(0,0,0,0.9)', ...(now ? {...punch(f0, a), opacity: o * (punch(f0, a).opacity as number)} : {})}}>
      {logo ? <Logo b={logo} size={168} style={{transform: `scale(${sp(f, a, 10, 220)}) rotate(${(1 - sp(f, a, 12, 160)) * -14}deg)`}} /> : (
        <svg width={170} height={170} viewBox="0 0 100 100" style={{filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.8))'}}>
          {(ICONS[icon ?? 'bolt'] ?? []).map((path, i) => <path key={i} d={path} fill="none" stroke={red(i) ? RED : '#fff'} strokeWidth={red(i) ? 5 : 3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={icon === 'code' && i === 2 ? ci(f, [a + 14, a + 24], [1, 0], EXPO) : d} />)}
        </svg>
      )}
      {small ? <div style={{fontSize: 56, fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase', color: '#fff', transform: `scaleX(0.74) translateY(${(1 - p) * 20}px)`, opacity: p, marginTop: 14, whiteSpace: 'nowrap'}}>{small}</div> : null}
      <div style={{fontSize: 100, fontWeight: 700, letterSpacing: '0.01em', textTransform: 'uppercase', color: color ?? (hot ? RED : SKY), transform: `translateX(${emo ? -56 : 0}px) scaleX(0.74) scale(${0.8 + 0.2 * sp(f, a + 9, 10, 230)})`, lineHeight: 1.02, whiteSpace: 'nowrap', position: 'relative', marginTop: small ? 0 : 14, filter: `drop-shadow(0 0 26px ${hot ? 'rgba(255,122,107,0.55)' : 'rgba(157,180,255,0.5)'})`}}>{Array.from(big).map((ch, i) => { const q = sp(f, a + 8 + i * 1.1, 12, 220); return <span key={i} style={{display: 'inline-block', whiteSpace: 'pre', opacity: Math.min(1, q * 2), filter: q < 0.95 ? `blur(${(1 - Math.min(1, q)) * 10}px)` : undefined, transform: `translateY(${(1 - q) * 34}px)`}}>{ch}</span>; })}
        {emo ? <Emo c={emo} size={112} style={{position: 'absolute', left: '100%', top: -8, marginLeft: 14, transformOrigin: '0 60%', transform: `scaleX(1.351) translateY(${-Math.abs(Math.sin((f - a - 16) / 9)) * 12 * ci(f, [a + 16, a + 30], [0, 1])}px) scale(${sp(f, a + 15, 8, 230)}) rotate(${Math.sin((f - a) / 7) * 9}deg)`, filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.7))'}} /> : null}
      </div>
      {sub ? <div style={{fontSize: 40, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#fff', transform: 'scaleX(0.78)', opacity: sp(f, a + 16), marginTop: 12, whiteSpace: 'nowrap'}}>{sub}</div> : null}
    </div>
  );
};

/* subtitles: two words at a time */
type Chunk = {w: W[]; a: number; b: number};
export const chunks = (words: W[]): Chunk[] => {
  const out: Chunk[] = []; let cur: W[] = [];
  const flush = () => { if (cur.length) out.push({w: cur, a: cur[0][1], b: cur[cur.length - 1][2]}); cur = []; };
  words.forEach((w, i) => {
    cur.push(w);
    const nxt = words[i + 1];
    const len = cur.reduce((n, x) => n + x[0].length, 0);
    if (/[.,?!]$/.test(w[0]) || (nxt && len + nxt[0].length > 17) || (cur.length >= 2 && len > 7) || cur.length >= 3 || (nxt && nxt[1] - w[2] > 9)) flush();
  });
  flush();
  out.forEach((c, i) => { c.b = out[i + 1] ? Math.min(out[i + 1].a, c.b + 14) : c.b + 14; });
  return out;
};
export const Subs: React.FC<{f: number; y: number; list: Chunk[]; hot: RegExp}> = ({f, y, list, hot}) => {
  const c = list.find((k) => f >= k.a - 1 && f < k.b);
  if (!c) return null;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: y, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 20, pointerEvents: 'none'}}>
      {c.w.map(([t, a], i) => {
        const key = hot.test(t), txt = t.replace(/[.,!?«»]+$/, '');
        const o = ci(f, [a - 1, a + 3], [0.25, 1]);
        return <span key={i} style={key
          ? {fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 92, color: SKY, opacity: o, textShadow: '0 4px 22px rgba(0,0,0,0.85)', transform: `translateY(${ci(f, [a - 1, a + 5], [10, 0], EXPO)}px)`, lineHeight: 1, whiteSpace: 'nowrap'}
          : {fontFamily: SANS, fontWeight: 700, fontSize: 70, letterSpacing: '-0.02em', color: '#fff', opacity: o, textShadow: '0 3px 18px rgba(0,0,0,0.9), 0 0 4px rgba(0,0,0,0.6)', lineHeight: 1, whiteSpace: 'nowrap'}}>{txt}</span>;
      })}
    </div>
  );
};

/* plain captions: one short white line with a black outline, nothing highlighted */
export const lines = (words: W[], max = 30, maxW = 6): Chunk[] => {
  const out: Chunk[] = []; let cur: W[] = [];
  const flush = () => { if (cur.length) out.push({w: cur, a: cur[0][1], b: cur[cur.length - 1][2]}); cur = []; };
  words.forEach((w, i) => {
    cur.push(w);
    const nxt = words[i + 1];
    const len = cur.reduce((n, x) => n + x[0].length + 1, 0);
    if (/[.?!]$/.test(w[0]) || (nxt && len + nxt[0].length > max) || cur.length >= maxW || (nxt && nxt[1] - w[2] > 9)) flush();
  });
  flush();
  out.forEach((c, i) => { c.b = out[i + 1] ? Math.min(out[i + 1].a, c.b + 12) : c.b + 12; });
  return out;
};
export const singles = (words: W[]): Chunk[] => words.map((w, i) => ({w: [w], a: w[1], b: words[i + 1] ? Math.min(words[i + 1][1], w[2] + 14) : w[2] + 14}));
/* word: one capital word at a time, heavy with a black outline; line: small capitals on one or two lines */
export const Plain: React.FC<{f: number; y: number; list: Chunk[]; word?: boolean}> = ({f, y, list, word}) => {
  const c = list.find((k) => f >= k.a - 1 && f < k.b);
  if (!c) return null;
  const txt = c.w.map((x) => x[0]).join(' ').replace(/[.,]+$/, '').trim().toUpperCase();
  return word
    ? <div style={{position: 'absolute', left: 30, right: 30, top: y, textAlign: 'center', pointerEvents: 'none', fontFamily: SANS, fontWeight: 900, fontSize: txt.length > 12 ? 70 : 84, lineHeight: 1, letterSpacing: '0.01em', color: '#fff', WebkitTextStroke: '14px #000', paintOrder: 'stroke fill', textShadow: '0 8px 20px rgba(0,0,0,0.5)', whiteSpace: 'nowrap', transform: `scale(${ci(f, [c.a - 1, c.a + 2], [0.9, 1])})`}}>{txt}</div>
    : <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}><div style={{maxWidth: 620, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 44, lineHeight: 1.18, letterSpacing: '0.04em', color: '#fff', WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', textShadow: '0 5px 14px rgba(0,0,0,0.5)'}}>{txt}</div></div>;
};

/* a row in a list card, and a big counter card */
export const Row: React.FC<{f: number; at: number; emo?: string; label: string; val: string; color?: string; w?: number}> = ({f, at, emo, label, val, color = GREEN, w = 520}) => (
  <In f={f} at={at} hold style={{display: 'flex', alignItems: 'center', gap: 16, width: w, height: 72, padding: '0 22px', borderRadius: 18, background: 'linear-gradient(180deg, #2B2D3B, #1B1C25)', border: '1.5px solid rgba(255,255,255,0.09)', boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,0.12), 0 18px 40px -20px rgba(0,0,0,0.9)', fontFamily: SANS, boxSizing: 'border-box'}}>
    {emo ? <Emo c={emo} size={36} /> : null}<span style={{fontSize: 30, fontWeight: 600, color: '#fff', flex: 1, whiteSpace: 'nowrap'}}>{label}</span><span style={{fontSize: 31, fontWeight: 700, color, whiteSpace: 'nowrap'}}>{val}</span>
  </In>
);
export const Big: React.FC<{cap: React.ReactNode; children: React.ReactNode; color?: string; w?: number; size?: number; style?: React.CSSProperties}> = ({cap, children, color = SKY, w = 640, size = 124, style}) => (
  <Box style={{width: w, padding: '26px 30px 30px', textAlign: 'center', ...style}}>
    <Cap style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}>{cap}</Cap>
    <div style={{fontSize: size, fontWeight: 700, letterSpacing: '-0.045em', color, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{children}</div>
  </Box>
);

/* the Builblox window in the panel */
export const WW = 940, WH = 690, WX = 70, WY = 124;
export const Mouse: React.FC<{x: number; y: number; click?: number; f: number}> = ({x, y, click = -99, f}) => {
  const k = f - click;
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 20}}>
      {k >= 0 && k < 14 ? <div style={{position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', border: `5px solid ${BLUE}`, opacity: 1 - k / 14, transform: `scale(${0.3 + k / 10})`}} /> : null}
      <svg width="54" height="54" viewBox="0 0 24 24" style={{transform: `scale(${k >= 0 && k < 6 ? 0.82 : 1})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.45))'}}><path d="M4 2l15 9-6.5 1.6L9 19z" fill="#0B0D12" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    </div>
  );
};
export const Url: React.FC<{f: number; text: string; at: number; type?: boolean}> = ({f, text, at, type}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 36, display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, width: 560, height: 64, padding: '0 28px', borderRadius: 32, background: '#fff', color: INK, fontFamily: SANS, fontSize: 36, fontWeight: 700, boxSizing: 'border-box', boxShadow: '0 0 0 6px rgba(79,116,255,0.25), 0 20px 50px -16px #000', transform: `scale(${0.9 + 0.1 * sp(f, at, 12, 200)})`, opacity: sp(f, at)}}>
      <Emo c="🔒" size={30} />{type ? text.slice(0, Math.max(0, Math.round((f - at - 4) / 1.5))) : text}
    </div>
  </div>
);
export const Win: React.FC<{children: React.ReactNode; f: number; at: number; out?: number}> = ({children, f, at, out = 99999}) => (
  <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 26, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 110px -30px rgba(79,116,255,0.5), 0 0 0 1.5px rgba(255,255,255,0.14)', transform: `translateY(${(1 - sp(f, at, 16, 150)) * 60}px) scale(${0.94 + 0.06 * sp(f, at, 16, 150)})`, opacity: sp(f, at) * (1 - ci(f, [out - 5, out], [0, 1]))}}>{children}</div>
);
/* a recorded Builblox screen (it carries its own window on a dark ground) */
export const Rec: React.FC<{f: number; at: number; out: number; name: string; from?: number; rate?: number}> = ({f, at, out, name, from = 0, rate = 1}) => {
  if (f < at || f >= out) return null;
  const p = sp(f, at, 16, 150);
  return (
    <div style={{position: 'absolute', left: 60, top: 112, width: 960, height: 758, opacity: p * (1 - ci(f, [out - 5, out], [0, 1])), transform: `translateY(${(1 - p) * 50}px) scale(${0.95 + 0.05 * p})`, mixBlendMode: 'lighten'}}>
      <Sequence from={at} layout="none"><OffthreadVideo src={staticFile(`br/${name}.mp4`)} muted startFrom={Math.round(from * 30)} playbackRate={rate} style={{width: 960, height: 758}} /></Sequence>
    </div>
  );
};
export const Corner: React.FC<{f: number; at: number; out: number; children: React.ReactNode; green?: boolean}> = ({f, at, out, children, green}) => (
  <In f={f} at={at} out={out} style={{position: 'absolute', left: 84, top: 96}}><Tag style={{boxShadow: '0 12px 30px -8px #000', ...(green ? {background: '#12B76A', color: '#fff'} : {})}}>{children}</Tag></In>
);

/* the ChatGPT prompt box: a screenshot attached, the ask typed, sent, the answer written */
export const Chat: React.FC<{f: number; a: number; b: number; shot: string; ask: string; idea: string; typeAt: number; sendAt: number}> = ({f, a, b, shot, ask, idea, typeAt, sendAt}) => {
  if (f < a || f >= b) return null;
  const sent = f >= sendAt, typed = ask.slice(0, Math.max(0, Math.round((f - typeAt) * 1.05))), n = Math.max(0, Math.round((f - sendAt - 7) * 3.2)), up = sp(f, sendAt, 16, 190);
  return (
    <>
      <Url f={f} at={a} text="chatgpt.com" />
      <Win f={f} at={a} out={b}>
        <div style={{position: 'absolute', inset: 0, fontFamily: SANS, color: INK}}>
          <div style={{position: 'absolute', left: 32, top: 26, display: 'flex', alignItems: 'center', gap: 14, fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em'}}><Img src={staticFile('cap/openai.svg')} style={{width: 48, height: 48}} />ChatGPT</div>
          {!sent ? <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontSize: 50, fontWeight: 600, letterSpacing: '-0.03em', opacity: sp(f, a + 4)}}>Comment puis-je t'aider ?</div> : (
            <>
              <div style={{position: 'absolute', right: 40, top: 100, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, opacity: up, transform: `translateY(${(1 - up) * 240}px)`}}>
                <Img src={staticFile(shot)} style={{width: 230, height: 130, objectFit: 'cover', borderRadius: 18, border: '2px solid #E3E4EA'}} />
                <div style={{padding: '14px 24px', borderRadius: 28, background: '#F1F1F4', fontSize: 31, fontWeight: 500}}>{ask}</div>
              </div>
              {f >= sendAt + 6 ? <div style={{position: 'absolute', left: 36, top: 322, display: 'flex', gap: 16, width: 800}}>
                <div style={{width: 52, height: 52, borderRadius: 26, border: '2px solid #E3E4EA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Img src={staticFile('cap/openai.svg')} style={{width: 30, height: 30}} /></div>
                <div style={{fontSize: 31, lineHeight: 1.36, fontWeight: 500, paddingTop: 4}}><b>Idée de jeu · </b>{idea.slice(0, n)}{n < idea.length ? <span style={{color: BLUE}}>▍</span> : null}</div>
              </div> : null}
            </>
          )}
          <div style={{position: 'absolute', left: 40, right: 40, bottom: 34, borderRadius: 36, background: '#fff', border: `2.5px solid ${sent ? '#E3E4EA' : BLUE}`, boxShadow: sent ? '0 10px 30px -14px rgba(11,13,18,0.3)' : '0 0 0 7px rgba(79,116,255,0.16), 0 16px 40px -16px rgba(11,13,18,0.35)', padding: '20px 22px 18px 26px', transform: `translateY(${(1 - sp(f, a + 3, 16, 160)) * 60}px) scale(${1 - 0.03 * ci(f, [sendAt - 1, sendAt + 2, sendAt + 8], [0, 1, 0])})`, opacity: sp(f, a + 3)}}>
            {!sent ? <Img src={staticFile(shot)} style={{width: 150, height: 86, objectFit: 'cover', borderRadius: 14, border: '2px solid #E3E4EA', marginBottom: 14, transform: `scale(${sp(f, a + 8, 11, 230)})`, transformOrigin: '0 100%'}} /> : null}
            <div style={{fontSize: 34, fontWeight: 500, minHeight: 46, color: sent || !typed ? '#9A9FAE' : INK}}>{sent ? 'Poser une question' : typed || 'Poser une question'}{!sent && typed ? <span style={{color: BLUE, opacity: f % 16 < 9 ? 1 : 0}}>|</span> : null}</div>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12}}>
              <div style={{width: 52, height: 52, borderRadius: 26, border: '2px solid #E3E4EA', fontSize: 36, lineHeight: '46px', textAlign: 'center', color: '#5B6170'}}>+</div>
              <div style={{width: 58, height: 58, borderRadius: 29, background: !sent && typed.length > 3 ? INK : '#D5D7DE', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.18 * ci(f, [sendAt - 2, sendAt + 1, sendAt + 6], [0, 1, 0])})`}}>
                <svg width="30" height="30" viewBox="0 0 24 24"><path d="M12 19V6M6 12l6-6 6 6" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </div>
          </div>
          {f >= sendAt - 16 && f < sendAt + 10 ? <Mouse x={ci(f, [sendAt - 16, sendAt - 2], [600, 858], INOUT)} y={ci(f, [sendAt - 16, sendAt - 2], [420, 622], INOUT)} f={f} click={sendAt} /> : null}
        </div>
      </Win>
    </>
  );
};

/* a spotted game: its thumbnail and the three figures the speaker gives */
export const Spot: React.FC<{f: number; at: number; out: number; thumb: string; rows: [number, string, string, string][]; flash?: number; name?: string}> = ({f, at, out, thumb, rows, flash = 99999, name}) => {
  if (f < at || f >= out) return null;
  const fl = ci(f, [flash, flash + 3, flash + 12], [0, 1, 0]);
  return (
    <Stage scale={1.3} top={150}>
      <In f={f} at={at} out={out} style={{textAlign: 'center'}}><Cap>Celui-là, par exemple</Cap>{name ? <div style={{fontFamily: SANS, color: '#fff', fontSize: 44, fontWeight: 700, letterSpacing: '-0.03em', marginTop: 6, whiteSpace: 'nowrap'}}>{name}</div> : null}</In>
      <In f={f} at={at} out={out} style={{display: 'flex', gap: 20, alignItems: 'stretch'}}>
        <div style={{position: 'relative', width: 270, height: 250, borderRadius: 26, overflow: 'hidden', border: `3px solid ${f >= flash ? BLUE : 'rgba(255,255,255,0.9)'}`, boxShadow: '0 24px 60px -20px #000'}}>
          <Img src={staticFile(thumb)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + (f - at) * 0.0008})`}} />
          <div style={{position: 'absolute', left: 12, top: 12}}><Tag style={{height: 40, fontSize: 20, padding: '0 14px'}}><Emo c="🔥" size={22} /> en hausse</Tag></div>
          {fl > 0 ? <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: fl}} /> : null}
          {f >= flash ? <div style={{position: 'absolute', inset: 10 * ci(f, [flash, flash + 8], [0, 1], EXPO), border: '5px dashed #fff', borderRadius: 16}} /> : null}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'center'}}>
          {rows.map(([t, e, l, v], i) => <Row key={i} f={f} at={t} emo={e} label={l} val={v} w={410} color={i === 2 ? GREEN : SKY} />)}
        </div>
      </In>
    </Stage>
  );
};

export type Cfg = {src: string; dur: number; words: W[]; hot: RegExp; splits: [number, number][]; sfx: [string, number, number][]; subsY?: number; plain?: 'word' | 'line'; over?: (f: number) => React.ReactNode};
export const Shell: React.FC<{cfg: Cfg; full: (f: number) => React.ReactNode; panel: (f: number) => React.ReactNode}> = ({cfg, full, panel}) => {
  const f = useCurrentFrame();
  const list = React.useMemo(() => chunks(cfg.words), [cfg.words]);
  const plain = React.useMemo(() => (cfg.plain === 'word' ? singles(cfg.words) : lines(cfg.words)), [cfg.words, cfg.plain]);
  const split = Math.max(0, ...cfg.splits.map(([a, b]) => sp(f, a, 18, 140) * (b >= cfg.dur ? 1 : 1 - ci(f, [b - 2, b + 9], [0, 1], INOUT))));
  const drift = 1.02 + 0.012 * Math.sin(f / 70), seam = SEAM * split;
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill style={{transform: `translateY(${split * SHIFT}px) scale(${drift})`, transformOrigin: '50% 45%'}}>
        <OffthreadVideo src={staticFile(cfg.src)} style={{width: 1080, height: 1920}} />
      </AbsoluteFill>
      {split > 0.01 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: seam + 130, background: `linear-gradient(180deg, ${BG} 0, ${BG} ${Math.max(0, seam - 90)}px, rgba(21,22,29,0) ${seam + 130}px)`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: seam, backgroundImage: 'radial-gradient(rgba(255,255,255,0.13) 1.6px, rgba(255,255,255,0) 1.6px)', backgroundSize: '36px 36px', backgroundPosition: `${f * 0.25}px ${f * 0.12}px`, WebkitMaskImage: 'radial-gradient(ellipse 62% 58% at 50% 48%, #000 20%, rgba(0,0,0,0) 78%)', opacity: split}} />
          <div style={{position: 'absolute', left: 90 + Math.sin(f / 50) * 70, width: 900, top: seam - 440, height: 460, background: 'radial-gradient(closest-side, rgba(79,116,255,0.32), rgba(79,116,255,0))', opacity: split}} />
          <div style={{position: 'absolute', left: 420 + Math.cos(f / 64) * 160, width: 520, top: 40, height: 360, background: 'radial-gradient(closest-side, rgba(157,180,255,0.16), rgba(157,180,255,0))', opacity: split}} />
        </div>
      ) : null}
      {split < 0.5 ? <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.72), rgba(0,0,0,0) 36%)'}} /> : null}
      <div style={{position: 'absolute', inset: 0, opacity: split < 0.4 ? 1 : 0}}>{full(f)}</div>
      <div style={{position: 'absolute', inset: 0, opacity: split > 0.6 ? Math.min(1, (split - 0.6) * 4) : 0}}>{panel(f)}</div>
      {cfg.over ? cfg.over(f) : null}
      {cfg.plain ? <Plain f={f} y={split > 0.5 ? 1640 : cfg.subsY ?? 1400} list={plain} word={cfg.plain === 'word'} /> : <Subs f={f} y={split > 0.5 ? SEAM + 30 : cfg.subsY ?? 1340} list={list} hot={cfg.hot} />}
      {cfg.sfx.map(([n, at, v], i) => <Sequence key={i} from={at} durationInFrames={n === 's_alarm' ? 60 : 45} layout="none"><Audio src={staticFile(`sfx/${n}.wav`)} volume={v * 0.6} /></Sequence>)}
    </AbsoluteFill>
  );
};
