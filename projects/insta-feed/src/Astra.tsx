import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {FONT, Fonts, Sfx, Typing, clamp, ease} from './kit';

/* Launch film for a new model in Builblox, built on the structure of the reference launch film:
   title on gameplay, prompt, the AI answers, analysis, the map builds, assets, the game with live prompts, end line. */
export const ASTRA_DUR = 1410;
export const MODEL = 'GPT-6 Astra';
const B = '#3A63FF', B2 = '#7C9DFF', INK = '#0B0D12', BG = '#F1F1F3';
const ASK = 'Create New York City on Roblox';
/* gameplay shown from the drop on: swap these three for the New York footage */
/* set to true once public/img/ny_1..6.jpg hold real photos; set MAPCLIP to the real map's clip to replace the drawn city */
const PHOTOS = false;
const MAPCLIP = 'clips/ny_build.mp4';
const PLAY = {a: 'clips/ny_orbit.mp4', b: 'clips/ny_fly.mp4', c: 'clips/ny_park.mp4'};

const ci = (f: number, a: number[], b: number[]) => interpolate(f, a, b, {...clamp, easing: ease});
const li = (f: number, a: number[], b: number[]) => interpolate(f, a, b, clamp);
const sp = (f: number, at: number, d = 14, s = 190) => spring({frame: f - at, fps: 30, config: {damping: d, stiffness: s, mass: 0.8}});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Dots: React.FC<{dark?: boolean}> = ({dark}) => <AbsoluteFill style={{background: dark ? '#050608' : BG, backgroundImage: `radial-gradient(${dark ? 'rgba(124,157,255,.16)' : 'rgba(11,13,18,.10)'} 1.5px, transparent 1.5px)`, backgroundSize: '40px 40px'}} />;
const Bb: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => <Img src={staticFile('img/bb-app.png')} style={{width: size, height: size, borderRadius: size * 0.235, flexShrink: 0, ...style}} />;
const Oa: React.FC<{size: number; light?: boolean}> = ({size, light}) => <Img src={staticFile('img/openai.svg')} style={{width: size, height: size, filter: light ? 'invert(1)' : 'none', flexShrink: 0}} />;
const Star: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 1c.9 6.2 4.8 10.100 11 11-6.200.9-10.100 4.800-11 11-.9-6.200-4.800-10.100-11-11 6.200-.9 10.100-4.800 11-11z" fill={color} /></svg>;
/* text that writes itself: the newest words arrive tinted, then settle to ink */
const Stream: React.FC<{text: string; f: number; at: number; cps?: number; color?: string}> = ({text, f, at, cps = 1.5, color = INK}) => {
  const n = Math.max(0, Math.floor((f - at) * cps));
  return <>{Array.from(text).map((ch, i) => i < n ? <span key={i} style={{color: i > n - 12 ? B : color}}>{ch}</span> : null)}</>;
};
const Says: React.FC<{f: number; at: number; size?: number; children: React.ReactNode; spin?: boolean}> = ({f, at, size = 44, children, spin}) => (
  <div style={{display: 'flex', alignItems: 'flex-start', gap: size * 0.45, fontSize: size, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.3, color: INK, opacity: Math.min(1, sp(f, at) * 1.4)}}>
    <Bb size={size * 1.25} style={{transform: `rotate(${spin ? Math.sin(f / 5) * 8 : 0}deg)`}} /><div style={{paddingTop: size * 0.02}}>{children}</div>
  </div>
);

