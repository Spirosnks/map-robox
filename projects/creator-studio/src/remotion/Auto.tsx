import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Loop, OffthreadVideo, Sequence, interpolate, spring as rspring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';

/* The automatic edit of a talking-head short (1080×1920). It draws whatever the plan says:
   `scenes` are laid on the speaker's own video, `words` become the subtitles.
   Three layouts: FULL (title above his head), SPLIT (he slides down, a dark panel on top holds
   widgets or a real Builblox screen) and plain speaker where the plan says nothing. */
const SANS = 'Geist', SERIF = 'Playfair Display';
[400, 500, 600, 700].forEach((w) => loadFont({family: SANS, url: staticFile(`geist-latin-${w}-normal.woff2`), weight: String(w)}));
loadFont({family: SERIF, url: staticFile('playfair-display-latin-500-italic.woff2'), weight: '500', style: 'italic'});

export type Word = [text: string, a: number, b: number, key?: boolean];
export type Scene = {a: number; b: number; kind: 'title' | 'stat' | 'list' | 'strike' | 'compare' | 'broll'; [k: string]: any};
export type AutoProps = {video: string; durationInFrames: number; words: Word[]; scenes: Scene[]; music?: string | null; musicVolume?: number; style?: Style | null};
export type Style = {accent?: string; panel?: string; subsWords?: number; subsUpper?: boolean; subsKey?: 'italic' | 'color' | 'pill'};

const EXPO = Easing.bezier(0.16, 1, 0.3, 1), IN = Easing.bezier(0.7, 0, 0.84, 0), INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const ci = (f: number, a: number[], b: number[], easing?: (n: number) => number) => interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const sp = (f: number, at: number, damping = 16, stiffness = 170) => (f < at ? 0 : rspring({frame: f - at, fps: 30, config: {damping, stiffness, mass: 0.7}}));
const EDGE = 'rgba(255,255,255,0.07)', MUTE = '#8D91A6', GREEN = '#63E6A4', RED = '#FF7A6B', INK = '#0B0D12';
/* the look: Builblox blue on a dark panel unless the plan carries another style */
let BG = '#15161D', CARD = '#21222C', SKY = '#9DB4FF', BLUE = '#4F74FF';
const TONE: Record<string, string> = {blue: SKY, green: GREEN, red: RED, white: '#fff'};
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (h: string, to: string, t: number) => '#' + rgb(h).map((c, i) => Math.round(c + (rgb(to)[i] - c) * t).toString(16).padStart(2, '0')).join('');
const alpha = (h: string, a: number) => `rgba(${rgb(h).join(',')},${a})`;
const HEX = /^#[0-9a-fA-F]{6}$/;
const applyStyle = (st?: Style | null) => {
  BLUE = st?.accent && HEX.test(st.accent) ? st.accent : '#4F74FF';
  BG = st?.panel && HEX.test(st.panel) ? st.panel : '#15161D';
  SKY = st?.accent && HEX.test(st.accent) ? mix(BLUE, '#ffffff', 0.45) : '#9DB4FF';
  CARD = st?.panel && HEX.test(st.panel) ? mix(BG, '#ffffff', 0.07) : '#21222C';
  TONE.blue = SKY;
};
const nb = (n: number, dec = 0) => n.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}).replace(/,/g, ' ').replace('.', ',');
const SEAM = 860, SHIFT = 440;

/* ───────── small parts ───────── */
const In: React.FC<{f: number; at: number; out?: number; children: React.ReactNode; style?: React.CSSProperties; y?: number; hold?: boolean}> = ({f, at, out = 1e9, children, style, y = 26, hold}) => {
  if (f < at && hold) return <div style={{...style, visibility: 'hidden'}}>{children}</div>;
  if (f < at || f >= out) return null;
  const p = sp(f, at, 15, 200), o = ci(f, [out - 5, out], [0, 1], IN);
  return <div style={{...style, opacity: Math.min(1, p * 2.2) * (1 - o), transform: `${style?.transform ?? ''} translateY(${(1 - p) * y - o * 14}px) scale(${0.94 + 0.06 * p})`}}>{children}</div>;
};
const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties; light?: boolean}> = ({children, style, light}) => (
  <div style={{borderRadius: 26, background: light ? '#fff' : CARD, border: `1.5px solid ${light ? '#fff' : EDGE}`, color: light ? INK : '#fff', boxShadow: '0 24px 60px -24px rgba(0,0,0,0.8)', fontFamily: SANS, boxSizing: 'border-box', ...style}}>{children}</div>
);
const Tag: React.FC<{children: React.ReactNode; style?: React.CSSProperties; light?: boolean}> = ({children, style, light = true}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, height: 50, padding: '0 22px', borderRadius: 25, background: light ? '#fff' : CARD, color: light ? INK : '#fff', border: light ? undefined : `1.5px solid ${EDGE}`, fontFamily: SANS, fontSize: 25, fontWeight: 600, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Cap: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{fontFamily: SANS, fontSize: 21, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: MUTE, ...style}}>{children}</div>;
/* emojis are always the Apple drawings, as images */
export const emojiFile = (c: string) => Array.from(c).map((ch) => ch.codePointAt(0)!.toString(16)).filter((h) => h !== 'fe0f').join('-');
const Emo: React.FC<{c: string; size: number; style?: React.CSSProperties}> = ({c, size, style}) => <Img src={staticFile(`emo/${emojiFile(c)}.png`)} style={{width: size, height: size, display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style}} />;
const Roblox: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0}}><g transform="rotate(15 50 50)"><path fill={color} fillRule="evenodd" d="M10 10h80v80H10Z M39 39v22h22V39Z" /></g></svg>
);
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', left: 0, right: 0, top: 170, height: SEAM - 300, transform: 'scale(1.2)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>{children}</div>;

