import React from 'react';
import {Img, staticFile} from 'remotion';
import {Big, EXPO, Emo, Roll, GREEN, In, MUTE, Roblox, Row, SKY, Stage, Tag, Url, WW, Win, ci, nb, sp} from './Kit';

/* scenes the Roblox shorts share */
export const Paid: React.FC<{f: number; at: number; out: number; a: number; b: number; verb?: string}> = ({f, at, out, a, b, verb = 'te paie'}) => (
  <Stage>
    <In f={f} at={at} out={out}><Big cap={<><Roblox size={22} color={MUTE} /> Roblox {verb} quand</>} color={GREEN} w={600} size={88}><span style={{display: 'inline-flex', alignItems: 'center', gap: 16}}><Emo c="💵" size={84} style={{transform: `rotate(${Math.sin(f / 8) * 7}deg)`}} />+ $ + $ + $</span></Big></In>
    <Row f={f} at={a} emo="🎟" label="des joueurs achètent tes Game Pass" val="+ $" w={600} />
    <Row f={f} at={b} emo="⏳" label="des joueurs jouent à ton jeu" val="+ $" w={600} />
  </Stage>
);
export const Billion: React.FC<{f: number; at: number; out: number; c0: number; c1: number; tag: number}> = ({f, at, out, c0, c1, tag}) => (
  <Stage>
    <In f={f} at={at} out={out}><Big cap={<><Roblox size={22} color={MUTE} /> Roblox a reversé · en 1 an</>} size={136}>
      <span style={{display: 'inline-block', transform: `scale(${1 + 0.08 * ci(f, [c1, c1 + 4, c1 + 14], [0, 1, 0], EXPO)})`}}><Roll text="1,7" f={f} at={at + 2} gap={6} dur={c1 - at - 10} /> Md $</span>
    </Big></In>
    <In f={f} at={tag} out={out}><Tag><Emo c="🎮" size={28} /> aux créateurs de jeux</Tag></In>
  </Stage>
);
export const Home: React.FC<{f: number; at: number; out: number}> = ({f, at, out}) => {
  if (f < at || f >= out) return null;
  const s = (WW / 1280) * ci(f, [at, out], [1.0, 1.12]);
  return (
    <Win f={f} at={at} out={out}>
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `scale(${s})`}}>
        <Img src={staticFile('cap/home_typed.jpg')} style={{width: 1280}} />
        <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: '#fff'}} />
      </div>
    </Win>
  );
};
/* the public landing page of builblox.com, filling the window */
export const Landing: React.FC<{f: number; at: number; out: number}> = ({f, at, out}) => {
  if (f < at || f >= out) return null;
  const s = (WW / 1280) * ci(f, [at, out], [1.0, 1.07]);
  return (
    <Win f={f} at={at} out={out}>
      <Img src={staticFile('cap/lp.jpg')} style={{position: 'absolute', left: (WW - 1280 * s) / 2, top: 0, width: 1280 * s, height: 940 * s}} />
    </Win>
  );
};
export const Site: React.FC<{f: number; at: number; out: number}> = ({f, at, out}) => (f >= at && f < out ? <Url f={f} at={at} text="builblox.com" type /> : null);
export {SKY, sp, nb};
