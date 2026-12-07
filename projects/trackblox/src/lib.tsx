import React, {useId} from 'react';
import {Easing, interpolate, random, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';

export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const IN = Easing.bezier(0.7, 0, 0.84, 0);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const ci = (f: number, a: number[], b: number[], easing?: (n: number) => number) =>
  interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

/* Dark theme tokens: black, white type, Builblox blue as the only accent. */
export const C = {bg: '#050608', ink: '#FFFFFF', grey: '#9BA3B4', soft: '#5E6676', line: '#222733', card: '#0D0F15', wash: '#151821', blue: '#335FFF', sky: '#7C9DFF', green: '#2BD576', red: '#FF4D5E'};
export const TH = {glass: false};
export const GLOW = (k = 1, c = '51,95,255') => `0 0 ${14 * k}px rgba(${c},0.95), 0 0 ${44 * k}px rgba(${c},0.6), 0 0 ${110 * k}px rgba(${c},0.35)`;
/* Card surface; `on` 0..1 lights the neon outline. */
export const surf = (on = 0): React.CSSProperties => ({
  background: 'linear-gradient(180deg, #11141C, #0A0C11)', border: `1.5px solid ${on > 0.02 ? `rgba(124,157,255,${0.35 + on * 0.65})` : '#222733'}`,
  boxShadow: on > 0.02 ? `0 0 ${50 * on}px rgba(51,95,255,${0.55 * on}), inset 0 0 ${40 * on}px rgba(51,95,255,${0.18 * on}), 0 40px 80px -40px #000` : '0 40px 80px -40px #000',
});
export const BLUE_BTN = 'linear-gradient(180deg,#5B82FF,#2B55F5)';
export const SANS = 'Geist';
(['400', '500', '600', '700'] as const).forEach((w) =>
  loadFont({family: SANS, url: staticFile(`geist-latin-${w}-normal.woff2`), weight: w}),
);

/* damped overshoot 0 → 1 */
export const spring = (f: number, a: number, d = 16) => {
  const t = Math.max(0, Math.min(1, (f - a) / d));
  return 1 - Math.exp(-6 * t) * Math.cos(9 * t) * (1 - t);
};

/* Directional motion blur (SVG gaussian with separate x / y deviation). */
export const MBlur: React.FC<{x?: number; y?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x = 0, y = 0, children, style}) => {
  const id = 'mb' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const on = x > 0.6 || y > 0.6;
  return (
    <div style={{...style, filter: on ? `url(#${id})` : undefined}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={`${x.toFixed(1)} ${y.toFixed(1)}`} />
        </filter>
      </svg>
      {children}
    </div>
  );
};

/* Whip in from an offset (expo-out), whip out to another (expo-in); blur follows the speed. */
export const fly = (f: number, a: number, b: number | undefined, from: [number, number], to: [number, number], din = 10, dout = 7) => {
  const pos = (t: number): [number, number] => {
    const p = ci(t, [a, a + din], [1, 0], EXPO);
    const q = b === undefined ? 0 : ci(t, [b, b + dout], [0, 1], IN);
    return [from[0] * p + to[0] * q, from[1] * p + to[1] * q];
  };
  const [x, y] = pos(f);
  const [px, py] = pos(f - 1);
  return {x, y, bx: Math.min(60, Math.abs(x - px) * 0.4), by: Math.min(60, Math.abs(y - py) * 0.4), on: f >= a && (b === undefined || f <= b + dout)};
};
export const Fly: React.FC<{
  f: number; a: number; b?: number; from?: [number, number]; to?: [number, number]; din?: number; dout?: number; children: React.ReactNode; style?: React.CSSProperties;
}> = ({f, a, b, from = [0, 900], to = [0, -900], din, dout, children, style}) => {
  const m = fly(f, a, b, from, to, din, dout);
  if (!m.on) return null;
  return (
    <MBlur x={m.bx} y={m.by} style={{position: 'absolute', inset: 0, transform: `translate(${m.x}px, ${m.y}px)`, ...style}}>
      {children}
    </MBlur>
  );
};

/* Headline: regular black, with *bold* segments. Each word rises out of a mask. */
export const Line: React.FC<{text: string; f: number; size?: number; stagger?: number; color?: string; bold?: number; regular?: number; accent?: string; align?: string}> = ({
  text, f, size = 120, stagger = 2, color, bold = 600, regular = 400, accent, align = 'center',
}) => {
  const words: {w: string; b: boolean}[] = [];
  let b = false;
  text.split(' ').forEach((raw) => {
    let w = raw;
    if (w.startsWith('*')) {
      b = true;
      w = w.slice(1);
    }
    const end = w.endsWith('*');
    if (end) w = w.slice(0, -1);
    words.push({w, b});
    if (end) b = false;
  });
  // Neon ignition: the bold words light up with a blue aura, flickering like a fluorescent tube.
  const lastBold = words.reduce((m, x, i) => (x.b ? i : m), -1);
  const t0 = lastBold * stagger + 6;
  const FL = [0, 1, 0.1, 0.85, 0.25, 1, 0.55, 1, 0.8, 1];
  const k = Math.floor(f - t0);
  const glow = lastBold < 0 || k < 0 ? 0 : k < FL.length ? FL[k] : 0.72 + 0.06 * Math.sin(f / 5);
  const neon = `0 0 ${size * 0.1}px rgba(51,95,255,${0.95 * glow}), 0 0 ${size * 0.3}px rgba(51,95,255,${0.75 * glow}), 0 0 ${size * 0.7}px rgba(80,130,255,${0.5 * glow})`;
  const base = undefined;
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: align, gap: `0 ${size * 0.27}px`, fontFamily: SANS, fontSize: size, letterSpacing: '-0.045em', lineHeight: 1.12, color: color ?? C.ink, textShadow: base}}>
      {words.map((x, i) => {
        const p = ci(f, [i * stagger, i * stagger + 8], [0, 1], EXPO);
        return (
          <span key={i} style={{display: 'inline-block', overflow: p >= 1 ? 'visible' : 'hidden', textShadow: x.b && glow > 0 ? neon : undefined, padding: `0 ${size * 0.05}px ${size * 0.14}px`, margin: `0 ${-size * 0.05}px ${-size * 0.14}px`}}>
            <span style={{display: 'inline-block', color: x.b ? accent ?? C.sky : undefined, fontWeight: x.b ? bold : regular, transform: `translateY(${(1 - p) * 112}%)`}}>{x.w}</span>
          </span>
        );
      })}
    </div>
  );
};