/* ───────── FULL: line icon + capital title above his head ───────── */
const ICONS: Record<string, string[]> = {
  trend: ['M14 86h72', 'M18 70l20-22 16 12 26-34', 'M64 26h18v18'],
  bolt: ['M56 8 22 56h24l-6 36 38-50H54z'],
  vend: ['M24 8h52v84H24z', 'M32 18h26v46H32z', 'M66 20v16', 'M32 74h36v10H32z', 'M40 26v8M50 26v8M40 42v8M50 42v8'],
  pad: ['M26 34h48a18 18 0 0 1 17 22l-5 22a10 10 0 0 1-18 3l-7-11H39l-7 11a10 10 0 0 1-18-3l-5-22a18 18 0 0 1 17-22z', 'M30 48v14M23 55h14', 'M66 50h.1M76 58h.1'],
  code: ['M36 30 14 50l22 20', 'M64 30l22 20-22 20'],
  star: ['M50 10l12 26 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4z'],
  clock: ['M50 12a38 38 0 1 0 .1 0z', 'M50 28v24l16 10'],
  rocket: ['M50 8c16 12 22 32 16 54H34C28 40 34 20 50 8z', 'M34 52 20 66l16 2M66 52l14 14-16 2', 'M44 76l6 16 6-16', 'M50 30a7 7 0 1 0 .1 0z'],
  idea: ['M36 62a24 24 0 1 1 28 0v10H36z', 'M40 82h20M44 92h12'],
  target: ['M50 12a38 38 0 1 0 .1 0z', 'M50 30a20 20 0 1 0 .1 0z', 'M50 47a3 3 0 1 0 .1 0z'],
  cross: ['M24 24l52 52M76 24 24 76'],
  check: ['M18 52l22 22 42-46'],
};
const Title: React.FC<{f: number; s: Scene}> = ({f, s}) => {
  const {a, b} = s, color = TONE[s.tone] ?? SKY;
  const o = ci(f, [a, a + 5], [0, 1]) * (1 - ci(f, [b - 5, b], [0, 1]));
  const d = ci(f, [a + 1, a + 20], [1, 0], INOUT), p = sp(f, a + 4, 13, 190);
  const strike = s.icon === 'code' && s.tone === 'red';
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 84, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o, fontFamily: SANS, textShadow: '0 4px 24px rgba(0,0,0,0.9)'}}>
      {s.orbit ? Array.from({length: 8}, (_, i) => {
        const th = (i / 8) * Math.PI * 2 + (f - a) * 0.05, grow = sp(f, a + 5 + i * 2, 13, 150), z = Math.sin(th), near = (z + 1) / 2;
        const x = 540 + 440 * grow * Math.cos(th), y = 215 + 240 * grow * z, size = 150 * (0.58 + 0.42 * near);
        return <Img key={i} src={staticFile(`thumbs/g0${i}.jpg`)} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, objectFit: 'cover', borderRadius: size * 0.17, border: '3px solid rgba(255,255,255,0.9)', boxShadow: '0 14px 34px -8px rgba(0,0,0,0.85)', opacity: grow * (0.5 + 0.5 * near), zIndex: z > 0 ? 3 : 0, transform: `rotate(${Math.cos(th) * 9}deg)`, filter: `brightness(${0.7 + 0.3 * near})`}} />;
      }) : null}
      <svg width={170} height={170} viewBox="0 0 100 100" style={{position: 'relative', zIndex: 1, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.8))'}}>
        {(ICONS[s.icon] ?? ICONS.star).map((path, i) => <path key={i} d={path} fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={d} />)}
        {strike ? <path d="M10 90 90 10" fill="none" stroke={RED} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={ci(f, [a + 22, a + 32], [1, 0], EXPO)} /> : null}
      </svg>
      {s.small ? <div style={{fontSize: 56, fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase', color: '#fff', transform: `scaleX(0.74) translateY(${(1 - p) * 20}px)`, opacity: p, marginTop: 14, whiteSpace: 'nowrap', position: 'relative', zIndex: 1}}>{s.small}</div> : null}
      <div style={{fontSize: String(s.big ?? '').length > 13 ? 80 : 100, fontWeight: 700, letterSpacing: '0.01em', textTransform: 'uppercase', color, transform: `translateX(${s.emoji ? -56 : 0}px) scaleX(0.74) scale(${0.8 + 0.2 * sp(f, a + 9, 10, 230)})`, opacity: sp(f, a + 9), lineHeight: 1.02, whiteSpace: 'nowrap', position: 'relative', zIndex: 1}}>{s.big}
        {s.emoji ? <Emo c={s.emoji} size={112} style={{position: 'absolute', left: '100%', top: -8, marginLeft: 14, transformOrigin: '0 60%', transform: `scaleX(1.351) translateY(${-Math.abs(Math.sin((f - a - 16) / 9)) * 12 * ci(f, [a + 16, a + 30], [0, 1])}px) scale(${sp(f, a + 15, 8, 230)}) rotate(${Math.sin((f - a) / 7) * 9}deg)`, filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.7))'}} /> : null}
      </div>
    </div>
  );
};

/* ───────── SPLIT widgets ───────── */
const Stat: React.FC<{f: number; s: Scene}> = ({f, s}) => {
  const {a, b} = s, end = Math.max(a + 14, Math.min(a + 40, b - 12)), v = ci(f, [a + 6, end], [0, s.value ?? 0], EXPO), done = f >= end;
  const color = TONE[s.tone] ?? SKY, txt = `${s.prefix ?? ''}${nb(v, s.decimals ?? 0)}${s.suffix ?? ''}`, long = `${s.prefix ?? ''}${nb(s.value ?? 0, s.decimals ?? 0)}${s.suffix ?? ''}`.length;
  return (
    <Stage>
      <In f={f} at={a + 2} out={b}><Box style={{minWidth: 520, padding: '26px 44px 30px', textAlign: 'center'}}>
        <Cap>{s.label}</Cap>
        <div style={{fontSize: long > 9 ? 96 : 128, fontWeight: 700, letterSpacing: '-0.045em', color, lineHeight: 1.1, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.07 * ci(f, [end, end + 4, end + 14], [0, 1, 0], EXPO)})`}}>{txt}</div>
      </Box></In>
      {s.tag ? <In f={f} at={done ? end : 1e9} out={b} hold><Tag>{s.emoji ? <Emo c={s.emoji} size={30} /> : null}{s.tag}</Tag></In> : null}
    </Stage>
  );
};
const List: React.FC<{f: number; s: Scene}> = ({f, s}) => {
  const {a, b} = s, rows: any[] = (s.rows ?? []).slice(0, 3);
  return (
    <Stage>
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <In f={f} at={a + 2} out={b}><Box style={{width: 250, padding: '26px 12px', textAlign: 'center'}}>
          <Cap>{s.label}</Cap>{s.emoji ? <Emo c={s.emoji} size={84} style={{margin: '12px 0 6px'}} /> : null}
          <div style={{fontSize: String(s.title ?? '').length > 8 ? 40 : 54, fontWeight: 700, color: SKY, letterSpacing: '-0.03em', lineHeight: 1.1}}>{s.title}</div>
        </Box></In>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'center', minHeight: 228}}>
          {rows.map((r, i) => (
            <In key={i} f={f} at={r.at ?? a + 14 + i * 12} out={b} hold style={{display: 'flex', alignItems: 'center', gap: 16, width: 470, height: 68, padding: '0 20px', borderRadius: 18, background: CARD, border: `1.5px solid ${EDGE}`, fontFamily: SANS, boxSizing: 'border-box'}}>
              {r.emoji ? <Emo c={r.emoji} size={34} /> : null}<span style={{fontSize: 30, fontWeight: 600, color: '#fff', flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{r.label}</span><span style={{fontSize: 30, fontWeight: 700, color: GREEN, whiteSpace: 'nowrap'}}>{r.value}</span>
            </In>
          ))}
        </div>
      </div>
      {s.tag ? <In f={f} at={a + 10} out={b}><Tag light={false}>{s.tag}</Tag></In> : null}
    </Stage>
  );
};
const Strike: React.FC<{f: number; s: Scene}> = ({f, s}) => {
  const {a, b} = s, at = s.at ?? Math.round(a + (b - a) * 0.55);
  return (
    <Stage>
      <In f={f} at={a + 2} out={b}><Box style={{padding: '30px 46px', textAlign: 'center', position: 'relative', maxWidth: 800}}>
        <Cap>{s.label}</Cap>
        <div style={{fontSize: String(s.text ?? '').length > 22 ? 48 : 64, fontWeight: 700, letterSpacing: '-0.03em', marginTop: 8, whiteSpace: 'nowrap', position: 'relative', display: 'inline-block', opacity: sp(f, a + 8)}}>{s.text}
          <div style={{position: 'absolute', left: '-3%', top: '52%', height: 8, borderRadius: 4, background: RED, width: `${ci(f, [at, at + 8], [0, 106], EXPO)}%`, transform: 'rotate(-2deg)'}} />
        </div>
      </Box></In>
      {s.emoji ? <In f={f} at={a + 16} out={b}><Emo c={s.emoji} size={70} /></In> : null}
    </Stage>
  );
};
const Compare: React.FC<{f: number; s: Scene}> = ({f, s}) => {
  const {a, b} = s, items: any[] = (s.items ?? []).slice(0, 3), win = s.winner ?? items.length - 1, at = s.at ?? Math.round(a + (b - a) * 0.5), tags: string[] = (s.tags ?? []).slice(0, 2);
  return (
    <Stage>
      <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
        {items.map((it, i) => {
          const fav = i === win, k = fav ? sp(f, at, 10, 200) : 0, dim = fav ? 0 : ci(f, [at - 4, at + 12], [0, 1]);
          return (
            <In key={i} f={f} at={a + 4 + i * 9} out={b}><Box light={fav && k > 0.5} style={{width: 250, padding: '28px 8px 24px', textAlign: 'center', opacity: 1 - 0.6 * dim, transform: `scale(${1 + 0.12 * k - 0.06 * dim})`, position: 'relative'}}>
              {it.emoji === 'roblox' ? <Roblox size={84} color={fav && k > 0.5 ? INK : '#fff'} /> : <Emo c={it.emoji} size={84} />}
              <div style={{fontSize: String(it.label).length > 12 ? 27 : 34, fontWeight: 700, marginTop: 12, whiteSpace: 'nowrap'}}>{it.label}</div>
              {fav ? <Emo c="👑" size={72} style={{position: 'absolute', top: -50, left: 89, transform: `scale(${sp(f, at - 6, 9, 240)}) rotate(-8deg)`}} /> : null}
            </Box></In>
          );
        })}
      </div>
      <div style={{display: 'flex', gap: 14, height: 50, marginTop: 26}}>
        {tags.map((t, i) => <In key={i} f={f} at={Math.round(at + (b - at) * (0.3 + 0.3 * i))} out={b} hold><Tag style={i ? {color: '#0A7A45'} : undefined}>{t}</Tag></In>)}
      </div>
    </Stage>
  );
};

/* ───────── SPLIT b-roll: real Builblox screens in a window ───────── */
const WW = 940, WH = 690, SC = WW / 1280, WX = 70, WY = 124;
const Mouse: React.FC<{x: number; y: number; click?: number; f: number}> = ({x, y, click = -99, f}) => {
  const k = f - click;
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 20}}>
      {k >= 0 && k < 14 ? <div style={{position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', border: `5px solid ${BLUE}`, opacity: 1 - k / 14, transform: `scale(${0.3 + k / 10})`}} /> : null}
      <svg width="54" height="54" viewBox="0 0 24 24" style={{transform: `scale(${k >= 0 && k < 6 ? 0.82 : 1})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.45))'}}><path d="M4 2l15 9-6.5 1.6L9 19z" fill="#0B0D12" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    </div>
  );
};
const Shot: React.FC<{name: string}> = ({name}) => <Img src={staticFile(`cap/${name}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 'auto'}} />;
const Url: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 36, display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, width: 560, height: 64, padding: '0 28px', borderRadius: 32, background: '#fff', color: INK, fontFamily: SANS, fontSize: 36, fontWeight: 700, boxSizing: 'border-box', boxShadow: '0 0 0 6px rgba(79,116,255,0.25), 0 20px 50px -16px #000'}}><Emo c="🔒" size={30} />{text}</div>
  </div>
);
const Win: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 26, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 110px -30px rgba(79,116,255,0.5), 0 0 0 1.5px rgba(255,255,255,0.14)'}}>{children}</div>;
type Key = [u: number, x: number, y: number, z?: number];
const along = (u: number, keys: Key[]) => {
  let i = 0; while (i < keys.length - 2 && u >= keys[i + 1][0]) i++;
  const p = keys[i], q = keys[Math.min(i + 1, keys.length - 1)], k = ci(u, [p[0], q[0] === p[0] ? p[0] + 1e-6 : q[0]], [0, 1], INOUT);
  return {x: p[1] + (q[1] - p[1]) * k, y: p[2] + (q[2] - p[2]) * k, z: (p[3] ?? 1) + ((q[3] ?? 1) - (p[3] ?? 1)) * k};
};
const View: React.FC<{cam: {x: number; y: number; z: number}; children: React.ReactNode}> = ({cam, children}) => {
  const s = SC * cam.z, tx = WW / 2 - cam.x * s, ty = WH / 2 - cam.y * s;
  return <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${Math.min(0, Math.max(WW - 1280 * s, tx))}px, ${Math.min(0, ty)}px) scale(${s})`}}>{children}</div>;
};
/* ───────── scripted screens: a list of captures, a camera path, a cursor, typed text, a video inset ───────── */
type Script = {
  url?: string; tag?: [string, string]; tagAt?: number; green?: boolean;
  shots: [name: string, from: number][]; cam: Key[]; mouse?: Key[]; clicks?: number[];
  type?: {text: string; x: number; y: number; w: number; h: number; size?: number; a: number; b: number; until: number};
  over?: {img: string; x: number; y: number; w: number; from: number; until?: number; r?: number}[];
  vid?: {src: string; x: number; y: number; w: number; h: number; from: number; frames: number};
  ring?: {u: number; x: number; y: number; w: number; h: number};
  pills?: {u: number; x: number; y: number; w: number; h: number; label: string}[];
  veil?: {from: number; until: number; x: number; y: number; w: number; h: number};
  cycle?: {names: string[]; x: number; y: number; w: number; h: number; from: number};
};
const GAMES: [string, number][] = [['moto', 3], ['school', 5], ['neon', 4], ['jungle', 5], ['tower', 3]];
const GP = 'x/gp_full';
const seq = (g: string, n: number) => Array.from({length: n}, (_, i) => `x/seq_${g}_${i}`);
const GAMECAM: Key[] = [[0, 800, 400, 1.2], [0.3, 984, 410, 1.9], [1, 984, 430, 2.05]];
export const SCRIPTS: Record<string, Script> = {
  filter: {tag: ['🗓', '30 derniers jours'], tagAt: 0.27, shots: [['x/f0', 0], ['x/f1h', 0.13], ['x/f2_load', 0.27], ['x/f_full', 0.38]], clicks: [0.12, 0.26],
    veil: {from: 0.27, until: 0.38, x: 248, y: 250, w: 1032, h: 560},
    cam: [[0, 640, 400, 1], [0.11, 430, 190, 1.9], [0.26, 440, 240, 2.1], [0.36, 520, 300, 1.7], [0.42, 764, 420, 1.5], [0.5, 764, 470, 1.5], [1, 764, 3380, 1.5]],
    mouse: [[0, 900, 560], [0.11, 343, 166], [0.17, 343, 190], [0.25, 340, 239], [0.4, 560, 420], [1, 700, 3500]]},
  players: {tag: ['👥', 'joueurs en direct'], tagAt: 0.5, shots: [['x/tl', 0], [GP, 0.26]], clicks: [0.24, 0.72],
    cam: [[0, 640, 400, 1], [0.22, 700, 330, 1.7], [0.27, 764, 330, 1.25], [0.45, 840, 280, 2.3], [0.62, 520, 640, 2.1], [1, 540, 650, 2.3]],
    mouse: [[0, 980, 620], [0.22, 722, 310], [0.3, 900, 420], [0.7, 640, 560], [1, 600, 650]],
    over: [{img: 'x/gp_30', x: 248, y: 518, w: 1032, from: 0.74}]},
  gamepage: {tag: ['📊', 'toute la fiche du jeu'], tagAt: 0.15, shots: [[GP, 0]],
    cam: [[0, 764, 300, 1.25], [0.12, 764, 330, 1.25], [0.38, 764, 1250, 1.3], [0.62, 764, 2150, 1.3], [0.84, 764, 3500, 1.3], [1, 764, 4300, 1.3]]},
  revenue: {tag: ['💰', 'ce que le jeu génère par mois'], tagAt: 0.4, green: true, shots: [[GP, 0]], ring: {u: 0.42, x: 1024, y: 780, w: 226, h: 40},
    cam: [[0, 764, 760, 1.25], [0.4, 1090, 820, 3.3], [0.7, 1090, 830, 3.5], [1, 764, 960, 1.6]]},
  gamepasses: {tag: ['🎟', 'ses game pass et leurs prix'], tagAt: 0.2, shots: [[GP, 0]],
    cam: [[0, 764, 3060, 1.3], [0.2, 620, 3300, 2.0], [0.55, 900, 3520, 2.0], [0.8, 640, 3900, 1.9], [1, 900, 4250, 1.9]]},
  geo: {tag: ['🌍', 'où jouent ses joueurs'], tagAt: 0.2, shots: [[GP, 0]],
    cam: [[0, 764, 1880, 1.3], [0.35, 560, 1930, 2.1], [0.7, 1050, 1900, 2.5], [1, 760, 2110, 1.9]]},
  forecast: {tag: ['📈', 'tendance et prévision'], tagAt: 0.2, shots: [[GP, 0]],
    cam: [[0, 764, 1330, 1.3], [0.4, 520, 1250, 2.4], [0.75, 900, 1250, 2.4], [1, 764, 1450, 1.6]]},
  thumbnail: {tag: ['🖼', 'miniature générée'], tagAt: 0.74, green: true, shots: [['x/th0', 0], ['x/th_think', 0.3], ['x/th_plan', 0.42], ['x/th_gen', 0.6], ['x/th_done', 0.72]], clicks: [0.28, 0.58],
    type: {text: 'Une miniature pour mon jeu Escape Prison : un prisonnier qui court, des gardes, style cartoon', x: 432, y: 176, w: 660, h: 60, a: 0.03, b: 0.24, until: 0.3},
    cam: [[0, 764, 230, 1.7], [0.28, 800, 240, 1.75], [0.31, 700, 190, 1.9], [0.42, 700, 200, 1.95], [0.44, 620, 260, 1.9], [0.58, 560, 330, 2.0], [0.62, 700, 400, 1.7], [0.72, 700, 420, 1.75], [0.74, 764, 250, 1.6], [1, 764, 245, 1.72]],
    mouse: [[0.2, 900, 420], [0.28, 1085, 290], [0.4, 800, 520], [0.58, 450, 381], [0.7, 700, 560], [1, 760, 520]]},
  model3d: {tag: ['🧌', 'modèle 3D animé'], tagAt: 0.36, green: true, shots: [['x/m0', 0], ['x/g3_done', 0.3]], clicks: [0.28],
    type: {text: 'Un gobelin guerrier vert avec une petite armure en cuir, de grandes oreilles pointues', x: 432, y: 400, w: 660, h: 56, a: 0.03, b: 0.24, until: 0.3},
    cam: [[0, 764, 450, 1.7], [0.28, 800, 460, 1.75], [0.32, 764, 400, 1.25], [0.45, 984, 400, 2.05], [1, 984, 430, 2.16]],
    mouse: [[0.2, 900, 620], [0.28, 1085, 513], [0.4, 1000, 700]],
    vid: {src: 'clips/goblin.mp4', x: 688, y: 100, w: 592, h: 700, from: 0.3, frames: 210},
    pills: [{u: 0.3, x: 700, y: 65, w: 76, h: 28, label: 'Attente'}, {u: 0.47, x: 782, y: 65, w: 62, h: 28, label: 'Marche'}, {u: 0.6, x: 849, y: 65, w: 60, h: 28, label: 'Course'}, {u: 0.73, x: 966, y: 65, w: 63, h: 28, label: 'Attaque'}, {u: 0.87, x: 1101, y: 65, w: 62, h: 28, label: 'Victoire'}]},
  creategame: {tag: ['📝', 'le plan du jeu'], tagAt: 0.45, shots: [['x/h0', 0], ['x/pz_think', 0.25], ['x/pz_plan', 0.4], ['x/st_moto', 0.68]], clicks: [0.23, 0.66, 0.9],
    type: {text: 'Un tycoon de pizzeria : tu cuisines, tu sers les clients, tu agrandis ton restaurant. Rebirths et classement.', x: 424, y: 272, w: 680, h: 72, a: 0.02, b: 0.19, until: 0.25},
    cam: [[0, 764, 330, 1.6], [0.23, 800, 340, 1.7], [0.27, 470, 380, 1.9], [0.4, 470, 300, 2.1], [0.64, 470, 470, 2.1], [0.68, 800, 400, 1.2], [0.8, 984, 410, 1.8], [0.9, 1130, 170, 2.5], [1, 1130, 180, 2.6]],
    mouse: [[0.15, 900, 560], [0.23, 1093, 388], [0.4, 600, 640], [0.66, 434, 563], [0.75, 900, 500], [0.89, 1226, 24], [1, 1200, 60]],
    cycle: {names: seq('moto', 3), x: 689, y: 48, w: 591, h: 752, from: 0.68}},
  ideas: {tag: ['💡', 'idées de jeux'], tagAt: 0.2, shots: [['x/ideas', 0]], clicks: [0.85],
    type: {text: 'Un jeu où tu élèves des dragons et tu les fais combattre', x: 424, y: 186, w: 640, h: 60, a: 0.1, b: 0.7, until: 2},
    cam: [[0, 764, 300, 1.2], [0.3, 764, 230, 1.75], [1, 800, 240, 1.85]], mouse: [[0.5, 900, 420], [0.84, 1084, 288], [1, 1084, 288]]},
  analysis: {tag: ['🧪', 'analyse de ton idée'], tagAt: 0.2, shots: [['x/analysis', 0]], clicks: [0.85],
    type: {text: 'Un tycoon où tu gères une pizzeria et tu débloques des recettes', x: 424, y: 186, w: 640, h: 60, a: 0.1, b: 0.7, until: 2},
    cam: [[0, 764, 300, 1.2], [0.3, 764, 230, 1.75], [1, 800, 240, 1.85]], mouse: [[0.5, 900, 420], [0.84, 1084, 288], [1, 1084, 288]]},
  results: {tag: ['✅', 'des jeux créés avec Builblox'], tagAt: 0.1, green: true, shots: GAMES.map(([g], i) => [`x/st_${g}`, i / GAMES.length] as [string, number]),
    cam: GAMES.flatMap((_, i) => [[i / GAMES.length, 984, 400, 1.95], [(i + 0.999) / GAMES.length, 984, 440, 2.12]] as Key[])},
  download: {tag: ['⬇️', 'Télécharger pour Roblox Studio'], tagAt: 0.5, shots: [['x/st_moto', 0]], clicks: [0.5], ring: {u: 0.5, x: 1150, y: 2, w: 132, h: 44},
    cam: [[0, 984, 400, 1.6], [0.45, 1130, 150, 2.6], [1, 1130, 170, 2.7]], mouse: [[0, 900, 420], [0.48, 1226, 24], [1, 1180, 120]],
    cycle: {names: seq('moto', 3), x: 689, y: 48, w: 591, h: 752, from: 0}},
};
GAMES.forEach(([g, n]) => { SCRIPTS[`result_${g}`] = {tag: ['✅', 'ton jeu est prêt'], tagAt: 0.3, green: true, shots: [[`x/st_${g}`, 0]], cam: GAMECAM, cycle: {names: seq(g, n), x: 689, y: 48, w: 591, h: 752, from: 0}}; });
export const CLIP_SECONDS: Record<string, number> = {trailer: 6, filter: 11, players: 7, gamepage: 9, revenue: 5, gamepasses: 7, geo: 6, forecast: 5, thumbnail: 9, model3d: 10, creategame: 12, ideas: 4, analysis: 4, results: 9, download: 4, result_moto: 4, result_school: 4, result_neon: 4, result_jungle: 4, result_tower: 4};
const Scripted: React.FC<{f: number; a: number; b: number; sc: Script}> = ({f, a, b, sc}) => {
  const d = Math.max(1, b - a), u = (f - a) / d, F = (x: number) => Math.round(a + d * x);
  const shot = [...sc.shots].reverse().find(([, from]) => u >= from) ?? sc.shots[0];
  const m = sc.mouse ? along(u, sc.mouse) : null, click = (sc.clicks ?? []).map(F).filter((c) => f >= c).pop();
  const ty = sc.type, cy = sc.cycle, pill = sc.pills ? [...sc.pills].reverse().find((x) => u >= x.u) : null;
  return (
    <View cam={along(u, sc.cam)}>
      <Shot name={shot[0]} />
      {(sc.over ?? []).filter((o) => u >= o.from && (o.until == null || u < o.until)).map((o, i) => <Img key={i} src={staticFile(`cap/${o.img}.jpg`)} style={{position: 'absolute', left: o.x, top: o.y, width: o.w, borderRadius: o.r}} />)}
      {ty && u < ty.until ? <div style={{position: 'absolute', left: ty.x, top: ty.y, width: ty.w, height: ty.h, background: '#fff', fontFamily: SANS, fontSize: ty.size ?? 16, lineHeight: 1.45, color: INK, padding: '4px 2px', boxSizing: 'border-box'}}>{ty.text.slice(0, Math.round(ci(u, [ty.a, ty.b], [0, ty.text.length])))}<span style={{color: BLUE, opacity: f % 16 < 9 ? 1 : 0}}>|</span></div> : null}
      {sc.vid && u >= sc.vid.from ? <div style={{position: 'absolute', left: sc.vid.x, top: sc.vid.y, width: sc.vid.w, height: sc.vid.h, overflow: 'hidden'}}><Sequence from={F(sc.vid.from)} layout="none"><Loop durationInFrames={sc.vid.frames}><OffthreadVideo src={staticFile(sc.vid.src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} /></Loop></Sequence></div> : null}
      {cy && u >= cy.from ? <div style={{position: 'absolute', left: cy.x, top: cy.y, width: cy.w, height: cy.h, overflow: 'hidden', background: '#000'}}>{cy.names.map((n, i) => { const t = (f - F(cy.from)) / 24, k = Math.min(cy.names.length - 1, Math.floor(t)); return i <= k && i >= k - 1 ? <Img key={n} src={staticFile(`cap/${n}.jpg`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: i === k && k > 0 ? ci(t - k, [0, 0.3], [0, 1]) : 1, transform: `scale(${1.02 + 0.05 * (t - i)})`}} /> : null; })}</div> : null}
      {sc.pills ? sc.pills.map((x, i) => u >= sc.pills![0].u ? <div key={i} style={{position: 'absolute', left: x.x, top: x.y, width: x.w, height: x.h, borderRadius: 14, background: pill === x ? '#335FFF' : '#3B4252', color: '#fff', fontFamily: SANS, fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pill === x ? 1 + 0.12 * (1 - ci(f, [F(x.u), F(x.u) + 8], [0, 1])) : 1})`}}>{x.label}</div> : null) : null}
      {sc.veil && u >= sc.veil.from && u < sc.veil.until ? <div style={{position: 'absolute', left: sc.veil.x, top: sc.veil.y, width: sc.veil.w, height: sc.veil.h, background: 'rgba(255,255,255,0.78)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 44, height: 44, borderRadius: 22, border: '5px solid #DCE3FF', borderTopColor: '#335FFF', transform: `rotate(${f * 18}deg)`}} /></div> : null}
      {sc.ring && u >= sc.ring.u ? <div style={{position: 'absolute', left: sc.ring.x, top: sc.ring.y, width: sc.ring.w, height: sc.ring.h, borderRadius: 10, border: `3px solid ${BLUE}`, opacity: sp(f, F(sc.ring.u), 12, 200), transform: `scale(${1.25 - 0.25 * sp(f, F(sc.ring.u), 12, 200)})`}} /> : null}
      {m ? <Mouse x={m.x} y={m.y} f={f} click={click} /> : null}
    </View>
  );
};
const IDEA = 'Un jeu où tu élèves des animaux, tu les vends et tu agrandis ta ferme. Map colorée, boutique et classement.';
export const Clip: React.FC<{clip: string; trailer?: string; src?: string; tall?: boolean; frames?: number; durationInFrames: number; bg?: string}> = ({clip, trailer, src, tall, frames, durationInFrames, bg = '#0B0D12'}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: bg}}><div style={{position: 'absolute', left: 30 - WX, top: 30 - WY, width: 1080, height: 1920}}><Broll f={f} s={{kind: 'broll', clip, trailer, src, tall, frames, a: 0, b: durationInFrames} as any} first={false} /></div></AbsoluteFill>;
};
const Broll: React.FC<{f: number; s: Scene; first: boolean}> = ({f, s, first}) => {
  const {a, b} = s, d = Math.max(1, b - a), u = (f - a) / d, F = (x: number) => Math.round(a + d * x);
  const enter = first ? sp(f, a, 16, 150) : 1, wipe = first ? 0 : ci(f, [a, a + 3, a + 9], [0.55, 0.4, 0]);
  let url = 'builblox.com', body: React.ReactNode = null, tag: React.ReactNode = null, tagAt = F(0.25);
  const clip = s.clip;
  if (clip === 'home') {
    url = 'builblox.com'.slice(0, Math.max(0, Math.round((f - a - 3) / 1.5)));
    body = <View cam={along(u, [[0, 640, 380, 1], [1, 640, 360, 1.14]])}><Shot name="home_typed" /><div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: '#fff'}} /></View>;
  } else if (clip === 'trackblox') {
    const c = 0.42, m = along(u, [[0.05, 900, 700], [c, 72, 134], [1, 200, 190]]);
    body = <View cam={along(u, [[0, 640, 380, 1], [c, 640, 380, 1], [c + 0.25, 330, 300, 1.7], [1, 420, 330, 1.5]])}><Shot name={u < c ? 'home_typed' : 'tb0'} />{u < c ? <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: '#fff'}} /> : null}<Mouse x={m.x} y={m.y} f={f} click={F(c)} /></View>;
    tag = <><Emo c="📈" size={30} />TrackBlox</>; tagAt = F(c);
  } else if (clip === 'filter') {
    const c1 = 0.3, c2 = 0.6, m = along(u, [[0, 200, 190], [c1, 344, 166], [c1 + 0.1, 344, 190], [c2, 340, 239], [1, 420, 330]]);
    body = <View cam={along(u, [[0, 420, 330, 1.5], [c1, 470, 230, 2.1], [1, 470, 250, 2.1]])}><Shot name={u < c1 ? 'tb0' : u < c2 ? 'tb1' : 'tb2'} /><Mouse x={m.x} y={m.y} f={f} click={u < c2 ? F(c1) : F(c2)} /></View>;
    tag = <><Emo c="🗓" size={30} />30 derniers jours</>; tagAt = F(c2);
  } else if (clip === 'topgame') {
    const c = 0.35, ring = sp(f, F(c), 12, 200), m = along(u, [[0, 420, 330], [c, 366, 420], [1, 366, 420]]);
    body = <View cam={along(u, [[0, 470, 250, 2.1], [c, 400, 440, 2.3], [1, 400, 450, 2.45]])}><Shot name="tb2" />{u >= c ? <div style={{position: 'absolute', left: 279, top: 266, width: 173, height: 340, borderRadius: 14, border: `4px solid ${BLUE}`, boxShadow: `0 0 0 ${2000 * ring}px rgba(11,13,18,${0.45 * ring})`, opacity: ring}} /> : null}<Mouse x={m.x} y={m.y} f={f} /></View>;
    tag = <><Emo c="🔥" size={30} />le jeu qui cartonne</>; tagAt = F(c);
  } else if (clip === 'capture') {
    const c = F(0.3), flash = ci(f, [c, c + 3, c + 12], [0, 1, 0]);
    body = <><View cam={along(u, [[0, 640, 420, 1.05], [1, 640, 420, 1.12]])}><Shot name="game0" /></View>{flash > 0 ? <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} /> : null}{f >= c - 2 ? <div style={{position: 'absolute', inset: 16 * ci(f, [c - 2, c + 6], [0, 1], EXPO), border: `6px dashed ${BLUE}`, borderRadius: 18, opacity: ci(f, [c - 2, c + 2], [0, 1])}} /> : null}</>;
    tag = <><Emo c="📸" size={30} />screen</>; tagAt = c;
  } else if (clip === 'chatgpt') {
    url = 'chatgpt.com';
    const ASK: string = s.ask || 'Fais-moi une idée de jeu similaire', idea: string = s.idea || IDEA, t0 = F(0.1), t1 = F(0.5), sendAt = F(0.56), sent = f >= sendAt;
    const typed = ASK.slice(0, Math.round(ci(f, [t0, t1], [0, ASK.length]))), n = Math.round(ci(f, [sendAt + 6, b - 4], [0, idea.length])), up = sp(f, sendAt, 16, 190);
    body = (
      <div style={{position: 'absolute', inset: 0, fontFamily: SANS, color: INK}}>
        <div style={{position: 'absolute', left: 32, top: 26, display: 'flex', alignItems: 'center', gap: 14, fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em'}}><Img src={staticFile('openai.svg')} style={{width: 48, height: 48}} />ChatGPT</div>
        {!sent ? <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontSize: 50, fontWeight: 600, letterSpacing: '-0.03em'}}>Comment puis-je t'aider ?</div> : (
          <>
            <div style={{position: 'absolute', right: 40, top: 100, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, opacity: up, transform: `translateY(${(1 - up) * 240}px)`}}>
              <div style={{width: 230, height: 130, borderRadius: 18, overflow: 'hidden', border: '2px solid #E3E4EA', position: 'relative'}}><Img src={staticFile('cap/game0.jpg')} style={{position: 'absolute', left: -136, top: -4, width: 460}} /></div>
              <div style={{padding: '14px 24px', borderRadius: 28, background: '#F1F1F4', fontSize: ASK.length > 36 ? 25 : 31, fontWeight: 500, maxWidth: 780}}>{ASK}</div>
            </div>
            {f >= sendAt + 6 ? <div style={{position: 'absolute', left: 36, top: 322, display: 'flex', gap: 16, width: 800}}>
              <div style={{width: 52, height: 52, borderRadius: 26, border: '2px solid #E3E4EA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Img src={staticFile('openai.svg')} style={{width: 30, height: 30}} /></div>
              <div style={{fontSize: 31, lineHeight: 1.36, fontWeight: 500, paddingTop: 4}}>{idea.slice(0, n)}{n < idea.length ? <span style={{color: BLUE}}>▍</span> : null}</div>
            </div> : null}
          </>
        )}
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 34, borderRadius: 36, background: '#fff', border: `2.5px solid ${sent ? '#E3E4EA' : BLUE}`, boxShadow: sent ? '0 10px 30px -14px rgba(11,13,18,0.3)' : '0 0 0 7px rgba(79,116,255,0.16), 0 16px 40px -16px rgba(11,13,18,0.35)', padding: '20px 22px 18px 26px', transform: `scale(${1 - 0.03 * ci(f, [sendAt - 1, sendAt + 2, sendAt + 8], [0, 1, 0])})`}}>
          {!sent ? <div style={{width: 150, height: 86, borderRadius: 14, overflow: 'hidden', border: '2px solid #E3E4EA', position: 'relative', marginBottom: 14, transform: `scale(${sp(f, a + 6, 11, 230)})`, transformOrigin: '0 100%'}}><Img src={staticFile('cap/game0.jpg')} style={{position: 'absolute', left: -88, top: -3, width: 300}} /></div> : null}
          <div style={{fontSize: 34, fontWeight: 500, minHeight: 46, whiteSpace: 'nowrap', overflow: 'hidden', color: sent || !typed ? '#9A9FAE' : INK}}>{sent ? 'Poser une question' : typed || 'Poser une question'}{!sent && typed ? <span style={{color: BLUE, opacity: f % 16 < 9 ? 1 : 0}}>|</span> : null}</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12}}>
            <div style={{width: 52, height: 52, borderRadius: 26, border: '2px solid #E3E4EA', fontSize: 36, lineHeight: '46px', textAlign: 'center', color: '#5B6170'}}>+</div>
            <div style={{width: 58, height: 58, borderRadius: 29, background: !sent && typed.length > 3 ? INK : '#D5D7DE', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.18 * ci(f, [sendAt - 2, sendAt + 1, sendAt + 6], [0, 1, 0])})`}}>
              <svg width="30" height="30" viewBox="0 0 24 24"><path d="M12 19V6M6 12l6-6 6 6" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </div>
        {f >= t1 - 4 && f < sendAt + 10 ? <Mouse x={ci(f, [t1 - 4, sendAt - 2], [600, 858], INOUT)} y={ci(f, [t1 - 4, sendAt - 2], [420, 622], INOUT)} f={f} click={sendAt} /> : null}
      </div>
    );
  } else if (clip === 'paste') {
    const p = F(0.3), c = F(0.82), paste = ci(f, [p, p + 3], [0, 1]);
    body = <View cam={along(u, [[0, 765, 300, 1.25], [0.25, 765, 300, 1.62], [0.8, 765, 300, 1.62], [1, 765, 300, 1.75]])}><Shot name="home_typed" /><div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: '#fff', opacity: 1 - paste}} />{f >= p && f < p + 16 ? <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: 'rgba(51,95,255,0.22)', borderRadius: 8, opacity: 1 - ci(f, [p + 6, p + 16], [0, 1])}} /> : null}<Mouse x={ci(f, [p + 10, c - 2], [820, 1092], INOUT)} y={ci(f, [p + 10, c - 2], [470, 388], INOUT)} f={f} click={c} /></View>;
    tag = <>⌘V · prompt collé</>; tagAt = p + 2;
  } else if (clip === 'ready' || clip === 'publish') {
    const c = F(0.55), pub = clip === 'publish' && f >= c;
    body = (
      <>
        <Sequence from={a} layout="none"><OffthreadVideo src={staticFile('clips/g4.mp4')} muted startFrom={clip === 'publish' ? 60 : 0} style={{position: 'absolute', left: 0, top: 0, width: WW, height: WH, objectFit: 'cover', transform: `scale(${1.02 + (f - a) * 0.0012})`}} /></Sequence>
        {clip === 'publish' ? <div style={{position: 'absolute', right: 26, bottom: 26, display: 'flex', alignItems: 'center', gap: 12, padding: '18px 30px', borderRadius: 22, background: pub ? '#12B76A' : BLUE, color: '#fff', fontFamily: SANS, fontSize: 36, fontWeight: 700, boxShadow: '0 16px 40px -10px rgba(0,0,0,0.7)', transform: `scale(${sp(f, a + 4, 12, 220) * (1 - 0.08 * ci(f, [c - 2, c + 1, c + 6], [0, 1, 0]))})`, transformOrigin: '100% 100%'}}><Roblox size={38} />{pub ? 'Publié sur Roblox ✓' : 'Publier sur Roblox'}</div> : null}
        {clip === 'publish' ? <Mouse x={ci(f, [a + 6, c - 2], [420, 720], INOUT)} y={ci(f, [a + 6, c - 2], [380, 620], INOUT)} f={f} click={c} /> : null}
      </>
    );
    if (clip === 'ready') { tag = <>✓ ton jeu est prêt</>; tagAt = F(0.3); }
  }
  if (clip === 'custom' && s.src) {
    const n = Math.max(15, s.frames ?? 150);
    body = (
      <Sequence from={a} layout="none"><Loop durationInFrames={n}>
        {s.tall ? <OffthreadVideo src={s.src} muted style={{position: 'absolute', left: 0, top: 0, width: WW, height: WH, objectFit: 'cover', filter: 'blur(26px) brightness(0.6)', transform: 'scale(1.15)'}} /> : null}
        <OffthreadVideo src={s.src} muted style={s.tall ? {position: 'absolute', left: (WW - WH * 0.5625) / 2, top: 0, width: WH * 0.5625, height: WH, objectFit: 'cover'} : {position: 'absolute', left: 0, top: 0, width: WW, height: WH, objectFit: 'cover'}} />
      </Loop></Sequence>
    );
    url = '';
  }
  if (clip === 'trailer') {
    const T: Record<string, [string, boolean, number]> = {anime: ['anime_pc', false, 180], gta: ['gta_pc', false, 30], templerun: ['templerun_mobile', true, 60]};
    const names = Object.keys(T), [file, tall, skip] = T[names.includes(s.trailer) ? s.trailer : names[Math.floor(a / 5) % names.length]], src = staticFile(`clips/trailers/${file}.mp4`), from = Math.round((s.start ?? 0) * 30) + skip;
    body = (
      <Sequence from={a} layout="none">
        {tall ? <OffthreadVideo src={src} muted startFrom={from} style={{position: 'absolute', left: 0, top: 0, width: WW, height: WH, objectFit: 'cover', filter: 'blur(26px) brightness(0.6)', transform: 'scale(1.15)'}} /> : null}
        <OffthreadVideo src={src} muted startFrom={from} style={tall ? {position: 'absolute', left: (WW - WH * 0.5625) / 2, top: 0, width: WH * 0.5625, height: WH} : {position: 'absolute', left: 0, top: 0, width: WW, height: WH, objectFit: 'cover', transform: `scale(${1.02 + (f - a) * 0.0006})`}} />
      </Sequence>
    );
    tag = <><Emo c="🎮" size={30} />créé avec Builblox</>; tagAt = F(0.15);
  }
  const key = clip === 'result' ? `result_${GAMES.some(([g]) => g === s.game) ? s.game : GAMES[Math.floor(a / 7) % GAMES.length][0]}` : clip, sc = SCRIPTS[key];
  if (sc) { url = sc.url ?? 'builblox.com'; body = <Scripted f={f} a={a} b={b} sc={sc} />; if (sc.tag) { tag = <><Emo c={sc.tag[0]} size={30} />{sc.tag[1]}</>; tagAt = F(sc.tagAt ?? 0.25); } }
  if (s.caption) tag = <>{s.caption}</>;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, enter * 2), transform: `translateY(${(1 - enter) * 50}px)`}}>
      {url ? <Url text={url} /> : null}
      <Win>{body}{wipe > 0 ? <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: wipe}} /> : null}</Win>
      {tag ? <In f={f} at={tagAt} out={b} style={{position: 'absolute', right: WX + 16, top: WY + WH - 30}}><Tag style={{boxShadow: '0 12px 30px -8px #000', ...(clip === 'ready' || sc?.green ? {background: '#12B76A', color: '#fff'} : {})}}>{tag}</Tag></In> : null}
    </div>
  );
};

