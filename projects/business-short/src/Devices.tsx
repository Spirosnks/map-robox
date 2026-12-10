import React from 'react';
import {staticFile} from 'remotion';
import {Iphone16Pro} from './dev/Iphone';
import {MacbookPro} from './dev/Macbook';
import {Ipad} from './dev/Ipad';
import {GREEN, INK, SANS, sp} from './Kit';

/* phone, tablet and laptop (frames adapted from 21st.dev), each showing a real capture of builblox.com */
const Pill: React.FC<{f: number; at: number; label: string}> = ({f, at, label}) => {
  const p = sp(f, at, 11, 220), on = sp(f, at + 5, 9, 260);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 58, padding: '0 20px 0 14px', borderRadius: 29, background: 'linear-gradient(180deg,#fff,#E9EDFA)', color: INK, fontFamily: SANS, fontSize: 27, fontWeight: 700, boxShadow: '0 12px 30px -10px rgba(79,116,255,0.8)', opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 24}px) scale(${0.85 + 0.15 * p})`}}>
      {label}<span style={{width: 30, height: 30, borderRadius: 15, background: GREEN, fontSize: 20, lineHeight: '30px', textAlign: 'center', transform: `scale(${on})`}}>✓</span>
    </div>
  );
};
export const Devices: React.FC<{f: number; t: [number, number, number]; dim?: number}> = ({f, t, dim = 0}) => {
  const pop = (at: number) => sp(f, at, 12, 150), float = (k: number) => Math.sin(f / 26 + k) * 7;
  const sh = 'drop-shadow(0 36px 44px rgba(0,0,0,0.7)) drop-shadow(0 0 40px rgba(79,116,255,0.35))';
  const a = pop(t[0]), b = pop(t[1]), c = pop(t[2]);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.5 * dim}}>
      <div style={{position: 'absolute', left: 318, top: 170, width: 724, height: 446, opacity: Math.min(1, c * 2), filter: sh, transform: `translateY(${(1 - c) * 70 + float(2)}px) scale(${0.86 + 0.14 * c})`}}>
        <MacbookPro src={staticFile('cap/dev_mac.jpg')} style={{width: 724, height: 446, color: '#fff'}} />
      </div>
      <div style={{position: 'absolute', left: 44, top: 300, width: 438, height: 337, opacity: Math.min(1, b * 2), filter: sh, transform: `translateY(${(1 - b) * 70 + float(1)}px) rotate(${-3 + 3 * (1 - b)}deg) scale(${0.86 + 0.14 * b})`}}>
        <Ipad src={staticFile('cap/dev_tablet.jpg')} style={{width: 438, height: 337, color: '#fff'}} />
      </div>
      <div style={{position: 'absolute', left: 404, top: 268, width: 196, height: 392, opacity: Math.min(1, a * 2), filter: sh, transform: `translateY(${(1 - a) * 70 + float(0)}px) rotate(${4 - 4 * (1 - a)}deg) scale(${0.86 + 0.14 * a})`}}>
        <Iphone16Pro src={staticFile('cap/dev_phone.jpg')} style={{width: 196, height: 392, color: '#fff'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center', gap: 14, opacity: 1 - 2 * dim}}>
        <Pill f={f} at={t[0]} label="Téléphone" /><Pill f={f} at={t[1]} label="Tablette" /><Pill f={f} at={t[2]} label="PC" />
      </div>
    </div>
  );
};
