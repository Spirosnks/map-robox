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
  {img: 'img/tbc_1.jpg', name: 'Snipe For Animals', players: 154464, rev: 217.9, growth: 685, pts: [2, 3, 3, 5, 6, 9, 14, 22, 37, 58]},
  {img: 'img/tbc_2.jpg', name: 'One Block Horrors', players: 76239, rev: 115.3, growth: 901, pts: [1, 2, 2, 3, 6, 8, 15, 28, 44, 62]},
  {img: 'img/tbc_3.jpg', name: 'Throw An Egg Into Space', players: 37766, rev: 53.3, growth: 215, pts: [8, 9, 12, 13, 17, 20, 24, 31, 36, 40]},
];
export const GameCard: React.FC<{g: GameData; at: number; w?: number; i?: number}> = ({g, at, w = 936, i = 0}) => {
  const f = useCurrentFrame(); const p = prog(f, at + 6, 44);
  return (
    <Panel w={w} pad={22} r={46} style={{display: 'flex', alignItems: 'center', gap: 26}}>
      <Img src={staticFile(g.img)} style={{width: 262, height: 150, objectFit: 'cover', borderRadius: 28, flex: 'none'}} />
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: 40, fontWeight: 600, color: '#fff', letterSpacing: '-0.035em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{g.name}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 27, color: mute, marginTop: 6}}><span style={{width: 12, height: 12, borderRadius: 6, background: GREEN, boxShadow: `0 0 12px ${GREEN}`}} />{fmt(g.players * p)} playing</div>
        <div style={{marginTop: 12}}><Spark id={'s' + i + at} pts={g.pts} w={260} h={40} draw={p} color={GREEN} /></div>
      </div>
      <div style={{textAlign: 'right', paddingRight: 16, flex: 'none'}}>
        <div style={{display: 'inline-block', padding: '6px 20px', borderRadius: 999, background: 'rgba(74,222,128,.14)', color: GREEN, fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em'}}>+{fmt(g.growth * p)}%</div>
        <div style={{fontSize: 34, fontWeight: 600, color: '#fff', marginTop: 16, letterSpacing: '-0.03em'}}>${(g.rev * p).toFixed(1)}K<span style={{fontSize: 24, fontWeight: 400, color: mute}}> / mo</span></div>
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
        <div style={{width: 76, height: 76, borderRadius: 24, background: `linear-gradient(140deg, ${SKY}, ${BLUE})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 40px rgba(58,99,255,.6)'}}><Icon name="spark" size={42} stroke={1.9} /></div>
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
export const TrendCard: React.FC<{at: number; w?: number}> = ({at, w = 936}) => {
  const f = useCurrentFrame(); const p = prog(f, at + 8, 60); const g = GAMES[0];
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
export const Chips: React.FC<{items: string[]; on: number; at: number}> = ({items, on, at}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', gap: 14, justifyContent: 'center', fontFamily: FONT}}>
      {items.map((c, i) => { const p = prog(f, at + i * 4, 18);
        return <div key={c} style={{opacity: p, transform: `translateY(${(1 - p) * 30}px)`, height: 68, padding: '0 28px', borderRadius: 999, display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 500, color: '#fff', background: i === on ? BLUE : 'rgba(12,14,22,.72)', boxShadow: i === on ? '0 10px 40px rgba(58,99,255,.7), inset 0 1.5px 0 rgba(255,255,255,.4)' : 'inset 0 0 0 1.5px rgba(255,255,255,.18)'}}>{c}</div>; })}
    </div>
  );
};
