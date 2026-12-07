import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {C, EXPO, SANS, ci, noise} from './lib';

/* Aurora backdrop. Style source: Aceternity "aurora-background" / "background-gradient-animation",
   driven by the frame instead of CSS keyframes. `dark` = the warm Lovable look, light = Builblox. */
export const Aurora: React.FC<{dark: number}> = ({dark}) => {
  const f = useCurrentFrame();
  const blob = (seed: string, x: number, y: number, w: number, h: number, color: string, sp = 90) => (
    <div
      style={{
        position: 'absolute',
        left: x + noise(seed + 'x', f / sp) * 170 - w / 2,
        top: y + noise(seed + 'y', f / (sp * 1.2)) * 120 - h / 2,
        width: w,
        height: h,
        borderRadius: '50%',
        background: `radial-gradient(closest-side, ${color}, transparent)`,
      }}
    />
  );
  return (
    <AbsoluteFill style={{background: '#F5F7FC', overflow: 'hidden'}}>
      {/* light world */}
      <AbsoluteFill style={{filter: 'blur(50px)'}}>
        {blob('l1', 420, 120, 1500, 1000, 'rgba(47,85,255,0.30)')}
        {blob('l2', 1560, 260, 1200, 900, 'rgba(96,205,255,0.34)', 110)}
        {blob('l3', 1180, 1020, 1500, 800, 'rgba(160,130,255,0.30)', 100)}
        {blob('l4', 200, 980, 1000, 700, 'rgba(255,255,255,0.95)', 70)}
        {blob('l5', 960, 500, 1200, 620, 'rgba(255,255,255,0.75)', 80)}
      </AbsoluteFill>
      <div style={{position: 'absolute', inset: -100, backgroundImage: 'radial-gradient(rgba(20,30,80,0.10) 1.6px, transparent 1.6px)', backgroundSize: '40px 40px', transform: `translateY(${(f * 0.15) % 40}px)`, maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 78%)'}} />
      {/* dark warm world (hook) */}
      {dark > 0 ? (
        <AbsoluteFill style={{opacity: dark, background: '#0A0710'}}>
          <AbsoluteFill style={{filter: 'blur(70px)'}}>
            {blob('d1', 380, 260, 1500, 1000, '#B5642B', 60)}
            {blob('d2', 1500, 160, 1400, 900, '#B8324F', 70)}
            {blob('d3', 980, 620, 1500, 760, '#6E5CA8', 65)}
            {blob('d4', 300, 760, 1100, 700, '#E65B9E', 75)}
            {blob('d5', 1500, 800, 900, 600, '#4B73FF', 80)}
          </AbsoluteFill>
          <div style={{position: 'absolute', left: -300, right: -300, bottom: -760 + noise('arc', f / 80) * 30, height: 1100, borderRadius: '50%', background: '#07050B', filter: 'blur(40px)'}} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(0,0,0,0.55) 100%)'}} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/* Rotating light on a border. Style source: Aceternity "moving-border" / "glowing-effect". */
export const GlowBorder: React.FC<{radius: number; width?: number; children: React.ReactNode; speed?: number; strength?: number; colors?: string[]; style?: React.CSSProperties}> = ({radius, width = 4, children, speed = 5, strength = 1, colors = ['#2F55FF', '#6FD3FF', '#B49BFF', '#2F55FF'], style}) => {
  const f = useCurrentFrame();
  const a = (f * speed) % 360;
  const grad = `conic-gradient(from ${a}deg, transparent 0deg, ${colors[0]} 60deg, ${colors[1]} 120deg, ${colors[2]} 170deg, transparent 230deg, transparent 360deg)`;
  return (
    <div style={{position: 'relative', borderRadius: radius, ...style}}>
      <div style={{position: 'absolute', inset: -width * 5, borderRadius: radius + width * 5, background: grad, filter: `blur(${width * 7}px)`, opacity: 0.55 * strength}} />
      <div style={{position: 'absolute', inset: -width, borderRadius: radius + width, background: grad, opacity: strength}} />
      <div style={{position: 'absolute', inset: -width, borderRadius: radius + width, border: `${width}px solid rgba(47,85,255,0.14)`, boxSizing: 'border-box'}} />
      <div style={{position: 'relative', borderRadius: radius}}>{children}</div>
    </div>
  );
};

/* Shimmering text. Source: 21st.dev "Text Shimmer" (wensity): base fill + moving highlight band clipped to text. */
export const Shimmer: React.FC<{text: string; size: number; base?: string; shine?: string; weight?: number; period?: number; style?: React.CSSProperties}> = ({text, size, base = '#8A93A6', shine = '#0B0C10', weight = 600, period = 40, style}) => {
  const f = useCurrentFrame();
  const pos = 120 - ((f % period) / period) * 240;
  return (
    <span style={{fontFamily: SANS, fontSize: size, fontWeight: weight, letterSpacing: '-0.02em', backgroundImage: `linear-gradient(100deg, ${base} 35%, ${shine} 50%, ${base} 65%)`, backgroundSize: '250% 100%', backgroundPosition: `${pos}% 0`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', ...style}}>
      {text}
    </span>
  );
};

/* Lovable logo: icon pops in with blur, letters arrive one by one from the right (measured on the reference). */
export const LovableLogo: React.FC<{f: number; size?: number}> = ({f, size = 190}) => {
  const icon = ci(f, [2, 7], [0, 1], EXPO);
  const letters = 'Lovable'.split('');
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: size * 0.2}}>
      <Img src={staticFile('lovable-icon.svg')} style={{width: size * 1.02, height: size * 1.02, opacity: icon, transform: `scale(${0.3 + 0.7 * icon}) rotate(${(1 - icon) * -25}deg)`, filter: icon < 1 ? `blur(${(1 - icon) * 22}px)` : undefined}} />
      <div style={{display: 'flex', fontFamily: SANS, fontWeight: 700, fontSize: size, letterSpacing: '-0.045em', color: '#fff', lineHeight: 1}}>
        {letters.map((ch, i) => {
          const p = ci(f, [10 + i * 2, 14 + i * 2], [0, 1], EXPO);
          return (
            <span key={i} style={{display: 'inline-block', opacity: p, transform: `translateX(${(1 - p) * 110}px) scaleX(${1 + (1 - p) * 0.8})`, filter: p < 1 ? `blur(${(1 - p) * 16}px)` : undefined}}>
              {ch}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* Letter sweep reveal (grey to full colour, left to right) as in the Lovable title cards. */
export const Sweep: React.FC<{text: string; f: number; size: number; color?: string; weight?: number; per?: number; accent?: [number, number, string]}> = ({text, f, size, color = '#fff', weight = 600, per = 0.6, accent}) => (
  <div style={{fontFamily: SANS, fontSize: size, fontWeight: weight, letterSpacing: '-0.035em', whiteSpace: 'pre', lineHeight: 1.1}}>
    {text.split('').map((ch, i) => {
      const p = ci(f, [i * per, i * per + 5], [0, 1]);
      const col = accent && i >= accent[0] && i < accent[1] ? accent[2] : color;
      return (
        <span key={i} style={{color: col, opacity: 0.0 + p, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, display: 'inline-block', transform: `translateY(${(1 - p) * 14}px)`}}>
          {ch}
        </span>
      );
    })}
  </div>
);

/* Sparkles. Style source: Aceternity "sparkles". */
export const Sparkles: React.FC<{n?: number; color?: string; w?: number; h?: number}> = ({n = 40, color = '#2F55FF', w = 1920, h = 1080}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(n).fill(0).map((_, i) => {
        const x = random(`sx${i}`) * w;
        const y = (random(`sy${i}`) * h - f * (0.4 + random(`sv${i}`) * 1.2) + h * 4) % h;
        const tw = 0.5 + 0.5 * Math.sin(f * 0.25 + i * 1.7);
        const s = 3 + random(`ss${i}`) * 6;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: color, opacity: tw * 0.7, boxShadow: `0 0 ${s * 2}px ${color}`}} />;
      })}
    </AbsoluteFill>
  );
};

export const glass = (a = 0.72): React.CSSProperties => ({
  background: `linear-gradient(180deg, rgba(255,255,255,${a + 0.2}), rgba(255,255,255,${a}))`,
  border: '2px solid rgba(255,255,255,0.9)',
  boxShadow: '0 50px 120px rgba(40,70,200,0.22), 0 10px 30px rgba(16,18,40,0.08), inset 0 2px 0 rgba(255,255,255,1)',
  backdropFilter: 'blur(30px)',
});
export const pill: React.CSSProperties = {display: 'inline-flex', alignItems: 'center', borderRadius: 999, fontFamily: SANS, fontWeight: 600};
export {C};
