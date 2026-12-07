import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BACK, C, EXPO, IN, SANS, SERIF, ci, noise} from './lib';

const HITS = [{at: 240, power: 0.75}, {at: 510, power: 1}];

/* ---------- Background (persistent) ---------- */
const Background: React.FC = () => {
  const f = useCurrentFrame();
  const stars = React.useMemo(
    () => new Array(90).fill(0).map((_, i) => ({x: random(`sx${i}`) * 1920, y: random(`sy${i}`) * 1080, r: 1 + random(`sr${i}`) * 2.4, p: random(`sp${i}`) * 6.28})),
    [],
  );
  return (
    <AbsoluteFill style={{backgroundColor: C.navy}}>
      <Img src={staticFile('hero.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', scale: String(ci(f, [0, 630], [1.06, 1.22])), filter: 'blur(6px) saturate(1.1)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(2,8,23,0.55) 0%, rgba(2,8,23,0.86) 70%, rgba(2,8,23,0.96) 100%)'}} />
      {stars.map((s, i) => (
        <div key={i} style={{position: 'absolute', left: s.x, top: s.y, width: s.r * 2, height: s.r * 2, borderRadius: 99, background: 'white', opacity: 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(f / 9 + s.p))}} />
      ))}
    </AbsoluteFill>
  );
};

/* ---------- Masked rising words ---------- */
const Rise: React.FC<{text: string; start: number; stagger?: number; style: React.CSSProperties}> = ({text, start, stagger = 4, style}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 0.26em', ...style}}>
      {text.split(' ').map((w, i) => {
        const s = start + i * stagger;
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', padding: '0.12em 0.04em 0.2em', margin: '-0.12em -0.04em -0.2em'}}>
            <span style={{display: 'inline-block', translate: `0px ${ci(f, [s, s + 20], [115, 0], EXPO)}%`, opacity: ci(f, [s, s + 6], [0, 1])}}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

/* ---------- Scene 1 : Hook ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const drop = spring({frame: f, fps, config: {damping: 13, mass: 0.9, stiffness: 140}});
  const sq = ci(f, [8, 12, 20], [0, 1, 0]);
  const out = ci(f, [78, 90], [0, 1], IN);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', scale: String(1 + out * 0.3), opacity: 1 - out, filter: `blur(${out * 14}px)`}}>
      <Img src={staticFile('cube.png')} style={{width: 190, translate: `0px ${(1 - drop) * -520}px`, scale: `${1 + sq * 0.16} ${1 - sq * 0.16}`, opacity: ci(f, [0, 5], [0, 1]), rotate: `${(1 - drop) * -25}deg`, filter: 'drop-shadow(0 0 30px rgba(122,162,255,0.8))'}} />
      <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 30, color: 'rgba(255,255,255,0.8)', marginTop: 34, letterSpacing: ci(f, [14, 40], [18, 8], EXPO), opacity: ci(f, [14, 28], [0, 1])}}>LA PLATEFORME IA N°1 POUR LES CRÉATEURS ROBLOX</div>
      <Rise text="Dis ton idée." start={24} stagger={6} style={{fontFamily: SERIF, fontWeight: 500, fontSize: 210, color: 'white', marginTop: 20, lineHeight: 1.1}} />
    </AbsoluteFill>
  );
};

/* ---------- Scene 2 : Prompt ---------- */
const PROMPT = 'Un obby où le sol fond derrière toi…';
const Prompt: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: f, fps, config: {damping: 14, mass: 0.8, stiffness: 120}});
  const chars = Math.floor(ci(f, [22, 86], [0, PROMPT.length]));
  const caretOn = f < 22 || f > 86 ? Math.floor(f / 8) % 2 === 0 : true;
  // cursor path (quadratic curve) -> send button
  const p = ci(f, [84, 112], [0, 1], EXPO);
  const from = {x: 1560, y: 1010}, ctrl = {x: 1760, y: 760}, to = {x: 1478, y: 668};
  const cx = (1 - p) * (1 - p) * from.x + 2 * (1 - p) * p * ctrl.x + p * p * to.x;
  const cy = (1 - p) * (1 - p) * from.y + 2 * (1 - p) * p * ctrl.y + p * p * to.y;
  const press = ci(f, [114, 117, 122], [0, 1, 0]);
  const btnPop = spring({frame: f - 117, fps, config: {damping: 8, stiffness: 200}});
  const ripple = ci(f, [117, 138], [0, 1], EXPO);
  const charge = ci(f, [120, 146], [0, 1]);
  const out = ci(f, [134, 150], [0, 1], IN);
  const jx = noise('pj', f * 1.3) * charge * 10, jy = noise('pk', f * 1.3) * charge * 10;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 268, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 38, color: 'rgba(255,255,255,0.75)', opacity: ci(f, [4, 16], [0, 1]) * (1 - out), translate: `0px ${ci(f, [4, 22], [24, 0], EXPO)}px`}}>
        <span style={{color: C.yellow, fontWeight: 700}}>01</span>&nbsp;&nbsp;Raconte-lui ton idée
      </div>
      <div style={{position: 'absolute', left: 370, top: 380, width: 1180, height: 340, borderRadius: 36, background: 'white', transformOrigin: '50% 50%', translate: `${jx}px ${(1 - enter) * 160 + jy}px`, scale: String((0.72 + 0.28 * enter) * (1 - out * 0.96)), rotate: `${out * 40}deg`, opacity: Math.min(1, enter * 1.6) * (1 - ci(f, [146, 150], [0, 1])),
        boxShadow: `0 0 0 ${7 + charge * 10}px rgba(79,96,255,${0.6 + charge * 0.4}), 0 30px ${120 + charge * 200}px rgba(59,91,255,${0.55 + charge * 0.45})`}}>
        <div style={{position: 'absolute', left: 52, top: 50, right: 52, fontFamily: SANS, fontWeight: 500, fontSize: 52, color: '#0F172A', lineHeight: 1.3}}>
          {PROMPT.slice(0, chars)}
          <span style={{display: 'inline-block', width: 5, height: 58, marginLeft: 4, verticalAlign: -10, background: C.blue, opacity: caretOn ? 1 : 0}} />
        </div>
        <div style={{position: 'absolute', right: 40, bottom: 36, width: 96, height: 96, borderRadius: 99, background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(1 - press * 0.2 + (f >= 117 ? (1 - btnPop) * -0.15 : 0)), boxShadow: '0 10px 30px rgba(47,85,255,0.5)'}}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          <div style={{position: 'absolute', inset: 0, borderRadius: 99, border: `4px solid ${C.blue}`, scale: String(1 + ripple * 2.4), opacity: f >= 117 ? 1 - ripple : 0}} />
        </div>
      </div>
      {/* cursor */}
      <svg width="64" height="64" viewBox="0 0 24 24" style={{position: 'absolute', left: cx, top: cy, opacity: ci(f, [82, 88], [0, 1]) * (1 - ci(f, [126, 134], [0, 1])), scale: String(1 - press * 0.18), transformOrigin: '0 0', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))'}}>
        <path d="M4 2l15 9-6.5 1.6L9.5 19z" fill="white" stroke="#0F172A" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- Scene 3 : Build (isometric) ---------- */
