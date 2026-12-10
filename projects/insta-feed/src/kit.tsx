import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

/* Builblox feed kit: dark canvas, a soft aurora in the brand blues, glass pieces, a prompt box, framed product captures. */
export const INK = '#07080C', CREAM = '#FAFAF7', BLUE = '#3A63FF', SKY = '#8FB4FF', ICE = '#E8F0FF', VIOLET = '#7B5CFF', CYAN = '#3CCBFF';
export const FONT = 'Geist, system-ui, sans-serif', SERIF = '"Playfair Display", Georgia, serif';
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

let fontsReady: Promise<void> | null = null;
const loadFonts = () => (fontsReady ??= (async () => {
  const faces = [[400, 'geist-latin-400-normal'], [500, 'geist-latin-500-normal'], [600, 'geist-latin-600-normal'], [700, 'geist-latin-700-normal']] as const;
  const all = faces.map(([w, f]) => new FontFace('Geist', `url(${staticFile(f + '.woff2')})`, {weight: String(w)}));
  all.push(new FontFace('Playfair Display', `url(${staticFile('playfair-display-latin-500-italic.woff2')})`, {weight: '500', style: 'italic'}));
  for (const f of all) { await f.load(); (document.fonts as any).add(f); }
})());
export const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => { loadFonts().then(() => continueRender(h), () => continueRender(h)); }, [h]);
  return null;
};

