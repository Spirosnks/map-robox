import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {FONT, Fonts, Sfx, Typing, clamp, ease} from './kit';

/* Launch film for a new model in Builblox, built on the structure of the reference launch film:
   title on gameplay, prompt, the AI answers, analysis, the map builds, assets, the game with live prompts, end line. */
export const ASTRA_DUR = 1410;
export const MODEL = 'ChatGPT 6.3 Astra';
const WIDE = 'Archivo, Geist, sans-serif';
const B = '#3A63FF', B2 = '#7C9DFF', INK = '#0B0D12', BG = '#F1F1F3';
const ASK = 'Create New York City on Roblox';
const ASKL = 'Create New York City on Roblox: every avenue, every block and every landmark of Manhattan.';
/* gameplay shown from the drop on: swap these three for the New York footage */
/* set to true once public/img/ny_1..6.jpg hold real photos; set MAPCLIP to the real map's clip to replace the drawn city */
const PHOTOS = true;
const MAPCLIP = 'clips/ny_build.mp4';
const PLAY = {a: 'clips/ny_studio.mp4', b: 'clips/ny_sky.mp4', c: 'clips/ny_end.mp4'};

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
const NAMES = PHOTOS ? ['Times Square', 'Manhattan skyline', 'Brooklyn Bridge', 'Central Park', 'Empire State', 'Lower Manhattan'] : ['Skyline', 'Brooklyn Bridge', 'Yellow cabs', 'Central Park', 'Times Square', 'Subway'];
const CREDIT = 'Photos: Wikimedia Commons · N. Salmeron, J. Hałun (CC BY 4.0) · A. Vågen, D. R. Logan, D. Rabich, King of Hearts (CC BY-SA 4.0)';
const Credit: React.FC = () => PHOTOS ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontSize: 17, color: '#9A9FAD', fontFamily: FONT}}>{CREDIT}</div> : null;