/* ───────── subtitles: two words at a time ───────── */
type Chunk = {w: Word[]; a: number; b: number};
const chunks = (words: Word[], max = 2): Chunk[] => {
  const out: Chunk[] = []; let cur: Word[] = [];
  const flush = () => { if (cur.length) out.push({w: cur, a: cur[0][1], b: cur[cur.length - 1][2]}); cur = []; };
  words.forEach((w, i) => {
    cur.push(w);
    const nxt = words[i + 1], len = cur.reduce((n, x) => n + x[0].length, 0);
    if (/[.,?!:;]$/.test(w[0]) || (nxt && len + nxt[0].length > (max >= 3 ? 22 : 17)) || (max <= 2 && cur.length >= 2 && len > 7) || cur.length >= Math.max(1, Math.min(3, max === 2 ? 3 : max)) || (nxt && nxt[1] - w[2] > 9)) flush();
  });
  flush();
  out.forEach((c, i) => { c.b = out[i + 1] ? Math.min(out[i + 1].a, c.b + 14) : c.b + 14; });
  return out;
};
const Subs: React.FC<{f: number; y: number; list: Chunk[]; upper?: boolean; stress?: string}> = ({f, y, list, upper, stress = 'italic'}) => {
  const c = list.find((k) => f >= k.a - 1 && f < k.b);
  if (!c) return null;
  const total = c.w.reduce((n, x) => n + x[0].length, 0), k = (total > 15 ? 15 / total : 1) * (upper ? 0.88 : 1);
  const plain: React.CSSProperties = {fontFamily: SANS, fontWeight: 700, fontSize: 70 * k, letterSpacing: '-0.02em', color: '#fff', textShadow: '0 3px 18px rgba(0,0,0,0.9), 0 0 4px rgba(0,0,0,0.6)', lineHeight: 1, whiteSpace: 'nowrap', textTransform: upper ? 'uppercase' : undefined};
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: y, display: 'flex', justifyContent: 'center', alignItems: stress === 'pill' ? 'center' : 'baseline', gap: 20, pointerEvents: 'none'}}>
      {c.w.map(([t, a, , key], i) => {
        const txt = t.replace(/[.,!:;]+$/, ''), o = ci(f, [a - 1, a + 3], [0.25, 1]);
        const lift = `translateY(${ci(f, [a - 1, a + 5], [10, 0], EXPO)}px)`;
        const st: React.CSSProperties = !key ? {...plain, opacity: o}
          : stress === 'pill' ? {...plain, opacity: o, color: '#fff', background: BLUE, padding: `${10 * k}px ${20 * k}px ${14 * k}px`, borderRadius: 18 * k, textShadow: 'none', transform: `${lift} scale(${0.9 + 0.1 * sp(f, a, 12, 220)})`}
          : stress === 'color' ? {...plain, opacity: o, color: SKY, transform: lift}
          : {fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 92 * k, color: SKY, opacity: o, textShadow: '0 4px 22px rgba(0,0,0,0.85)', transform: lift, lineHeight: 1, whiteSpace: 'nowrap', textTransform: upper ? 'uppercase' : undefined};
        return <span key={i} style={st}>{txt}</span>;
      })}
    </div>
  );
};