/* in(frame, start, length) → 0..1 eased */
export const useIn = (start: number, len = 24) => { const f = useCurrentFrame(); return interpolate(f, [start, start + len], [0, 1], {...clamp, easing: ease}); };
export const Rise: React.FC<{at?: number; y?: number; len?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at = 0, y = 40, len = 26, style, children}) => {
  const p = useIn(at, len);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * y}px)`, filter: `blur(${(1 - p) * 10}px)`, ...style}}>{children}</div>;
};

type Blob = [x: number, y: number, w: number, h: number, color: string, alpha: number, blur: number];
const SHAPES: Record<string, Blob[]> = {
  /* glow climbing from the bottom edge */
  rise: [[50, 104, 150, 78, '#1230E8', 1, 130], [38, 108, 110, 62, BLUE, 1, 120], [66, 112, 100, 54, VIOLET, 0.75, 120], [50, 116, 120, 44, SKY, 1, 100], [50, 122, 130, 34, ICE, 1, 80], [22, 118, 60, 30, CYAN, 0.8, 90]],
  /* a bright horizon arching across the middle, dark above and below */
  dome: [[50, 96, 170, 96, '#1230E8', 1, 120], [50, 104, 150, 84, BLUE, 1, 110], [50, 112, 132, 74, SKY, 1, 90], [50, 121, 124, 70, ICE, 0.95, 70], [50, 140, 150, 80, INK, 1, 60], [18, 92, 60, 40, VIOLET, 0.7, 110], [84, 94, 56, 36, CYAN, 0.6, 110]],
  /* light falling from the top right corner */
  corner: [[96, -6, 130, 80, '#1230E8', 1, 140], [100, -10, 100, 60, BLUE, 1, 120], [104, -14, 84, 44, SKY, 1, 100], [108, -16, 70, 30, ICE, 0.9, 80], [70, -12, 60, 34, VIOLET, 0.7, 110]],
  /* light pages: white paper, the blue glow climbing from the bottom or falling from a corner */
  lrise: [[50, 108, 160, 70, SKY, 0.95, 130], [28, 114, 100, 54, BLUE, 0.8, 130], [74, 116, 100, 50, VIOLET, 0.5, 130], [50, 122, 130, 38, BLUE, 0.85, 110], [16, 120, 60, 34, CYAN, 0.6, 100], [50, 132, 140, 30, '#1230E8', 0.9, 90]],
  lcorner: [[98, -4, 120, 70, SKY, 0.95, 140], [104, -10, 90, 54, BLUE, 0.8, 120], [72, -12, 60, 34, VIOLET, 0.45, 120], [110, -14, 70, 34, '#1230E8', 0.8, 100], [50, 128, 150, 36, SKY, 0.8, 120], [50, 134, 120, 26, BLUE, 0.8, 100]],
  /* the whole frame bathed in blue */
  flood: [[50, 50, 220, 160, '#1230E8', 1, 60], [30, 78, 130, 90, BLUE, 1, 130], [78, 24, 110, 80, VIOLET, 0.8, 130], [60, 104, 120, 60, SKY, 1, 110], [50, 118, 120, 40, ICE, 1, 80], [8, 10, 70, 50, '#0A1470', 0.9, 120]],
};
export const Aurora: React.FC<{shape?: keyof typeof SHAPES | string; power?: number; base?: string; lift?: number}> = ({shape = 'rise', power = 1, base = INK, lift = 0}) => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig();
  const k = width / 1080;
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      {SHAPES[shape].map(([x, y, w, h, c, a, blur], i) => {
        const dx = Math.sin(f / (38 + i * 7) + i * 1.7) * 3.2, dy = Math.cos(f / (46 + i * 5) + i) * 2.2, s = 1 + Math.sin(f / (52 + i * 9) + i * 2.3) * 0.05;
        const W = (w / 100) * width, H = (h / 100) * height * (shape === 'flood' ? 1 : 0.9);
        return <div key={i} style={{position: 'absolute', left: ((x + dx) / 100) * width - W / 2, top: ((y + dy - lift) / 100) * height - H / 2, width: W, height: H, borderRadius: '50%', background: c, opacity: Math.min(1, a * power), filter: `blur(${blur * k}px)`, transform: `scale(${s})`}} />;
      })}
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: String(shape).startsWith('l') ? 0.12 : 0.22}}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={7} /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0" /></filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Logo: React.FC<{h?: number; dark?: boolean; style?: React.CSSProperties}> = ({h = 44, dark, style}) => <Img src={staticFile(dark ? 'logo-black.png' : 'logo-white.png')} style={{height: h, display: 'block', ...style}} />;
export const Mark: React.FC<{h?: number; dark?: boolean; style?: React.CSSProperties}> = ({h = 44, dark, style}) => <Img src={staticFile(dark ? 'icon-black.png' : 'icon-white.png')} style={{height: h, display: 'block', ...style}} />;

export const H: React.FC<{size?: number; color?: string; align?: 'left' | 'center'; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 104, color = '#fff', align = 'left', style, children}) => (
  <div style={{fontFamily: FONT, fontWeight: 600, fontSize: size, lineHeight: 1.02, letterSpacing: '-0.045em', color, textAlign: align, whiteSpace: 'pre-line', ...style}}>{children}</div>
);
export const P: React.FC<{size?: number; color?: string; align?: 'left' | 'center'; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 38, color = 'rgba(255,255,255,.72)', align = 'left', style, children}) => (
  <div style={{fontFamily: FONT, fontWeight: 400, fontSize: size, lineHeight: 1.3, letterSpacing: '-0.02em', color, textAlign: align, whiteSpace: 'pre-line', ...style}}>{children}</div>
);

const ICONS: Record<string, React.ReactNode> = {
  gamepad: <><path d="M6 11h4M8 9v4" /><path d="M15 12h.01M18 10h.01" /><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6l-.7 6.7A2.4 2.4 0 0 0 4.4 18c.9 0 1.6-.4 2.2-1l1.2-1.4c.4-.4.9-.6 1.4-.6h5.6c.5 0 1 .2 1.4.6l1.2 1.4c.6.6 1.300 1 2.2 1a2.4 2.4 0 0 0 2.400-2.700l-.7-6.700a4 4 0 0 0-4-3.600Z" /></>,
  cube: <><path d="M21 8a2 2 0 0 0-1-1.700l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.700l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.300 7 8.700 5 8.700-5M12 22V12" /></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.100-3.100a2 2 0 0 0-2.800 0L6 21" /></>,
  chart: <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="m7 15 4-5 4 3 5-7" /></>,
  spark: <><path d="M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900Z" /><path d="M19 15v4M17 17h4M5 3v3M3.500 4.500h3" /></>,
  down: <><path d="M12 3v12M7 11l5 5 5-5" /><path d="M4 20h16" /></>,
  arrow: <path d="M12 19V5M6 11l6-6 6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="M5 12.500 10 17.500 19.500 7" />,
};
export const Icon: React.FC<{name: string; size?: number; color?: string; stroke?: number; draw?: number}> = ({name, size = 48, color = '#fff', stroke = 1.6, draw = 1}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{display: 'block', strokeDasharray: draw < 1 ? 100 : undefined, strokeDashoffset: draw < 1 ? 100 * (1 - draw) : undefined}}>{ICONS[name]}</svg>
);

/* A slab of glass: bright rim on top, soft inner light, the aurora blurred behind it. */
export const Glass: React.FC<{w: number; h?: number; r?: number; style?: React.CSSProperties; children?: React.ReactNode; tint?: number}> = ({w, h = w, r = w * 0.27, style, children, tint = 0.1}) => (
  <div style={{width: w, height: h, borderRadius: r, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(160deg, rgba(255,255,255,${tint + 0.12}) 0%, rgba(255,255,255,${tint * 0.4}) 45%, rgba(10,14,40,.28) 100%)`, backdropFilter: 'blur(28px) saturate(1.3)', boxShadow: 'inset 0 1.500px 0 rgba(255,255,255,.55), inset 0 0 0 1.500px rgba(255,255,255,.16), inset 0 -30px 60px rgba(120,160,255,.14), 0 40px 90px rgba(0,6,40,.55)', ...style}}>{children}</div>
);