/* six New York reference cards, drawn */
const Nyc: React.FC<{k: number; w: number; h: number}> = ({k, w, h}) => {
  const win = (x: number, y: number, bw: number, bh: number, seed: number, on = '#FFD98A') => Array.from({length: Math.floor(bw / 9) * Math.floor(bh / 12)}).map((_, i) => { const c = Math.floor(bw / 9), cx = i % c, cy = Math.floor(i / c); return rnd(seed + i) > 0.45 ? <rect key={i} x={x + 3 + cx * 9} y={y + 5 + cy * 12} width={4} height={6} fill={on} opacity={0.5 + 0.5 * rnd(seed * 3 + i)} /> : null; });
  const sky = (id: string, a: string, b: string) => <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>;
  const art = [
    <g key="0">{sky('n0', '#2B3A8C', '#F6A56B')}<rect width={320} height={200} fill="url(#n0)" /><circle cx={236} cy={66} r={22} fill="#FFE2A8" opacity={0.9} />
      {[[10, 96, 34], [48, 70, 40], [92, 112, 30], [126, 40, 44], [174, 84, 36], [214, 104, 40], [258, 62, 38], [298, 100, 24]].map(([x, y, bw], i) => <g key={i}><rect x={x} y={y} width={bw} height={200 - y} fill={i % 2 ? '#141B3D' : '#1C2554'} />{win(x, y, bw, 200 - y, i * 31)}</g>)}
      <path d="M144 40l4-34 4 34z" fill="#141B3D" /></g>,
    <g key="1">{sky('n1', '#8FC3FF', '#E7F2FF')}<rect width={320} height={200} fill="url(#n1)" /><rect y={150} width={320} height={50} fill="#3D6FB8" />
      {[70, 230].map((x) => <g key={x}><rect x={x} y={40} width={34} height={130} fill="#8A6A50" /><rect x={x + 6} y={74} width={9} height={44} rx={4} fill="#CFE4FF" /><rect x={x + 19} y={74} width={9} height={44} rx={4} fill="#CFE4FF" /></g>)}
      <path d="M0 96Q87 20 87 44M87 44Q167 150 247 44M247 44Q247 20 320 96" stroke="#5B4636" strokeWidth={4} fill="none" />{Array.from({length: 22}).map((_, i) => <path key={i} d={`M${20 + i * 13} ${128}V${128 - 30 - 26 * Math.abs(Math.sin((i * 13 - 67) / 51))}`} stroke="#5B4636" strokeWidth={1.2} />)}
      <rect y={126} width={320} height={10} fill="#6E5644" /></g>,
    <g key="2"><rect width={320} height={200} fill="#2A2D36" /><rect y={0} width={320} height={64} fill="#3A3F4C" />{win(0, 0, 320, 60, 7, '#FFE9B0')}
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 66} y={128} width={36} height={6} fill="#E9E9E9" opacity={0.7} />)}
      {[[30, 84, 1], [170, 148, 0.82]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={0} y={14} width={124} height={30} rx={8} fill="#FFC928" /><path d="M24 14l14-20h48l14 20z" fill="#FFC928" /><path d="M32 12l9-13h19v13zM64 12V-1h19l9 13z" fill="#1F2430" /><rect x={50} y={-14} width={24} height={8} rx={2} fill="#fff" /><circle cx={28} cy={46} r={11} fill="#111" /><circle cx={96} cy={46} r={11} fill="#111" /><rect x={0} y={26} width={124} height={5} fill="#111" opacity={0.35} /></g>)}</g>,
    <g key="3"><rect width={320} height={200} fill="#6B7285" />{Array.from({length: 40}).map((_, i) => <rect key={i} x={(i % 10) * 32 + 3} y={Math.floor(i / 10) * 50 + 3} width={26} height={44} fill={i % 3 ? '#8B93A8' : '#A7AEC0'} />)}
      <rect x={64} y={28} width={192} height={144} rx={6} fill="#3FA35B" /><ellipse cx={196} cy={118} rx={36} ry={22} fill="#6FB6F2" />{Array.from({length: 46}).map((_, i) => <circle key={i} cx={74 + rnd(i) * 172} cy={38 + rnd(i + 50) * 124} r={5 + rnd(i + 9) * 4} fill={i % 2 ? '#2B7F43' : '#4DBB6C'} />)}
      <path d="M64 100Q130 70 256 96" stroke="#E7DBB5" strokeWidth={5} fill="none" /></g>,
    <g key="4"><rect width={320} height={200} fill="#0D0F1A" />{[[0, 20, 70], [76, 0, 60], [142, 30, 78], [226, 10, 94]].map(([x, y, bw], i) => <rect key={i} x={x} y={y} width={bw} height={200} fill="#191C2B" />)}
      {[[6, 34, 58, 40, '#FF3B6B'], [82, 14, 48, 62, '#3A63FF'], [148, 44, 66, 34, '#FFD028'], [232, 24, 82, 50, '#22D3A6'], [10, 92, 54, 30, '#8B5CFF'], [150, 92, 62, 44, '#FF7A29'], [236, 92, 76, 30, '#FF3B6B']].map(([x, y, bw, bh, c], i) => <g key={i}><rect x={x as number} y={y as number} width={bw as number} height={bh as number} rx={3} fill={c as string} /><rect x={(x as number) + 6} y={(y as number) + 8} width={(bw as number) * 0.6} height={5} fill="#fff" opacity={0.85} /><rect x={(x as number) + 6} y={(y as number) + 18} width={(bw as number) * 0.4} height={4} fill="#fff" opacity={0.6} /></g>)}
      <rect y={164} width={320} height={36} fill="#23263A" />{Array.from({length: 26}).map((_, i) => <rect key={i} x={6 + i * 12} y={150 + rnd(i) * 6} width={5} height={16} rx={2} fill="#0A0B12" />)}</g>,
    <g key="5"><rect width={320} height={200} fill="#1B1E27" /><rect y={150} width={320} height={50} fill="#2B2F3B" /><rect x={36} y={40} width={248} height={118} rx={16} fill="#C9CED8" /><rect x={36} y={40} width={248} height={30} rx={14} fill="#AEB4C0" />
      <rect x={56} y={78} width={86} height={50} rx={6} fill="#22303F" /><rect x={178} y={78} width={86} height={50} rx={6} fill="#22303F" /><rect x={148} y={72} width={24} height={86} fill="#9AA1AE" /><circle cx={160} cy={55} r={12} fill="#EE352E" /><text x={160} y={61} fontSize={16} fontWeight={700} fill="#fff" textAnchor="middle" fontFamily="Geist, sans-serif">1</text>
      <circle cx={70} cy={144} r={7} fill="#FFE9A8" /><circle cx={250} cy={144} r={7} fill="#FFE9A8" /><rect x={0} y={176} width={320} height={4} fill="#FFD028" /></g>,
  ][k];
  if (PHOTOS) return <Img src={staticFile(`img/ny_${k + 1}.jpg`)} style={{width: w, height: h, objectFit: 'cover', display: 'block'}} />;
  return <svg width={w} height={h} viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>{art}</svg>;
};
const NAMES = ['Skyline', 'Brooklyn Bridge', 'Yellow cabs', 'Central Park', 'Times Square', 'Subway'];

