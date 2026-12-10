import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BLUE, FONT, SKY, Icon, clamp, ease} from './kit';

/* Designed interface blocks: every piece here is drawn in code, not captured from the site. */
export const GREEN = '#4ADE80';
const mute = 'rgba(255,255,255,.55)';
export const prog = (f: number, at: number, len = 30) => interpolate(f, [at, at + len], [0, 1], {...clamp, easing: ease});
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

export const Panel: React.FC<{w?: number | string; pad?: number; r?: number; light?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({w, pad = 36, r = 44, light, style, children}) => (
  <div style={{width: w, padding: pad, borderRadius: r, boxSizing: 'border-box', fontFamily: FONT, position: 'relative',
    background: light ? '#fff' : 'linear-gradient(180deg, rgba(24,28,44,.92), rgba(11,13,21,.92))',
    boxShadow: light ? '0 30px 80px rgba(20,40,140,.18), inset 0 0 0 1.5px rgba(21,22,29,.07)' : 'inset 0 1.5px 0 rgba(255,255,255,.2), inset 0 0 0 1.5px rgba(255,255,255,.09), 0 40px 100px rgba(0,6,40,.55)', ...style}}>{children}</div>
);

export const Done: React.FC<{p: number; size?: number}> = ({p, size = 52}) => (
  <div style={{width: size, height: size, borderRadius: '50%', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', background: p > 0.5 ? GREEN : 'rgba(255,255,255,.08)', boxShadow: p > 0.5 ? '0 0 30px rgba(74,222,128,.55)' : 'inset 0 0 0 1.5px rgba(255,255,255,.16)', transform: `scale(${0.8 + 0.2 * p + Math.sin(Math.min(1, p) * Math.PI) * 0.18})`}}>
    {p > 0.5 ? <Icon name="check" size={size * 0.6} color="#07220F" stroke={2.8} /> : null}
  </div>
);

export const Spark: React.FC<{pts: number[]; w: number; h: number; draw?: number; color?: string; id: string; dot?: boolean; grid?: boolean}> = ({pts, w, h, draw = 1, color = SKY, id, dot, grid}) => {
  const max = Math.max(...pts), min = Math.min(...pts), pad = 8;
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * w, h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2)]);
  let d = `M${xy[0][0]},${xy[0][1]}`;
  for (let i = 1; i < xy.length; i++) { const [x0, y0] = xy[i - 1], [x1, y1] = xy[i], mx = (x0 + x1) / 2; d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`; }
  const k = Math.min(xy.length - 1, Math.max(0, draw * (xy.length - 1))), i0 = Math.floor(k), t = k - i0, a = xy[i0], b = xy[Math.min(xy.length - 1, i0 + 1)];
  const tip = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return (
    <svg width={w} height={h} style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".42" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient>
        <clipPath id={id + 'c'}><rect x="0" y="-20" width={tip[0]} height={h + 40} /></clipPath>
      </defs>
      {grid ? [0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="rgba(255,255,255,.08)" strokeWidth="1.5" strokeDasharray="6 10" />) : null}
      <g clipPath={`url(#${id}c)`}>
        <path d={`${d} L${w},${h} L0,${h} Z`} fill={`url(#${id}g)`} />
        <path d={d} fill="none" stroke={color} strokeWidth={dot ? 6 : 4} strokeLinecap="round" style={{filter: `drop-shadow(0 0 12px ${color})`}} />
      </g>
      {dot ? <><circle cx={tip[0]} cy={tip[1]} r={22} fill={color} opacity=".25" /><circle cx={tip[0]} cy={tip[1]} r={10} fill="#fff" /></> : null}
    </svg>
  );
};

/* a game on the rise: real thumbnail, live players, monthly revenue, 30-day growth */
export type GameData = {img: string; name: string; players: number; rev: number; growth: number; pts: number[]};
export const GAMES: GameData[] = [
  {img: 'img/gm_1.jpg', name: 'Snipe For Animals', players: 165657, rev: 234.9, growth: 746, pts: [2, 3, 3, 5, 6, 9, 14, 22, 37, 58]},
  {img: 'img/gm_2.jpg', name: 'One Block Horrors But Gun', players: 76239, rev: 115.3, growth: 901, pts: [1, 2, 2, 3, 6, 8, 15, 28, 44, 62]},
  {img: 'img/gm_4.jpg', name: 'Throw An Egg Into Space', players: 45488, rev: 64.6, growth: 281, pts: [8, 9, 12, 13, 17, 20, 24, 31, 36, 40]},
];
export const GAMES_B: GameData[] = [
  {img: 'img/gm_3.jpg', name: 'Road to Area 51', players: 52421, rev: 81.9, growth: 621, pts: [1, 2, 3, 4, 7, 11, 18, 27, 41, 55]},
  {img: 'img/gm_5.jpg', name: 'untitled monkey game', players: 34137, rev: 57.9, growth: 81, pts: [10, 12, 13, 17, 19, 24, 27, 30, 36, 39]},
  {img: 'img/gm_17.jpg', name: 'Jupiter Incident: 2011', players: 13239, rev: 22.1, growth: 400, pts: [1, 1, 2, 4, 5, 9, 13, 21, 30, 44]},
];
export const GAMES_C: GameData[] = [
  {img: 'img/gm_9.jpg', name: 'Survive the Liminal Train', players: 22337, rev: 30.3, growth: 83, pts: [6, 7, 9, 10, 14, 17, 22, 26, 33, 38]},
  {img: 'img/gm_21.jpg', name: 'Block PVP', players: 10362, rev: 16.4, growth: 294, pts: [2, 3, 3, 5, 8, 11, 16, 25, 34, 46]},
  {img: 'img/gm_23.jpg', name: 'Cross Country', players: 10142, rev: 16.9, growth: 169, pts: [4, 5, 6, 8, 10, 14, 19, 26, 33, 41]},
];
export const GAMES_D: GameData[] = [
  {img: 'img/gm_6.jpg', name: 'Build an AI dog go brrrrr', players: 24958, rev: 38.9, growth: 54, pts: [9, 10, 13, 14, 18, 20, 25, 28, 33, 37]},
  {img: 'img/gm_8.jpg', name: 'Steal with Spider Arms', players: 24495, rev: 31.3, growth: 52, pts: [8, 10, 11, 15, 17, 21, 24, 29, 32, 36]},
  {img: 'img/gm_13.jpg', name: 'Realistic Bike Crashes', players: 18506, rev: 28.0, growth: 70, pts: [7, 8, 10, 12, 16, 18, 23, 27, 32, 38]},
];
export const GameCard: React.FC<{g: GameData; at: number; w?: number; i?: number; light?: boolean}> = ({g, at, w = 936, i = 0, light}) => {
  const f = useCurrentFrame(); const p = prog(f, at + 6, 44); const fg = light ? '#0B0D14' : '#fff', mt = light ? 'rgba(11,13,20,.55)' : mute, gr = light ? '#12A150' : GREEN;
  return (
    <Panel light={light} w={w} pad={22} r={46} style={{display: 'flex', alignItems: 'center', gap: 26}}>
      <Img src={staticFile(g.img)} style={{width: 262, height: 150, objectFit: 'cover', borderRadius: 28, flex: 'none'}} />
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: 40, fontWeight: 600, color: fg, letterSpacing: '-0.035em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{g.name}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 27, color: mt, marginTop: 6}}><span style={{width: 12, height: 12, borderRadius: 6, background: gr}} />{fmt(g.players * p)} playing</div>
        <div style={{marginTop: 12}}><Spark id={'s' + i + at} pts={g.pts} w={260} h={40} draw={p} color={gr} /></div>
      </div>
      <div style={{textAlign: 'right', paddingRight: 16, flex: 'none'}}>
        <div style={{display: 'inline-block', padding: '6px 20px', borderRadius: 999, background: 'rgba(74,222,128,.14)', color: gr, fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em'}}>+{fmt(g.growth * p)}%</div>
        <div style={{fontSize: 34, fontWeight: 600, color: fg, marginTop: 16, letterSpacing: '-0.03em'}}>${(g.rev * p).toFixed(1)}K<span style={{fontSize: 24, fontWeight: 400, color: mt}}> / mo</span></div>
      </div>
    </Panel>
  );
};

/* the build: four parts of a game filling up and ticking off */
const PARTS: [string, string, string][] = [['Map', 'Terrain, roads, spawn points', 'image'], ['Scripts', 'Gameplay, economy, saves', 'spark'], ['Interface', 'Menus, shop, HUD', 'cube'], ['Sounds', 'Music and effects', 'chart']];
export const BuildCard: React.FC<{at: number; w?: number; title?: string}> = ({at, w = 936, title = 'Building your game'}) => {
  const f = useCurrentFrame();
  const ps = PARTS.map((_, i) => prog(f, at + 8 + i * 20, 38)); const total = ps.reduce((a, b) => a + b, 0) / 4;
  return (
    <Panel w={w} pad={40}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 30}}>
        <div style={{width: 76, height: 76, borderRadius: 24, background: `linear-gradient(140deg, ${SKY}, ${BLUE})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 40px rgba(58,99,255,.6)'}}><Img src={staticFile('icon-white.png')} style={{height: 40, display: 'block'}} /></div>
        <div style={{fontSize: 40, fontWeight: 600, color: '#fff', letterSpacing: '-0.035em', flex: 1}}>{total >= 1 ? 'Your game is ready' : title}</div>
        <div style={{fontSize: 40, fontWeight: 600, color: total >= 1 ? GREEN : SKY, fontVariantNumeric: 'tabular-nums'}}>{Math.round(total * 100)}%</div>
      </div>
      {PARTS.map(([n, sub], i) => (
        <div key={n} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 0', borderTop: '1.5px solid rgba(255,255,255,.08)'}}>
          <div style={{width: 330}}><div style={{fontSize: 34, fontWeight: 600, color: '#fff', letterSpacing: '-0.03em'}}>{n}</div><div style={{fontSize: 24, color: mute, marginTop: 2}}>{sub}</div></div>
          <div style={{flex: 1, height: 14, borderRadius: 7, background: 'rgba(255,255,255,.1)', overflow: 'hidden'}}><div style={{width: `${ps[i] * 100}%`, height: '100%', borderRadius: 7, background: ps[i] >= 1 ? GREEN : `linear-gradient(90deg, ${BLUE}, ${SKY})`, boxShadow: `0 0 20px ${SKY}`}} /></div>
          <Done p={ps[i] >= 1 ? prog(f, at + 8 + i * 20 + 38, 10) : 0} />
        </div>
      ))}
    </Panel>
  );
};

/* the hand-off: a finished game and one button */
export const ExportCard: React.FC<{at: number; w?: number; img?: string}> = ({at, w = 936, img = 'img/game_school.jpg'}) => {
  const f = useCurrentFrame();
  const press = interpolate(f, [at + 50, at + 56, at + 66], [0, 1, 0], clamp), done = prog(f, at + 60, 14);
  return (
    <Panel w={w} pad={36}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
        <Img src={staticFile(img)} style={{width: 190, height: 190, objectFit: 'cover', borderRadius: 36, flex: 'none'}} />
        <div style={{flex: 1}}>
          <div style={{fontSize: 44, fontWeight: 600, color: '#fff', letterSpacing: '-0.035em'}}>Your game</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 28, color: GREEN, marginTop: 8}}><span style={{width: 12, height: 12, borderRadius: 6, background: GREEN}} />Ready for Roblox Studio</div>
          <div style={{display: 'flex', gap: 10, marginTop: 20}}>{['Map', 'Scripts', 'UI', 'Sounds'].map((c, i) => { const p = prog(f, at + 10 + i * 7, 14); return <div key={c} style={{opacity: p, transform: `translateY(${(1 - p) * 16}px)`, display: 'flex', alignItems: 'center', gap: 8, height: 50, padding: '0 16px', borderRadius: 999, fontSize: 24, fontWeight: 500, color: '#fff', background: 'rgba(255,255,255,.08)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.12)'}}><Icon name="check" size={22} color={GREEN} stroke={3} />{c}</div>; })}</div>
        </div>
      </div>
      <div style={{marginTop: 34, height: 120, borderRadius: 34, background: done > 0.5 ? GREEN : `linear-gradient(180deg, #5A80FF, ${BLUE})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em', color: done > 0.5 ? '#07220F' : '#fff', transform: `scale(${1 - press * 0.04})`, boxShadow: done > 0.5 ? '0 20px 60px rgba(74,222,128,.45)' : `0 20px 60px rgba(58,99,255,.6), inset 0 2px 0 rgba(255,255,255,.35), 0 0 0 ${press * 16}px rgba(58,99,255,${0.25 * press})`}}>
        <Icon name={done > 0.5 ? 'check' : 'down'} size={46} stroke={2.4} color={done > 0.5 ? '#07220F' : '#fff'} />{done > 0.5 ? 'Downloaded' : 'Download for Roblox Studio'}
      </div>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, marginTop: 26, fontSize: 27, color: mute}}>Open in Roblox Studio<span style={{transform: 'rotate(90deg)', display: 'inline-block'}}><Icon name="arrow" size={26} color={mute} stroke={2} /></span>Publish</div>
    </Panel>
  );
};

/* a 30-day player curve taking off */
export const TrendCard: React.FC<{at: number; w?: number; g?: GameData}> = ({at, w = 936, g = GAMES[0]}) => {
  const f = useCurrentFrame(); const p = prog(f, at + 8, 60);
  return (
    <Panel w={w} pad={40}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <Img src={staticFile(g.img)} style={{width: 84, height: 84, objectFit: 'cover', borderRadius: 22}} />
        <div style={{flex: 1}}><div style={{fontSize: 36, fontWeight: 600, color: '#fff', letterSpacing: '-0.03em'}}>{g.name}</div><div style={{fontSize: 25, color: mute}}>Players · last 30 days</div></div>
        <div style={{padding: '8px 22px', borderRadius: 999, background: 'rgba(74,222,128,.14)', color: GREEN, fontSize: 42, fontWeight: 600}}>+{fmt(g.growth * p)}%</div>
      </div>
      <div style={{marginTop: 34}}><Spark id={'t' + at} pts={[3, 3.4, 3.2, 4, 4.6, 5.5, 7, 9.5, 14, 21, 33, 52, 80]} w={w - 80} h={330} draw={p} dot grid /></div>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 24, color: mute, marginTop: 14}}><span>Day 1</span><span>Day 15</span><span>Day 30</span></div>
    </Panel>
  );
};

