import React from 'react';
import {AbsoluteFill, Audio, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {BLUE_BTN, C, EXPO, Fly, GLOW, IN, Ico, Line, MBlur, Mouse, RobloxMark, SANS, ci, fly, shake, spring, surf, typed} from './lib';
import {T} from './t';

/* Figures shown by TrackBlox on the capture day (estimates published by the product). */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center'};
const th = (id: string) => staticFile(`thumbs/${id}.jpg`);
const sp = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const punch = (f: number, at: number, amount = 0.3, hold = 12) =>
  1 + amount * ci(f, [at, at + 5], [0, 1], EXPO) * ci(f, [at + hold, at + hold + 14], [1, 0], EXPO);
const label: React.CSSProperties = {fontFamily: SANS, fontSize: 22, fontWeight: 500, letterSpacing: '0.12em', color: C.grey, textTransform: 'uppercase'};

/* ───────── Background: black, dot grid, blue halo rising from the bottom ───────── */
const Backdrop: React.FC<{f: number}> = ({f}) => {
  const rise = ci(f, [T.until - 2, T.today + 16], [0, 1], EXPO);
  const hits = [T.today, T.track, T.measured, T.money, T.live, T.robux, T.when, T.copies, T.hit + 10, T.spy, T.copy, T.ship, T.voEnd + 6];
  const bump = Math.max(...hits.map((h) => ci(f, [h, h + 4, h + 26], [0, 1, 0])));
  const k = rise * (0.5 + 0.08 * Math.sin(f / 22)) + bump * 0.32;
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.075) 1px, transparent 1.5px)', backgroundSize: '36px 36px', backgroundPosition: `0 ${-f * 0.3}px`}} />
      <div style={{position: 'absolute', left: -500, right: -500, bottom: -640 + bump * 60, height: 1150, borderRadius: '50%', background: `radial-gradient(ellipse at center, rgba(70,115,255,${k}) 0%, rgba(51,95,255,${k * 0.55}) 30%, rgba(51,95,255,0) 68%)`}} />
      <div style={{position: 'absolute', left: 300, right: 300, top: -700, height: 900, borderRadius: '50%', background: `radial-gradient(ellipse at center, rgba(51,95,255,${k * 0.3}) 0%, rgba(51,95,255,0) 65%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)'}} />
    </AbsoluteFill>
  );
};

const Head: React.FC<{f: number; items: [number, string][]; top?: number; size?: number; end: number}> = ({f, items, top = 110, size = 108, end}) => (
  <>
    {items.map(([at, text], i) => {
      const out = i < items.length - 1 ? items[i + 1][0] - 7 : end;
      return (
        <Fly key={text} f={f} a={at - 1} b={out} from={[0, 0]} to={[-1900, 0]} dout={7}>
          <div style={{...center, top}}>
            <Line text={text} f={f - at} size={size} />
          </div>
        </Fly>
      );
    })}
  </>
);

/* ───────── 1. Roblox knows everything ───────── */
const KNOWS = ['your avatar', 'your friends', 'your playtime', 'your Robux', 'your inventory'];
const Intro: React.FC<{f: number}> = ({f}) => {
  const b = T.except - 8;
  if (f > b + 9) return null;
  const pop = spring(f, 2, 16);
  const step = 6;
  const start = T.knows + 12;
  const all = f >= T.every - 1;
  const i = Math.max(0, Math.min(KNOWS.length - 1, Math.floor((f - start) / step)));
  const local = all ? f - (T.every - 1) : f - start - i * step;
  const rise = ci(local, [0, 5], [0, 1], EXPO);
  return (
    <Fly f={f} a={0} b={b} from={[0, 0]} to={[-2100, 0]} dout={8}>
      <div style={{position: 'absolute', left: 150, top: 440, display: 'flex', alignItems: 'center', gap: 40, transform: `scale(${1 + f * 0.0006})`, transformOrigin: '0 50%'}}>
        <div style={{transform: `scale(${pop}) rotate(${(1 - Math.min(1, pop)) * -180}deg)`, filter: 'drop-shadow(0 0 30px rgba(255,255,255,0.25))'}}>
          <RobloxMark size={132} color="#fff" />
        </div>
        <Line text="Roblox knows" f={f - T.knows} size={128} />
        {f >= start ? (
          <div style={{overflow: 'hidden', height: 170, display: 'flex', alignItems: 'center'}}>
            <div style={{fontFamily: SANS, fontSize: 128, fontWeight: all ? 600 : 400, letterSpacing: '-0.045em', whiteSpace: 'pre', color: all ? C.sky : C.grey, textShadow: all ? GLOW(ci(local, [2, 5, 9, 12], [0, 1, 0.5, 0.9])) : undefined, transform: `translateY(${(1 - rise) * 150}px)`}}>
              {all ? 'everything.' : KNOWS[i]}
            </div>
          </div>
        ) : null}
      </div>
    </Fly>
  );
};

/* ───────── 2. …except the two questions that matter ───────── */
const Q1 = 'Which game is going viral right now?';
const Q2 = 'How much cash does it make a month?';
const Search: React.FC<{f: number}> = ({f}) => {
  const a = T.except - 6;
  const b = T.until - 9;
  if (f < a || f > b + 8) return null;
  const second = f >= T.cash - 3;
  const err = T.cash + 50;
  const bad = f >= err;
  const gl = ci(f, [err, err + 2, err + 9], [0, 1, 0]);
  const txt = second ? typed(Q2, f, T.cash, 0.8) : typed(Q1, f, T.except + 2, 0.9);
  const m = fly(f, a, b, [0, 800], [0, -900], 11, 7);
  const col = bad ? C.red : C.sky;
  const jx = gl > 0 ? (random(`gx${f}`) - 0.5) * 60 * gl : 0;
  const bar = (dx: number, clip?: string, tint?: string) => (
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${dx}px)`, clipPath: clip}}>
      <div style={{width: 1380, height: 150, borderRadius: 75, boxSizing: 'border-box', background: 'linear-gradient(180deg,#12151D,#0A0C11)', border: `2px solid ${tint ?? (bad ? 'rgba(255,77,94,0.9)' : 'rgba(124,157,255,0.7)')}`, boxShadow: `0 0 60px rgba(${bad ? '255,77,94' : '51,95,255'},0.45), inset 0 0 40px rgba(${bad ? '255,77,94' : '51,95,255'},0.14)`, display: 'flex', alignItems: 'center', padding: '0 34px 0 48px', gap: 28, fontFamily: SANS}}>
        <svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke={col} strokeWidth={2.2} strokeLinecap="round"><circle cx={11} cy={11} r={7} /><path d="m20 20-3.6-3.6" /></svg>
        <div style={{fontSize: 58, fontWeight: 400, letterSpacing: '-0.035em', color: bad ? C.red : C.ink, whiteSpace: 'pre', flex: 1}}>
          {txt}
          {!bad ? <span style={{display: 'inline-block', width: 4, height: 58, background: C.sky, marginLeft: 6, verticalAlign: 'middle', opacity: Math.floor(f / 7) % 2 ? 1 : 0.25}} /> : null}
        </div>
        <div style={{width: 92, height: 92, borderRadius: '50%', background: bad ? 'rgba(255,77,94,0.18)' : BLUE_BTN, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Ico name="up" size={44} color={bad ? C.red : '#fff'} stroke={2.6} />
        </div>
      </div>
    </div>
  );
  return (
    <MBlur y={m.by} style={{position: 'absolute', inset: 0, transform: `translateY(${m.y}px) scale(${1 + (f - a) * 0.0006})`}}>
      <div style={{...center, top: 300, alignItems: 'center', gap: 18, opacity: 0.9}}>
        <RobloxMark size={40} color={C.grey} />
        <span style={{...label, fontSize: 26}}>Ask Roblox</span>
      </div>
      <div style={{position: 'absolute', left: 270, top: 400, width: 1380, height: 150}}>
        {gl > 0 ? (
          <>
            {bar(jx, 'inset(0 0 66% 0)')}
            {bar(-jx * 0.7, 'inset(34% 0 33% 0)', 'rgba(124,157,255,0.9)')}
            {bar(jx * 0.4, 'inset(67% 0 0 0)')}
          </>
        ) : bar(0)}
      </div>
      {bad ? (
        <div style={{...center, top: 610}}>
          <div style={{padding: '18px 40px', borderRadius: 28, background: 'rgba(255,77,94,0.12)', border: '2px solid rgba(255,77,94,0.6)', fontFamily: SANS, fontSize: 60, fontWeight: 600, letterSpacing: '-0.04em', color: C.red, transform: `scale(${spring(f, err + 3, 12)})`, boxShadow: '0 0 50px rgba(255,77,94,0.35)'}}>No idea.</div>
        </div>
      ) : null}
    </MBlur>
  );
};