/* soft sound cues, derived from the plan */
const cues = (scenes: Scene[], spans: [number, number][]) => {
  const out: [string, number, number][] = [];
  spans.forEach(([a, b], i) => { out.push([`s_swish${(i % 3) + 1}`, Math.max(0, a - 2), 0.2]); out.push([`s_swish${((i + 1) % 3) + 1}`, b, 0.18]); });
  scenes.forEach((s) => {
    const d = s.b - s.a, F = (x: number) => Math.round(s.a + d * x);
    if (s.kind === 'title') out.push(['s_swish1', s.a, 0.2]);
    if (s.kind === 'stat') { out.push(['s_pop', s.a + 2, 0.24]); out.push(['s_ding', Math.max(s.a + 14, Math.min(s.a + 40, s.b - 12)), 0.18]); }
    if (s.kind === 'list') { out.push(['s_pop', s.a + 2, 0.24]); (s.rows ?? []).slice(0, 3).forEach((r: any, i: number) => out.push(['s_pop', r.at ?? s.a + 14 + i * 12, 0.2])); }
    if (s.kind === 'strike') out.push(['s_pop', s.a + 2, 0.24]);
    if (s.kind === 'compare') { out.push(['s_pop', s.a + 4, 0.22]); out.push(['s_chime', s.at ?? Math.round(s.a + d * 0.5), 0.22]); }
    if (s.kind === 'broll') {
      const c: Record<string, [string, number][]> = {trackblox: [['s_tap', 0.42]], filter: [['s_tap', 0.3], ['s_tap', 0.6]], topgame: [['s_pop', 0.35]], capture: [['s_thump', 0.3]], chatgpt: [['s_tap', 0.56]], paste: [['s_pop', 0.3], ['s_tap', 0.82]], ready: [['s_chime', 0.3]], publish: [['s_tap', 0.55]]};
      (c[s.clip] ?? []).forEach(([n, x]) => out.push([n, F(x), n === 's_tap' ? 0.3 : 0.24]));
    }
  });
  return out.filter(([, at]) => at >= 0);
};

