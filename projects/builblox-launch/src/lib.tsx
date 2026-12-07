import React from 'react';
import {Easing, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';

export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const IN = Easing.bezier(0.7, 0, 0.84, 0);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const ci = (f: number, a: number[], b: number[], easing?: (n: number) => number) =>
  interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

export const C = {
  bg: '#F3F4F7',
  white: '#FFFFFF',
  ink: '#0B0C10',
  grey: '#6B7280',
  soft: '#A6ACB8',
  line: '#E4E7EE',
  blue: '#2F55FF',
  blueSoft: '#7C9BFF',
  green: '#1FBF63',
  red: '#F04438',
  dark: '#101217',
};
export const SANS = 'Inter Tight';
export const SERIF = 'Playfair Display';
export const MONO = 'JetBrains Mono';

const fonts: [string, string, string][] = [
  [SANS, 'inter-tight-latin-500-normal.woff2', '500'],
  [SANS, 'inter-tight-latin-600-normal.woff2', '600'],
  [SANS, 'inter-tight-latin-700-normal.woff2', '700'],
  [SANS, 'inter-tight-latin-800-normal.woff2', '800'],
  [SERIF, 'playfair-display-latin-500-normal.woff2', '500'],
  [MONO, 'jetbrains-mono-latin-500-normal.woff2', '500'],
];
fonts.forEach(([family, file, weight]) => loadFont({family, url: staticFile(file), weight}));

export const noise = (seed: string, t: number) => {
  const i = Math.floor(t);
  const fr = t - i;
  const a = random(`${seed}-${i}`) * 2 - 1;
  const b = random(`${seed}-${i + 1}`) * 2 - 1;
  const s = fr * fr * (3 - 2 * fr);
  return a + (b - a) * s;
};

/* Word-by-word title: blur to sharp, grey to ink, slight rise. `f` is local frame. */
export const Words: React.FC<{
  text: string;
  f: number;
  size?: number;
  color?: string;
  accent?: Record<string, string>;
  stagger?: number;
  weight?: number;
  font?: string;
  out?: number; // local frame at which the line exits
  align?: 'center' | 'left';
}> = ({text, f, size = 120, color = C.ink, accent = {}, stagger = 4, weight = 700, font = SANS, out, align = 'center'}) => {
  const words = text.split(' ');
  const exit = out === undefined ? 0 : ci(f, [out, out + 8], [0, 1], IN);
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        gap: `0 ${size * 0.26}px`,
        fontFamily: font,
        fontWeight: weight,
        fontSize: size,
        letterSpacing: font === SANS ? '-0.035em' : '-0.01em',
        lineHeight: 1.08,
        transform: `translateY(${-exit * 60}px) scale(${1 + exit * 0.06})`,
        opacity: 1 - exit,
        filter: exit > 0 ? `blur(${exit * 10}px)` : undefined,
      }}
    >
      {words.map((w, i) => {
        const p = ci(f, [i * stagger, i * stagger + 7], [0, 1], EXPO);
        const key = w.replace(/[.,!?]/g, '');
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              color: accent[key] ?? color,
              opacity: p,
              transform: `translateY(${(1 - p) * 26}px)`,
              filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/* Slow permanent camera drift (references: the image never fully stops). */
export const Drift: React.FC<{children: React.ReactNode; seed: string; amount?: number; from?: number; dur?: number}> = ({
  children,
  seed,
  amount = 1,
  from = 0,
  dur = 120,
}) => {
  const f = useCurrentFrame();
  const t = (f - from) / dur;
  const s = 1 + 0.03 * amount * Math.max(0, Math.min(1.5, t));
  const x = noise(seed + 'x', f / 70) * 6 * amount;
  const y = noise(seed + 'y', f / 80) * 4 * amount;
  return <div style={{position: 'absolute', inset: 0, transform: `translate(${x}px, ${y}px) scale(${s})`}}>{children}</div>;
};

export const Cursor: React.FC<{x: number; y: number; press?: number; size?: number}> = ({x, y, press = 0, size = 64}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{position: 'absolute', left: x, top: y, transform: `scale(${1 - press * 0.18})`, transformOrigin: '10% 10%', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.25))'}}
  >
    <path d="M4 2.5 L4 19 L8.6 14.9 L11.6 21.5 L14.4 20.3 L11.5 13.8 L17.8 13.8 Z" fill="#0B0C10" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
  </svg>
);

export const Ripple: React.FC<{x: number; y: number; f: number; color?: string; max?: number}> = ({x, y, f, color = C.blue, max = 260}) => {
  if (f < 0 || f > 16) return null;
  const p = ci(f, [0, 16], [0, 1], EXPO);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - (max * p) / 2,
        top: y - (max * p) / 2,
        width: max * p,
        height: max * p,
        borderRadius: '50%',
        border: `${6 * (1 - p) + 1}px solid ${color}`,
        opacity: 1 - p,
      }}
    />
  );
};

/* Simple inline icons (stroke) */
export const Icon: React.FC<{name: string; size?: number; color?: string; stroke?: number}> = ({name, size = 28, color = C.ink, stroke = 2}) => {
  const p: Record<string, React.ReactNode> = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    send: <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z" />,
    mic: (
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      </>
    ),
    clip: <path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7L9.4 17a1.7 1.7 0 0 1-2.4-2.4L14.5 7" />,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    pencil: <path d="M4 20h4L19.5 8.5a2.8 2.8 0 0 0-4-4L4 16v4ZM14 6l4 4" />,
    play: <path d="M7 4.5v15l12-7.5-12-7.5Z" fill={color} />,
    download: <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />,
    cube: <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Zm0 9L4 7.5M12 12l8-4.5M12 12v9" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
    x: <path d="M6 6l12 12M18 6 6 18" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
};