/* ───────── 3. until today ───────── */
const Until: React.FC<{f: number}> = ({f}) => (
  <Fly f={f} a={T.until - 3} b={T.meet - 9} from={[0, 700]} to={[0, -900]} din={9}>
    <div style={{...center, top: 410, transform: `scale(${1 + (f - T.until) * 0.0022})`}}>
      <Line text="until *today.*" f={f - T.until} size={220} stagger={5} />
    </div>
  </Fly>
);

/* ───────── 4. Meet TrackBlox ───────── */
const Lockup: React.FC<{f: number; at: number; size?: number; typedIn?: boolean}> = ({f, at, size = 176, typedIn = true}) => {
  const name = 'TrackBlox';
  const n = typedIn ? Math.max(0, Math.min(name.length, Math.floor((f - at) / 2))) : name.length;
  const ic = spring(f, at - 10, 16);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: size * 0.2}}>
      <Img src={staticFile('builblox-cube.png')} style={{height: size * 0.92, borderRadius: size * 0.2, transform: `scale(${ic}) rotate(${(1 - Math.min(1, ic)) * -120}deg)`, boxShadow: `0 0 ${size * 0.5}px rgba(51,95,255,0.7)`}} />
      <div style={{fontFamily: SANS, fontSize: size, fontWeight: 600, letterSpacing: '-0.05em', color: C.ink, whiteSpace: 'pre', lineHeight: 1.1}}>
        {name.slice(0, Math.max(0, n - 1))}
        <span style={{color: n < name.length ? C.sky : C.ink, textShadow: n > 0 && n < name.length ? GLOW(1.2) : undefined}}>{name.slice(Math.max(0, n - 1), n)}</span>
      </div>
    </div>
  );
};
const Meet: React.FC<{f: number}> = ({f}) => {
  const a = T.meet - 4;
  const b = T.whole - 9;
  if (f < a || f > b + 8) return null;
  const pill = spring(f, T.by - 2, 14);
  return (
    <Fly f={f} a={a} b={b} from={[0, 0]} to={[-2100, 0]} dout={7}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + (f - a) * 0.0007})`}}>
        <div style={{...center, top: 300}}>
          <Line text="Meet" f={f - T.meet} size={76} />
        </div>
        <div style={{...center, top: 420}}>
          <Lockup f={f} at={T.track - 4} />
        </div>
        <div style={{...center, top: 680, opacity: ci(f, [T.by - 2, T.by + 2], [0, 1])}}>
          <div style={{height: 76, padding: '0 34px', borderRadius: 38, ...surf(1), display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontSize: 34, fontWeight: 500, color: C.grey, letterSpacing: '-0.02em', transform: `scale(${pill})`}}>
            by <Img src={staticFile('builblox-logo-dark.png')} style={{height: 30}} />
          </div>
        </div>
      </div>
    </Fly>
  );
};

/* ───────── 5. The whole catalogue ───────── */
const WALL = Array.from({length: 36}, (_, i) => `g${String(i).padStart(2, '0')}`);
const STARS: {id: string; name: string; rev: string; play: string; x: number; y: number; r: number}[] = [
  {id: 'g00', name: 'Adopt Me!', rev: '$2 M /mo', play: '1 156 426', x: -610, y: -250, r: -7},
  {id: 'g02', name: 'Blox Fruits', rev: '$606,8 k /mo', play: '462 369', x: 620, y: -230, r: 6},
  {id: 'g03', name: 'Brookhaven RP', rev: '$579,1 k /mo', play: '269 373', x: -590, y: 270, r: 5},
  {id: 'g01', name: 'Steal An Egg', rev: '$719,5 k /mo', play: '607 030', x: 610, y: 280, r: -6},
];
const MiniCard: React.FC<{id: string; name: string; rev: string; play: string; w?: number; on?: number}> = ({id, name, rev, play, w = 430, on = 0.5}) => (
  <div style={{width: w, borderRadius: 26, padding: 14, boxSizing: 'border-box', ...surf(on), fontFamily: SANS}}>
    <Img src={th(id)} style={{width: '100%', height: (w - 28) * 0.5625, objectFit: 'cover', borderRadius: 16, display: 'block'}} />
    <div style={{display: 'flex', alignItems: 'flex-end', padding: '14px 8px 6px', gap: 10}}>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: w * 0.066, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{name}</div>
        <div style={{fontSize: w * 0.048, color: C.grey, marginTop: 2, display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={{width: 10, height: 10, borderRadius: '50%', background: C.green}} />
          {play} playing
        </div>
      </div>
      <div style={{fontSize: w * 0.07, fontWeight: 600, letterSpacing: '-0.03em', color: C.sky, whiteSpace: 'nowrap', textShadow: GLOW(0.5)}}>{rev}</div>
    </div>
  </div>
);
const Catalogue: React.FC<{f: number}> = ({f}) => {
  const a = T.whole - 6;
  const b = T.like - 9;
  if (f < a || f > b + 12) return null;
  const inP = ci(f, [a, a + 18], [0, 1], EXPO);
  const e = ci(f, [b - 2, b + 10], [0, 1], IN);
  const scroll = (f - a) * 5 + inP * 500;
  const ROW = 196;
  return (
    <AbsoluteFill style={{opacity: 1 - ci(e, [0.6, 1], [0, 1])}}>
      {/* tilted wall of real thumbnails */}
      <AbsoluteFill style={{perspective: 1500, opacity: 0.2 + inP * 0.45}}>
        <div style={{position: 'absolute', left: -700, top: -900, width: 3300, transform: `rotateX(52deg) rotateZ(-14deg) translateY(${-(scroll % (ROW * 4)) + 200}px) scale(${1.25 + e * 0.6})`, transformOrigin: '50% 50%', display: 'grid', gridTemplateColumns: 'repeat(10, 314px)', gap: 16}}>
          {Array.from({length: 140}, (_, i) => (
            <Img key={i} src={th(WALL[(i * 7 + Math.floor(i / 10) * 3) % 36])} style={{width: 314, height: 180, objectFit: 'cover', borderRadius: 14}} />
          ))}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(5,6,8,0.86) 0%, rgba(5,6,8,0.55) 45%, rgba(5,6,8,0.9) 100%)'}} />
      <Fly f={f} a={T.whole - 1} b={T.measured - 7} from={[0, 0]} to={[-1900, 0]} dout={7}>
        <div style={{...center, top: 440}}>
          <Line text="The whole *Roblox catalogue.*" f={f - T.whole} size={122} />
        </div>
      </Fly>
      <Fly f={f} a={T.measured - 1} b={b - 2} from={[0, 0]} to={[0, -900]} dout={7}>
        <div style={{...center, top: 430}}>
          <Line text="Measured *non-stop.*" f={f - T.measured} size={150} />
        </div>
      </Fly>
      {/* four famous games fly in from the depth, then burst away */}
      <AbsoluteFill style={{perspective: 1400}}>
        {STARS.map((s, i) => {
          const at = T.measured + 4 + i * 3;
          const p = ci(f, [at, at + 14], [0, 1], EXPO);
          if (f < at) return null;
          const fl = Math.sin(f / 14 + i * 2) * 8;
          return (
            <MBlur key={s.id} x={e * (1 - e) * 80} y={(1 - p) * p * 40} style={{position: 'absolute', left: 960 - 215 + s.x, top: 540 - 170 + s.y, opacity: Math.min(1, p * 3), transform: `translate(${s.x * e * 2.4}px, ${s.y * e * 2.6 + fl}px) translateZ(${(1 - p) * -1800 + e * 500}px) rotate(${s.r * (1 + e * 4)}deg) rotateY(${(s.x > 0 ? -1 : 1) * (10 + (1 - p) * 40)}deg)`}}>
              <MiniCard {...s} on={0.35 + 0.3 * Math.sin(f / 9 + i)} />
            </MBlur>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ───────── 6. Like this one: 22 days old, $240,1 k a month ───────── */
const series = (seed: string, n: number, up = 1) =>
  Array.from({length: n}, (_, i) => {
    const t = i / (n - 1);
    return Math.max(0.04, Math.min(1, 0.12 + up * 0.7 * t ** 1.6 + (random(seed + i) - 0.5) * 0.16 + 0.08 * Math.sin(i * 1.3)));
  });
const Spark: React.FC<{seed: string; w: number; h: number; p: number; n?: number; color?: string; fill?: boolean; data?: number[]}> = ({seed, w, h, p, n = 28, color = C.sky, fill = true, data}) => {
  const s = data ?? series(seed, n);
  const pts = s.map((v, i) => [(i / (s.length - 1)) * w, h - v * h] as [number, number]);
  const d = pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  const id = 'sg' + seed.replace(/[^a-z0-9]/gi, '');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{overflow: 'visible', display: 'block'}}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity={0.35} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient>
        <clipPath id={id + 'c'}><rect x={0} y={-20} width={w * p} height={h + 40} /></clipPath>
      </defs>
      {fill ? <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill={`url(#${id})`} clipPath={`url(#${id}c)`} /> : null}
      <path d={d} fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" clipPath={`url(#${id}c)`} style={{filter: `drop-shadow(0 0 10px ${color})`}} />
      {p > 0.02 && p < 1 ? (() => { const k = Math.min(pts.length - 1, Math.floor(p * (pts.length - 1))); return <circle cx={pts[k][0]} cy={pts[k][1]} r={9} fill="#fff" style={{filter: `drop-shadow(0 0 12px ${color})`}} />; })() : null}
    </svg>
  );
};
const CHIPS = ['Most played', 'Fastest growing', 'New releases', 'Scaling', 'Monthly revenue'];
const Snipe: React.FC<{f: number}> = ({f}) => {
  const a = T.like - 6;
  const b = T.players - 9;
  if (f < a || f > b + 8) return null;
  const click = T.like + 15;
  const on = ci(f, [click, click + 5], [0, 1], EXPO);
  const days = ci(f, [T.days, T.days + 6], [0, 1], EXPO);
  const money = ci(f, [T.money + 2, T.money + 26], [0, 1], EXPO);
  const cam = punch(f, T.money + 2, 0.12, 30);
  const [sx, sy] = shake(f, T.money + 2, 7, 6);
  return (
    <AbsoluteFill style={{transformOrigin: '1320px 620px', transform: `translate(${sx}px, ${sy}px) scale(${cam * (1 + (f - a) * 0.00025)})`}}>
      <Head f={f} end={b} items={[[T.like, 'Like *this one.*'], [T.days, '*22 days* old.'], [T.money, '*$240,1 k* a month.']]} top={84} />
      <Fly f={f} a={T.like + 4} b={b + 1} from={[1900, 0]} to={[-2000, 0]} din={10}>
        <div style={{...center, top: 262, gap: 16}}>
          {CHIPS.map((c, i) => {
            const act = i === 1 ? on : 0;
            return (
              <div key={c} style={{height: 66, padding: '0 30px', borderRadius: 33, display: 'flex', alignItems: 'center', fontFamily: SANS, fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', color: act > 0.5 ? '#fff' : C.grey, background: act > 0.5 ? BLUE_BTN : C.card, border: `1.5px solid ${act > 0.5 ? '#7C9DFF' : C.line}`, boxShadow: act > 0.5 ? '0 0 40px rgba(51,95,255,0.7)' : undefined, transform: `scale(${1 + act * 0.06})`}}>{c}</div>
            );
          })}
        </div>
      </Fly>
      <Fly f={f} a={click + 6} b={b + 2} from={[0, 900]} to={[0, 1100]} din={12}>
        <div style={{position: 'absolute', left: 150, top: 372, width: 1620, height: 590, borderRadius: 44, ...surf(0.35 + money * 0.65), boxSizing: 'border-box', padding: 34, display: 'flex', gap: 46, fontFamily: SANS}}>
          <div style={{position: 'relative', width: 928, height: 522, borderRadius: 26, overflow: 'hidden', flexShrink: 0}}>
            <Img src={th('s01')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + (f - click) * 0.0004})`}} />
          </div>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0}}>
            <div style={{fontSize: 56, fontWeight: 600, letterSpacing: '-0.045em', color: C.ink, lineHeight: 1.05}}>Snipe For Animals</div>
            <div style={{fontSize: 28, color: C.grey, marginTop: 8}}>Marde Studios</div>
            <div style={{marginTop: 26, alignSelf: 'flex-start', height: 64, padding: '0 26px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 12, fontSize: 30, fontWeight: 500, color: days > 0.5 ? '#fff' : C.grey, background: days > 0.5 ? 'rgba(51,95,255,0.22)' : C.wash, border: `1.5px solid ${days > 0.5 ? '#7C9DFF' : C.line}`, boxShadow: days > 0.5 ? '0 0 40px rgba(51,95,255,0.6)' : undefined, transform: `scale(${1 + 0.12 * Math.sin(days * Math.PI)})`}}>
              created <b style={{fontWeight: 700}}>22d ago</b>
            </div>
            <div style={{flex: 1}} />
            <div style={{...label}}>Revenue generated / mo</div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 4}}>
              <div style={{fontSize: 132, fontWeight: 600, letterSpacing: '-0.055em', color: money > 0 ? C.sky : C.soft, lineHeight: 1, textShadow: money > 0.05 ? GLOW(money) : undefined, fontVariantNumeric: 'tabular-nums'}}>${(240.1 * money).toFixed(1).replace('.', ',')} k</div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14}}>
              <div style={{height: 54, padding: '0 20px', borderRadius: 16, background: 'rgba(43,213,118,0.16)', border: '1.5px solid rgba(43,213,118,0.6)', color: C.green, fontSize: 32, fontWeight: 600, display: 'flex', alignItems: 'center', opacity: ci(f, [T.money + 20, T.money + 24], [0, 1]), transform: `scale(${spring(f, T.money + 20, 12)})`}}>+670 %</div>
              <Spark seed="rev" w={300} h={70} p={money} color={C.green} />
            </div>
          </div>
        </div>
      </Fly>
      <Mouse f={f} a={T.like + 2} b={click + 16} path={[[T.like + 2, 1500, 1040], [click - 3, 700, 300], [click + 16, 730, 330]]} clicks={[click]} />
    </AbsoluteFill>
  );
};

/* ───────── 7. Players. Visits. Revenue. Live. ───────── */
const Tile: React.FC<{f: number; at: number; name: string; value: (p: number) => string; i: number}> = ({f, at, name, value, i}) => {
  const p = ci(f, [at, at + 18], [0, 1], EXPO);
  const on = ci(f, [at - 1, at + 4, at + 22, at + 30], [0, 1, 1, 0.3]);
  return (
    <Fly f={f} a={T.players - 4 + i * 2} from={[0, 700]} din={11}>
      <div style={{position: 'absolute', left: 120 + i * 426, top: 210, width: 402, height: 220, borderRadius: 34, ...surf(on), boxSizing: 'border-box', padding: '30px 34px', fontFamily: SANS, transform: `scale(${1 + 0.06 * Math.sin(ci(f, [at, at + 12], [0, 1]) * Math.PI)})`}}>
        <div style={label}>{name}</div>
        <div style={{fontSize: 82, fontWeight: 600, letterSpacing: '-0.05em', color: f >= at ? C.ink : C.soft, marginTop: 18, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', textShadow: on > 0.6 ? GLOW(0.5) : undefined}}>{value(f >= at ? p : 0)}</div>
      </div>
    </Fly>
  );
};
const LIVE = [0.42, 0.4, 0.45, 0.5, 0.47, 0.55, 0.6, 0.58, 0.66, 0.72, 0.7, 0.78, 0.86, 0.93, 1, 0.94, 0.86, 0.8, 0.74, 0.7, 0.62, 0.58, 0.56, 0.6, 0.64, 0.68, 0.66, 0.7];
const Stats: React.FC<{f: number}> = ({f}) => {
  const a = T.players - 6;
  const b = T.pass - 9;
  if (f < a || f > b + 8) return null;
  const m = fly(f, a, b, [0, 0], [-2100, 0], 1, 7);
  const draw = ci(f, [T.live, T.live + 30], [0, 1], EXPO);
  const W = 1560;
  return (
    <MBlur x={m.bx} style={{position: 'absolute', inset: 0, transform: `translateX(${m.x}px) scale(${1 + (f - a) * 0.00025})`}}>
      <Fly f={f} a={a} from={[0, -300]} din={10}>
        <div style={{position: 'absolute', left: 120, top: 78, height: 96, display: 'flex', alignItems: 'center', gap: 22, fontFamily: SANS}}>
          <Img src={th('g05')} style={{width: 150, height: 84, objectFit: 'cover', borderRadius: 14}} />
          <div style={{fontSize: 46, fontWeight: 600, letterSpacing: '-0.04em', color: C.ink}}>Snipe For Animals</div>
          {['#1 Trending', '#1 Up and coming', '#7 Most popular'].map((r, i) => (
            <div key={r} style={{height: 52, padding: '0 22px', borderRadius: 26, background: 'rgba(51,95,255,0.18)', border: '1.5px solid #7C9DFF', color: '#fff', fontSize: 25, fontWeight: 600, display: 'flex', alignItems: 'center', opacity: ci(f, [T.live + 14 + i * 4, T.live + 17 + i * 4], [0, 1]), transform: `scale(${spring(f, T.live + 14 + i * 4, 12)})`, boxShadow: '0 0 30px rgba(51,95,255,0.5)'}}>{r}</div>
          ))}
        </div>
      </Fly>
      <Tile f={f} i={0} at={T.players} name="Players" value={(p) => sp(158817 * p)} />
      <Tile f={f} i={1} at={T.visits} name="Visits" value={(p) => `${(56.9 * p).toFixed(1).replace('.', ',')} M`} />
      <Tile f={f} i={2} at={T.revenue} name="Revenue / mo" value={(p) => `$${(240.1 * p).toFixed(1).replace('.', ',')} k`} />
      <Tile f={f} i={3} at={T.revenue + 12} name="Approval" value={(p) => `${Math.round(96 * p)} %`} />
      <Fly f={f} a={T.players + 6} from={[0, 800]} din={12}>
        <div style={{position: 'absolute', left: 120, top: 462, width: 1680, height: 520, borderRadius: 40, ...surf(ci(f, [T.live - 1, T.live + 5], [0, 1])), boxSizing: 'border-box', padding: '34px 60px', fontFamily: SANS}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{fontSize: 34, fontWeight: 600, color: C.ink, letterSpacing: '-0.03em'}}>Concurrent players</div>
            <div style={{height: 44, padding: '0 18px', borderRadius: 22, background: 'rgba(43,213,118,0.15)', border: '1.5px solid rgba(43,213,118,0.6)', display: 'flex', alignItems: 'center', gap: 10, color: C.green, fontSize: 23, fontWeight: 700, letterSpacing: '0.08em', opacity: ci(f, [T.live, T.live + 3], [0.25, 1])}}>
              <span style={{width: 12, height: 12, borderRadius: '50%', background: C.green, opacity: 0.5 + 0.5 * Math.sin(f / 3)}} />
              LIVE
            </div>
            <div style={{flex: 1}} />
            {['24h', '3 days', '7 days', '14 days', '30 days'].map((t, i) => (
              <div key={t} style={{height: 44, padding: '0 18px', borderRadius: 14, background: i === 0 ? C.blue : C.wash, color: i === 0 ? '#fff' : C.grey, fontSize: 22, fontWeight: 500, display: 'flex', alignItems: 'center'}}>{t}</div>
            ))}
          </div>
          <div style={{position: 'relative', marginTop: 34, height: 330}}>
            {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i * 110, height: 1.5, background: C.line}} />)}
            <Spark seed="live" w={W} h={330} p={draw} data={LIVE} />
            <div style={{position: 'absolute', left: (14 / 27) * W - 150, top: -34, width: 300, textAlign: 'center', fontSize: 30, fontWeight: 600, color: '#fff', opacity: ci(draw, [0.52, 0.6], [0, 1]), transform: `scale(${spring(f, T.live + 12, 12)})`, textShadow: GLOW(0.6)}}>Peak 240 067</div>
          </div>
        </div>
      </Fly>
    </MBlur>
  );
};

/* ───────── 8. Every game pass. Every Robux spent. ───────── */
const Robux: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 1.6 21 6.8v10.4l-9 5.2-9-5.2V6.8Z" fill="none" stroke={color} strokeWidth={2.4} strokeLinejoin="round" /><rect x={9} y={9} width={6} height={6} fill={color} /></svg>
);
const Store: React.FC<{f: number}> = ({f}) => {
  const a = T.pass - 6;
  const b = T.where - 9;
  if (f < a || f > b + 8) return null;
  const cnt = ci(f, [T.robux + 4, T.robux + 34], [0, 1], EXPO);
  const ITEMS: [string, number, string][] = [['x2 Scope', 149, 'Game pass'], ['x2 Cash', 99, 'Game pass'], ['Buy everything', 248, '2 products']];
  return (
    <AbsoluteFill style={{transform: `scale(${1 + (f - a) * 0.0003})`}}>
      <Head f={f} end={b} items={[[T.pass, 'Every *game pass.*'], [T.robux, 'Every *Robux spent.*']]} />
      <Fly f={f} a={T.pass + 4} b={b} from={[-1500, 0]} to={[-2000, 0]} din={11}>
        <div style={{position: 'absolute', left: 120, top: 310, width: 800, height: 650, borderRadius: 40, ...surf(ci(f, [T.pass + 6, T.pass + 12, T.robux - 4, T.robux + 4], [0, 1, 1, 0.2])), boxSizing: 'border-box', padding: 40, fontFamily: SANS}}>
          <div style={label}>In-game store</div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 28}}>
            {ITEMS.map(([n, price, sub], i) => {
              const at = T.pass + 12 + i * 8;
              const p = ci(f, [at, at + 9], [0, 1], EXPO);
              const hl = ci(f, [at, at + 4, at + 14, at + 22], [0, 1, 1, 0]);
              return (
                <div key={n} style={{height: 150, borderRadius: 28, background: C.wash, border: `1.5px solid ${hl > 0.3 ? '#7C9DFF' : C.line}`, boxShadow: hl > 0.3 ? `0 0 ${40 * hl}px rgba(51,95,255,0.6)` : undefined, display: 'flex', alignItems: 'center', padding: '0 30px', gap: 26, opacity: p, transform: `translateX(${(1 - p) * -80}px) scale(${1 + hl * 0.03})`}}>
                  <div style={{width: 96, height: 96, borderRadius: 24, background: i === 2 ? BLUE_BTN : 'rgba(51,95,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Robux size={52} /></div>
                  <div style={{flex: 1}}>
                    <div style={{fontSize: 44, fontWeight: 600, letterSpacing: '-0.04em', color: C.ink}}>{n}</div>
                    <div style={{fontSize: 25, color: C.grey, marginTop: 2}}>{sub}</div>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 56, fontWeight: 600, letterSpacing: '-0.04em', color: C.sky, fontVariantNumeric: 'tabular-nums'}}><Robux size={42} color={C.sky} />{Math.round(price * p)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </Fly>
      <Fly f={f} a={T.pass + 10} b={b + 1} from={[1500, 0]} to={[-2000, 0]} din={11}>
        <div style={{position: 'absolute', left: 960, top: 310, width: 840, height: 650, borderRadius: 40, ...surf(ci(f, [T.robux, T.robux + 6], [0, 1])), boxSizing: 'border-box', padding: 44, fontFamily: SANS, display: 'flex', flexDirection: 'column', transform: `scale(${1 + 0.04 * Math.sin(ci(f, [T.robux, T.robux + 14], [0, 1]) * Math.PI)})`}}>
          <div style={label}>Robux spent by players</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 20}}>
            <Robux size={110} color={C.sky} />
            <div style={{fontSize: 170, fontWeight: 600, letterSpacing: '-0.06em', color: cnt > 0 ? C.sky : C.soft, lineHeight: 1, textShadow: cnt > 0.05 ? GLOW(cnt) : undefined, fontVariantNumeric: 'tabular-nums'}}>{(68.6 * cnt).toFixed(1).replace('.', ',')} M</div>
          </div>
          <div style={{fontSize: 34, color: C.grey, marginTop: 10}}>per month</div>
          <div style={{flex: 1}} />
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, height: 200}}>
            {[0.06, 0.1, 0.16, 0.22, 0.3, 0.42, 0.53, 0.66, 0.8, 1, 0.92, 0.73].map((v, i) => (
              <div key={i} style={{flex: 1, height: `${v * 100 * ci(f, [T.robux + 4 + i * 2, T.robux + 16 + i * 2], [0, 1], EXPO)}%`, borderRadius: '10px 10px 4px 4px', background: i === 9 ? BLUE_BTN : 'rgba(51,95,255,0.35)', boxShadow: i === 9 ? '0 0 30px rgba(51,95,255,0.8)' : undefined}} />
            ))}
          </div>
        </div>
      </Fly>
    </AbsoluteFill>
  );
};

/* ───────── 9. Where the players are, and when they play ───────── */
const REG: [string, number][] = [['Asia', 46], ['North America', 15], ['Europe', 13], ['Latin America', 12], ['Oceania', 6], ['Middle East', 5], ['Africa', 3]];
const TOP: [string, string][] = [['United States', '≈ 20,8 k'], ['Philippines', '≈ 17,5 k'], ['Indonesia', '≈ 15,3 k'], ['Australia', '≈ 8,2 k'], ['Brazil', '≈ 8,1 k']];
const Where: React.FC<{f: number}> = ({f}) => {
  const a = T.where - 6;
  const b = T.rivals - 9;
  if (f < a || f > b + 8) return null;
  const up = ci(f, [T.when - 4, T.when + 8], [0, 1], EXPO);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + (f - a) * 0.00025})`}}>
      <Head f={f} end={b} items={[[T.where, 'Where the *players are.*'], [T.when, 'And *when they play.*']]} top={84} />
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-up * 26}px)`}}>
        <Fly f={f} a={T.where + 4} b={b} from={[-1500, 0]} to={[0, 1100]} din={11}>
          <div style={{position: 'absolute', left: 120, top: 286, width: 960, height: 474 - up * 40, borderRadius: 38, ...surf(ci(f, [T.where + 6, T.where + 12, T.when - 6, T.when], [0, 1, 1, 0.15])), boxSizing: 'border-box', padding: '32px 40px', fontFamily: SANS}}>
            <div style={label}>Share of players by region</div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 13 - up * 5, marginTop: 22}}>
              {REG.map(([n, v], i) => {
                const p = ci(f, [T.where + 10 + i * 3, T.where + 26 + i * 3], [0, 1], EXPO);
                return (
                  <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 28, fontWeight: 500, color: i === 0 ? C.ink : C.grey}}>
                    <div style={{width: 220}}>{n}</div>
                    <div style={{flex: 1, height: 26, borderRadius: 13, background: C.wash, overflow: 'hidden'}}>
                      <div style={{width: `${(v / 46) * 100 * p}%`, height: '100%', borderRadius: 13, background: i === 0 ? BLUE_BTN : 'rgba(51,95,255,0.5)', boxShadow: i === 0 ? '0 0 26px rgba(51,95,255,0.9)' : undefined}} />
                    </div>
                    <div style={{width: 90, textAlign: 'right', fontSize: 32, fontWeight: 600, color: i === 0 ? C.sky : C.ink, fontVariantNumeric: 'tabular-nums'}}>{Math.round(v * p)} %</div>
                  </div>
                );
              })}
            </div>
          </div>
        </Fly>
        <Fly f={f} a={T.where + 10} b={b + 1} from={[1500, 0]} to={[0, 1100]} din={11}>
          <div style={{position: 'absolute', left: 1110, top: 286, width: 690, height: 474 - up * 40, borderRadius: 38, ...surf(0.15), boxSizing: 'border-box', padding: '32px 40px', fontFamily: SANS}}>
            <div style={label}>Top countries (estimated)</div>
            <div style={{display: 'flex', flexDirection: 'column', marginTop: 14}}>
              {TOP.map(([n, v], i) => {
                const p = ci(f, [T.where + 18 + i * 4, T.where + 28 + i * 4], [0, 1], EXPO);
                return (
                  <div key={n} style={{height: 70 - up * 7, display: 'flex', alignItems: 'center', gap: 18, borderBottom: i < 4 ? `1.5px solid ${C.line}` : undefined, fontSize: 32, fontWeight: 500, color: C.ink, opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>
                    <span style={{width: 44, color: C.soft, fontSize: 26}}>{i + 1}</span>
                    <span style={{flex: 1}}>{n}</span>
                    <span style={{color: C.sky, fontWeight: 600, fontVariantNumeric: 'tabular-nums'}}>{v}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Fly>
        {f >= T.when - 6 ? (
          <Fly f={f} a={T.when - 4} b={b + 2} from={[0, 700]} to={[0, 1100]} din={11}>
            <div style={{position: 'absolute', left: 120, top: 776, width: 1680, height: 250, borderRadius: 38, ...surf(ci(f, [T.when, T.when + 6], [0, 1])), boxSizing: 'border-box', padding: '28px 40px', fontFamily: SANS, display: 'flex', gap: 50, alignItems: 'center'}}>
              <div style={{width: 420}}>
                <div style={label}>Game peak, local time</div>
                <div style={{fontSize: 84, fontWeight: 600, letterSpacing: '-0.05em', color: C.sky, marginTop: 8, textShadow: GLOW(0.7), whiteSpace: 'nowrap'}}>17 h – 23 h</div>
              </div>
              <div style={{flex: 1, height: 180, display: 'flex', alignItems: 'flex-end', gap: 9}}>
                {Array.from({length: 24}, (_, h) => {
                  const v = 0.16 + 0.84 * Math.exp(-((h - 20) ** 2) / 22) + 0.1 * Math.exp(-((h - 9) ** 2) / 14);
                  const peak = h >= 17 && h <= 23;
                  const p = ci(f, [T.when + 4 + h, T.when + 14 + h], [0, 1], EXPO);
                  return <div key={h} style={{flex: 1, height: `${Math.min(1, v) * 100 * p}%`, borderRadius: 8, background: peak ? BLUE_BTN : 'rgba(124,157,255,0.22)', boxShadow: peak ? '0 0 22px rgba(51,95,255,0.85)' : undefined}} />;
                })}
              </div>
            </div>
          </Fly>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── 10. Its closest rivals. Even its copies. ───────── */
const RIV: [string, string, string, number][] = [['s02', 'Throw An Egg Into Space', 'Port Studioz', 76], ['s03', 'Steal an Anime Pack', 'Anime Tuff Games', 73], ['s04', 'Steal with Spider Arms', 'Myth Records', 72], ['s05', 'Throw Food For Animals', 'Goofy Chupacabra', 68], ['s06', 'Detect and Steal an Egg', 'KazGames x Eggs', 62]];
const COP: [string, number, boolean][] = [['Snipe For OP Animals!', 86, true], ['Bow Snipe For Animals!', 82, false], ['Snipe For Anime!', 70, false], ['Snipe For Anime', 70, true], ['Snipe for Animes', 67, true], ['Ski For Animals', 62, true], ['Swim for Animals!', 59, false], ['Sled For Animals', 59, true]];
const Rivals: React.FC<{f: number}> = ({f}) => {
  const a = T.rivals - 6;
  const b = T.found - 9;
  if (f < a || f > b + 8) return null;
  const sw = T.copies - 7;
  return (
    <AbsoluteFill style={{transform: `scale(${1 + (f - a) * 0.00025})`}}>
      <Head f={f} end={b} items={[[T.rivals, 'Its *closest rivals.*'], [T.copies, 'Even *its copies.*']]} />
      {RIV.map(([id, n, by, pct], i) => {
        const at = T.rivals + 4 + i * 3;
        const p = ci(f, [at + 6, at + 22], [0, 1], EXPO);
        return (
          <Fly key={id} f={f} a={at} b={sw + i} from={[1900, 0]} to={[-2000, 0]} din={11} dout={6}>
            <div style={{position: 'absolute', left: 96 + i * 348, top: 380 + (i % 2) * 36, width: 332, borderRadius: 28, ...surf(i === 0 ? 0.9 : 0.2), boxSizing: 'border-box', padding: 14, fontFamily: SANS, transform: `translateY(${Math.sin(f / 13 + i * 1.6) * 6}px)`}}>
              <Img src={th(id)} style={{width: '100%', height: 171, objectFit: 'cover', borderRadius: 16, display: 'block'}} />
              <div style={{padding: '14px 6px 8px'}}>
                <div style={{fontSize: 25, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{n}</div>
                <div style={{fontSize: 20, color: C.grey, marginTop: 2}}>{by}</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 16}}>
                  <div style={{flex: 1, height: 12, borderRadius: 6, background: C.wash, overflow: 'hidden'}}><div style={{width: `${pct * p}%`, height: '100%', borderRadius: 6, background: BLUE_BTN}} /></div>
                  <div style={{fontSize: 40, fontWeight: 600, letterSpacing: '-0.04em', color: C.sky, fontVariantNumeric: 'tabular-nums'}}>{Math.round(pct * p)} %</div>
                </div>
                <div style={{fontSize: 18, color: C.soft, marginTop: 2}}>similar</div>
              </div>
            </div>
          </Fly>
        );
      })}
      {f >= sw ? (
        <Fly f={f} a={T.copies - 2} b={b + 1} from={[0, 900]} to={[0, 1100]} din={12}>
          <div style={{position: 'absolute', left: 200, top: 300, width: 1520, height: 690, borderRadius: 40, ...surf(0.6), boxSizing: 'border-box', padding: '34px 44px', fontFamily: SANS}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
              <div style={{fontSize: 38, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink}}>Likely copies</div>
              <div style={{fontSize: 24, color: C.grey}}>Games with an almost identical name, and which one came out first.</div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 34, rowGap: 14, marginTop: 26}}>
              {COP.map(([n, pct, after], i) => {
                const at = T.copies + 6 + i * 3;
                const p = ci(f, [at, at + 10], [0, 1], EXPO);
                return (
                  <div key={n + i} style={{height: 118, borderRadius: 24, background: C.wash, border: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 26px', gap: 20, opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
                    <div style={{flex: 1, minWidth: 0}}>
                      <div style={{fontSize: 31, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{n}</div>
                      <div style={{display: 'inline-flex', marginTop: 8, height: 34, padding: '0 14px', borderRadius: 17, alignItems: 'center', fontSize: 20, fontWeight: 600, color: after ? C.red : C.grey, background: after ? 'rgba(255,77,94,0.14)' : 'rgba(255,255,255,0.06)'}}>{after ? 'came out after' : 'came out before'}</div>
                    </div>
                    <div style={{fontSize: 52, fontWeight: 600, letterSpacing: '-0.04em', color: C.sky, fontVariantNumeric: 'tabular-nums'}}>{Math.round(pct * p)} %</div>
                  </div>
                );
              })}
            </div>
          </div>
        </Fly>
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────── 11. Found a winner? Hit copy. Builblox AI builds your version. ───────── */
const AI = ['Studying the game', 'Writing the instruction', 'Building your version'];
const CopyIt: React.FC<{f: number}> = ({f}) => {
  const a = T.found - 6;
  const b = T.stop - 9;
  if (f < a || f > b + 8) return null;
  const click = T.hit + 12;
  const morph = click + 12;
  const cam = punch(f, click, 0.14, 7);
  const [sx, sy] = shake(f, click, 9, 7);
  const press = ci(f, [click - 2, click, click + 5], [0, 1, 0]);
  const ready = b - 22;
  const span = (ready - morph - 8) / AI.length;
  const tt = (f - morph - 8) / span;
  const cur = Math.max(0, Math.min(AI.length - 1, Math.floor(tt)));
  const done = ci(f, [ready, ready + 7], [0, 1], EXPO);
  const B: [number, number] = [1290, 640];
  return (
    <AbsoluteFill style={{transformOrigin: `${B[0]}px 260px`, transform: `translate(${sx}px, ${sy}px) scale(${cam})`}}>
      <Head f={f} end={b} items={[[T.found, 'Found *a winner?*'], [T.hit, 'Hit *copy.*'], [T.ai, '*Builblox AI* builds your version.']]} top={96} size={100} />
      <Fly f={f} a={T.found + 4} b={b} from={[-1500, 0]} to={[0, 1100]} din={11}>
        <div style={{position: 'absolute', left: 150, top: 330, width: 700, transform: `translateY(${Math.sin(f / 15) * 6}px) rotate(-2deg)`}}>
          <MiniCard id="g05" name="Snipe For Animals" rev="$240,1 k /mo" play="158 817" w={700} on={0.5} />
        </div>
      </Fly>
      {f < morph + 8 ? (
        <Fly f={f} a={T.found + 10} b={morph} from={[1500, 0]} to={[0, -900]} din={11} dout={6}>
          <div style={{position: 'absolute', left: 920, top: 540, width: 740, height: 200, borderRadius: 52, background: BLUE_BTN, boxShadow: `0 0 ${70 + press * 80}px rgba(51,95,255,0.9), inset 0 2px 0 rgba(255,255,255,0.4)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, fontFamily: SANS, fontSize: 72, fontWeight: 600, letterSpacing: '-0.04em', color: '#fff', transform: `scale(${1 - press * 0.1 + 0.02 * Math.sin(f / 5)})`}}>
            <svg width={66} height={66} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><rect x={8} y={8} width={12} height={12} rx={2.5} /><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" /></svg>
            Copy this game
          </div>
          <div style={{position: 'absolute', left: 920, top: 770, width: 740, textAlign: 'center', fontFamily: SANS, fontSize: 27, color: C.grey, lineHeight: 1.35}}>Builblox studies this game and writes the instruction to build one of the same kind.</div>
        </Fly>
      ) : null}
      {f >= morph ? (
        <Fly f={f} a={morph + 1} b={b + 1} from={[0, 800]} to={[0, 1100]} din={10}>
          <div style={{position: 'absolute', left: 900, top: 330, width: 870, height: 600, borderRadius: 44, ...surf(0.85), boxSizing: 'border-box', padding: 44, fontFamily: SANS, overflow: 'hidden', transform: `scale(${1 + 0.03 * Math.sin(done * Math.PI)})`}}>
            <div style={{opacity: 1 - done}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                <div style={{position: 'relative', width: 96, height: 96}}>
                  <svg width={96} height={96} viewBox="0 0 96 96" style={{position: 'absolute', inset: 0, transform: `rotate(${f * 16}deg)`}}><circle cx={48} cy={48} r={44} fill="none" stroke={C.sky} strokeWidth={5} strokeLinecap="round" strokeDasharray="80 200" /></svg>
                  <Img src={staticFile('builblox-cube.png')} style={{position: 'absolute', left: 16, top: 16, width: 64, height: 64, borderRadius: 16, transform: `scale(${1 + 0.06 * Math.sin(f / 2.5)})`}} />
                </div>
                <div>
                  <div style={{fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink}}>Builblox AI</div>
                  <div style={{fontSize: 26, color: C.grey}}>{`${AI[cur]}${'.'.repeat(1 + (Math.floor(f / 4) % 3))}`}</div>
                </div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 40}}>
                {AI.map((s, i) => {
                  const at = morph + 8 + i * span;
                  const rp = Math.max(0, Math.min(1, (f - at) / span));
                  const ok = rp >= 1;
                  const act = i === cur && !ok;
                  return (
                    <div key={s} style={{height: 100, borderRadius: 26, padding: '0 28px', display: 'flex', alignItems: 'center', gap: 24, background: act ? C.wash : 'transparent', border: `1.5px solid ${act ? '#7C9DFF' : 'transparent'}`, fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', color: rp > 0 ? C.ink : C.soft}}>
                      <div style={{width: 50, height: 50, borderRadius: '50%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', background: ok ? C.green : 'transparent', border: ok ? undefined : `4px solid ${C.line}`, borderTopColor: act ? C.sky : undefined, transform: ok ? `scale(${spring(f, at + span, 10)})` : `rotate(${act ? f * 22 : 0}deg)`}}>
                        {ok ? <Ico name="check" size={30} color="#04110A" stroke={3.4} /> : null}
                      </div>
                      {s}
                    </div>
                  );
                })}
              </div>
              <div style={{height: 14, borderRadius: 7, background: C.wash, overflow: 'hidden', marginTop: 34}}><div style={{height: '100%', width: `${Math.max(0, Math.min(1, tt / AI.length)) * 100}%`, borderRadius: 7, background: BLUE_BTN, boxShadow: '0 0 20px rgba(51,95,255,0.9)'}} /></div>
            </div>
            {done > 0 ? (
              <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, opacity: done}}>
                <div style={{width: 170, height: 170, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${spring(f, ready, 14)})`, boxShadow: '0 0 80px rgba(43,213,118,0.6)'}}><Ico name="check" size={96} color="#04110A" stroke={3.2} /></div>
                <div style={{fontSize: 70, fontWeight: 600, letterSpacing: '-0.045em', color: C.ink}}>Your version is ready.</div>
              </div>
            ) : null}
          </div>
        </Fly>
      ) : null}
      <Mouse f={f} a={T.found + 14} b={click + 14} path={[[T.found + 14, 1780, 1040], [click - 3, B[0], B[1] + 10], [click + 14, B[0] + 16, B[1] + 30]]} clicks={[click]} />
    </AbsoluteFill>
  );
};

/* ───────── 12. Stop guessing. Spy. Copy. Ship. ───────── */
const End: React.FC<{f: number}> = ({f}) => {
  if (f < T.stop - 6) return null;
  const out = T.voEnd + 2;
  const W: [number, string][] = [[T.spy, 'Spy.'], [T.copy, 'Copy.'], [T.ship, 'Ship.']];
  const lock = T.voEnd + 8;
  const btn = spring(f, lock + 14, 16);
  return (
    <AbsoluteFill>
      <Fly f={f} a={T.stop - 2} b={T.spy - 8} from={[0, 700]} to={[-2100, 0]} din={9}>
        <div style={{...center, top: 420, transform: `scale(${1 + (f - T.stop) * 0.0015})`}}>
          <Line text="Stop *guessing.*" f={f - T.stop} size={196} stagger={4} />
        </div>
      </Fly>
      {f >= T.spy - 3 ? (
        <Fly f={f} a={T.spy - 3} b={out} from={[0, 0]} to={[0, -1000]} dout={7}>
          <div style={{...center, top: 330, gap: 70, transform: `scale(${1 + (f - T.spy) * 0.0006})`}}>
            {W.map(([at, w]) => {
              if (f < at - 1) return <div key={w} style={{fontFamily: SANS, fontSize: 210, fontWeight: 600, letterSpacing: '-0.055em', opacity: 0}}>{w}</div>;
              const p = spring(f, at - 1, 12);
              const hot = ci(f, [at, at + 3, at + 16, at + 26], [0, 1, 1, 0.35]);
              return <div key={w} style={{fontFamily: SANS, fontSize: 210, fontWeight: 600, letterSpacing: '-0.055em', lineHeight: 1.1, color: hot > 0.5 ? C.sky : C.ink, textShadow: GLOW(hot), transform: `scale(${0.6 + p * 0.4})`}}>{w}</div>;
            })}
          </div>
          <div style={{...center, top: 640}}>
            <Line text="your next *viral game.*" f={f - T.ship - 12} size={104} />
          </div>
        </Fly>
      ) : null}
      {f >= lock - 12 ? (
        <AbsoluteFill style={{transform: `scale(${1 + (f - lock) * 0.0004})`}}>
          <Fly f={f} a={lock - 2} from={[0, 700]} din={11}>
            <div style={{...center, top: 330}}>
              <Lockup f={f} at={lock + 4} size={168} />
            </div>
            <div style={{...center, top: 580, alignItems: 'center', gap: 16, fontFamily: SANS, fontSize: 44, fontWeight: 400, color: C.grey, letterSpacing: '-0.03em', opacity: ci(f, [lock + 16, lock + 22], [0, 1])}}>
              Live now on <Img src={staticFile('builblox-logo-dark.png')} style={{height: 40, marginLeft: 6}} />
            </div>
            <div style={{...center, top: 700, opacity: ci(f, [lock + 14, lock + 17], [0, 1])}}>
              <div style={{height: 96, padding: '0 52px', borderRadius: 48, background: BLUE_BTN, color: '#fff', fontFamily: SANS, fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', boxShadow: `0 0 ${60 + 20 * Math.sin(f / 6)}px rgba(51,95,255,0.9), inset 0 2px 0 rgba(255,255,255,0.4)`, transform: `scale(${btn * (1 - 0.08 * ci(f, [lock + 44, lock + 46, lock + 51], [0, 1, 0]))})`}}>builblox.com</div>
            </div>
          </Fly>
          <Mouse f={f} a={lock + 24} b={lock + 200} path={[[lock + 24, 1500, 1040], [lock + 43, 1010, 760], [lock + 200, 1016, 766]]} clicks={[lock + 46]} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const TrackBlox: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Backdrop f={f} />
      <Intro f={f} />
      <Search f={f} />
      <Until f={f} />
      <Meet f={f} />
      <Catalogue f={f} />
      <Snipe f={f} />
      <Stats f={f} />
      <Store f={f} />
      <Where f={f} />
      <Rivals f={f} />
      <CopyIt f={f} />
      <End f={f} />
      <Audio src={staticFile('soundtrack.wav')} />
    </AbsoluteFill>
  );
};