export const Prompt: React.FC<{text: string; typed?: number; w?: number; dark?: boolean; chip?: string; press?: number; size?: number; lines?: number}> = ({text, typed, w = 860, dark, chip = 'Build', press = 0, size = 40, lines = 2}) => {
  const f = useCurrentFrame();
  const n = typed === undefined ? text.length : Math.max(0, Math.min(text.length, Math.floor(typed)));
  const typing = typed !== undefined && n < text.length;
  const fg = dark ? '#fff' : '#15161D', mute = dark ? 'rgba(255,255,255,.5)' : 'rgba(21,22,29,.45)';
  const btn = size * 1.6;
  return (
    <div style={{width: w, borderRadius: size * 0.95, padding: `${size * 0.85}px ${size * 0.9}px ${size * 0.7}px`, background: dark ? 'rgba(14,16,24,.82)' : '#fff', boxShadow: dark ? 'inset 0 0 0 1.500px rgba(255,255,255,.14), 0 30px 80px rgba(0,4,30,.5)' : '0 2px 0 rgba(255,255,255,.9) inset, 0 40px 100px rgba(0,10,70,.45), 0 0 0 1px rgba(255,255,255,.6)', fontFamily: FONT, boxSizing: 'border-box'}}>
      <div style={{fontSize: size, lineHeight: 1.28, letterSpacing: '-0.02em', color: fg, fontWeight: 450, minHeight: size * 1.28 * lines}}>
        {text.slice(0, n)}<span style={{display: 'inline-block', width: Math.max(2, size * 0.07), height: size * 0.98, background: BLUE, verticalAlign: '-12%', marginLeft: 3, opacity: typed === undefined ? 0 : typing || Math.floor(f / 14) % 2 === 0 ? 1 : 0}} />
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: size * 0.4, marginTop: size * 0.7}}>
        <div style={{width: btn * 0.86, height: btn * 0.86, borderRadius: '50%', boxShadow: `inset 0 0 0 1.500px ${dark ? 'rgba(255,255,255,.2)' : 'rgba(21,22,29,.14)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="plus" size={size * 0.7} color={mute} stroke={1.8} /></div>
        <div style={{height: btn * 0.86, padding: `0 ${size * 0.6}px`, borderRadius: 999, boxShadow: `inset 0 0 0 1.500px ${dark ? 'rgba(255,255,255,.2)' : 'rgba(21,22,29,.14)'}`, display: 'flex', alignItems: 'center', gap: size * 0.25, fontSize: size * 0.68, color: mute, fontWeight: 500}}><Img src={staticFile(dark ? 'icon-white.png' : 'icon-black.png')} style={{height: size * 0.5, opacity: 0.55, display: 'block'}} />{chip}</div>
        <div style={{flex: 1}} />
        <div style={{width: btn, height: btn, borderRadius: '50%', background: n > 0 ? BLUE : dark ? 'rgba(255,255,255,.16)' : 'rgba(21,22,29,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - press * 0.14})`, boxShadow: n > 0 ? `0 10px 30px rgba(58,99,255,.55), 0 0 0 ${press * 14}px rgba(58,99,255,${0.25 * press})` : 'none'}}><Icon name="arrow" size={size * 0.86} stroke={2.2} /></div>
      </div>
    </div>
  );
};