/* the prompt box; `glass` is the dark version laid over gameplay */
const Box: React.FC<{text: string; typed: number; w: number; press?: number; lit?: number; glass?: boolean; hint?: string}> = ({text, typed, w, press = 0, lit = 0, glass, hint = 'Describe your idea…'}) => {
  const s = w / 1000, t = text.slice(0, Math.max(0, Math.floor(typed)));
  return (
    <div style={{width: w, height: 250 * s, borderRadius: 44 * s, position: 'relative', background: glass ? 'rgba(14,16,24,.72)' : '#fff', border: glass ? `${2 * s}px solid rgba(255,255,255,.35)` : 'none', boxShadow: glass ? '0 30px 80px rgba(0,0,0,.5)' : `0 0 ${90 * s}px ${20 * s * (0.4 + lit)}px rgba(58,99,255,${0.16 + 0.3 * lit}), 0 ${20 * s}px ${50 * s}px rgba(11,13,18,.08)`, color: glass ? '#fff' : INK, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 44 * s, top: 40 * s, fontSize: 50 * s, fontWeight: 500, letterSpacing: '-0.02em', whiteSpace: 'nowrap', color: t ? undefined : '#A8ACB8'}}>{t || hint}{t && t.length < text.length ? <span style={{color: B, marginLeft: 2}}>▍</span> : null}</div>
      <div style={{position: 'absolute', left: 40 * s, bottom: 34 * s, display: 'flex', alignItems: 'center', gap: 20 * s}}>
        <div style={{width: 62 * s, height: 62 * s, borderRadius: 31 * s, background: glass ? 'rgba(255,255,255,.14)' : '#EEF1F8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 * s, color: glass ? '#fff' : '#5B6072'}}>+</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12 * s, height: 62 * s, padding: `0 ${22 * s}px`, borderRadius: 31 * s, fontSize: 30 * s, fontWeight: 600, background: `rgba(58,99,255,${0.12 + 0.5 * lit})`, boxShadow: `0 0 ${50 * s * lit}px rgba(58,99,255,.9)`, color: glass ? '#fff' : INK}}><Oa size={34 * s} light={glass} />{MODEL}</div>
      </div>
      <div style={{position: 'absolute', right: 34 * s, bottom: 32 * s, width: 76 * s, height: 76 * s, borderRadius: 38 * s, background: press > 0 ? B : glass ? '#fff' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.35 * press})`, boxShadow: `0 0 ${70 * s * press}px ${24 * s * press}px rgba(58,99,255,.85)`}}><Star size={40 * s} color={press > 0 ? '#fff' : glass ? INK : '#fff'} /></div>
    </div>
  );
};
/* sparkles thrown out by the send button */
const Burst: React.FC<{f: number; at: number; x: number; y: number; n?: number}> = ({f, at, x, y, n = 14}) => f < at || f > at + 26 ? null : (
  <>{Array.from({length: n}).map((_, i) => { const a = (i / n) * Math.PI * 2 + rnd(i), d = ci(f, [at, at + 22], [0, 180 + 260 * rnd(i + 3)]), o = li(f, [at, at + 6, at + 26], [0, 1, 0]); return <div key={i} style={{position: 'absolute', left: x + Math.cos(a) * d, top: y + Math.sin(a) * d, opacity: o, transform: `translate(-50%,-50%) rotate(${f * 6 + i * 40}deg) scale(${0.5 + rnd(i + 7)})`}}><Star size={46} color={i % 3 ? B2 : B} /></div>; })}</>
);
/* a block of square pixels that dissolves in or out */
const Pixels: React.FC<{p: number; color?: string; cell?: number}> = ({p, color = B, cell = 60}) => {
  if (p <= 0) return null;
  const cols = Math.ceil(1920 / cell), rows = Math.ceil(1080 / cell);
  return <AbsoluteFill>{Array.from({length: cols * rows}).map((_, i) => rnd(i) < p ? <div key={i} style={{position: 'absolute', left: (i % cols) * cell, top: Math.floor(i / cols) * cell, width: cell, height: cell, background: i % 5 === 0 ? B2 : i % 7 === 0 ? '#fff' : color, opacity: 0.55 + 0.45 * rnd(i + 11)}} /> : null)}</AbsoluteFill>;
};

/* 1 · title (0-116): a clean lockup on a soft light background, Builblox × GPT-6 Astra, with blue cubes drifting through */
const Cube: React.FC<{size: number}> = ({size}) => <svg width={size} height={size * 1.12} viewBox="0 0 100 112"><polygon points="50,2 98,28 50,54 2,28" fill="#A9BCFF" /><polygon points="2,28 50,54 50,110 2,84" fill="#3A63FF" /><polygon points="98,28 50,54 50,110 98,84" fill="#2443C9" /></svg>;
const CUBES: [number, number, number, number, number][] = [[250, 230, 120, 0, 1], [1610, 190, 90, 3, 2], [1480, 800, 190, 9, 3], [330, 830, 70, 2, 4], [960, 120, 54, 5, 5], [1790, 560, 60, 0, 6], [120, 560, 230, 14, 7], [1120, 930, 80, 4, 8], [700, 250, 44, 0, 9]];
const Blur: React.FC<{f: number; at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({f, at, children, style}) => { const p = ci(f, [at, at + 16], [0, 1]); return <div style={{opacity: p, filter: `blur(${(1 - p) * 18}px)`, transform: `translateY(${(1 - p) * 14}px)`, ...style}}>{children}</div>; };
const Title: React.FC<{f: number}> = ({f}) => {
  const out = ci(f, [98, 116], [0, 1]), drift = li(f, [0, 116], [0, 1]);
  return (
    <AbsoluteFill style={{background: '#FAFAF8', fontFamily: FONT, color: INK, overflow: 'hidden'}}>
      {[[300 + 260 * drift, 180, 900, 'rgba(58,99,255,.42)'], [1650 - 300 * drift, 900 - 120 * drift, 1000, 'rgba(124,157,255,.5)'], [1500, 80 + 100 * drift, 700, 'rgba(160,120,255,.26)'], [200, 1000 - 160 * drift, 760, 'rgba(90,200,255,.3)']].map(([x, y, d, c], i) => <div key={i} style={{position: 'absolute', left: (x as number) - (d as number) / 2, top: (y as number) - (d as number) / 2, width: d as number, height: d as number, borderRadius: '50%', background: `radial-gradient(closest-side, ${c}, transparent)`, opacity: li(f, [0, 14], [0, 1])}} />)}
      <AbsoluteFill style={{transform: `scale(${1 + 0.05 * drift + 1.6 * out})`, filter: `blur(${out * 22}px)`, opacity: 1 - li(f, [106, 116], [0, 1])}}>
        {CUBES.map(([x, y, size, blur, k], i) => { const p = spring({frame: f - i * 2, fps: 30, config: {damping: 18, stiffness: 60, mass: 1}}), dx = x < 960 ? -1 : 1; return (
          <div key={i} style={{position: 'absolute', left: x - size / 2 + dx * (1 - p) * 700 + Math.sin(f / 26 + k) * 26 + (k % 3 === 0 ? -dx * drift * 120 : 0), top: y - size / 2 + Math.cos(f / 22 + k * 2) * 22 - drift * 30 * (k % 2 ? 1 : -1), filter: `blur(${blur}px)`, transform: `rotate(${Math.sin(f / 30 + k) * 14 + k * 20}deg)`, opacity: Math.min(1, p * 1.4) * (blur > 8 ? 0.85 : 1)}}><Cube size={size} /></div>
        ); })}
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{display: 'flex', alignItems: 'flex-start', gap: 44}}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
              <Blur f={f} at={12} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 132, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1}}><Bb size={124} />Builblox</Blur>
              <Blur f={f} at={26} style={{fontSize: 50, fontWeight: 700, letterSpacing: '0.04em', marginTop: 2}}>STUDIO</Blur>
            </div>
            <Blur f={f} at={38} style={{fontSize: 96, fontWeight: 300, lineHeight: '132px', color: '#6B7080'}}>×</Blur>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
              <Blur f={f} at={46} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 132, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1}}><Oa size={116} />GPT-6</Blur>
              <Blur f={f} at={60} style={{fontSize: 50, fontWeight: 700, letterSpacing: '0.16em', marginTop: 2, color: B}}>ASTRA</Blur>
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{background: BG, opacity: li(f, [104, 116], [0, 1])}} />
    </AbsoluteFill>
  );
};
/* 2 · the prompt (116-305) */
const Ask: React.FC<{f: number}> = ({f}) => {
  const z = ci(f, [138, 168], [0, 1]), pan = ci(f, [262, 282], [0, 1]);
  const scale = 0.62 + 0.98 * z, typed = (f - 176) * 0.5, press = ci(f, [284, 288, 300], [0, 1, 0.6]);
  return (
    <AbsoluteFill style={{fontFamily: FONT}}><Dots />
      <AbsoluteFill style={{transform: `scale(${scale}) translate(${-20 * pan}px, ${-15 * z}px)`, filter: `blur(${Math.sin(Math.PI * li(f, [138, 168], [0, 1])) * 10}px)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, opacity: 1 - z}}><Bb size={110} style={{transform: `scale(${sp(f, 118, 11, 220)})`}} /><div style={{fontSize: 30, fontWeight: 600, letterSpacing: '0.14em', color: '#5B6072'}}>BUILBLOX</div></div>
        <div style={{position: 'absolute', left: 460, top: 430, opacity: Math.min(1, sp(f, 124) * 1.3), transform: `translateY(${(1 - sp(f, 124)) * 40}px)`}}><Box text={ASK} typed={typed} w={1000} press={press} lit={ci(f, [226, 240, 262], [0, 1, 0.35])} /></div>
      </AbsoluteFill>
      <Burst f={f} at={286} x={1613} y={628} />
      <AbsoluteFill style={{background: '#fff', opacity: li(f, [296, 305], [0, 1])}} />
    </AbsoluteFill>
  );
};
/* 3 · the answer and the reference grid (305-523) */
const GRID: [number, number, number, number][] = [[0, 0, 300, 250], [316, 0, 380, 118], [316, 132, 180, 118], [512, 132, 184, 118], [712, 0, 320, 118], [712, 132, 320, 118]];
const Answer: React.FC<{f: number}> = ({f}) => {
  const big = 1 - ci(f, [330, 352], [0, 1]), up = ci(f, [392, 414], [0, 1]);
  return (
    <AbsoluteFill style={{fontFamily: FONT}}><Dots />
      <div style={{position: 'absolute', left: 186 + 60 * big, top: 440 - 270 * up - 40 * big, transform: `scale(${1 + 0.9 * big})`, transformOrigin: '0 50%', width: 1500}}>
        <Says f={f} at={306} size={58} spin={f < 400}><Stream text="Yes, I can build that!" f={f} at={310} cps={1.2} /><br /><Stream text="What should your New York include?" f={f} at={346} cps={1.4} /></Says>
      </div>
      <div style={{position: 'absolute', left: 186, top: 410, width: 1032, height: 250, transform: 'scale(1.5)', transformOrigin: '0 0'}}>
        {GRID.map(([x, y, w, h], i) => { const at = 404 + i * 5, p = sp(f, at, 15, 210), pick = f >= 468 + i * 4; return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, overflow: 'hidden', opacity: Math.min(1, p * 1.5), transform: `scale(${0.8 + 0.2 * p})`, boxShadow: pick ? `0 0 0 5px ${B}, 0 0 40px rgba(58,99,255,.8)` : '0 10px 30px rgba(11,13,18,.18)'}}>
            <Nyc k={i} w={w} h={h} />
            <div style={{position: 'absolute', left: 14, bottom: 10, fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em', textShadow: '0 2px 10px rgba(0,0,0,.8)'}}>{NAMES[i]}</div>
          </div>
        ); })}
      </div>
    </AbsoluteFill>
  );
};
/* 4 · the analysis (523-740) */
const TASKS = ['Mapping the Manhattan street grid', 'Measuring avenues, streets and blocks', 'Placing the landmarks and the skyline', 'Routing yellow cabs and traffic lights', 'Scaling every building to Roblox studs', 'Laying out Central Park and the bridges', 'Adding subway entrances and shops', 'Lighting the city for day and night'];
const Analysis: React.FC<{f: number}> = ({f}) => {
  const n = Math.round(ci(f, [530, 640], [1120, 39564])), k = Math.min(5, Math.floor((f - 548) / 15)), list = f >= 640;
  return (
    <AbsoluteFill style={{fontFamily: FONT}}><Dots />
      <div style={{position: 'absolute', left: 250, top: 150 - 70 * ci(f, [636, 652], [0, 1]), width: 1200, transform: 'scale(1.4)', transformOrigin: '0 0'}}>
        <Says f={f} at={524} spin>Starting analysis of <b style={{fontVariantNumeric: 'tabular-nums'}}>{n.toLocaleString('en-US')}</b> New York references</Says>
        {!list && k >= 0 ? (
          <div key={k} style={{marginTop: 40, marginLeft: 76, width: 620, height: 388, borderRadius: 22, overflow: 'hidden', position: 'relative', boxShadow: '0 20px 50px rgba(11,13,18,.2)', transform: `scale(${0.94 + 0.06 * sp(f, 548 + k * 15, 14, 240)})`}}>
            <Nyc k={k} w={620} h={388} />
            <div style={{position: 'absolute', left: 0, right: 0, top: `${((f - 548) % 15) / 15 * 100}%`, height: 8, background: B2, boxShadow: `0 0 30px 12px rgba(58,99,255,.9)`}} />
            <div style={{position: 'absolute', left: 18, top: 14, fontSize: 26, fontWeight: 700, color: '#fff', textShadow: '0 2px 10px rgba(0,0,0,.8)'}}>{NAMES[k]}</div>
          </div>
        ) : null}
        {list ? (
          <div style={{marginTop: 30, marginLeft: 76}}>
            <div style={{width: 300, height: 120, borderRadius: 16, overflow: 'hidden', position: 'relative'}}><Nyc k={0} w={300} h={120} /><div style={{position: 'absolute', left: 0, right: 0, top: `${(f % 14) / 14 * 100}%`, height: 6, background: B2, boxShadow: '0 0 24px 10px rgba(58,99,255,.9)'}} /></div>
            <div style={{marginTop: 18, fontSize: 33, fontWeight: 500, lineHeight: 1.45, color: INK, letterSpacing: '-0.015em'}}>{TASKS.map((t, i) => f >= 644 + i * 9 ? <div key={i}>•&nbsp;&nbsp;<Stream text={t} f={f} at={644 + i * 9} cps={3.2} /></div> : null)}</div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* 5 · the map builds: an isometric Manhattan, clay first, then colour (740-1000) */
const NX = 11, NY = 7, U = 74;
const iso = (x: number, y: number, z: number): [number, number] => [960 + (x - y) * U * 0.866 - (NX - NY) * U * 0.433, 470 + (x + y) * U * 0.5 - z * U - (NX + NY) * U * 0.1];
const pts = (p: [number, number][]) => p.map((q) => q.join(',')).join(' ');
const FACES = ['#C9B8A0', '#8FA3C9', '#D8D2C4', '#A6B4CC', '#E0C9A8', '#9AA6B8', '#C7CBD6'];
const shade = (hex: string, k: number) => { const v = parseInt(hex.slice(1), 16), r = Math.round(((v >> 16) & 255) * k), g = Math.round(((v >> 8) & 255) * k), b = Math.round((v & 255) * k); return `rgb(${r},${g},${b})`; };
const mix = (a: string, b: string, t: number) => { const p = (h: string) => { const v = parseInt(h.slice(1), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }, x = p(a), y = p(b); return '#' + x.map((c, i) => Math.round(c + (y[i] - c) * t).toString(16).padStart(2, '0')).join(''); };
const City: React.FC<{f: number; a: number}> = ({f, a}) => {
  const col = a + 45, cells: React.ReactNode[] = [];
  for (let s = 0; s <= NX + NY - 2; s++) for (let x = 0; x < NX; x++) {
    const y = s - x; if (y < 0 || y >= NY) continue;
    const i = x * 31 + y * 17, park = x >= 5 && x <= 8 && y >= 2 && y <= 4, d = Math.hypot(x - 4, y - 3);
    const tall = park ? 0.06 : (x === 3 && y === 3 ? 5.4 : x === 2 && y === 4 ? 4.2 : 0.7 + rnd(i) * 2.2 + Math.max(0, 2.4 - d * 0.6) * rnd(i + 5) * 1.6);
    const rise = spring({frame: f - a - d * 5 - rnd(i + 2) * 8, fps: 30, config: {damping: 13, stiffness: 120, mass: 0.9}}), h = tall * rise;
    const t = ci(f, [col + (x + y) * 2.5, col + (x + y) * 2.5 + 16], [0, 1]), base = mix('#B9B3AB', park ? '#3FA35B' : FACES[Math.floor(rnd(i + 9) * FACES.length)], t);
    const g = 0.14, x0 = x + g, x1 = x + 1 - g, y0 = y + g, y1 = y + 1 - g;
    const top = [iso(x0, y0, h), iso(x1, y0, h), iso(x1, y1, h), iso(x0, y1, h)], left = [iso(x0, y1, h), iso(x1, y1, h), iso(x1, y1, 0), iso(x0, y1, 0)], right = [iso(x1, y0, h), iso(x1, y1, h), iso(x1, y1, 0), iso(x1, y0, 0)];
    const wins: React.ReactNode[] = [];
    if (!park && t > 0.3) { const rowsN = Math.floor(h * 3); for (let r = 0; r < rowsN; r++) for (let c = 0; c < 3; c++) if (rnd(i + r * 7 + c) > 0.3) { const zz = 0.2 + r / 3, u0 = x0 + 0.1 + c * 0.22; if (zz + 0.18 < h) wins.push(<polygon key={`${r}-${c}`} points={pts([iso(u0, y1, zz + 0.18), iso(u0 + 0.13, y1, zz + 0.18), iso(u0 + 0.13, y1, zz), iso(u0, y1, zz)])} fill="#FFE7A6" opacity={(t - 0.3) * 1.2 * (0.5 + 0.5 * rnd(i + r + c * 3))} />); } }
    cells.push(<g key={`${x}-${y}`}><polygon points={pts(left)} fill={shade(base, 0.72)} /><polygon points={pts(right)} fill={shade(base, 0.52)} /><polygon points={pts(top)} fill={base} />{wins}
      {park && t > 0.5 ? Array.from({length: 4}).map((_, q) => { const [px, py] = iso(x + 0.2 + rnd(i + q) * 0.6, y + 0.2 + rnd(i + q + 4) * 0.6, 0.1); return <circle key={q} cx={px} cy={py - 8} r={11} fill={q % 2 ? '#2B7F43' : '#58C777'} opacity={(t - 0.5) * 2} />; }) : null}
      {x === 3 && y === 3 && rise > 0.9 ? <path d={`M${iso(x + 0.5, y + 0.5, h)[0]} ${iso(x + 0.5, y + 0.5, h)[1]}v${-70 * ci(f, [a + 50, a + 66], [0, 1])}`} stroke={shade(base, 0.6)} strokeWidth={7} strokeLinecap="round" /> : null}</g>);
  }
  const slab = [iso(-0.5, -0.5, 0), iso(NX + 0.5, -0.5, 0), iso(NX + 0.5, NY + 0.5, 0), iso(-0.5, NY + 0.5, 0)], tg = ci(f, [col, col + 40], [0, 1]);
  const cabs = f < col + 30 ? [] : Array.from({length: 9}).map((_, q) => { const row = q % 2 === 0, lane = 1 + Math.floor(rnd(q + 40) * (row ? NY - 1 : NX - 1)), t = ((f - col) * (0.022 + 0.012 * rnd(q)) + rnd(q + 3)) % 1, [cx, cy] = row ? iso(t * NX, lane, 0.04) : iso(lane, t * NY, 0.04); return <rect key={q} x={cx - 8} y={cy - 5} width={16} height={9} rx={3} fill="#FFC928" opacity={li(f, [col + 30, col + 44], [0, 1])} />; });
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, transform: `scale(${0.96 + 0.1 * li(f, [a, a + 180], [0, 1])}) translateY(40px)`}}>
      <polygon points={pts(slab)} fill={mix('#8E8A84', '#2C303B', tg)} /><polygon points={pts([slab[3], slab[2], [slab[2][0], slab[2][1] + 22], [slab[3][0], slab[3][1] + 22]])} fill={mix('#6E6B66', '#1C1F27', tg)} /><polygon points={pts([slab[1], slab[2], [slab[2][0], slab[2][1] + 22], [slab[1][0], slab[1][1] + 22]])} fill={mix('#5A5753', '#14161C', tg)} />
      {cells}{cabs}
    </svg>
  );
};
const MapBuild: React.FC<{f: number}> = ({f}) => {
  const shrink = ci(f, [786, 813], [0, 1]), ring = f >= 813 && f < 858, city = f >= 852;
  const sea = ci(f, [900, 950], [0, 1]), done = f >= 958;
  return (
    <AbsoluteFill style={{fontFamily: FONT, background: '#050608'}}>
      {f < 820 ? <AbsoluteFill style={{transform: `scale(${1 - 0.86 * shrink})`, borderRadius: 60 * shrink, overflow: 'hidden', opacity: 1 - li(f, [812, 820], [0, 1])}}><Dots />
        <div style={{position: 'absolute', left: 230, top: 430, width: 1500}}><Says f={f} at={742} size={58}><Stream text="Here is your map of Manhattan: every avenue," f={f} at={744} cps={1.7} /><br /><Stream text="every block and every landmark." f={f} at={770} cps={1.7} /></Says></div>
      </AbsoluteFill> : null}
      {ring ? <AbsoluteFill>
        <Dots dark />
        {Array.from({length: 150}).map((_, i) => { const a = rnd(i) * Math.PI * 2, r = 190 + rnd(i + 20) * 170 + 26 * Math.sin(f / 4 + i), o = li(f, [813 + rnd(i + 5) * 14, 826 + rnd(i + 5) * 14, 850, 858], [0, 1, 1, 0]), s = 20 + rnd(i + 8) * 46; return <div key={i} style={{position: 'absolute', left: 960 + Math.cos(a + f / 40) * r - s / 2, top: 540 + Math.sin(a + f / 40) * r - s / 2, width: s, height: s, background: i % 4 ? B : B2, opacity: o * (0.4 + 0.6 * rnd(i + 2)), boxShadow: '0 0 30px rgba(58,99,255,.9)'}} />; })}
        <div style={{position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) scale(${sp(f, 816, 9, 220) * (1 + 0.1 * Math.sin(f / 2))}) rotate(${f * 3}deg)`, width: 130, height: 130, borderRadius: 65, background: B, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 120px 40px rgba(58,99,255,.9)'}}><Star size={78} /></div>
      </AbsoluteFill> : null}
      {city ? <AbsoluteFill style={{background: `linear-gradient(180deg, ${mix('#2A2B30', '#0E2B5C', sea)}, ${mix('#1B1C20', '#2F6FD0', sea)})`, opacity: li(f, [852, 862], [0, 1])}}>
        {MAPCLIP ? <Sequence from={852} layout="none"><OffthreadVideo muted src={staticFile(MAPCLIP)} style={{width: 1920, height: 1080, objectFit: 'cover'}} /></Sequence> : <City f={f} a={858} />}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center'}}>
          <div style={{height: 70, padding: '0 34px', borderRadius: 35, background: done ? B : 'rgba(10,12,18,.7)', border: '2px solid rgba(255,255,255,.35)', color: '#fff', fontSize: 30, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 16, opacity: sp(f, 884), transform: `scale(${done ? 0.9 + 0.1 * sp(f, 958, 9, 240) : 1})`, boxShadow: done ? '0 0 60px rgba(58,99,255,.9)' : 'none'}}>
            {done ? 'Done!' : <><div style={{width: 28, height: 28, borderRadius: 14, border: '4px solid rgba(255,255,255,.3)', borderTopColor: '#fff', transform: `rotate(${f * 14}deg)`}} />Builblox Engine engaged…</>}
          </div>
        </div>
      </AbsoluteFill> : null}
    </AbsoluteFill>
  );
};
/* 6 · where to build: phone, tablet or computer (975-1045) */
const Cursor: React.FC<{x: number; y: number; down: number}> = ({x, y, down}) => <svg width={64} height={64} viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, transform: `scale(${1 - 0.22 * down})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.35))'}}><path d="M4 2l15 8.500-6.400 1.900L10 19z" fill={INK} stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" /></svg>;
const DEVS = ['Phone', 'Tablet', 'Computer'];
const Devices: React.FC<{f: number}> = ({f}) => {
  const t = ci(f, [1008, 1030], [0, 1]), down = li(f, [1031, 1034, 1038], [0, 1, 0]), picked = f >= 1034, zoom = ci(f, [1037, 1045], [0, 1]);
  return (
    <AbsoluteFill style={{fontFamily: FONT}}><Dots />
      <AbsoluteFill style={{transform: `scale(${1 + 2.2 * zoom})`, transformOrigin: '1425px 590px'}}>
        <div style={{position: 'absolute', left: 285, top: 190, width: 1400}}><Says f={f} at={976} size={58} spin><Stream text="Where do you want to build it?" f={f} at={978} cps={2.6} /></Says></div>
        {DEVS.map((d, i) => { const p = sp(f, 990 + i * 5, 13, 200), on = picked && i === 2; return (
          <div key={d} style={{position: 'absolute', left: 285 + i * 465, top: 400, width: 420, height: 380, borderRadius: 34, background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, opacity: Math.min(1, p * 1.5) * (picked && i !== 2 ? 0.45 : 1), transform: `translateY(${(1 - p) * 70}px) scale(${on ? 1.05 : 1})`, boxShadow: on ? `0 0 0 6px ${B}, 0 0 70px rgba(58,99,255,.7)` : '0 18px 50px rgba(11,13,18,.12)'}}>
            <div style={{height: 200, display: 'flex', alignItems: 'flex-end'}}>
              {i === 0 ? <div style={{width: 96, height: 190, borderRadius: 22, border: `9px solid ${INK}`, background: on ? B : '#EEF1F8'}} /> : i === 1 ? <div style={{width: 160, height: 200, borderRadius: 22, border: `9px solid ${INK}`, background: '#EEF1F8'}} /> : <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><div style={{width: 250, height: 160, borderRadius: '16px 16px 0 0', border: `9px solid ${INK}`, borderBottom: 'none', background: on ? B : '#EEF1F8', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on ? <Star size={56} /> : null}</div><div style={{width: 320, height: 16, borderRadius: '0 0 14px 14px', background: INK}} /></div>}
            </div>
            <div style={{fontSize: 44, fontWeight: 600, letterSpacing: '-0.02em', color: INK}}>{d}</div>
          </div>
        ); })}
        <Cursor x={1700 - 250 * t} y={980 - 370 * t} down={down} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: li(f, [1040, 1045], [0, 1])}} />
    </AbsoluteFill>
  );
};
/* the online studio that opens on the computer: a browser window, the explorer and the game in the viewport */
const TREE = ['Workspace', 'Manhattan', 'Times Square', 'Central Park', 'Brooklyn Bridge', 'Yellow Cabs', 'Police', 'Lighting', 'Players', 'ServerScripts'];
const Studio: React.FC<{f: number; at: number; src: string}> = ({f, at, src}) => {
  const p = spring({frame: f - at, fps: 30, config: {damping: 16, stiffness: 130, mass: 0.9}});
  return (
    <AbsoluteFill style={{background: '#E7EAF1', fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 70, top: 50, width: 1780, height: 980, borderRadius: 26, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 120px rgba(11,13,18,.28)', transform: `scale(${0.72 + 0.28 * p})`, opacity: Math.min(1, p * 1.6)}}>
        <div style={{height: 64, background: '#F3F4F7', display: 'flex', alignItems: 'center', padding: '0 22px', gap: 10, borderBottom: '1px solid #E2E5EC'}}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}
          <div style={{marginLeft: 26, flex: 1, maxWidth: 760, height: 40, borderRadius: 20, background: '#fff', border: '1px solid #E2E5EC', display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px', fontSize: 22, fontWeight: 500, color: INK}}><Bb size={24} />builblox.com<span style={{color: '#8A90A0'}}>/studio</span></div>
          <div style={{flex: 1}} />
          <div style={{height: 42, padding: '0 22px', borderRadius: 21, background: B, color: '#fff', fontSize: 21, fontWeight: 600, display: 'flex', alignItems: 'center'}}>Publish to Roblox</div>
        </div>
        <div style={{height: 60, display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px', borderBottom: '1px solid #E2E5EC', fontSize: 21, fontWeight: 600, color: INK}}>
          <span style={{fontWeight: 700, marginRight: 14}}>Online Studio</span>
          {['Select', 'Move', 'Scale', 'Rotate'].map((t, i) => <div key={t} style={{height: 38, padding: '0 16px', borderRadius: 10, background: i === 0 ? 'rgba(58,99,255,.14)' : '#F3F4F7', color: i === 0 ? B : '#4A5060', display: 'flex', alignItems: 'center'}}>{t}</div>)}
          <div style={{flex: 1}} />
          <div style={{height: 38, padding: '0 18px', borderRadius: 10, background: '#16A34A', color: '#fff', display: 'flex', alignItems: 'center', gap: 8}}>▶ Play</div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 125, width: 330, bottom: 0, borderRight: '1px solid #E2E5EC', padding: '18px 16px', fontSize: 22, color: INK}}>
          <div style={{fontSize: 17, fontWeight: 700, letterSpacing: '0.1em', color: '#8A90A0', marginBottom: 12}}>EXPLORER</div>
          {TREE.map((t, i) => { const q = sp(f, at + 8 + i * 3, 16, 220); return <div key={t} style={{height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', gap: 12, padding: `0 12px 0 ${i === 0 || i > 6 ? 12 : 34}px`, background: i === 1 ? 'rgba(58,99,255,.13)' : 'transparent', fontWeight: i === 1 ? 600 : 500, opacity: q, transform: `translateX(${(1 - q) * -24}px)`}}><div style={{width: 18, height: 18, borderRadius: 5, background: i === 0 || i > 6 ? '#8A90A0' : i % 2 ? B : '#F5A524'}} />{t}</div>; })}
        </div>
        <div style={{position: 'absolute', left: 331, top: 125, right: 0, bottom: 0, background: '#000', overflow: 'hidden'}}>
          <Sequence from={at} layout="none"><OffthreadVideo muted src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>
          <div style={{position: 'absolute', left: 20, top: 16, height: 40, padding: '0 16px', borderRadius: 20, background: 'rgba(10,12,18,.65)', color: '#fff', fontSize: 20, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10}}><div style={{width: 10, height: 10, borderRadius: 5, background: '#22C55E'}} />New York · live preview</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
/* 7 · the game, changed live by short prompts (1045-1277) */
const SHOTS: [number, number, string][] = [[1045, 1117, PLAY.a], [1117, 1190, PLAY.b], [1190, 1277, PLAY.c]];
const ADDS: [number, number, string][] = [[1072, 1112, 'Add the Brooklyn Bridge'], [1146, 1186, 'Add Central Park']];
const Play: React.FC<{f: number}> = ({f}) => {
  const shot = SHOTS.find(([a, b]) => f >= a && f < b)!, add = ADDS.find(([a, b]) => f >= a && f < b + 6);
  const whip = Math.max(...SHOTS.map(([a]) => f >= a ? li(f, [a, a + 9], [1, 0]) : 0));
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: FONT}}>
      {shot[0] === 1045 ? <Studio f={f} at={1045} src={shot[2]} /> : <Sequence key={shot[0]} from={shot[0]} layout="none"><OffthreadVideo muted src={staticFile(shot[2])} style={{width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${1.04 + 0.5 * whip})`, filter: `blur(${whip * 26}px) saturate(1.15)`}} /></Sequence>}
      {add ? (() => { const [a, b, text] = add, p = sp(f, a, 14, 200), press = ci(f, [b - 4, b, b + 6], [0, 1, 0.5]); return (
        <div style={{position: 'absolute', left: 1040, top: 640, opacity: Math.min(1, p * 1.4) * (1 - li(f, [b + 2, b + 6], [0, 1])), transform: `translateY(${(1 - p) * 50}px) scale(${1 + 0.05 * press})`}}>
          <Box glass text={text} typed={(f - a - 6) * 0.8} w={720} press={press} lit={press} />
          <div style={{position: 'absolute', inset: -10, borderRadius: 40, opacity: press, overflow: 'hidden', pointerEvents: 'none'}}>{Array.from({length: 40}).map((_, i) => <div key={i} style={{position: 'absolute', right: rnd(i) * 300, top: rnd(i + 9) * 190, width: 26, height: 26, background: i % 3 ? B : B2, opacity: rnd(i + f) > 0.4 ? 0.9 : 0}} />)}</div>
        </div>
      ); })() : null}
      <AbsoluteFill style={{background: '#fff', opacity: Math.max(...SHOTS.map(([a]) => li(f, [a - 1, a, a + 5], [0, a === 1045 ? 1 : 0.7, 0])))}} />
      <div style={{position: 'absolute', left: 60, top: 50, display: shot[0] === 1045 ? 'none' : 'flex', alignItems: 'center', gap: 14, color: '#fff', fontSize: 30, fontWeight: 600, textShadow: '0 2px 14px rgba(0,0,0,.8)'}}><Bb size={52} />Builblox · {MODEL}</div>
    </AbsoluteFill>
  );
};
/* 8 · the end line, then the address (1277-1410) */
const End: React.FC<{f: number}> = ({f}) => f < 1360 ? (
  <AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: '#fff'}}>
    <div style={{fontSize: 46, fontWeight: 500, letterSpacing: '0.16em', opacity: li(f, [1282, 1296], [0, 1]), transform: `scale(${1 + 0.03 * li(f, [1277, 1360], [0, 1])})`}}>{MODEL.toUpperCase()} · NOW AVAILABLE ON BUILBLOX</div>
  </AbsoluteFill>
) : (
  <AbsoluteFill style={{background: B, alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: '#fff'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 72, fontWeight: 600, letterSpacing: '0.14em'}}>BUILBLOX.COM</div>
  </AbsoluteFill>
);

export const Astra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: FONT}}>
      <Fonts />
      {f < 116 ? <Title f={f} /> : f < 305 ? <Ask f={f} /> : f < 523 ? <Answer f={f} /> : f < 740 ? <Analysis f={f} /> : f < 975 ? <MapBuild f={f} /> : f < 1045 ? <Devices f={f} /> : f < 1277 ? <Play f={f} /> : <End f={f} />}
      <Audio src={staticFile('sfx/bed_astra.wav')} volume={(t) => 0.55 * interpolate(t, [0, 8, ASTRA_DUR - 40, ASTRA_DUR - 2], [0, 1, 1, 0], clamp)} />
      <Typing from={176} to={238} vol={0.4} /><Sfx at={285} name="enter" vol={0.5} /><Sfx at={286} name="s_chime" vol={0.4} />
      <Sfx at={404} name="s_swish1" vol={0.25} /><Sfx at={468} name="s_pop" vol={0.3} /><Sfx at={548} name="s_tap" vol={0.3} /><Sfx at={640} name="s_swish2" vol={0.25} />
      <Sfx at={813} name="s_thump" vol={0.5} /><Sfx at={858} name="s_swish3" vol={0.35} /><Sfx at={958} name="s_chime" vol={0.45} /><Sfx at={990} name="s_pop" vol={0.3} /><Sfx at={1034} name="s_tap" vol={0.5} /><Sfx at={1045} name="s_swish1" vol={0.35} />
      <Sfx at={1110} name="s_tap" vol={0.45} /><Sfx at={1184} name="s_tap" vol={0.45} /><Sfx at={1277} name="s_thump" vol={0.5} />
    </AbsoluteFill>
  );
};