/* the Builblox prompt box, drawn after the real one: text, then a row with attach, the model chip, mic and send */
const Ico: React.FC<{d: string; size: number; color: string; w?: number}> = ({d, size, color, w = 2}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const CLIP = 'M21.4 11.100l-9.200 9.200a6 6 0 0 1-8.500-8.500l8.600-8.600a4 4 0 1 1 5.700 5.600l-8.600 8.600a2 2 0 0 1-2.800-2.800l8.500-8.500';
const CHEV = 'M6 9l6 6 6-6', UP = 'M12 19V5M5 12l7-7 7 7', MIC = 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3', TICK = 'M5 12.500l4.500 4.500L19 7.500';
type Mdl = {name: string; hint: string; icon: 'bb' | 'oa' | 'an' | 'ge'; badge?: string};
const MODELS: Mdl[] = [
  {name: 'Builblox AI', hint: 'Our in-house engine, the most powerful', icon: 'bb', badge: 'Recommended'},
  {name: 'Claude Opus 5.5', hint: "Anthropic's very latest model", icon: 'an', badge: 'New'},
  {name: MODEL, hint: "OpenAI's newest, very long context", icon: 'oa', badge: 'New'},
  {name: 'Gemini', hint: 'Quick and versatile, very good at code', icon: 'ge'},
  {name: 'ChatGPT', hint: 'Fast and precise, great for back-to-back requests', icon: 'oa'},
];
const MIcon: React.FC<{k: Mdl['icon']; size: number; light?: boolean}> = ({k, size, light}) => k === 'bb' ? <Bb size={size} /> : k === 'oa' ? <Oa size={size} light={light} /> : k === 'an'
  ? <svg width={size} height={size} viewBox="0 0 24 24">{[0, 30, 60, 90, 120, 150].map((a) => <rect key={a} x={11} y={2} width={2} height={20} rx={1} fill="#D97757" transform={`rotate(${a} 12 12)`} />)}</svg>
  : <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 1c.9 6.200 4.800 10.100 11 11-6.200.9-10.100 4.800-11 11-.9-6.200-4.800-10.100-11-11 6.200-.9 10.100-4.800 11-11z" fill="#1C69FF" /></svg>;
const Box: React.FC<{text: string; typed: number; w: number; press?: number; lit?: number; glass?: boolean; hint?: string; model?: Mdl; chip?: number; f?: number; build?: boolean}> = ({text, typed, w, press = 0, lit = 0, glass, hint = 'Describe a game. We build the rest.', model = MODELS[2], chip = 0, f = 0, build}) => {
  const s = w / 1000, t = text.slice(0, Math.max(0, Math.floor(typed))), ink = glass ? '#fff' : INK, mute = glass ? 'rgba(255,255,255,.6)' : '#7A8090';
  return (
    <div style={{width: w, height: 250 * s, position: 'relative', fontFamily: FONT}}>
      <div style={{position: 'absolute', inset: -4 * s, borderRadius: 38 * s, background: `conic-gradient(from ${f * 5}deg, ${B}, ${B2}, rgba(124,157,255,0) 35%, rgba(58,99,255,0) 60%, ${B})`, opacity: lit, filter: `blur(${3 * s}px)`}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 34 * s, background: glass ? 'rgba(12,14,22,.78)' : '#fff', border: `${1.5 * s}px solid ${glass ? 'rgba(255,255,255,.28)' : '#D9E1F7'}`, boxShadow: glass ? '0 30px 80px rgba(0,0,0,.5)' : `0 ${2 * s}px ${4 * s}px rgba(11,13,18,.04), 0 ${30 * s}px ${70 * s}px ${-14 * s}px rgba(58,99,255,${0.3 + 0.25 * lit})`}} />
      <div style={{position: 'absolute', left: 44 * s, top: 40 * s, fontSize: 46 * s, fontWeight: 500, letterSpacing: '-0.022em', whiteSpace: 'nowrap', color: t ? ink : '#A3A9B8'}}>{t || hint}{t && t.length < text.length ? <span style={{display: 'inline-block', width: 4 * s, height: 50 * s, background: B, marginLeft: 4 * s, verticalAlign: 'middle', borderRadius: 2}} /> : null}</div>
      <div style={{position: 'absolute', left: 36 * s, bottom: 30 * s, display: 'flex', alignItems: 'center', gap: 14 * s}}>
        <div style={{width: 60 * s, height: 60 * s, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico d={CLIP} size={34 * s} color={mute} /></div>
        {build ? <div style={{height: 60 * s, padding: `0 ${20 * s}px`, borderRadius: 30 * s, border: `${1.5 * s}px solid ${glass ? 'rgba(255,255,255,.25)' : '#DDE2EE'}`, display: 'flex', alignItems: 'center', gap: 8 * s, fontSize: 28 * s, fontWeight: 600, color: ink}}>Build<Ico d={CHEV} size={24 * s} color={mute} /></div> : null}
        <div style={{height: 60 * s, padding: `0 ${18 * s}px 0 ${14 * s}px`, borderRadius: 30 * s, display: 'flex', alignItems: 'center', gap: 12 * s, fontSize: 28 * s, fontWeight: 600, color: ink, background: glass ? 'rgba(255,255,255,.12)' : `rgba(58,99,255,${0.07 + 0.16 * chip})`, boxShadow: `0 0 0 ${2 * s * chip}px ${B}, 0 0 ${40 * s * chip}px rgba(58,99,255,.7)`, transform: `scale(${1 + 0.05 * chip})`}}><MIcon k={model.icon} size={34 * s} light={glass} />{model.name}<Ico d={CHEV} size={24 * s} color={mute} /></div>
      </div>
      <div style={{position: 'absolute', right: 34 * s, bottom: 28 * s, display: 'flex', alignItems: 'center', gap: 14 * s}}>
        <div style={{width: 64 * s, height: 64 * s, borderRadius: 32 * s, border: `${1.5 * s}px solid ${glass ? 'rgba(255,255,255,.25)' : '#DDE2EE'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico d={MIC} size={30 * s} color={mute} /></div>
        <div style={{width: 64 * s, height: 64 * s, borderRadius: 32 * s, background: t || press ? `linear-gradient(180deg, #4D74FF, #2E55F0)` : glass ? 'rgba(255,255,255,.2)' : '#C9D4FB', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.3 * press})`, boxShadow: `0 0 ${60 * s * press}px ${20 * s * press}px rgba(58,99,255,.85)`}}><Ico d={UP} size={32 * s} color="#fff" w={2.6} /></div>
      </div>
    </div>
  );
};
/* the model menu that drops under the chip */
const Menu: React.FC<{f: number; at: number; out: number; hover: number; picked: boolean}> = ({f, at, out, hover, picked}) => {
  const p = sp(f, at, 17, 240) * (1 - ci(f, [out, out + 7], [0, 1]));
  return p <= 0.01 ? null : (
    <div style={{width: 720, borderRadius: 28, background: '#fff', border: '1.5px solid #E1E6F2', boxShadow: '0 40px 90px -20px rgba(11,13,18,.28)', padding: 12, opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * -18}px) scale(${0.96 + 0.04 * p})`, transformOrigin: '10% 0', fontFamily: FONT}}>
      <div style={{fontSize: 18, fontWeight: 700, letterSpacing: '0.1em', color: '#9AA0AE', padding: '10px 16px 8px'}}>CHOOSE YOUR ENGINE</div>
      {MODELS.map((m, i) => { const q = sp(f, at + 2 + i * 2, 16, 230), on = i === 2 ? hover : 0, sel = picked ? i === 2 : i === 0; return (
        <div key={m.name} style={{height: 84, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 18, padding: '0 16px', background: `rgba(58,99,255,${0.1 * on})`, boxShadow: `inset 0 0 0 ${2 * on}px ${B}`, opacity: q, transform: `translateX(${(1 - q) * -14}px)`}}>
          <div style={{width: 52, height: 52, borderRadius: 14, background: '#F3F5FA', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><MIcon k={m.icon} size={32} /></div>
          <div style={{flex: 1}}><div style={{fontSize: 27, fontWeight: 600, color: INK, letterSpacing: '-0.015em', display: 'flex', alignItems: 'center', gap: 10}}>{m.name}{m.badge ? <span style={{fontSize: 16, fontWeight: 700, padding: '3px 10px', borderRadius: 10, color: m.badge === 'New' ? '#0E8F5B' : B, background: m.badge === 'New' ? 'rgba(16,163,127,.13)' : 'rgba(58,99,255,.12)'}}>{m.badge}</span> : null}</div><div style={{fontSize: 20, color: '#7A8090', marginTop: 2}}>{m.hint}</div></div>
          {sel ? <Ico d={TICK} size={30} color={B} w={2.8} /> : null}
        </div>
      ); })}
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

/* 1 · title (0-116): a light lockup, Builblox Studio × ChatGPT Astra 6.3, with Roblox avatars flying through like the reference's butterflies */
const FLY: [number, number, number, number, number, number][] = [[340, 250, 380, -1, -1, 1], [1540, 220, 320, 1, -1, 2], [1600, 830, 460, 1, 1, 3], [330, 840, 300, -1, 1, 4], [960, 120, 220, 0, -1, 5], [1810, 520, 260, 1, 0, 6], [110, 545, 280, -1, 0, 7]];
const Rise: React.FC<{f: number; at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({f, at, children, style}) => { const p = sp(f, at, 18, 150); return <div style={{opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 26}px)`, ...style}}>{children}</div>; };
const Title: React.FC<{f: number}> = ({f}) => {
  const out = ci(f, [98, 116], [0, 1]), drift = li(f, [0, 116], [0, 1]);
  const sub = (t: string, at: number, color: string, ls: string) => <div style={{fontSize: 48, fontWeight: 700, letterSpacing: ls, marginTop: 4, color, height: 58}}>{Array.from(t).map((ch, i) => <span key={i} style={{opacity: f >= at + i * 1.5 ? 1 : 0, whiteSpace: 'pre'}}>{ch}</span>)}</div>;
  return (
    <AbsoluteFill style={{background: '#FAFAF8', fontFamily: FONT, color: INK, overflow: 'hidden'}}>
      {[[160 + 200 * drift, 120, 1000, 'rgba(58,99,255,.34)'], [1780 - 240 * drift, 980 - 100 * drift, 1100, 'rgba(110,160,255,.42)'], [1700, 40 + 80 * drift, 620, 'rgba(150,130,255,.20)'], [120, 1040 - 120 * drift, 700, 'rgba(90,205,255,.26)']].map(([x, y, d, c], i) => <div key={i} style={{position: 'absolute', left: (x as number) - (d as number) / 2, top: (y as number) - (d as number) / 2, width: d as number, height: d as number, borderRadius: '50%', background: `radial-gradient(closest-side, ${c}, transparent)`, opacity: li(f, [0, 12], [0, 1])}} />)}
      <AbsoluteFill style={{transform: `scale(${1 + 0.04 * drift + 1.3 * out})`, opacity: 1 - li(f, [104, 116], [0, 1])}}>
        {FLY.map(([x, y, size, dx, dy, k], i) => { const p = spring({frame: f - i * 3, fps: 30, config: {damping: 20, stiffness: 50, mass: 1}}), t = f / 30; return (
          <Img key={i} src={staticFile(`img/av_${k}.png`)} style={{position: 'absolute', width: size, height: size, left: x - size / 2 + dx * (1 - p) * 900 + Math.sin(t * 1.3 + k) * 34 - dx * drift * 90, top: y - size / 2 + dy * (1 - p) * 600 + Math.cos(t * 1.7 + k * 2) * 28 - drift * 50 * (k % 2 ? 1 : -1), transform: `rotate(${Math.sin(t * 1.1 + k) * 16 + (k % 2 ? 1 : -1) * (10 + drift * 26)}deg)`, filter: 'drop-shadow(0 22px 26px rgba(20,40,120,.22))'}} />
        ); })}
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <div style={{display: 'flex', alignItems: 'flex-start', gap: 40, padding: '34px 56px', borderRadius: 60, background: 'radial-gradient(closest-side, rgba(250,250,248,.94) 60%, rgba(250,250,248,0))'}}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
              <Rise f={f} at={10} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 128, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1}}><Bb size={120} />Builblox</Rise>
              {sub('STUDIO', 22, INK, '0.04em')}
            </div>
            <Rise f={f} at={34} style={{fontSize: 92, fontWeight: 300, lineHeight: '128px', color: '#6B7080'}}>×</Rise>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
              <Rise f={f} at={42} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 128, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1}}><Oa size={112} />ChatGPT</Rise>
              {sub('ASTRA 6.3', 54, B, '0.1em')}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#EFEFEF', opacity: li(f, [102, 116], [0, 1])}} />
    </AbsoluteFill>
  );
};
/* 2 · the prompt (116-305), shot like the reference: a very long box, the camera follows the writing, then whips to the far end for the model and the send button */
const Cursor: React.FC<{x: number; y: number; down: number; o?: number; size?: number}> = ({x, y, down, o = 1, size = 64}) => <svg width={size} height={size} viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${1 - 0.22 * down})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.35))'}}><path d="M4 2l15 8.500-6.400 1.900L10 19z" fill={INK} stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" /></svg>;
const Ask: React.FC<{f: number}> = ({f}) => {
  const BX = 200, BY = 420, BW = 3000, BH = 300, n = Math.max(0, Math.min(ASKL.length, Math.floor((f - 138) * 1.31))), caret = BX + 58 + n * 27.4;
  const picked = f >= 258, rise = sp(f, 118, 18, 110);
  const w1 = ci(f, [206, 220], [0, 1]), m = ci(f, [228, 240], [0, 1]) - ci(f, [260, 274], [0, 1]);
  const S = 1.25 + 1.15 * w1 - 0.5 * m, cx = (1 - w1) * Math.max(760, caret - 430) + w1 * (2850 + 40 * m), cy = 560 + 80 * w1 - 190 * m;
  const blur = Math.sin(Math.PI * li(f, [206, 220], [0, 1])) * 22;
  const a = ci(f, [218, 226], [0, 1]), b = ci(f, [238, 252], [0, 1]), c = ci(f, [264, 280], [0, 1]);
  const mx = 3100 - 190 * a - 150 * b + 345 * c, my = 800 - 150 * a - 232 * b + 222 * c, down = Math.max(li(f, [226, 228, 232], [0, 1, 0]), li(f, [255, 258, 262], [0, 1, 0]), li(f, [282, 285, 290], [0, 1, 0]));
  const press = ci(f, [283, 287, 300], [0, 1, 0.5]), glow = li(f, [258, 264, 280], [0, 1, 0.3]), mdl = picked ? MODELS[2] : MODELS[0];
  return (
    <AbsoluteFill style={{fontFamily: FONT, background: '#EFEFEF', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cx * S}px, ${540 - cy * S}px) scale(${S})`, filter: `blur(${blur}px)`}}>
        <div style={{position: 'absolute', left: BX, top: BY + (1 - rise) * 700, width: BW, height: BH, borderRadius: 44, background: '#fff', boxShadow: '0 2px 6px rgba(11,13,18,.04), 0 30px 80px -20px rgba(11,13,18,.12)'}}>
          <div style={{position: 'absolute', left: 58, top: 54, fontSize: 54, fontWeight: 500, letterSpacing: '-0.022em', whiteSpace: 'nowrap', color: n ? '#2B2E36' : '#A3A9B8'}}>
            {n ? Array.from(ASKL.slice(0, n)).map((ch, i) => <span key={i} style={{opacity: i > n - 3 ? 0.45 : 1}}>{ch}</span>) : 'How can I help you build today?'}
            {f >= 134 && f < 212 ? <span style={{display: 'inline-block', width: 4, height: 58, background: B, marginLeft: 5, verticalAlign: 'middle', borderRadius: 2, opacity: n < ASKL.length || Math.floor(f / 8) % 2 ? 1 : 0}} /> : null}
          </div>
          <div style={{position: 'absolute', left: 58, bottom: 44, fontSize: 56, fontWeight: 300, color: '#9AA0AE', lineHeight: 1}}>+</div>
          <div style={{position: 'absolute', right: 40, bottom: 40, display: 'flex', alignItems: 'center', gap: 30}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 42, fontWeight: 500, letterSpacing: '-0.02em', color: picked ? INK : '#8A90A0', padding: '10px 20px', borderRadius: 24, background: `rgba(58,99,255,${0.12 * glow + 0.1 * li(f, [226, 229, 258, 260], [0, 1, 1, 0])})`, boxShadow: `0 0 0 ${3 * glow}px ${B}, 0 0 ${50 * glow}px rgba(58,99,255,.7)`}}><MIcon k={mdl.icon} size={46} />{mdl.name}<Ico d={CHEV} size={34} color="#8A90A0" /></div>
            <div style={{width: 96, height: 96, borderRadius: 26, background: 'linear-gradient(180deg, #4D74FF, #2E55F0)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.1 * li(f, [282, 285, 290], [0, 1, 0]) + 0.1 * press})`, boxShadow: `0 0 ${70 * press}px ${24 * press}px rgba(58,99,255,.8)`}}><Ico d={UP} size={54} color="#fff" w={2.4} /></div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 2560, top: 218, transform: 'scale(0.72)', transformOrigin: '0 0'}}><Menu f={f} at={229} out={259} hover={li(f, [246, 252], [0, 1])} picked={picked} /></div>
        <Cursor x={mx} y={my} down={down} o={li(f, [216, 222, 292, 298], [0, 1, 1, 0])} size={54} />
      </div>
      <Burst f={f} at={286} x={1589} y={521} />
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
      <Credit />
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
    <AbsoluteFill style={{fontFamily: FONT}}><Dots /><Credit />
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
/* the Builblox online studio on desktop, laid out like the real one: sidebar, chat with the prompt box, scene on the right */
const NAV = ['Create a game', 'TrackBlox', 'Roblox thumbnails', '3D models', 'Game ideas', 'Analysis', 'Viral method'];
const Word: React.FC<{h: number}> = ({h}) => <Img src={staticFile('img/bb-word.png')} style={{height: h, filter: 'brightness(0)'}} />;
const Studio: React.FC<{f: number; at: number; src: string}> = ({f, at, src}) => {
  const p = spring({frame: f - at, fps: 30, config: {damping: 17, stiffness: 120, mass: 0.9}}), sent = f >= at + 47, done = f >= at + 88;
  const say = 'Your New York map is ready: the Manhattan grid, every avenue and every block. Tell me what to add.';
  return (
    <AbsoluteFill style={{background: '#fff', fontFamily: FONT, color: INK}}>
      <AbsoluteFill style={{transform: `scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 1.6)}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 300, background: '#F3F5F9', borderRight: '1.5px solid #E3E7EF', padding: '26px 22px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Word h={36} /><span style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', padding: '4px 10px', borderRadius: 12, background: '#D8DCE6', color: '#4A5060'}}>BETA</span></div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '34px 6px 26px', fontSize: 19, color: '#6B7180'}}>Online studio<div style={{width: 48, height: 28, borderRadius: 14, background: B, position: 'relative'}}><div style={{position: 'absolute', right: 3, top: 3, width: 22, height: 22, borderRadius: 11, background: '#fff'}} /></div></div>
          {NAV.map((n, i) => <div key={n} style={{height: 58, display: 'flex', alignItems: 'center', gap: 14, padding: '0 8px', fontSize: 23, fontWeight: i === 0 ? 600 : 400, color: i === 0 ? INK : '#6B7180'}}><div style={{width: 22, height: 22, borderRadius: 6, border: `2.5px solid ${i === 0 ? INK : '#8A90A0'}`}} />{n}</div>)}
          <div style={{position: 'absolute', left: 22, right: 22, bottom: 26, display: 'flex', alignItems: 'center', gap: 14}}><div style={{width: 48, height: 48, borderRadius: 24, background: B, color: '#fff', fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>B</div><div><div style={{fontSize: 21, fontWeight: 600}}>You</div><div style={{fontSize: 17, color: '#7A8090'}}>Pro plan</div></div></div>
        </div>
        <div style={{position: 'absolute', left: 301, top: 0, bottom: 0, width: 579, borderRight: '1.5px solid #E3E7EF'}}>
          <div style={{height: 68, borderBottom: '1.5px solid #E3E7EF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', fontSize: 21, fontWeight: 500}}><span>←&nbsp;&nbsp;Home</span><span style={{fontSize: 16, color: '#6B7180', border: '1.5px solid #DDE2EE', borderRadius: 16, padding: '5px 14px', display: 'flex', alignItems: 'center', gap: 8}}><span style={{width: 9, height: 9, borderRadius: 5, background: '#22C55E'}} />Online studio</span></div>
          <div style={{padding: '24px 24px 0'}}>
            <div style={{marginLeft: 60, background: '#EEF1F8', borderRadius: 20, padding: '16px 22px', fontSize: 23, lineHeight: 1.4}}>{ASKL}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, margin: '26px 0 10px'}}><Word h={30} /><span style={{fontSize: 18, fontWeight: 600, color: '#0E8F5B', display: 'flex', alignItems: 'center', gap: 4}}><Ico d={TICK} size={20} color="#0E8F5B" w={2.8} />Done</span></div>
            <div style={{fontSize: 23, lineHeight: 1.45}}><Stream text={say} f={f} at={at + 6} cps={4} /></div>
            {sent ? <div style={{marginTop: 26, opacity: sp(f, at + 47), transform: `translateY(${(1 - sp(f, at + 47)) * 20}px)`}}>
              <div style={{marginLeft: 220, background: '#EEF1F8', borderRadius: 20, padding: '16px 22px', fontSize: 23}}>Add Central Park</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, margin: '24px 0 8px'}}><Word h={30} />{done ? <span style={{fontSize: 18, fontWeight: 600, color: '#0E8F5B', display: 'flex', alignItems: 'center', gap: 4, transform: `scale(${0.8 + 0.2 * sp(f, at + 88, 9, 240)})`}}><Ico d={TICK} size={20} color="#0E8F5B" w={2.8} />Done</span> : <span style={{fontSize: 18, fontWeight: 600, color: B, display: 'flex', alignItems: 'center', gap: 8}}><span style={{width: 16, height: 16, borderRadius: 8, border: '3px solid rgba(58,99,255,.25)', borderTopColor: B, transform: `rotate(${f * 16}deg)`}} />Building…</span>}</div>
              <div style={{fontSize: 23, lineHeight: 1.45}}>{done ? 'Central Park is in: lawns, lakes and paths.' : 'Clearing the blocks and laying out the park…'}</div>
            </div> : null}
          </div>
          <div style={{position: 'absolute', left: 24, bottom: 24}}><Box f={f} build text="Add Central Park" hint="Ask for a change, an addition, a new level…" typed={sent ? 0 : (f - at - 14) * 0.62} w={531} press={ci(f, [at + 43, at + 47, at + 56], [0, 1, 0])} lit={li(f, [at + 12, at + 20, at + 47, at + 54], [0, 0.8, 0.8, 0])} /></div>
        </div>
        <div style={{position: 'absolute', left: 881, top: 0, right: 0, bottom: 0, background: '#000'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 68, bottom: 0, overflow: 'hidden'}}><Sequence from={at} layout="none"><OffthreadVideo muted src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Sequence>
            <AbsoluteFill style={{background: '#fff', opacity: li(f, [at + 46, at + 48, at + 56], [0, 0.55, 0])}} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 68, background: '#fff', borderBottom: '1.5px solid #E3E7EF', display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px', fontSize: 20, fontWeight: 600}}>
            <div style={{display: 'flex', background: '#F0F2F7', borderRadius: 14, padding: 4}}><span style={{background: '#fff', borderRadius: 11, padding: '8px 18px', boxShadow: '0 1px 3px rgba(0,0,0,.1)'}}>Scene</span><span style={{padding: '8px 18px', color: '#7A8090'}}>‹/› Code</span></div>
            {[0, 1, 2].map((i) => <div key={i} style={{width: 44, height: 44, borderRadius: 12, background: i === 1 ? '#E6E9F1' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 18, height: 18, borderRadius: i === 1 ? 3 : 9, border: `2.5px solid ${INK}`, background: i === 1 ? INK : 'transparent'}} /></div>)}
            <div style={{border: '1.5px solid #DDE2EE', borderRadius: 14, padding: '8px 14px', color: '#7A8090', display: 'flex', alignItems: 'center', gap: 6}}>{sent && done ? 'V2' : 'V1'}<Ico d={CHEV} size={18} color="#7A8090" /></div>
            <div style={{flex: 1}} />
            <div style={{height: 50, padding: '0 22px', borderRadius: 16, background: 'linear-gradient(180deg, #4D74FF, #2E55F0)', color: '#fff', display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, fontWeight: 700}}><Ico d="M12 4v12M6 11l6 6 6-6M5 20h14" size={22} color="#fff" w={2.6} />Download for Roblox Studio</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/* 7 · the studio, then the game changed live by short prompts (1045-1277) */
const SHOTS: [number, number, string][] = [[1045, 1147, PLAY.a], [1147, 1219, PLAY.b], [1219, 1277, PLAY.c]];
const ADDS: [number, number, string][] = [[1150, 1172, 'Add the skyline']];
const Play: React.FC<{f: number}> = ({f}) => {
  const shot = SHOTS.find(([a, b]) => f >= a && f < b)!, add = ADDS.find(([a, b]) => f >= a && f < b + 6);
  const whip = Math.max(...SHOTS.map(([a]) => f >= a && a !== 1045 ? li(f, [a, a + 8], [1, 0]) : 0));
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: FONT}}>
      {shot[0] === 1045 ? <Studio f={f} at={1045} src={shot[2]} /> : <Sequence key={shot[0]} from={shot[0]} layout="none"><OffthreadVideo muted src={staticFile(shot[2])} style={{width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${1.03 + 0.4 * whip})`, filter: `blur(${whip * 22}px)`}} /></Sequence>}
      {add ? (() => { const [a, b, text] = add, p = sp(f, a, 14, 200), press = ci(f, [b - 4, b, b + 6], [0, 1, 0.5]); return (
        <div style={{position: 'absolute', left: 1040, top: 730, opacity: Math.min(1, p * 1.4) * (1 - li(f, [b + 2, b + 6], [0, 1])), transform: `translateY(${(1 - p) * 50}px) scale(${1 + 0.05 * press})`}}><Box f={f} glass text={text} typed={(f - a - 3) * 1.1} w={780} press={press} lit={press} /></div>
      ); })() : null}
      <AbsoluteFill style={{background: '#fff', opacity: Math.max(...SHOTS.map(([a]) => li(f, [a - 1, a, a + 5], [0, a === 1045 ? 1 : 0.7, 0])))}} />
      <div style={{position: 'absolute', left: 60, top: 50, display: shot[0] === 1045 ? 'none' : 'flex', alignItems: 'center', gap: 14, color: '#fff', fontSize: 30, fontWeight: 600, textShadow: '0 2px 14px rgba(0,0,0,.8)'}}><Bb size={52} />Builblox · {MODEL}</div>
    </AbsoluteFill>
  );
};
/* 8 · the end line, then the address (1277-1410) */
const End: React.FC<{f: number}> = ({f}) => f < 1360 ? (
  <AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: '#fff'}}>
    <div style={{fontSize: 46, fontWeight: 500, letterSpacing: '0.16em', opacity: li(f, [1282, 1296], [0, 1]), transform: `scale(${1 + 0.03 * li(f, [1277, 1360], [0, 1])})`}}>{MODEL.toUpperCase()} · NOW AVAILABLE ON BUILBLOX STUDIO</div>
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
      <Sfx at={118} name="s_swish1" vol={0.25} /><Typing from={138} to={206} vol={0.4} /><Sfx at={206} name="s_swish2" vol={0.3} /><Sfx at={228} name="s_tap" vol={0.45} /><Sfx at={230} name="s_pop" vol={0.25} /><Sfx at={258} name="s_tap" vol={0.45} /><Sfx at={261} name="s_chime" vol={0.3} /><Typing from={1059} to={1086} vol={0.35} /><Sfx at={1092} name="enter" vol={0.45} /><Sfx at={1133} name="s_chime" vol={0.35} /><Sfx at={1147} name="s_swish2" vol={0.3} /><Sfx at={1172} name="s_tap" vol={0.4} /><Sfx at={1219} name="s_swish3" vol={0.3} /><Sfx at={285} name="enter" vol={0.5} /><Sfx at={286} name="s_chime" vol={0.4} />
      <Sfx at={404} name="s_swish1" vol={0.25} /><Sfx at={468} name="s_pop" vol={0.3} /><Sfx at={548} name="s_tap" vol={0.3} /><Sfx at={640} name="s_swish2" vol={0.25} />
      <Sfx at={813} name="s_thump" vol={0.5} /><Sfx at={858} name="s_swish3" vol={0.35} /><Sfx at={958} name="s_chime" vol={0.45} /><Sfx at={990} name="s_pop" vol={0.3} /><Sfx at={1034} name="s_tap" vol={0.5} /><Sfx at={1045} name="s_swish1" vol={0.35} />
      <Sfx at={1277} name="s_thump" vol={0.5} />
    </AbsoluteFill>
  );
};