const HW = 50, HH = 29, BH = 44;
type Block = {x: number; y: number; z: number; top: string; left: string; right: string; delay: number};
const palette = {
  grass: ['#5EE08A', '#2FA85A', '#238548'], water: ['#6FB6FF', '#2F7BEA', '#2362C4'], path: ['#FFD766', '#E0A51F', '#B98312'],
  stone: ['#F4F7FF', '#B9C4E6', '#8E9AC4'], blue: ['#7AA2FF', '#2F55FF', '#213FCC'], wood: ['#C98A4B', '#9A6330', '#774A22'], leaf: ['#3ECF72', '#1F9A4C', '#177A3B'],
};
const buildBlocks = (): Block[] => {
  const out: Block[] = [];
  const N = 8;
  const add = (x: number, y: number, z: number, k: keyof typeof palette, extra = 0) =>
    out.push({x, y, z, top: palette[k][0], left: palette[k][1], right: palette[k][2], delay: 6 + (x + y) * 4.2 + z * 5 + extra + random(`d${x}-${y}-${z}`) * 4});
  for (let x = 0; x < N; x++)
    for (let y = 0; y < N; y++) {
      const water = (x === 6 && y < 3) || (x === 7 && y < 4) || (x === 5 && y === 0);
      const path = !water && (y === 4 || (x === 3 && y > 4));
      add(x, y, 0, water ? 'water' : path ? 'path' : 'grass');
    }
  // tower
  for (let z = 1; z <= 4; z++) add(1, 1, z, z === 4 ? 'blue' : 'stone', 14);
  add(0, 1, 1, 'stone', 14); add(1, 0, 1, 'stone', 14); add(2, 1, 1, 'stone', 16); add(1, 2, 1, 'stone', 16);
  // trees
  [[5, 6], [6, 5], [0, 6], [4, 1]].forEach(([x, y], i) => { add(x, y, 1, 'wood', 22 + i * 3); add(x, y, 2, 'leaf', 24 + i * 3); add(x, y, 3, 'leaf', 26 + i * 3); });
  // hills
  add(6, 7, 1, 'grass', 10); add(7, 7, 1, 'grass', 10); add(7, 6, 1, 'grass', 12); add(7, 7, 2, 'grass', 18);
  // podium on path
  add(3, 4, 1, 'path', 30); add(4, 4, 1, 'blue', 34); add(4, 4, 2, 'path', 38);
  return out.sort((a, b) => a.x + a.y - (b.x + b.y) || a.z - b.z);
};
const IsoMap: React.FC = () => {
  const f = useCurrentFrame();
  const blocks = React.useMemo(buildBlocks, []);
  return (
    <svg width="1000" height="900" viewBox="-500 -330 1000 900" style={{overflow: 'visible'}}>
      <ellipse cx="0" cy="250" rx={ci(f, [6, 60], [0, 470], EXPO)} ry={ci(f, [6, 60], [0, 250], EXPO)} fill="rgba(47,85,255,0.28)" style={{filter: 'blur(40px)'}} />
      {blocks.map((b, i) => {
        const t = ci(f, [b.delay, b.delay + 16], [0, 1], BACK);
        const o = ci(f, [b.delay, b.delay + 4], [0, 1]);
        const sx = (b.x - b.y) * HW, sy = (b.x + b.y) * HH - b.z * BH - (1 - t) * 560;
        return (
          <g key={i} transform={`translate(${sx} ${sy})`} opacity={o}>
            <polygon points={`0,0 ${HW},${HH} 0,${HH * 2} ${-HW},${HH}`} fill={b.top} />
            <polygon points={`${-HW},${HH} 0,${HH * 2} 0,${HH * 2 + BH} ${-HW},${HH + BH}`} fill={b.left} />
            <polygon points={`${HW},${HH} 0,${HH * 2} 0,${HH * 2 + BH} ${HW},${HH + BH}`} fill={b.right} />
          </g>
        );
      })}
    </svg>
  );
};
const Chip: React.FC<{label: string; at: number; y: number}> = ({label, at, y}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inn = ci(f, [at - 24, at - 6], [0, 1], EXPO);
  const done = f >= at;
  const pop = spring({frame: f - at, fps, config: {damping: 9, stiffness: 220}});
  return (
    <div style={{position: 'absolute', left: 150, top: y, display: 'flex', alignItems: 'center', gap: 26, padding: '22px 40px 22px 24px', borderRadius: 999, background: done ? 'rgba(74,222,128,0.14)' : 'rgba(255,255,255,0.08)', border: `2px solid ${done ? 'rgba(74,222,128,0.7)' : 'rgba(255,255,255,0.18)'}`, opacity: inn, translate: `${(1 - inn) * -80}px 0px`, scale: String(done ? 1 + (1 - pop) * 0.08 : 1), transformOrigin: '0% 50%'}}>
      <div style={{width: 62, height: 62, borderRadius: 99, background: done ? C.green : 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', scale: String(done ? 0.4 + 0.6 * pop : 1)}}>
        {done ? (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#03240F" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        ) : (
          <div style={{width: 34, height: 34, borderRadius: 99, border: '4px solid rgba(255,255,255,0.25)', borderTopColor: 'white', rotate: `${f * 14}deg`}} />
        )}
      </div>
      <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 48, color: 'white'}}>{label}</div>
    </div>
  );
};
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const out = ci(f, [138, 150], [0, 1], IN);
  const pct = Math.round(ci(f, [8, 45, 75, 105], [0, 38, 71, 100]));
  return (
    <AbsoluteFill style={{opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 150, top: 150, opacity: ci(f, [2, 12], [0, 1]), fontFamily: SANS, fontWeight: 500, fontSize: 38, color: 'rgba(255,255,255,0.75)'}}>
        <span style={{color: C.yellow, fontWeight: 700}}>02</span>&nbsp;&nbsp;Builblox prend le relais
      </div>
      <Rise text="Ton jeu se construit." start={6} stagger={5} style={{position: 'absolute', left: 150, top: 215, width: 800, justifyContent: 'flex-start', fontFamily: SERIF, fontWeight: 500, fontSize: 104, color: 'white', lineHeight: 1.08}} />
      <Chip label="Script Luau" at={45} y={500} />
      <Chip label="Map 3D" at={75} y={628} />
      <Chip label="Interface" at={105} y={756} />
      <div style={{position: 'absolute', left: 150, top: 920, width: 640, opacity: ci(f, [10, 22], [0, 1])}}>
        <div style={{height: 14, borderRadius: 99, background: 'rgba(255,255,255,0.14)', overflow: 'hidden'}}>
          <div style={{width: `${pct}%`, height: '100%', borderRadius: 99, background: `linear-gradient(90deg, ${C.yellow}, #FFE08A)`}} />
        </div>
        <div style={{position: 'absolute', right: -130, top: -22, fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.yellow, fontVariantNumeric: 'tabular-nums'}}>{pct}%</div>
      </div>
      <div style={{position: 'absolute', left: 880, top: 110, scale: String(ci(f, [0, 150], [0.98, 1.08]) + out * 0.7), transformOrigin: '50% 55%', translate: `0px ${Math.sin(f / 18) * 6}px`}}>
        <IsoMap />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Scene 4 : Result ---------- */
const games = [
  {img: 'cluck-crossing.webp', tag: 'ARCADE', money: '$23K/mo', name: 'Cluck Rush', online: 118, unit: 'K', rot: -6, x: 430},
  {img: 'bed-wars.webp', tag: 'PVP', money: '$240K/mo', name: 'Bed Wars S17', online: 1.2, unit: 'M', rot: 0, x: 780},
  {img: 'exam-panic.webp', tag: 'ESCAPE', money: '$31K/mo', name: 'Exam Panic', online: 184, unit: 'K', rot: 6, x: 1130},
];
const Result: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const out = ci(f, [108, 120], [0, 1], IN);
  return (
    <AbsoluteFill style={{opacity: 1 - out, scale: String(1 + out * 0.12)}}>
      <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 38, color: 'rgba(255,255,255,0.75)', opacity: ci(f, [0, 10], [0, 1])}}>
        <span style={{color: C.yellow, fontWeight: 700}}>03</span>&nbsp;&nbsp;Publie-le
      </div>
      <Rise text="Repars avec ton" start={2} stagger={4} style={{position: 'absolute', top: 128, width: '100%', fontFamily: SERIF, fontWeight: 500, fontSize: 112, color: 'white', lineHeight: 1.1}} />
      <Rise text="jeu Roblox." start={14} stagger={5} style={{position: 'absolute', top: 252, width: '100%', fontFamily: SANS, fontWeight: 800, fontSize: 136, lineHeight: 1.1, color: C.blueSoft, textShadow: '0 0 60px rgba(47,85,255,0.9)'}} />
      {games.map((g, i) => {
        const s = spring({frame: f - 10 - i * 6, fps, config: {damping: 12, mass: 0.9, stiffness: 130}});
        const bob = Math.sin((f + i * 20) / 14) * 7 * Math.min(1, s);
        const val = g.online * ci(f, [14 + i * 6, 60 + i * 6], [0, 1], EXPO);
        return (
          <div key={g.name} style={{position: 'absolute', left: g.x, top: 470, width: 360, height: 500, borderRadius: 30, overflow: 'hidden', background: '#0B1226', border: '3px solid rgba(255,255,255,0.22)', boxShadow: '0 40px 90px rgba(0,0,0,0.6), 0 0 70px rgba(47,85,255,0.35)', translate: `0px ${(1 - s) * 760 + bob + (i === 1 ? -26 : 0)}px`, rotate: `${g.rot * s + (1 - s) * g.rot * 3}deg`, zIndex: i === 1 ? 2 : 1}}>
            <Img src={staticFile(g.img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', scale: String(1.12 - 0.08 * s)}} />
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(2,8,23,0) 45%, rgba(2,8,23,0.95) 100%)'}} />
            <div style={{position: 'absolute', left: 16, top: 16, padding: '6px 16px', borderRadius: 99, background: 'rgba(2,8,23,0.8)', fontFamily: SANS, fontWeight: 700, fontSize: 20, color: 'white', letterSpacing: 1}}>{g.tag}</div>
            <div style={{position: 'absolute', right: 16, top: 16, padding: '6px 16px', borderRadius: 99, background: C.yellow, fontFamily: SANS, fontWeight: 800, fontSize: 22, color: '#5A3B00'}}>{g.money}</div>
            <div style={{position: 'absolute', left: 24, bottom: 62, fontFamily: SANS, fontWeight: 800, fontSize: 36, color: 'white'}}>{g.name}</div>
            <div style={{position: 'absolute', left: 24, bottom: 24, display: 'flex', alignItems: 'center', gap: 10, fontFamily: SANS, fontWeight: 700, fontSize: 24, color: 'white', fontVariantNumeric: 'tabular-nums'}}>
              <span style={{width: 14, height: 14, borderRadius: 99, background: C.green, boxShadow: `0 0 ${8 + 6 * Math.sin(f / 4)}px ${C.green}`}} />
              {g.unit === 'M' ? val.toFixed(1) : Math.round(val)}{g.unit} <span style={{opacity: 0.6, fontWeight: 500}}>online</span>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- Scene 5 : CTA ---------- */
const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const slam = ci(f, [0, 10], [0, 1], EXPO);
  const btn = spring({frame: f - 46, fps, config: {damping: 9, stiffness: 180}});
  const conf = React.useMemo(() => new Array(54).fill(0).map((_, i) => ({a: random(`ca${i}`) * Math.PI * 2, v: 14 + random(`cv${i}`) * 26, s: 14 + random(`cs${i}`) * 26, r: random(`cr${i}`) * 360, c: [C.yellow, C.green, C.blue, 'white', C.blueSoft][i % 5]})), []);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 42%, rgba(47,85,255,0.5) 0%, rgba(47,85,255,0) 55%)', opacity: slam}} />
      {conf.map((c, i) => {
        const t = f;
        const d = c.v * 22 * (1 - Math.exp(-t / 16));
        const x = Math.cos(c.a) * d, y = Math.sin(c.a) * d * 0.8 + 0.16 * t * t;
        return <div key={i} style={{position: 'absolute', left: 960, top: 430, width: c.s, height: c.s, borderRadius: 4, background: c.c, translate: `${x}px ${y}px`, rotate: `${c.r + t * (6 + (i % 5) * 3)}deg`, opacity: ci(f, [0, 3, 50, 80], [0, 1, 1, 0])}} />;
      })}
      <Img src={staticFile('logo.png')} style={{width: 1180, scale: String(2.2 - 1.2 * slam), opacity: ci(f, [0, 4], [0, 1]), filter: `blur(${(1 - slam) * 16}px) drop-shadow(0 0 60px rgba(122,162,255,0.7))`, marginTop: -150}} />
      <Rise text="Ton jeu est à un prompt d'ici." start={22} stagger={3} style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 80, color: 'white', marginTop: 54}} />
      <div style={{marginTop: 56, position: 'relative', overflow: 'hidden', padding: '26px 76px', borderRadius: 999, background: C.blue, fontFamily: SANS, fontWeight: 700, fontSize: 58, color: 'white', scale: String(f >= 46 ? btn : 0), boxShadow: `0 20px 70px rgba(47,85,255,${0.6 + 0.2 * Math.sin(f / 6)})`}}>
        builblox.com
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 120, left: ci(f, [68, 92], [-160, 700]), background: 'linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))', transform: 'skewX(-20deg)'}} />
      </div>
      <div style={{marginTop: 34, fontFamily: SANS, fontWeight: 500, fontSize: 34, color: 'rgba(255,255,255,0.8)', opacity: ci(f, [58, 72], [0, 1]), translate: `0px ${ci(f, [58, 76], [18, 0], EXPO)}px`}}>
        Rejoins <span style={{color: C.yellow, fontWeight: 700}}>+89 203 créateurs</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Master ---------- */
