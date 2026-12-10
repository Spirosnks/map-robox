import React from 'react';
import {Img, staticFile} from 'remotion';
import {Big, Box, EXPO, Emo, Roll, GREEN, In, MUTE, Roblox, Row, SANS, SKY, Stage, Tag, Url, WW, Win, ci, nb, sp} from './Kit';

/* scenes the Roblox shorts share */
const Chip: React.FC<{f: number; at: number}> = ({f, at}) => {
  const p = sp(f, at, 9, 240), n = Math.max(0, Math.floor((f - at) / 9));
  return (
    <div style={{display: 'inline-flex', flexShrink: 0, fontFamily: SANS, alignItems: 'center', gap: 8, height: 54, padding: '0 16px', borderRadius: 27, background: 'linear-gradient(180deg,#1FD487,#0E9E5C)', color: '#fff', fontSize: 28, fontWeight: 700, boxShadow: '0 14px 40px -10px rgba(18,183,106,0.8)', opacity: Math.min(1, p * 2), transform: `scale(${p * (1 + 0.1 * ci(f % 9, [0, 2, 8], [1, 0.4, 0]) * (f > at + 9 ? 1 : 0))})`, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>
      <Emo c="💵" size={32} style={{transform: `rotate(${Math.sin(f / 6) * 10}deg)`}} />+ {'$'.repeat(Math.min(3, 1 + n))}
    </div>
  );
};
const Flow: React.FC<{f: number; at: number; d: string}> = ({f, at, d}) => (
  <>
    <path d={d} fill="none" stroke="rgba(157,180,255,0.25)" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={ci(f, [at, at + 10], [1, 0], EXPO)} />
    {f >= at + 8 ? <path d={d} fill="none" stroke={SKY} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray="0.12 0.22" strokeDashoffset={-(f - at) * 0.03} style={{filter: 'drop-shadow(0 0 10px rgba(157,180,255,0.9))'}} /> : null}
  </>
);
const PASSES: [string, string][] = [['vip', '749'], ['pets', '599'], ['vehicle', '599']];
/* Roblox logo on the left, two flows: real Game Pass images on top, a running play-time clock below */
export const Paid: React.FC<{f: number; at: number; out: number; a: number; b: number; verb?: string}> = ({f, at, out, a, b, verb = 'te paie'}) => {
  if (f < at || f >= out) return null;
  const t = Math.max(0, f - b) * 37, mm = Math.floor(t / 60) % 60, hh = Math.floor(t / 3600), pad = (n: number) => String(n).padStart(2, '0');
  return (
    <Stage scale={1} top={150}>
      <In f={f} at={at} out={out}><div style={{position: 'relative', width: 980, height: 560, fontFamily: SANS, color: '#fff'}}>
        <svg width={980} height={560} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <Flow f={f} at={a - 8} d="M250 250 C 330 250, 320 140, 400 140" />
          <Flow f={f} at={b - 8} d="M250 310 C 330 310, 320 420, 400 420" />
        </svg>
        <div style={{position: 'absolute', left: 0, top: 190, width: 250}}>
          <Box style={{width: 250, height: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, transform: `scale(${1 + 0.05 * ci(f, [at + 4, at + 8, at + 18], [0, 1, 0])})`}}>
            <Img src={staticFile('cap/roblox-logo.svg')} style={{width: 200}} />
            <div style={{fontSize: verb.length > 8 ? 22 : 26, fontWeight: 700, color: GREEN, whiteSpace: 'nowrap'}}>{verb} quand</div>
          </Box>
        </div>
        <In f={f} at={a} hold style={{position: 'absolute', left: 410, top: 20, width: 570}}>
          <div style={{position: 'relative', height: 190}}>
            {PASSES.map(([n], i) => { const q = sp(f, a + 2 + i * 5, 10, 220); return (
              <div key={n} style={{position: 'absolute', left: i * 128, top: [14, 0, 14][i], width: 170, height: 170, borderRadius: 30, overflow: 'hidden', background: '#F2F4F8', border: '3px solid #fff', boxShadow: '0 22px 50px -18px #000', opacity: Math.min(1, q * 2), transform: `scale(${q}) rotate(${[-7, 0, 7][i] + Math.sin(f / 16 + i) * 1.5}deg)`, zIndex: i === 1 ? 2 : 1}}>
                <Img src={staticFile(`cap/gp_${n}.jpg`)} style={{width: '100%', height: '100%'}} />
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, justifyContent: 'center', background: '#FFF4D6', color: '#B86E00', fontSize: 20, fontWeight: 700, display: 'flex', alignItems: 'center'}}>{PASSES[i][1]} R$</div>
              </div>
            ); })}
            <div style={{position: 'absolute', left: 436, top: 62}}><Chip f={f} at={a + 16} /></div>
          </div>
          <div style={{fontSize: 30, fontWeight: 700, marginTop: 14, whiteSpace: 'nowrap'}}>des joueurs <span style={{color: SKY}}>achètent tes Game Pass</span></div>
        </In>
        <In f={f} at={b} hold style={{position: 'absolute', left: 410, top: 318, width: 570}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 170}}>
            <svg width={150} height={150} viewBox="0 0 100 100" style={{filter: 'drop-shadow(0 16px 30px rgba(0,0,0,0.6))', flexShrink: 0}}>
              <circle cx={50} cy={50} r={46} fill="#fff" />
              <circle cx={50} cy={50} r={46} fill="none" stroke={SKY} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ((f - b) / 26) % 1} transform="rotate(-90 50 50)" strokeLinecap="round" />
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <line key={i} x1={50} y1={10} x2={50} y2={i % 3 ? 13 : 16} stroke="#0B0D12" strokeWidth={i % 3 ? 1.5 : 3} transform={`rotate(${i * 30} 50 50)`} />)}
              <line x1={50} y1={50} x2={50} y2={27} stroke="#0B0D12" strokeWidth={5} strokeLinecap="round" transform={`rotate(${(f - b) * 3.4} 50 50)`} />
              <line x1={50} y1={50} x2={50} y2={17} stroke="#4F74FF" strokeWidth={3.4} strokeLinecap="round" transform={`rotate(${(f - b) * 41} 50 50)`} />
              <circle cx={50} cy={50} r={4.5} fill="#0B0D12" />
            </svg>
            <Box style={{padding: '12px 20px', borderRadius: 22, flexShrink: 0}}>
              <div style={{fontSize: 20, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: MUTE}}>Temps de jeu</div>
              <div style={{fontSize: 50, fontWeight: 700, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums', lineHeight: 1.05, whiteSpace: 'nowrap'}}>{pad(hh)} h {pad(mm)}</div>
            </Box>
            <Chip f={f} at={b + 12} />
          </div>
          <div style={{fontSize: 30, fontWeight: 700, marginTop: 6, whiteSpace: 'nowrap'}}>des joueurs <span style={{color: SKY}}>jouent à ton jeu</span></div>
        </In>
      </div></In>
    </Stage>
  );
};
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
