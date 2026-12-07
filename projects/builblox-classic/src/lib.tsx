import React from 'react';
import {Easing, interpolate, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';

export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const IN = Easing.bezier(0.7, 0, 0.84, 0);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const ci = (f: number, a: number[], b: number[], easing?: (n: number) => number) =>
  interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

export const C = {
  white: '#FFFFFF',
  ink: '#0A0A0B',
  grey: '#6F7480',
  soft: '#A3A8B3',
  line: '#E7E8EC',
  wash: '#F5F6F8',
  blue: '#335FFF',
  green: '#16A34A',
};
export const SANS = 'Poppins';
(['500', '600', '700', '800'] as const).forEach((w) =>
  loadFont({family: SANS, url: staticFile(`poppins-latin-${w}-normal.woff2`), weight: w}),
);

/* Word-by-word line: soft blur-in and rise, optional exit. `f` is the local frame. */
export const Words: React.FC<{
  text: string; f: number; size?: number; color?: string; weight?: number; stagger?: number; out?: number;
  dim?: string[];
}> = ({text, f, size = 96, color = C.ink, weight = 700, stagger = 3, out, dim = []}) => {
  const exit = out === undefined ? 0 : ci(f, [out, out + 8], [0, 1], IN);
  return (
    <div
      style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${size * 0.3}px`,
        fontFamily: SANS, fontWeight: weight, fontSize: size, letterSpacing: '-0.035em', lineHeight: 1.1,
        opacity: 1 - exit, transform: `translateY(${-exit * 24}px)`, filter: exit > 0 ? `blur(${exit * 8}px)` : undefined,
      }}
    >
      {text.split(' ').map((w, i) => {
        const p = ci(f, [i * stagger, i * stagger + 9], [0, 1], EXPO);
        const sc = 1 + 0.12 * Math.sin(Math.min(1, Math.max(0, (f - i * stagger) / 12)) * Math.PI) * (1 - p * 0.4);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block', color: dim.includes(w) ? C.soft : color, opacity: p,
              transform: `translateY(${(1 - p) * 34}px) scale(${sc})`, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/* Generic scene block: fades and rises in at `a`, fades out at `b`. */
export const Block: React.FC<{f: number; a: number; b?: number; children: React.ReactNode; style?: React.CSSProperties; rise?: number}> = ({
  f, a, b, children, style, rise = 36,
}) => {
  if (f < a - 1 || (b !== undefined && f > b + 10)) return null;
  const p = ci(f, [a, a + 13], [0, 1], EXPO);
  const q = b === undefined ? 0 : ci(f, [b, b + 7], [0, 1], IN);
  const push = 1 + Math.max(0, f - a) * 0.00022;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, p * 1.6) * (1 - q), transform: `translateY(${(1 - p) * rise - q * 60}px) scale(${(0.96 + p * 0.04) * push * (1 - q * 0.03)})`, ...style}}>
      {children}
    </div>
  );
};

export const typed = (text: string, f: number, start: number, perChar = 1.8) =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.floor((f - start) / perChar))));

export const Ico: React.FC<{name: string; size?: number; color?: string; stroke?: number}> = ({name, size = 24, color = C.ink, stroke = 2}) => {
  const p: Record<string, React.ReactNode> = {
    up: <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />,
    plus: <path d="M12 5v14M5 12h14" />,
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    play: <path d="M8 5v14l11-7L8 5Z" fill={color} />,
    spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" fill={color} stroke="none" />,
    x: <path d="M6 6l12 12M18 6 6 18" />,
    mic: (<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
};

/* Mouse pointer following keyframes [frame, x, y]; `clicks` are frames where it presses. */
export const Mouse: React.FC<{f: number; path: [number, number, number][]; clicks?: number[]; a?: number; b?: number}> = ({f, path, clicks = [], a, b}) => {
  const from = a ?? path[0][0];
  const to = b ?? path[path.length - 1][0] + 20;
  if (f < from || f > to) return null;
  const fr = path.map((k) => k[0]);
  const x = interpolate(f, fr, path.map((k) => k[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: INOUT});
  const y = interpolate(f, fr, path.map((k) => k[2]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: INOUT});
  const press = Math.max(0, ...clicks.map((c) => ci(f, [c - 2, c, c + 5], [0, 1, 0])));
  const op = ci(f, [from, from + 5], [0, 1]) * ci(f, [to - 5, to], [1, 0]);
  return (
    <>
      {clicks.map((c) => {
        const r = ci(f, [c, c + 14], [0, 1], EXPO);
        if (f < c || f > c + 14) return null;
        return <div key={c} style={{position: 'absolute', left: x - 70 * r, top: y - 70 * r, width: 140 * r, height: 140 * r, borderRadius: '50%', border: `${5 * (1 - r) + 1}px solid ${C.blue}`, opacity: 1 - r, zIndex: 50}} />;
      })}
      <svg width={56} height={56} viewBox="0 0 24 24" style={{position: 'absolute', left: x - 6, top: y - 4, opacity: op, transform: `scale(${1 - press * 0.2})`, transformOrigin: '15% 10%', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.28))', zIndex: 51}}>
        <path d="M4 2.5 L4 19 L8.6 14.9 L11.6 21.5 L14.4 20.3 L11.5 13.8 L17.8 13.8 Z" fill="#0A0A0B" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
      </svg>
    </>
  );
};
