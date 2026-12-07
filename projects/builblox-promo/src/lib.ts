import {Easing, interpolate, random, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';

export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const BACK = Easing.bezier(0.34, 1.56, 0.64, 1);
export const IN = Easing.bezier(0.7, 0, 0.84, 0);
export const ci = (f: number, a: number[], b: number[], easing?: (n: number) => number) =>
  interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

export const C = {navy: '#020817', blue: '#2F55FF', blueSoft: '#7AA2FF', yellow: '#FFC531', green: '#4ADE80', white: '#FFFFFF'};
export const SERIF = 'Playfair Display';
export const SANS = 'Poppins';

const fonts: [string, string, string, 'normal' | 'italic'][] = [
  [SERIF, 'playfair-display-latin-500-normal.woff2', '500', 'normal'],
  [SERIF, 'playfair-display-latin-500-italic.woff2', '500', 'italic'],
  [SANS, 'poppins-latin-500-normal.woff2', '500', 'normal'],
  [SANS, 'poppins-latin-700-normal.woff2', '700', 'normal'],
  [SANS, 'poppins-latin-800-normal.woff2', '800', 'normal'],
];
fonts.forEach(([family, file, weight, style]) => loadFont({family, url: staticFile(file), weight, style}));

// smooth deterministic noise in [-1, 1]
export const noise = (seed: string, t: number) => {
  const i = Math.floor(t);
  const fr = t - i;
  const a = random(`${seed}-${i}`) * 2 - 1;
  const b = random(`${seed}-${i + 1}`) * 2 - 1;
  const s = fr * fr * (3 - 2 * fr);
  return a + (b - a) * s;
};