export const typed = (text: string, f: number, start: number, perChar = 1) =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.floor((f - start) / perChar))));

export const shake = (f: number, at: number, amp = 14, dur = 9) => {
  if (f < at || f > at + dur) return [0, 0];
  const k = (1 - (f - at) / dur) ** 2 * amp;
  return [(random(`sx${at}-${f}`) * 2 - 1) * k, (random(`sy${at}-${f}`) * 2 - 1) * k];
};

export const Ico: React.FC<{name: string; size?: number; color?: string; stroke?: number}> = ({name, size = 24, color: col, stroke = 2}) => {
  const color = col ?? C.ink;
  const p: Record<string, React.ReactNode> = {
    up: <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    play: <path d="M8 5v14l11-7L8 5Z" fill={color} />,
    spark: <path d="M12 2.5l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM19.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" fill={color} stroke="none" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
};

/* Roblox mark: tilted square with a square hole. */
export const RobloxMark: React.FC<{size: number; color?: string}> = ({size, color}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <g transform="rotate(15 50 50)">
      <path fillRule="evenodd" d="M10 10h80v80H10Z M39 39v22h22V39Z" fill={color ?? C.ink} />
    </g>
  </svg>
);

/* Mouse pointer following keyframes [frame, x, y]; `clicks` are frames where it presses. */
export const Mouse: React.FC<{f: number; path: [number, number, number][]; clicks?: number[]; a?: number; b?: number; size?: number; ring?: number}> = ({f, path, clicks = [], a, b, size = 84, ring = 220}) => {
  const from = a ?? path[0][0];
  const to = b ?? path[path.length - 1][0] + 20;
  if (f < from || f > to) return null;
  const fr = path.map((k) => k[0]);
  const x = interpolate(f, fr, path.map((k) => k[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EXPO});
  const y = interpolate(f, fr, path.map((k) => k[2]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EXPO});
  const press = Math.max(0, ...clicks.map((c) => ci(f, [c - 2, c, c + 5], [0, 1, 0])));
  const op = ci(f, [from, from + 3], [0, 1]) * ci(f, [to - 4, to], [1, 0]);
  return (
    <>
      {clicks.map((c) => {
        if (f < c || f > c + 16) return null;
        const r = ci(f, [c, c + 16], [0, 1], EXPO);
        return <div key={c} style={{position: 'absolute', left: x - (ring / 2) * r, top: y - (ring / 2) * r, width: ring * r, height: ring * r, borderRadius: '50%', border: `${(ring / 28) * (1 - r) + ring / 220}px solid ${C.sky}`, opacity: 1 - r, zIndex: 50}} />;
      })}
      <svg width={size} height={size} viewBox="0 0 24 24" style={{position: 'absolute', left: x - size * 0.16, top: y - size * 0.1, opacity: op, transform: `scale(${1 - press * 0.2})`, transformOrigin: '15% 10%', filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.28))', zIndex: 51}}>
        <path d="M4 2.5 L4 19 L8.6 14.9 L11.6 21.5 L14.4 20.3 L11.5 13.8 L17.8 13.8 Z" fill="#fff" stroke="#0A0A0B" strokeWidth={1.3} strokeLinejoin="round" />
      </svg>
    </>
  );
};

/* Border beam: a fluorescent light travelling along the outline of the parent (which must be positioned). */
export const Beam: React.FC<{f: number; r?: number; w?: number; speed?: number; color?: string; on?: number; phase?: number; len?: number}> = ({f, r = 24, w = 3, speed = 5, color = '124,157,255', on = 1, phase = 0, len = 26}) => {
  if (on <= 0.01) return null;
  const a = (f * speed + phase) % 360;
  const g = `conic-gradient(from ${a}deg, rgba(${color},0) 0%, rgba(${color},0) ${100 - len}%, rgba(${color},1) ${100 - len * 0.3}%, #fff ${100 - len * 0.06}%, rgba(${color},0) 100%)`;
  const ring = (k: number): React.CSSProperties => ({position: 'absolute', inset: -w * k, borderRadius: r + w * k, padding: w * k * 1.4, background: g, WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', boxSizing: 'border-box'});
  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: on}}>
      <div style={{position: 'absolute', inset: 0, filter: `blur(${w * 4}px)`}}><div style={ring(3)} /></div>
      <div style={ring(1)} />
    </div>
  );
};