/* the first ten seconds of a session, as a track with three beats */
export const TenSeconds: React.FC<{at: number; w?: number}> = ({at, w = 936}) => {
  const f = useCurrentFrame(); const p = prog(f, at + 8, 70);
  const beats: [number, string, string][] = [[0, '0s', 'Spawn in the action'], [0.4, '4s', 'First reward'], [1, '10s', 'First upgrade']];
  return (
    <Panel w={w} pad={44}>
      <div style={{fontSize: 27, color: mute, marginBottom: 34}}>A new player’s first session</div>
      {beats.map(([x, t, label], i) => { const on = p >= x - 0.001, q = prog(f, at + 8 + x * 70, 12);
        return (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: i < 2 ? 22 : 0}}>
            <div style={{width: 118, height: 84, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 600, color: on ? '#fff' : mute, background: on ? `linear-gradient(140deg, ${SKY}, ${BLUE})` : 'rgba(255,255,255,.07)', boxShadow: on ? '0 10px 36px rgba(58,99,255,.6)' : 'inset 0 0 0 1.5px rgba(255,255,255,.12)', transform: `scale(${1 + Math.sin(q * Math.PI) * 0.1})`}}>{t}</div>
            <div style={{fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em', color: on ? '#fff' : 'rgba(255,255,255,.35)', flex: 1}}>{label}</div>
            <Done p={on ? q : 0} />
          </div>
        ); })}
      <div style={{marginTop: 38, height: 16, borderRadius: 8, background: 'rgba(255,255,255,.1)'}}><div style={{width: `${p * 100}%`, height: '100%', borderRadius: 8, background: `linear-gradient(90deg, ${BLUE}, ${SKY})`, boxShadow: `0 0 24px ${SKY}`}} /></div>
    </Panel>
  );
};