export const BuilbloxPromo: React.FC = () => {
  const f = useCurrentFrame();
  // camera shake: trauma² (decays ~1.4/s), smooth noise
  let trauma = 0, flash = 0;
  HITS.forEach((h) => {
    if (f >= h.at) trauma = Math.max(trauma, h.power - ((f - h.at) / 30) * 1.4);
    flash = Math.max(flash, ci(f, [h.at - 2, h.at, h.at + 8], [0, 0.55, 0]));
  });
  const sh = Math.max(0, trauma) ** 2;
  const dx = noise('shx', f * 0.9) * 26 * sh, dy = noise('shy', f * 0.9) * 26 * sh, rot = noise('shr', f * 0.9) * 1.2 * sh;
  return (
    <AbsoluteFill style={{backgroundColor: C.navy}}>
      <AbsoluteFill style={{translate: `${dx}px ${dy}px`, rotate: `${rot}deg`, scale: String(1 + sh * 0.03)}}>
        <Background />
        <Sequence durationInFrames={90} name="Hook"><Hook /></Sequence>
        <Sequence from={90} durationInFrames={150} name="Prompt"><Prompt /></Sequence>
        <Sequence from={240} durationInFrames={150} name="Build"><Build /></Sequence>
        <Sequence from={390} durationInFrames={120} name="Result"><Result /></Sequence>
        <Sequence from={510} durationInFrames={120} name="CTA"><CTA /></Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'white', opacity: flash}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(0,0,0,0.55)'}} />
      <Audio src={staticFile('soundtrack.wav')} />
    </AbsoluteFill>
  );
};
