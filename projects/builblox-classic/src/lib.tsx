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
  blue: '#335CFF',
  green: '#16A34A',
};
export const SANS = 'Inter Tight';
(['500', '600', '700', '800'] as const).forEach((w) =>
  loadFont({family: SANS, url: staticFile(`inter-tight-latin-${w}-normal.woff2`), weight: w}),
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
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${size * 0.25}px`,
        fontFamily: SANS, fontWeight: weight, fontSize: size, letterSpacing: '-0.035em', lineHeight: 1.08,
        opacity: 1 - exit, transform: `translateY(${-exit * 24}px)`, filter: exit > 0 ? `blur(${exit * 8}px)` : undefined,
      }}
    >
      {text.split(' ').map((w, i) => {
        const p = ci(f, [i * stagger, i * stagger + 9], [0, 1], EXPO);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block', color: dim.includes(w) ? C.soft : color, opacity: p,
              transform: `translateY(${(1 - p) * 22}px)`, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined,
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
  const p = ci(f, [a, a + 14], [0, 1], EXPO);
  const q = b === undefined ? 0 : ci(f, [b, b + 9], [0, 1], IN);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: p * (1 - q), transform: `translateY(${(1 - p) * rise - q * 26}px)`, ...style}}>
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
    mic: (<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
};