/* two thumbnails side by side, the stronger one picked */
export const ThumbTest: React.FC<{at: number; w?: number; light?: boolean}> = ({at, w = 936, light}) => {
  const f = useCurrentFrame(); const pick = prog(f, at + 34, 16); const cw = (w - 30) / 2;
  const fg = light ? '#15161D' : '#fff';
  return (
    <div style={{width: w, display: 'flex', gap: 30, fontFamily: FONT}}>
      {(['img/gen_0.jpg', 'img/gen_1.jpg'] as const).map((src, i) => { const p = prog(f, at + i * 8, 26), sel = i === 0 ? pick : 0;
        return (
          <div key={src} style={{width: cw, opacity: p * (i === 1 ? 1 - pick * 0.45 : 1), transform: `translateY(${(1 - p) * 60 - sel * 14}px) rotate(${(i ? 2.5 : -2.5) * (1 - sel)}deg) scale(${1 + sel * 0.04})`}}>
            <div style={{borderRadius: 34, padding: 8, background: light ? '#fff' : 'rgba(255,255,255,.14)', boxShadow: sel > 0.5 ? `0 0 0 5px ${BLUE}, 0 30px 80px rgba(58,99,255,.5)` : '0 30px 70px rgba(0,10,60,.35)', position: 'relative'}}>
              <Img src={staticFile(src)} style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 26, display: 'block'}} />
              {sel > 0.5 ? <div style={{position: 'absolute', right: -16, top: -16}}><Done p={sel} size={64} /></div> : null}
            </div>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, padding: '0 8px'}}>
              <div style={{fontSize: 30, fontWeight: 600, color: fg}}>Version {i ? 'B' : 'A'}</div>
              <div style={{padding: '6px 18px', borderRadius: 999, fontSize: 28, fontWeight: 600, color: i ? (light ? '#9A6B00' : '#FFD27A') : (light ? '#0F7A39' : GREEN), background: i ? 'rgba(255,190,60,.16)' : 'rgba(74,222,128,.16)'}}>{i ? '7.5' : '8.5'} / 10</div>
            </div>
          </div>
        ); })}
    </div>
  );
};

/* a month of weekly updates, shipped one after the other */
export const Updates: React.FC<{at: number; w?: number}> = ({at, w = 936}) => {
  const f = useCurrentFrame();
  const rows = ['New map: Volcano', 'Pets and eggs', 'Trading', 'Boss fight'];
  return (
    <Panel w={w} pad={40}>
      {rows.map((r, i) => { const p = prog(f, at + i * 12, 22), d = prog(f, at + 20 + i * 14, 12), last = i === 3;
        return (
          <div key={r} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '22px 0', borderTop: i ? '1.5px solid rgba(255,255,255,.08)' : 'none', opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
            <div style={{width: 150, height: 58, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 500, color: SKY, background: 'rgba(58,99,255,.18)', boxShadow: 'inset 0 0 0 1.5px rgba(143,180,255,.3)'}}>Week {i + 1}</div>
            <div style={{fontSize: 38, fontWeight: 600, color: '#fff', letterSpacing: '-0.03em', flex: 1}}>{r}</div>
            {last ? <div style={{fontSize: 26, color: SKY, fontWeight: 500}}>Building…</div> : <div style={{fontSize: 26, color: GREEN, fontWeight: 500, opacity: d}}>Shipped</div>}
            <Done p={last ? 0 : d} />
          </div>
        ); })}
    </Panel>
  );
};

/* a row of genre chips, one lit */
export const Chips: React.FC<{items: string[]; on: number; at: number; light?: boolean}> = ({items, on, at, light}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', gap: 14, justifyContent: 'center', fontFamily: FONT}}>
      {items.map((c, i) => { const p = prog(f, at + i * 4, 18);
        return <div key={c} style={{opacity: p, transform: `translateY(${(1 - p) * 30}px)`, height: 68, padding: '0 28px', borderRadius: 999, display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 500, color: i === on || !light ? '#fff' : '#0B0D14', background: i === on ? BLUE : light ? '#fff' : 'rgba(12,14,22,.72)', boxShadow: i === on ? '0 10px 40px rgba(58,99,255,.7), inset 0 1.5px 0 rgba(255,255,255,.4)' : light ? '0 10px 30px rgba(20,40,140,.14), inset 0 0 0 1.5px rgba(11,13,20,.08)' : 'inset 0 0 0 1.5px rgba(255,255,255,.18)'}}>{c}</div>; })}
    </div>
  );
};