/* A product capture in a rounded frame with a lit rim, like a screen floating over the glow. */
export const Frame: React.FC<{src: string; w: number; h: number; r?: number; pos?: string; style?: React.CSSProperties; fit?: 'cover' | 'contain'}> = ({src, w, h, r = 36, pos = 'center', style, fit = 'cover'}) => (
  <div style={{width: w, height: h, borderRadius: r, padding: 10, background: 'linear-gradient(180deg, rgba(255,255,255,.34), rgba(255,255,255,.08))', boxShadow: '0 50px 120px rgba(0,6,50,.6), inset 0 1.500px 0 rgba(255,255,255,.6)', boxSizing: 'border-box', ...style}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: fit, objectPosition: pos, borderRadius: r - 10, display: 'block', background: '#fff'}} />
  </div>
);

export const Pill: React.FC<{children: React.ReactNode; size?: number; glow?: boolean; style?: React.CSSProperties}> = ({children, size = 44, glow, style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.4, height: size * 2, padding: `0 ${size * 0.9}px`, borderRadius: 999, fontFamily: FONT, fontSize: size, fontWeight: 500, letterSpacing: '-0.02em', color: '#fff', background: 'rgba(12,14,22,.86)', boxShadow: glow ? `inset 0 0 0 2.500px ${SKY}, 0 0 60px rgba(58,99,255,.75), 0 0 0 1px ${BLUE}` : 'inset 0 0 0 1.500px rgba(255,255,255,.18)', whiteSpace: 'nowrap', ...style}}>{children}</div>
);

export const Tag: React.FC<{children: React.ReactNode; dark?: boolean; style?: React.CSSProperties}> = ({children, dark, style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, height: 56, padding: '0 24px', borderRadius: 999, fontFamily: FONT, fontSize: 27, fontWeight: 500, letterSpacing: '-0.01em', color: dark ? '#15161D' : '#fff', background: dark ? 'rgba(21,22,29,.06)' : 'rgba(255,255,255,.12)', boxShadow: `inset 0 0 0 1.500px ${dark ? 'rgba(21,22,29,.12)' : 'rgba(255,255,255,.22)'}`, backdropFilter: 'blur(14px)', ...style}}>{children}</div>
);

/* Footer every post shares: the wordmark on the left, a short label on the right. */
export const Foot: React.FC<{right?: string; dark?: boolean; top?: boolean}> = ({right = 'builblox.com', dark, top}) => (
  <div style={{position: 'absolute', left: 72, right: 72, [top ? 'top' : 'bottom']: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'} as React.CSSProperties}>
    <Logo h={34} dark={dark} />
    <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 500, letterSpacing: '-0.01em', color: dark ? 'rgba(21,22,29,.55)' : 'rgba(255,255,255,.8)'}}>{right}</div>
  </div>
);
export const pop = (f: number, fps: number, at: number, cfg = {damping: 16, stiffness: 150, mass: 0.9}) => spring({frame: f - at, fps, config: cfg});

/* a moving capture (gameplay, the 3D viewer) in the same lit frame */
export const VFrame: React.FC<{src: string; w: number; h: number; r?: number; from?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({src, w, h, r = 36, from = 0, style, children}) => (
  <div style={{width: w, height: h, borderRadius: r, padding: 10, background: 'linear-gradient(180deg, rgba(255,255,255,.34), rgba(255,255,255,.08))', boxShadow: '0 50px 120px rgba(0,6,50,.6), inset 0 1.500px 0 rgba(255,255,255,.6)', boxSizing: 'border-box', position: 'relative', ...style}}>
    <div style={{width: '100%', height: '100%', borderRadius: r - 10, overflow: 'hidden', position: 'relative', background: '#0b0c10'}}>
      <OffthreadVideo src={staticFile(src)} startFrom={from} muted style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
      {children}
    </div>
  </div>
);
export const Sfx: React.FC<{at: number; name: string; vol?: number}> = ({at, name, vol = 0.5}) => <Sequence from={Math.max(0, at)} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} /></Sequence>;

/* soft key taps while a prompt is being typed, and the calm bed under an animated post */
export const Typing: React.FC<{from: number; to: number; vol?: number}> = ({from, to, vol = 0.5}) => <Sequence from={from} durationInFrames={Math.max(1, Math.min(176, to - from))} layout="none"><Audio src={staticFile('sfx/typing.wav')} volume={vol} /></Sequence>;
export const Bed: React.FC<{len: number; vol?: number; name?: string}> = ({len, vol = 0.5, name = 'bed_a'}) => <Audio src={staticFile(`sfx/${name}.wav`)} volume={(f) => vol * interpolate(f, [0, 12, len - 24, len - 2], [0, 1, 1, 0], clamp)} />;