export const Auto: React.FC<AutoProps> = ({video, words, scenes, music, musicVolume = 0.1, durationInFrames, style}) => {
  const f = useCurrentFrame();
  applyStyle(style);
  /* the panel stays down across consecutive split scenes */
  const spans = React.useMemo(() => {
    const out: [number, number][] = [];
    scenes.filter((s) => s.kind !== 'title').forEach((s) => { const l = out[out.length - 1]; if (l && s.a - l[1] <= 14) l[1] = s.b; else out.push([s.a, s.b]); });
    return out;
  }, [scenes]);
  const subs = React.useMemo(() => chunks(words, style?.subsWords ?? 2), [words, style?.subsWords]);
  const sfx = React.useMemo(() => cues(scenes, spans), [scenes, spans]);
  const split = Math.max(0, ...spans.map(([a, b]) => sp(f, a - 2, 18, 140) * (b >= durationInFrames - 2 ? 1 : 1 - ci(f, [b - 2, b + 9], [0, 1], INOUT))));
  const seam = SEAM * split, drift = 1.02 + 0.012 * Math.sin(f / 70);
  const live = scenes.filter((s) => f >= s.a && f < s.b);
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill style={{transform: `translateY(${split * SHIFT}px) scale(${drift})`, transformOrigin: '50% 45%'}}>
        <OffthreadVideo src={video.startsWith('http') ? video : staticFile(video)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
      </AbsoluteFill>
      {split > 0.01 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: seam + 130, background: `linear-gradient(180deg, ${BG} 0, ${BG} ${Math.max(0, seam - 90)}px, ${alpha(BG, 0)} ${seam + 130}px)`}}>
          <div style={{position: 'absolute', left: 90, right: 90, top: seam - 420, height: 440, background: `radial-gradient(closest-side, ${alpha(BLUE, 0.26)}, ${alpha(BLUE, 0)})`, opacity: split}} />
        </div>
      ) : <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0) 34%)'}} />}
      {live.filter((s) => s.kind === 'title').map((s, i) => <Title key={`t${i}`} f={f} s={s} />)}
      <div style={{position: 'absolute', inset: 0, opacity: split > 0.6 ? Math.min(1, (split - 0.6) * 5) : 0}}>
        {live.filter((s) => s.kind !== 'title').map((s) => {
          const key = `${s.kind}${s.a}`;
          if (s.kind === 'stat') return <Stat key={key} f={f} s={s} />;
          if (s.kind === 'list') return <List key={key} f={f} s={s} />;
          if (s.kind === 'strike') return <Strike key={key} f={f} s={s} />;
          if (s.kind === 'compare') return <Compare key={key} f={f} s={s} />;
          const prev = scenes[scenes.indexOf(s) - 1];
          return <Broll key={key} f={f} s={s} first={!(prev && prev.kind === 'broll' && s.a - prev.b <= 14)} />;
        })}
      </div>
      <Subs f={f} y={split > 0.5 ? SEAM + 30 : 1320} list={subs} upper={Boolean(style?.subsUpper)} stress={style?.subsKey ?? 'italic'} />
      {music ? <Audio src={music.startsWith('http') ? music : staticFile(music)} volume={musicVolume} /> : null}
      {sfx.map(([n, at, v], i) => <Sequence key={i} from={at} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx/${n}.wav`)} volume={v * 0.6} /></Sequence>)}
    </AbsoluteFill>
  );
};