/* ── v4 pieces, after 21st.dev's Animated Beam, Border Beam and Bento Grid ── */
const MarkImg: React.FC<{h: number; dark?: boolean; o?: number}> = ({h, dark, o = 1}) => <Img src={staticFile(dark ? 'icon-black.png' : 'icon-white.png')} style={{height: h, display: 'block', opacity: o}} />;

/* a line with a pulse of light travelling along it */
export const Beam: React.FC<{d: string; w: number; h: number; id: string; speed?: number; delay?: number; on?: number}> = ({d, w, h, id, speed = 0.022, delay = 0, on = 1}) => {
  const f = useCurrentFrame(); const t = ((Math.max(0, f - delay) * speed) % 1.4);
  return (
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: on}}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SKY} /><stop offset="1" stopColor="#fff" /></linearGradient></defs>
      <path d={d} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="3" />
      <path d={d} fill="none" stroke={`url(#${id})`} strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray="0.22 2" strokeDashoffset={0.22 - t} style={{filter: `drop-shadow(0 0 10px ${SKY})`}} />
    </svg>
  );
};

const Tile: React.FC<{w: number; h: number; label: string; p: number; done: number; children: React.ReactNode}> = ({w, h, label, p, done, children}) => (
  <div style={{width: w, height: h, borderRadius: 40, boxSizing: 'border-box', padding: 28, position: 'relative', overflow: 'hidden', fontFamily: FONT, opacity: Math.min(1, p * 3), transform: `translateY(${(1 - Math.min(1, p * 3)) * 40}px)`,
    background: 'linear-gradient(180deg, rgba(26,30,48,.94), rgba(10,12,20,.94))', boxShadow: `inset 0 1.5px 0 rgba(255,255,255,.22), inset 0 0 0 1.5px ${done > 0.5 ? 'rgba(74,222,128,.45)' : 'rgba(255,255,255,.1)'}, 0 30px 80px rgba(0,6,40,.5)`}}>
    <div style={{position: 'absolute', left: -60, right: -60, bottom: -120, height: 220, borderRadius: '50%', background: done > 0.5 ? GREEN : BLUE, opacity: 0.22, filter: 'blur(50px)'}} />
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative'}}><div style={{fontSize: 34, fontWeight: 600, color: '#fff', letterSpacing: '-0.03em'}}>{label}</div><Done p={done} size={46} /></div>
    <div style={{position: 'absolute', left: 28, right: 28, top: 92, bottom: 26}}>{children}</div>
  </div>
);
const IsoMap: React.FC<{p: number}> = ({p}) => {
  const cells: React.ReactNode[] = []; const tw = 68, th = 34, ox = 200, oy = -14;
  const tall: Record<string, [number, string]> = {'1,1': [36, BLUE], '3,0': [54, SKY], '2,3': [26, GREEN], '4,2': [42, BLUE], '0,3': [20, GREEN], '3,3': [30, SKY]};
  for (let s = 0; s <= 8; s++) for (let i = 0; i <= 4; i++) { const j = s - i; if (j < 0 || j > 4) continue;
    const k = (i * 5 + j) / 25, a = Math.min(1, Math.max(0, (p - k * 0.7) * 5)); const x = ox + (i - j) * tw / 2, y = oy + (i + j) * th / 2; const t = tall[`${i},${j}`];
    const hgt = t ? t[0] * a : 0, c = t ? t[1] : 'rgba(143,180,255,.16)';
    cells.push(<g key={`${i}-${j}`} opacity={a}>
      {t ? <><polygon points={`${x - tw / 2},${y + th / 2 - hgt} ${x},${y + th - hgt} ${x},${y + th} ${x - tw / 2},${y + th / 2}`} fill={c} opacity=".55" /><polygon points={`${x + tw / 2},${y + th / 2 - hgt} ${x},${y + th - hgt} ${x},${y + th} ${x + tw / 2},${y + th / 2}`} fill={c} opacity=".8" /></> : null}
      <polygon points={`${x},${y - hgt} ${x + tw / 2},${y + th / 2 - hgt} ${x},${y + th - hgt} ${x - tw / 2},${y + th / 2 - hgt}`} fill={c} stroke="rgba(255,255,255,.28)" strokeWidth="1.2" />
    </g>); }
  return <svg width="400" height="170" viewBox="0 0 400 170" style={{overflow: 'visible'}}>{cells}</svg>;
};
const CodeLines: React.FC<{p: number}> = ({p}) => {
  const rows: [number, [string, number][]][] = [[0, [[SKY, 110], ['rgba(255,255,255,.5)', 150]]], [1, [['#C4A1FF', 80], ['rgba(255,255,255,.5)', 90], [GREEN, 70]]], [2, [['rgba(255,255,255,.5)', 200], ['#FFD27A', 60]]], [1, [[SKY, 60], ['rgba(255,255,255,.5)', 130]]], [0, [['#C4A1FF', 54]]]];
  return <div>{rows.map(([ind, bars], i) => { const a = Math.min(1, Math.max(0, p * 5.5 - i)); return (
    <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, height: 32}}><div style={{width: 26, fontSize: 18, color: 'rgba(255,255,255,.3)', fontFamily: 'monospace'}}>{i + 1}</div><div style={{width: ind * 26}} />
      {bars.map(([c, w], k) => <div key={k} style={{height: 14, borderRadius: 7, background: c, width: w * Math.min(1, Math.max(0, a * bars.length - k))}} />)}</div>); })}</div>;
};
const Hud: React.FC<{p: number}> = ({p}) => { const a = (k: number) => Math.min(1, Math.max(0, p * 4 - k)); return (
  <div style={{fontFamily: FONT}}>
    <div style={{display: 'flex', justifyContent: 'space-between', opacity: a(0)}}><div style={{display: 'flex', alignItems: 'center', gap: 10, height: 46, padding: '0 16px', borderRadius: 23, background: 'rgba(255,255,255,.1)', fontSize: 24, fontWeight: 600, color: '#fff'}}><span style={{width: 22, height: 22, borderRadius: 11, background: '#FFD27A'}} />Coins</div><div style={{display: 'flex', gap: 6, alignItems: 'center'}}>{[0, 1, 2].map((k) => <span key={k} style={{width: 22, height: 22, borderRadius: 7, background: k < 2 ? '#FF6B81' : 'rgba(255,255,255,.16)'}} />)}</div></div>
    <div style={{display: 'flex', gap: 12, marginTop: 16}}><div style={{flex: 1, height: 58, borderRadius: 18, background: `linear-gradient(180deg, #5A80FF, ${BLUE})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 600, color: '#fff', opacity: a(1), transform: `scale(${0.8 + 0.2 * a(1)})`}}>Play</div><div style={{flex: 1, height: 58, borderRadius: 18, boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 600, color: '#fff', opacity: a(2), transform: `scale(${0.8 + 0.2 * a(2)})`}}>Shop</div></div>
    <div style={{marginTop: 18, height: 12, borderRadius: 6, background: 'rgba(255,255,255,.1)'}}><div style={{width: `${a(3) * 64}%`, height: '100%', borderRadius: 6, background: GREEN}} /></div>
  </div>); };
const Wave: React.FC<{p: number}> = ({p}) => { const f = useCurrentFrame(); return (
  <div style={{display: 'flex', alignItems: 'center', gap: 7, height: 150}}>{Array.from({length: 26}).map((_, i) => { const live = 0.35 + 0.65 * Math.abs(Math.sin(f / 6 + i * 0.9) * Math.cos(f / 11 + i * 0.37)), env = Math.sin(((i + 0.5) / 26) * Math.PI); const a = Math.min(1, Math.max(0, p * 30 - i));
    return <div key={i} style={{flex: 1, height: `${(18 + 82 * live * env) * a}%`, borderRadius: 6, background: `linear-gradient(180deg, ${SKY}, ${BLUE})`}} />; })}</div>); };

/* a sentence at the top, beams running down into four tiles that each build one part of the game */
export const Bento: React.FC<{at: number; w?: number; text?: string}> = ({at, w = 936, text = 'A pizzeria tycoon with chefs and ovens'}) => {
  const f = useCurrentFrame(); const tw = (w - 24) / 2, th = 286;
  const typed = Math.floor(interpolate(f, [at + 4, at + 34], [0, text.length], clamp)), sent = prog(f, at + 36, 8);
  const ps = [0, 1, 2, 3].map((i) => prog(f, at + 42 + i * 16, 44)), dn = [0, 1, 2, 3].map((i) => prog(f, at + 42 + i * 16 + 44, 10));
  const xs = [tw / 2, w - tw / 2];
  return (
    <div style={{width: w, position: 'relative', fontFamily: FONT}}>
      <div style={{margin: '0 auto', width: 780, height: 96, borderRadius: 48, boxSizing: 'border-box', padding: '0 14px 0 30px', display: 'flex', alignItems: 'center', gap: 18, background: '#fff', boxShadow: '0 30px 80px rgba(0,10,70,.5)', position: 'relative', zIndex: 2}}>
        <MarkImg h={34} dark o={0.85} /><div style={{flex: 1, fontSize: 34, fontWeight: 500, color: '#15161D', letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}>{text.slice(0, typed)}{typed < text.length ? <span style={{display: 'inline-block', width: 3, height: 34, background: BLUE, verticalAlign: '-14%', marginLeft: 2}} /> : null}</div>
        <div style={{width: 68, height: 68, borderRadius: 34, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${Math.sin(sent * Math.PI) * 16}px rgba(58,99,255,.3)`}}><Icon name="arrow" size={34} stroke={2.4} /></div>
      </div>
      <div style={{position: 'relative', height: 84}}>{xs.map((x, i) => <Beam key={i} id={'bm' + at + i} w={w} h={84} d={`M${w / 2},0 C${w / 2},56 ${x},26 ${x},84`} delay={at + 38 + i * 9} on={sent} />)}</div>
      <div style={{display: 'grid', gridTemplateColumns: `${tw}px ${tw}px`, gap: 24}}>
        <Tile w={tw} h={th} label="Map" p={ps[0]} done={dn[0]}><IsoMap p={ps[0]} /></Tile>
        <Tile w={tw} h={th} label="Scripts" p={ps[1]} done={dn[1]}><CodeLines p={ps[1]} /></Tile>
        <Tile w={tw} h={th} label="Interface" p={ps[2]} done={dn[2]}><Hud p={ps[2]} /></Tile>
        <Tile w={tw} h={th} label="Sounds" p={ps[3]} done={dn[3]}><Wave p={ps[3]} /></Tile>
      </div>
    </div>
  );
};

/* the download as an orb with a ring that fills, then three steps lighting up to "Live on Roblox" */
export const PublishFlow: React.FC<{at: number; w?: number; light?: boolean}> = ({at, w = 936, light}) => {
  const f = useCurrentFrame(); const p = prog(f, at + 8, 54), done = prog(f, at + 62, 10); const R = 158, C = 2 * Math.PI * R;
  const steps = ['Download', 'Open in Studio', 'Publish'].map((s, i) => [s, prog(f, at + 66 + i * 14, 12)] as const);
  const live = prog(f, at + 110, 16), pulse = (f - at - 110) % 50 / 50; const G = light ? '#12A150' : GREEN, ink = light ? '#0B0D14' : '#fff', ring = light ? BLUE : SKY;
  return (
    <div style={{width: w, fontFamily: FONT, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 360, height: 360, position: 'relative', transform: `scale(${1 + Math.sin(done * Math.PI) * 0.06})`}}>
        <div style={{position: 'absolute', inset: 28, borderRadius: '50%', background: light ? '#fff' : 'linear-gradient(160deg, rgba(255,255,255,.26), rgba(255,255,255,.05) 50%, rgba(10,14,40,.3))', boxShadow: light ? `inset 0 -40px 80px ${done > 0.5 ? 'rgba(74,222,128,.22)' : 'rgba(58,99,255,.16)'}, 0 40px 100px rgba(20,40,160,.28)` : `inset 0 2px 0 rgba(255,255,255,.6), inset 0 0 0 1.5px rgba(255,255,255,.18), inset 0 -40px 80px ${done > 0.5 ? 'rgba(74,222,128,.3)' : 'rgba(120,160,255,.25)'}, 0 40px 100px rgba(0,6,40,.55)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{transform: `translateY(${done > 0.5 ? 0 : Math.sin(f / 5) * 6}px)`}}><Icon name={done > 0.5 ? 'check' : 'down'} size={120} stroke={1.9} color={done > 0.5 ? G : light ? BLUE : '#fff'} /></div>
          <div style={{fontSize: 34, fontWeight: 600, color: done > 0.5 ? G : ink, marginTop: 4, fontVariantNumeric: 'tabular-nums'}}>{Math.round(p * 100)}%</div>
        </div>
        <svg width="360" height="360" style={{position: 'absolute', inset: 0, transform: 'rotate(-90deg)'}}>
          <circle cx="180" cy="180" r={R} fill="none" stroke={light ? "rgba(11,13,20,.08)" : "rgba(255,255,255,.12)"} strokeWidth="10" />
          <circle cx="180" cy="180" r={R} fill="none" stroke={done > 0.5 ? G : ring} strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} style={{filter: `drop-shadow(0 0 14px ${done > 0.5 ? G : ring})`}} />
        </svg>
      </div>
      <div style={{display: 'flex', alignItems: 'center', marginTop: 56, width: w}}>
        {steps.map(([s, q], i) => (
          <React.Fragment key={s}>
            {i ? <div style={{flex: 1, height: 6, borderRadius: 3, background: light ? 'rgba(11,13,20,.1)' : 'rgba(255,255,255,.14)', margin: '0 10px', overflow: 'hidden'}}><div style={{width: `${q * 100}%`, height: '100%', background: G}} /></div> : null}
            <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 84, padding: '0 26px 0 18px', borderRadius: 42, fontSize: 31, fontWeight: 600, letterSpacing: '-0.02em', color: q > 0.5 ? ink : light ? 'rgba(11,13,20,.4)' : 'rgba(255,255,255,.45)', background: light ? '#fff' : 'rgba(12,14,22,.8)', boxShadow: light ? `0 14px 40px rgba(20,40,140,.16), inset 0 0 0 1.5px ${q > 0.5 ? 'rgba(18,161,80,.5)' : 'rgba(11,13,20,.08)'}` : `inset 0 0 0 1.5px ${q > 0.5 ? 'rgba(74,222,128,.5)' : 'rgba(255,255,255,.14)'}`, whiteSpace: 'nowrap'}}><Done p={q} size={48} />{s}</div>
          </React.Fragment>
        ))}
      </div>
      <div style={{marginTop: 54, position: 'relative', opacity: live, transform: `scale(${0.8 + 0.2 * live})`}}>
        {live > 0.9 ? <div style={{position: 'absolute', inset: -pulse * 30, borderRadius: 999, boxShadow: `0 0 0 3px rgba(74,222,128,${0.6 * (1 - pulse)})`}} /> : null}
        <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 108, padding: '0 46px', borderRadius: 54, background: GREEN, color: '#07220F', fontSize: 44, fontWeight: 600, letterSpacing: '-0.03em', boxShadow: '0 20px 70px rgba(74,222,128,.5)'}}><span style={{width: 18, height: 18, borderRadius: 9, background: '#07220F'}} />Live on Roblox</div>
      </div>
    </div>
  );
};

/* a phone, a tablet or a laptop, each running the same small Builblox screen */
const MiniApp: React.FC<{k: number; cols: number; at: number}> = ({k, cols, at}) => {
  const f = useCurrentFrame(); const t = 'A pet simulator with eggs'; const n = Math.floor(interpolate(f, [at + 10, at + 40], [0, t.length], clamp));
  const imgs = ['img/game_moto.jpg', 'img/still_city.jpg', 'img/game_school.jpg', 'img/still_run.jpg', 'img/game_tower.jpg', 'img/game_neon.jpg'].slice(0, cols * 2);
  return (
    <div style={{width: '100%', height: '100%', background: '#F6F8FF', position: 'relative', overflow: 'hidden', fontFamily: FONT, boxSizing: 'border-box', padding: 22 * k}}>
      <div style={{position: 'absolute', left: '-20%', right: '-20%', bottom: '-30%', height: '60%', borderRadius: '50%', background: BLUE, opacity: 0.5, filter: `blur(${50 * k}px)`}} />
      <div style={{position: 'relative'}}>
        <Img src={staticFile('logo-black.png')} style={{height: 20 * k, display: 'block'}} />
        <div style={{fontSize: 34 * k, fontWeight: 600, letterSpacing: '-0.04em', color: '#0B0D14', marginTop: 26 * k, lineHeight: 1.05}}>What will you build?</div>
        <div style={{marginTop: 18 * k, height: 62 * k, borderRadius: 31 * k, background: '#fff', boxShadow: '0 12px 34px rgba(20,40,160,.2)', display: 'flex', alignItems: 'center', padding: `0 ${8 * k}px 0 ${22 * k}px`, fontSize: 21 * k, color: '#15161D', fontWeight: 500}}>
          <div style={{flex: 1, whiteSpace: 'nowrap', overflow: 'hidden'}}>{t.slice(0, n)}</div><div style={{width: 46 * k, height: 46 * k, borderRadius: 23 * k, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}><Icon name="arrow" size={24 * k} stroke={2.4} /></div>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 * k, marginTop: 20 * k}}>
          {imgs.map((s, i) => { const p = prog(f, at + 30 + i * 4, 18); return <Img key={s} src={staticFile(s)} style={{width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 16 * k, display: 'block', opacity: p, transform: `translateY(${(1 - p) * 20}px)`, boxShadow: '0 10px 24px rgba(0,10,60,.25)'}} />; })}
        </div>
      </div>
    </div>
  );
};
/* the Builblox app as it is laid out on each screen size: chat on top, prompt box at the bottom, studio and download on the right */
const UIC = {line: '#E3E7F0', ink: '#0B0D14', mut: '#737A8E', bub: '#EDF0F7'};
const Seg: React.FC<{k: number; items: string[]; on: number; grow?: boolean}> = ({k, items, on, grow}) => (
  <div style={{display: 'flex', flex: grow ? 1 : 'none', background: '#EEF0F5', borderRadius: 12 * k, padding: 3 * k}}>
    {items.map((t, i) => <div key={t} style={{flex: grow ? 1 : 'none', textAlign: 'center', padding: `${6 * k}px ${14 * k}px`, borderRadius: 10 * k, fontSize: 13 * k, fontWeight: 600, color: i === on ? UIC.ink : UIC.mut, background: i === on ? '#fff' : 'transparent', boxShadow: i === on ? '0 1px 4px rgba(10,20,60,.14)' : 'none'}}>{t}</div>)}
  </div>
);
const Round: React.FC<{k: number; children?: React.ReactNode; bg?: string; d?: number}> = ({k, children, bg = '#fff', d = 32}) => <div style={{width: d * k, height: d * k, borderRadius: d * k, background: bg, border: bg === '#fff' ? `${1.2 * k}px solid ${UIC.line}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{children}</div>;
const ChatCol: React.FC<{k: number; at: number; preview?: boolean}> = ({k, at, preview}) => {
  const f = useCurrentFrame(); const a = prog(f, at + 4, 14), b = prog(f, at + 22, 16), c = prog(f, at + 34, 18);
  return (
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', padding: `${12 * k}px ${14 * k}px ${12 * k}px`, minHeight: 0}}>
      <div style={{alignSelf: 'flex-end', maxWidth: '88%', background: UIC.bub, borderRadius: 16 * k, padding: `${10 * k}px ${13 * k}px`, fontSize: 13.5 * k, lineHeight: 1.4, color: UIC.ink, opacity: a, transform: `translateY(${(1 - a) * 14}px)`}}>Make me a Christmas snowmobile game: I'm Santa and every gift I grab trails behind me.</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 8 * k, marginTop: 14 * k, opacity: b}}><Img src={staticFile('logo-black.png')} style={{height: 15 * k}} /><span style={{fontSize: 11.5 * k, fontWeight: 600, color: '#12A150'}}>✓ Done</span></div>
      <div style={{fontSize: 13.5 * k, lineHeight: 1.42, color: UIC.ink, marginTop: 6 * k, opacity: b}}>Your game “Santa's Snowmobile” is ready: rivals, a timer, a boost and a jump. Have fun!</div>
      {preview ? <div style={{marginTop: 10 * k, borderRadius: 14 * k, overflow: 'hidden', position: 'relative', opacity: c, transform: `translateY(${(1 - c) * 16}px)`, flex: '0 1 auto', minHeight: 0}}><Img src={staticFile('img/game_moto.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} /></div> : null}
      <div style={{flex: 1}} />
      <div style={{border: `${1.4 * k}px solid #C6D2FA`, borderRadius: 18 * k, padding: `${11 * k}px ${12 * k}px ${9 * k}px`, background: '#fff', boxShadow: '0 8px 24px rgba(58,99,255,.14)', marginTop: 10 * k}}>
        <div style={{fontSize: 13 * k, color: UIC.mut}}>Ask for a change, an addition, a new level…</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 8 * k, marginTop: 12 * k}}>
          <div style={{border: `${1.2 * k}px solid ${UIC.line}`, borderRadius: 999, padding: `${4 * k}px ${11 * k}px`, fontSize: 12 * k, fontWeight: 600, color: UIC.ink}}>Build ⌄</div><div style={{flex: 1}} />
          <Round k={k} d={28}><div style={{width: 6 * k, height: 11 * k, borderRadius: 3 * k, background: UIC.ink}} /></Round>
          <div style={{width: 30 * k, height: 30 * k, borderRadius: 10 * k, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="arrow" size={17 * k} stroke={2.4} /></div>
        </div>
      </div>
    </div>
  );
};
const Side: React.FC<{k: number; w: number}> = ({k, w}) => (
  <div style={{width: w * k, flex: 'none', borderRight: `${1.2 * k}px solid ${UIC.line}`, background: '#FAFBFE', padding: `${14 * k}px ${12 * k}px`, display: 'flex', flexDirection: 'column', boxSizing: 'border-box'}}>
    <Img src={staticFile('logo-black.png')} style={{height: 17 * k, alignSelf: 'flex-start', marginBottom: 16 * k}} />
    {['Create a game', 'TrackBlox', 'Thumbnails', '3D models', 'Game ideas', 'Analysis'].map((t, i) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 8 * k, padding: `${7 * k}px ${8 * k}px`, borderRadius: 9 * k, fontSize: 12.5 * k, fontWeight: i ? 500 : 700, color: i ? UIC.mut : UIC.ink, background: i ? 'transparent' : '#EEF1FB'}}><div style={{width: 11 * k, height: 11 * k, borderRadius: 3.5 * k, border: `${1.6 * k}px solid ${i ? '#A9B0C2' : BLUE}`}} />{t}</div>)}
    <div style={{flex: 1}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 8 * k}}><div style={{width: 24 * k, height: 24 * k, borderRadius: 12 * k, background: BLUE}} /><div style={{fontSize: 11.5 * k, fontWeight: 600, color: UIC.ink}}>You<div style={{fontWeight: 400, color: UIC.mut, fontSize: 10 * k}}>Pro plan</div></div></div>
  </div>
);
const Back: React.FC<{k: number}> = ({k}) => <div style={{transform: 'rotate(-90deg)', flex: 'none'}}><Icon name="arrow" size={17 * k} stroke={2} color={UIC.ink} /></div>;
const AppUI: React.FC<{kind: 'phone' | 'tablet' | 'laptop'; k: number; at: number}> = ({kind, k, at}) => {
  const f = useCurrentFrame(); const grid = {backgroundImage: 'linear-gradient(#F1F3F8 1px, transparent 1px), linear-gradient(90deg, #F1F3F8 1px, transparent 1px)', backgroundSize: `${22 * k}px ${22 * k}px`};
  const bar = {display: 'flex', alignItems: 'center', gap: 10 * k, padding: `${9 * k}px ${12 * k}px`, borderBottom: `${1.2 * k}px solid ${UIC.line}`, background: '#fff'} as React.CSSProperties;
  const hist = <div style={{border: `${1.2 * k}px solid ${UIC.line}`, borderRadius: 999, padding: `${6 * k}px ${12 * k}px`, fontSize: 12 * k, fontWeight: 600, color: UIC.ink, background: '#fff'}}>History</div>;
  const root = {width: '100%', height: '100%', background: '#fff', fontFamily: FONT, display: 'flex', overflow: 'hidden', letterSpacing: '-0.01em'} as React.CSSProperties;
  if (kind === 'phone') return (
    <div style={{...root, flexDirection: 'column'}}>
      <div style={bar}><Back k={k} /><Seg k={k} items={['Chat', 'Studio']} on={0} grow /><Round k={k}><div style={{width: 12 * k, height: 12 * k, borderRadius: 6 * k, border: `${1.6 * k}px solid ${UIC.ink}`}} /></Round></div>
      <div style={{flex: 1, display: 'flex', minHeight: 0, ...grid}}><ChatCol k={k} at={at} preview /></div>
      <div style={{display: 'flex', justifyContent: 'space-around', padding: `${8 * k}px 0 ${12 * k}px`, borderTop: `${1.2 * k}px solid ${UIC.line}`, background: '#fff'}}>{['Create', 'TrackBlox', 'Thumbnails', 'Ideas', 'Menu'].map((t, i) => <div key={t} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 * k, fontSize: 9.5 * k, fontWeight: i ? 500 : 700, color: i ? UIC.mut : BLUE}}><div style={{width: 15 * k, height: 15 * k, borderRadius: 5 * k, border: `${1.7 * k}px solid ${i ? '#A9B0C2' : BLUE}`}} />{t}</div>)}</div>
    </div>
  );
  if (kind === 'tablet') return (
    <div style={root}><Side k={k} w={168} />
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
        <div style={bar}><Back k={k} /><Seg k={k} items={['Chat', 'Studio']} on={0} grow />{hist}</div>
        <div style={{flex: 1, display: 'flex', minHeight: 0, ...grid}}><ChatCol k={k} at={at} preview /></div>
      </div>
    </div>
  );
  const g = prog(f, at + 34, 20);
  return (
    <div style={root}><Side k={k} w={132} />
      <div style={{width: 262 * k, flex: 'none', display: 'flex', flexDirection: 'column', borderRight: `${1.2 * k}px solid ${UIC.line}`}}>
        <div style={bar}><Back k={k} /><span style={{fontSize: 12.5 * k, fontWeight: 600, color: UIC.ink}}>Home</span></div>
        <div style={{flex: 1, display: 'flex', minHeight: 0, ...grid}}><ChatCol k={k} at={at} /></div>
      </div>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
        <div style={{...bar, padding: `${7 * k}px ${10 * k}px`}}><Seg k={k} items={['Scene', 'Code']} on={0} /><div style={{flex: 1}} /><div style={{display: 'flex', alignItems: 'center', gap: 6 * k, background: BLUE, color: '#fff', borderRadius: 10 * k, padding: `${7 * k}px ${12 * k}px`, fontSize: 12 * k, fontWeight: 600, boxShadow: '0 6px 16px rgba(58,99,255,.4)'}}><Icon name="down" size={14 * k} stroke={2.4} />Download for Roblox Studio</div></div>
        <div style={{flex: 1, position: 'relative', background: '#C9D6EE', minHeight: 0}}><Img src={staticFile('img/game_moto.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: g}} /></div>
      </div>
    </div>
  );
};

/* TrackBlox's date filter, opened, with "Last 30 days" picked */
export const DateFilter: React.FC<{at: number; w?: number}> = ({at, w = 936}) => {
  const f = useCurrentFrame(); const open = prog(f, at + 6, 16), pick = prog(f, at + 30, 12);
  const rows = ['All time', 'Last 7 days', 'Last 30 days', 'Last 90 days'];
  return (
    <div style={{width: w, fontFamily: FONT}}>
      <div style={{display: 'flex', gap: 16}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 84, padding: '0 30px', borderRadius: 26, background: '#fff', color: '#0B0D14', fontSize: 34, fontWeight: 600, boxShadow: '0 20px 50px rgba(0,10,70,.45)'}}><div style={{width: 26, height: 26, borderRadius: 8, border: `3.5px solid ${BLUE}`}} />Date: <span style={{color: BLUE}}>{pick > 0.5 ? 'Last 30 days' : 'All time'}</span></div>
        {['Players', 'Revenue'].map((t) => <div key={t} style={{display: 'flex', alignItems: 'center', height: 84, padding: '0 30px', borderRadius: 26, background: 'rgba(255,255,255,.1)', border: '1.5px solid rgba(255,255,255,.2)', color: 'rgba(255,255,255,.75)', fontSize: 34, fontWeight: 500}}>{t}</div>)}
      </div>
      <div style={{marginTop: 18, width: 560, borderRadius: 34, background: '#fff', padding: 14, boxShadow: '0 40px 90px rgba(0,10,70,.55)', opacity: open, transform: `translateY(${(1 - open) * -20}px) scale(${0.96 + open * 0.04})`, transformOrigin: 'top left'}}>
        {rows.map((t, i) => { const on = i === 2 && pick > 0; return <div key={t} style={{display: 'flex', alignItems: 'center', height: 88, padding: '0 26px', borderRadius: 22, fontSize: 36, fontWeight: on ? 600 : 500, color: on ? '#fff' : '#0B0D14', background: on ? `rgba(58,99,255,${pick})` : 'transparent'}}><span style={{flex: 1}}>{t}</span>{on ? <Icon name="check" size={38} stroke={2.6} /> : null}</div>; })}
      </div>
    </div>
  );
};

/* five stars and a review card, with the words customers left on builblox.com */
export const Stars: React.FC<{n: number; size?: number; at?: number}> = ({n, size = 34, at = 0}) => {
  const f = useCurrentFrame();
  return <div style={{display: 'flex', gap: size * 0.12}}>{[0, 1, 2, 3, 4].map((i) => { const p = prog(f, at + i * 3, 10); return <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{transform: `scale(${0.4 + p * 0.6})`, opacity: p}}><path fill={i < n ? '#FFC531' : '#D9DDE8'} d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1l-5.9 3.1 1.2-6.5L2.5 9.1l6.6-.9z" /></svg>; })}</div>;
};
export type Review = {name: string; since: string; n: number; img: string; text: string};
export const ReviewCard: React.FC<{r: Review; at: number; w?: number; tilt?: number}> = ({r, at, w = 936, tilt = 0}) => (
  <div style={{width: w, boxSizing: 'border-box', borderRadius: 40, background: '#fff', padding: '30px 34px 32px', boxShadow: '0 40px 90px rgba(0,8,60,.5), inset 0 0 0 1.5px rgba(255,255,255,.9)', fontFamily: FONT, transform: `rotate(${tilt}deg)`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
      <Img src={staticFile(r.img)} style={{width: 78, height: 78, borderRadius: 39, objectFit: 'cover'}} />
      <div style={{flex: 1}}><div style={{fontSize: 34, fontWeight: 600, color: '#0B0D14', letterSpacing: '-0.03em'}}>{r.name}</div><div style={{fontSize: 24, color: '#737A8E'}}>{r.since}</div></div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8}}><Stars n={r.n} at={at + 8} /><div style={{fontSize: 22, fontWeight: 600, color: '#12A150'}}>✓ Verified review</div></div>
    </div>
    <div style={{fontSize: 33, lineHeight: 1.32, color: '#15161D', letterSpacing: '-0.02em', marginTop: 20, fontWeight: 500}}>{r.text}</div>
  </div>
);

export const Device: React.FC<{kind: 'phone' | 'tablet' | 'laptop'; s?: number; at?: number}> = ({kind, s = 1, at = 0}) => {
  const bez = 'linear-gradient(160deg, #3A3F52, #12141C)'; const sh = '0 50px 120px rgba(0,6,50,.6), inset 0 0 0 2px rgba(255,255,255,.22)';
  if (kind === 'phone') return (<div style={{width: 400 * s, height: 800 * s, borderRadius: 64 * s, padding: 14 * s, boxSizing: 'border-box', background: bez, boxShadow: sh, position: 'relative'}}><div style={{width: '100%', height: '100%', borderRadius: 52 * s, overflow: 'hidden'}}><div style={{height: 30 * s, background: '#fff'}} /><div style={{height: `calc(100% - ${30 * s}px)`}}><AppUI kind="phone" k={s * 1.02} at={at} /></div></div><div style={{position: 'absolute', left: '50%', top: 24 * s, width: 110 * s, height: 28 * s, marginLeft: -55 * s, borderRadius: 14 * s, background: '#0B0D14'}} /></div>);
  if (kind === 'tablet') return (<div style={{width: 900 * s, height: 640 * s, borderRadius: 48 * s, padding: 20 * s, boxSizing: 'border-box', background: bez, boxShadow: sh}}><div style={{width: '100%', height: '100%', borderRadius: 30 * s, overflow: 'hidden'}}><AppUI kind="tablet" k={s * 1.12} at={at} /></div></div>);
  return (
    <div style={{width: 920 * s}}>
      <div style={{margin: '0 auto', width: 800 * s, height: 520 * s, borderRadius: `${30 * s}px ${30 * s}px 0 0`, padding: `${16 * s}px ${16 * s}px ${10 * s}px`, boxSizing: 'border-box', background: bez, boxShadow: sh}}><div style={{width: '100%', height: '100%', borderRadius: 16 * s, overflow: 'hidden'}}><AppUI kind="laptop" k={s * 0.95} at={at} /></div></div>
      <div style={{height: 30 * s, borderRadius: `${6 * s}px ${6 * s}px ${30 * s}px ${30 * s}px`, background: 'linear-gradient(180deg, #C9CEDD, #7C8296)', position: 'relative', boxShadow: '0 40px 80px rgba(0,6,50,.5)'}}><div style={{position: 'absolute', left: '50%', top: 0, width: 150 * s, height: 10 * s, marginLeft: -75 * s, borderRadius: `0 0 ${10 * s}px ${10 * s}px`, background: '#5E6477'}} /></div>
    </div>
  );
};

