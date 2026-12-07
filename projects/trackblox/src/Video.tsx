import React from 'react';
import {AbsoluteFill, Audio, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {BLUE_BTN, Beam, C, EXPO, Fly, GLOW, IN, INOUT, Ico, Line, MBlur, Mouse, RobloxMark, SANS, ci, shake, spring, surf, typed} from './lib';
import {T} from './t';

/* Every figure and every screen of the product tour is the real TrackBlox front-end, captured in the dark theme. */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center'};
const th = (id: string) => staticFile(`thumbs/${id}.jpg`);
const label: React.CSSProperties = {fontFamily: SANS, fontSize: 22, fontWeight: 500, letterSpacing: '0.12em', color: C.grey, textTransform: 'uppercase'};
const INK = '#0A0A0B';
const FL = [0, 1, 0.1, 0.85, 0.25, 1, 0.55, 1, 0.8, 1];
const FLIP = T.until - 7; // the white stage turns black
const FLIP_AT: [number, number] = [1578, 552];

/* ───────── Opening stage: white, with a blue aurora and soft reflections ───────── */
const LightStage: React.FC<{f: number}> = ({f}) => {
  if (f > FLIP + 16) return null;
  const err = ci(f, [T.makes + 15, T.makes + 17, T.makes + 34], [0, 1, 0]);
  return (
    <AbsoluteFill style={{background: '#F5F7FF', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: -300, backgroundImage: 'repeating-linear-gradient(100deg, #335FFF 10%, #A5B4FC 15%, #93C5FD 20%, #DDD6FE 25%, #5B82FF 30%)', backgroundSize: '300% 200%', backgroundPosition: `${40 + f * 0.5}% 50%`, filter: 'blur(70px)', opacity: 0.75, WebkitMaskImage: 'radial-gradient(ellipse 75% 62% at 50% 108%, #000 25%, transparent 78%)', maskImage: 'radial-gradient(ellipse 75% 62% at 50% 108%, #000 25%, transparent 78%)'}} />
      <div style={{position: 'absolute', left: -300, right: -300, bottom: -760, height: 1100, borderRadius: '50%', background: `radial-gradient(ellipse at center, rgba(51,95,255,${0.85 + 0.1 * Math.sin(f / 9)}) 0%, rgba(91,130,255,0.5) 34%, rgba(124,157,255,0) 68%)`, filter: 'blur(30px)'}} />
      <div style={{position: 'absolute', left: 1250 + Math.sin(f / 30) * 60, top: -420, width: 900, height: 800, borderRadius: '50%', background: 'radial-gradient(ellipse at center, rgba(124,157,255,0.55) 0%, rgba(124,157,255,0) 65%)', filter: 'blur(40px)'}} />
      <div style={{position: 'absolute', left: -380 + Math.cos(f / 26) * 50, top: -300, width: 800, height: 700, borderRadius: '50%', background: 'radial-gradient(ellipse at center, rgba(167,139,250,0.4) 0%, rgba(167,139,250,0) 65%)', filter: 'blur(40px)'}} />
      {/* glossy reflections sliding across the floor */}
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(112deg, rgba(255,255,255,0) ${28 + f * 0.5}%, rgba(255,255,255,0.75) ${36 + f * 0.5}%, rgba(255,255,255,0) ${44 + f * 0.5}%)`, mixBlendMode: 'soft-light'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 300, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0 2px, rgba(255,255,255,0) 2px 120px)', WebkitMaskImage: 'linear-gradient(180deg, transparent, #000)', maskImage: 'linear-gradient(180deg, transparent, #000)', transform: 'perspective(600px) rotateX(60deg)', transformOrigin: '50% 100%', opacity: 0.6}} />
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${260 * err}px rgba(255,45,70,${0.55 * err})`, background: `rgba(255,45,70,${0.07 * err})`}} />
    </AbsoluteFill>
  );
};

/* ───────── Dark stage: black, dot grid, blue aurora rising from the bottom. Opens as a circle from the search button. ───────── */
const Backdrop: React.FC<{f: number}> = ({f}) => {
  if (f < FLIP) return null;
  const r = ci(f, [FLIP, FLIP + 14], [0, 2400], INOUT);
  const hits = [T.today, T.track, T.over, T.like, T.money + 12, T.wow, T.live, T.robux, T.when, T.copies, T.hit + 9, T.spy, T.copy, T.ship, T.voEnd + 6];
  const bump = Math.max(...hits.map((h) => ci(f, [h, h + 4, h + 26], [0, 1, 0])));
  const k = 0.5 + 0.08 * Math.sin(f / 22) + bump * 0.32;
  const open = f < FLIP + 15;
  return (
    <>
      <AbsoluteFill style={{background: C.bg, overflow: 'hidden', clipPath: open ? `circle(${r}px at ${FLIP_AT[0]}px ${FLIP_AT[1]}px)` : undefined}}>
        <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.075) 1px, transparent 1.5px)', backgroundSize: '36px 36px', backgroundPosition: `0 ${-f * 0.3}px`}} />
        <div style={{position: 'absolute', inset: -300, backgroundImage: 'repeating-linear-gradient(100deg, #335FFF 10%, #1E3A8A 15%, #5B82FF 20%, #4338CA 25%, #2B55F5 30%)', backgroundSize: '300% 200%', backgroundPosition: `${f * 0.4}% 50%`, filter: 'blur(80px)', opacity: 0.22 + bump * 0.2, WebkitMaskImage: 'radial-gradient(ellipse 70% 50% at 50% 112%, #000 20%, transparent 75%)', maskImage: 'radial-gradient(ellipse 70% 50% at 50% 112%, #000 20%, transparent 75%)'}} />
        <div style={{position: 'absolute', left: -500, right: -500, bottom: -640 + bump * 60, height: 1150, borderRadius: '50%', background: `radial-gradient(ellipse at center, rgba(70,115,255,${k}) 0%, rgba(51,95,255,${k * 0.55}) 30%, rgba(51,95,255,0) 68%)`}} />
        <div style={{position: 'absolute', left: 300, right: 300, top: -700, height: 900, borderRadius: '50%', background: `radial-gradient(ellipse at center, rgba(51,95,255,${k * 0.3}) 0%, rgba(51,95,255,0) 65%)`}} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)'}} />
      </AbsoluteFill>
      {open ? <div style={{position: 'absolute', left: FLIP_AT[0] - r, top: FLIP_AT[1] - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '6px solid #7C9DFF', boxSizing: 'border-box', boxShadow: '0 0 60px 10px rgba(51,95,255,0.9), inset 0 0 60px 10px rgba(51,95,255,0.7)'}} /> : null}
    </>
  );
};

const Head: React.FC<{f: number; items: [number, string][]; top?: number; size?: number; end: number}> = ({f, items, top = 110, size = 108, end}) => (
  <>
    {items.map(([at, text], i) => {
      const out = i < items.length - 1 ? items[i + 1][0] - 6 : end;
      return (
        <Fly key={text + at} f={f} a={at - 1} b={out} from={[0, 0]} to={[-1900, 0]} dout={5}>
          <div style={{...center, top}}>
            <Line text={text} f={f - at} size={size} />
          </div>
        </Fly>
      );
    })}
  </>
);

/* ───────── 1. Roblox gives you everything: lands in the middle, then settles on the left ───────── */
const GIVES: {t: string; v: string; x: number; y: number; r: number}[] = [
  {t: 'Players', v: '1 126 672', x: 1190, y: 190, r: -5}, {t: 'Visits', v: '45,7 Md', x: 1500, y: 300, r: 4},
  {t: 'Likes', v: '86 %', x: 1230, y: 770, r: 3}, {t: 'Favourites', v: '1,1 M', x: 1510, y: 800, r: -4},
];
const Intro: React.FC<{f: number}> = ({f}) => {
  const b = T.except - 6;
  if (f > b + 8) return null;
  const pop = spring(f, 2, 14);
  const mv = ci(f, [T.every - 7, T.every + 5], [0, 1], INOUT);
  const zin = ci(f, [0, 14], [1.35, 1], EXPO);
  return (
    <Fly f={f} a={0} b={b} from={[0, 0]} to={[-2200, 0]} dout={6}>
      <MBlur x={mv * (1 - mv) * 50} style={{position: 'absolute', left: 0, right: 0, top: 452 - mv * 190, display: 'flex', justifyContent: 'center', transform: `translateX(${-mv * 268}px) scale(${zin * (1 - mv * 0.18)})`, transformOrigin: '50% 50%'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <div style={{transform: `scale(${pop}) rotate(${(1 - Math.min(1, pop)) * -200}deg)`, filter: 'drop-shadow(0 16px 30px rgba(20,40,120,0.35))'}}>
            <RobloxMark size={128} color={INK} />
          </div>
          <Line text="Roblox gives you" f={f - (T.roblox - 3)} size={132} stagger={5} color={INK} />
        </div>
      </MBlur>
      {f >= T.every - 2 ? (
        <div style={{position: 'absolute', left: 132, top: 392, transform: `scale(${1 + (f - T.every) * 0.002})`, transformOrigin: '0 50%'}}>
          <Line text="*everything.*" f={f - T.every + 1} size={224} color={INK} accent={C.blue} align="flex-start" />
        </div>
      ) : null}
      {[0, 1, 2].map((i) => {
        const at = T.every + 2 + i * 2;
        const p = spring(f, at, 13);
        if (f < at) return null;
        const P = [[1290, 300, -7], [1480, 450, 6], [1320, 560, -2]][i];
        return (
          <div key={i} style={{position: 'absolute', left: P[0], top: P[1], width: 360, padding: 10, borderRadius: 26, background: '#fff', boxShadow: '0 40px 80px -30px rgba(20,40,120,0.5), 0 0 0 1.5px rgba(51,95,255,0.18)', transform: `translateY(${(1 - p) * 300 + Math.sin(f / 9 + i) * 5}px) rotate(${P[2] + (1 - p) * 20}deg) scale(${0.6 + p * 0.4})`, opacity: Math.min(1, p * 2), zIndex: i}}>
            <Img src={th(['g00', 'g02', 'g03'][i])} style={{width: '100%', height: 192, objectFit: 'cover', borderRadius: 18, display: 'block'}} />
          </div>
        );
      })}
      {GIVES.map((g, i) => {
        const at = T.every + 5 + i * 2;
        if (f < at) return null;
        const p = spring(f, at, 12);
        return (
          <div key={g.t} style={{position: 'absolute', left: g.x, top: g.y, height: 84, padding: '0 28px', borderRadius: 42, background: '#0B1020', color: '#fff', display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em', boxShadow: '0 0 0 1.5px rgba(124,157,255,0.6), 0 0 50px rgba(51,95,255,0.6), 0 24px 40px -18px rgba(20,40,120,0.6)', transform: `scale(${p}) rotate(${g.r}deg)`, zIndex: 5}}>
            <span style={{width: 12, height: 12, borderRadius: '50%', background: C.sky, boxShadow: GLOW(0.5)}} />
            <span style={{color: '#9BA3B4'}}>{g.t}</span>
            <b style={{fontWeight: 600}}>{g.v}</b>
          </div>
        );
      })}
    </Fly>
  );
};

/* ───────── 2. …except how much each game makes: ask, click, error (no words, a red line and a buzzer) ───────── */
const Q = 'How much does this game make?';
const Search: React.FC<{f: number}> = ({f}) => {
  const a = T.except - 5;
  if (f < a || f > FLIP + 16) return null;
  const click = T.makes + 12;
  const E = click + 3;
  const bad = f >= E;
  const k = f - E;
  const fl = !bad ? 0 : [1, 1, 0.15, 1, 1, 0.15, 1, 1, 0.5, 1][Math.min(9, k)];
  const [sx] = shake(f, E, 34, 13);
  const press = ci(f, [click - 2, click, click + 5], [0, 1, 0]);
  const rgb = bad ? '255,45,70' : '51,95,255';
  const hi = bad ? '255,120,135' : '124,157,255';
  const txt = typed(Q, f, T.except + 8, 1.9);
  const strike = ci(f, [E, E + 6], [0, 1], EXPO);
  const line = ci(f, [E, E + 9], [0, 1], EXPO);
  const W = 1400;
  return (
    <AbsoluteFill>
      <Fly f={f} a={a} from={[1900, 0]} din={10}>
        <div style={{...center, top: 190, transform: `scale(${1 + (f - a) * 0.0005})`}}>
          <Line text="Except *how much each game makes.*" f={f - T.except} size={92} color={INK} accent={C.blue} stagger={3} />
        </div>
      </Fly>
      <Fly f={f} a={a + 3} from={[0, 900]} din={12}>
        {/* reflection of the bar on the floor */}
        <div style={{position: 'absolute', left: 360, top: 640, width: 1200, height: 150, borderRadius: '50%', background: `rgba(${rgb},${bad ? 0.55 * fl : 0.5})`, filter: 'blur(60px)'}} />
        <div style={{position: 'absolute', left: 260 + sx, top: 470, width: W, height: 164, borderRadius: 82, transform: `scale(${1 - press * 0.012})`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 82, overflow: 'hidden', background: bad ? 'linear-gradient(90deg,#16040A,#240812)' : 'linear-gradient(90deg,#020617,#0F172A)', boxShadow: `inset 0 0 0 2px rgba(${hi},${bad ? 0.9 * fl : 0.35}), 0 0 120px -10px rgba(${rgb},${bad ? fl : 0.9}), 0 50px 90px -40px rgba(10,20,80,0.7)`}}>
            <div style={{position: 'absolute', left: -60, top: -30, width: 420, height: 224, background: `linear-gradient(90deg, rgba(${rgb},0.55), rgba(${rgb},0))`, filter: 'blur(40px)'}} />
            <div style={{position: 'absolute', right: -60, top: -30, width: 420, height: 224, background: `linear-gradient(270deg, rgba(${bad ? '255,45,70' : '99,102,241'},0.6), rgba(${rgb},0))`, filter: 'blur(40px)'}} />
            <div style={{position: 'absolute', left: 90, right: 90, top: 0, height: 2, background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.7), rgba(255,255,255,0))'}} />
            {/* light sweep while typing */}
            <div style={{position: 'absolute', top: 0, bottom: 0, width: 260, left: ((f * 26) % (W + 800)) - 400, background: 'linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,0.09), rgba(255,255,255,0))'}} />
          </div>
          <Beam f={f} r={82} w={3.5} speed={7} color={hi} on={bad ? fl : 1} />
          <Beam f={f} r={82} w={3.5} speed={7} color={hi} on={bad ? fl : 1} phase={180} />
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 28px 0 34px', gap: 30, fontFamily: SANS}}>
            <div style={{width: 96, height: 96, borderRadius: 30, background: 'rgba(255,255,255,0.08)', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><RobloxMark size={50} color="#fff" /></div>
            <div style={{position: 'relative', fontSize: 60, fontWeight: 400, letterSpacing: '-0.035em', color: bad ? `rgba(255,150,160,${0.5 + 0.5 * fl})` : '#fff', whiteSpace: 'pre'}}>
              {txt || <span style={{color: 'rgba(255,255,255,0.35)'}}>Ask Roblox…</span>}
              {!bad ? <span style={{display: 'inline-block', width: 4, height: 60, background: C.sky, marginLeft: 6, verticalAlign: 'middle', opacity: Math.floor(f / 6) % 2 ? 1 : 0.2, boxShadow: GLOW(0.4)}} /> : null}
              {bad ? <div style={{position: 'absolute', left: -8, top: '54%', height: 6, borderRadius: 3, width: `calc(${strike * 100}% + 16px)`, background: '#FF2D46', boxShadow: GLOW(0.8 * fl, '255,45,70')}} /> : null}
            </div>
            <div style={{flex: 1}} />
            <div style={{width: 112, height: 112, borderRadius: '50%', background: bad ? 'linear-gradient(180deg,#FF5A6E,#D81E3A)' : BLUE_BTN, boxShadow: `0 0 0 6px rgba(${hi},0.25), 0 0 ${50 + press * 60}px rgba(${rgb},0.95), inset 0 2px 0 rgba(255,255,255,0.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - press * 0.16 + (bad ? 0.1 * Math.sin(Math.min(1, k / 8) * Math.PI) : 0)})`}}>
              {bad ? (
                <svg width={54} height={54} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
              ) : (
                <svg width={54} height={54} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round"><circle cx={11} cy={11} r={7} /><path d="m20 20-3.6-3.6" /></svg>
              )}
            </div>
          </div>
        </div>
        {/* the red line */}
        {bad ? <div style={{position: 'absolute', left: 960 - 960 * line, top: 700, width: 1920 * line, height: 7, background: 'linear-gradient(90deg, rgba(255,45,70,0), #FF2D46 20%, #FF2D46 80%, rgba(255,45,70,0))', boxShadow: GLOW(1.2 * fl, '255,45,70'), opacity: fl}} /> : null}
      </Fly>
      <Mouse f={f} a={T.makes - 24} b={FLIP + 4} path={[[T.makes - 24, 1800, 1040], [click - 3, 1590, 566], [FLIP, 1600, 580]]} clicks={[click]} />
    </AbsoluteFill>
  );
};

/* ───────── 3. until today ───────── */
const Until: React.FC<{f: number}> = ({f}) => (
  <Fly f={f} a={T.until - 3} b={T.meet - 8} from={[0, 700]} to={[0, -900]} din={9} dout={6}>
    <div style={{...center, top: 400, transform: `scale(${1 + (f - T.until) * 0.003})`}}>
      <Line text="Until *today.*" f={f - T.until} size={236} stagger={5} />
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
  const b = T.over - 8;
  if (f < a || f > b + 8) return null;
  const by = T.track + 16;
  const pill = spring(f, by - 2, 14);
  return (
    <Fly f={f} a={a} b={b} from={[0, 0]} to={[-2100, 0]} dout={7}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + (f - a) * 0.0007})`}}>
        <div style={{...center, top: 300}}>
          <Line text="Meet" f={f - T.meet} size={76} />
        </div>
        <div style={{...center, top: 420}}>
          <Lockup f={f} at={T.track - 4} />
        </div>
        <div style={{...center, top: 680, opacity: ci(f, [by - 2, by + 2], [0, 1])}}>
          <div style={{height: 76, padding: '0 34px', borderRadius: 38, ...surf(1), position: 'relative', display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontSize: 34, fontWeight: 500, color: C.grey, letterSpacing: '-0.02em', transform: `scale(${pill})`}}>
            <Beam f={f} r={38} w={2.5} speed={8} />
            by <Img src={staticFile('builblox-logo-dark.png')} style={{height: 30}} />
          </div>
        </div>
      </div>
    </Fly>
  );
};
/* ───────── 5. Over 400,000 Roblox games, tracked non-stop ───────── */
const WALL = Array.from({length: 36}, (_, i) => `g${String(i).padStart(2, '0')}`);
const STARS: {id: string; name: string; rev: string; play: string; x: number; y: number; r: number}[] = [
  {id: 'g00', name: 'Adopt Me!', rev: '$2 M /mo', play: '1 156 426', x: -780, y: -350, r: -7},
  {id: 'g02', name: 'Blox Fruits', rev: '$606,8 k /mo', play: '462 369', x: 790, y: -350, r: 6},
  {id: 'g03', name: 'Brookhaven RP', rev: '$579,1 k /mo', play: '269 373', x: -720, y: 330, r: 5},
  {id: 'g01', name: 'Steal An Egg', rev: '$719,5 k /mo', play: '607 030', x: 730, y: 340, r: -6},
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
  const a = T.over - 6;
  const b = T.pick - 8;
  if (f < a || f > b + 12) return null;
  const inP = ci(f, [a, a + 18], [0, 1], EXPO);
  const e = ci(f, [b - 2, b + 10], [0, 1], IN);
  const scroll = (f - a) * 6 + inP * 500;
  const ROW = 196;
  const cnt = ci(f, [T.over, T.over + 46], [0, 1], EXPO);
  const n = Math.round(400000 * cnt);
  const lit = ci(f, [T.over + 40, T.over + 46], [0, 1]);
  const k = f - (T.over + 40);
  const glow = k < 0 ? 0.25 : k < FL.length ? FL[k] : 0.85 + 0.08 * Math.sin(f / 5);
  return (
    <AbsoluteFill style={{opacity: 1 - ci(e, [0.6, 1], [0, 1])}}>
      <AbsoluteFill style={{perspective: 1500, opacity: 0.25 + inP * 0.5}}>
        <div style={{position: 'absolute', left: -700, top: -900, width: 3300, transform: `rotateX(52deg) rotateZ(-14deg) translateY(${-(scroll % (ROW * 4)) + 200}px) scale(${1.25 + e * 0.6})`, transformOrigin: '50% 50%', display: 'grid', gridTemplateColumns: 'repeat(10, 314px)', gap: 16}}>
          {Array.from({length: 140}, (_, i) => (
            <Img key={i} src={th(WALL[(i * 7 + Math.floor(i / 10) * 3) % 36])} style={{width: 314, height: 180, objectFit: 'cover', borderRadius: 14}} />
          ))}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(5,6,8,0.9) 0%, rgba(5,6,8,0.6) 45%, rgba(5,6,8,0.9) 100%)'}} />
      <Fly f={f} a={T.over - 2} b={b - 1} from={[0, 800]} to={[0, -1000]} din={10} dout={6}>
        <div style={{...center, top: 214, transform: `scale(${1 + 0.05 * Math.sin(lit * Math.PI) + (f - a) * 0.0004})`}}>
          <div style={{fontFamily: SANS, fontSize: 290, fontWeight: 600, letterSpacing: '-0.06em', lineHeight: 1.1, color: lit > 0.5 ? C.sky : C.ink, textShadow: GLOW(glow * 1.3), fontVariantNumeric: 'tabular-nums', whiteSpace: 'pre'}}>
            {n.toLocaleString('en-US')}
            <span style={{opacity: lit, display: 'inline-block', transform: `scale(${spring(f, T.over + 40, 12)})`}}>+</span>
          </div>
        </div>
        <div style={{...center, top: 566}}>
          <Line text="Roblox games," f={f - (T.games - 14)} size={110} />
        </div>
        <div style={{...center, top: 704}}>
          <Line text="*tracked non-stop.*" f={f - T.tracked} size={110} />
        </div>
      </Fly>
      <AbsoluteFill style={{perspective: 1400}}>
        {STARS.map((s, i) => {
          const at = T.games - 8 + i * 4;
          const p = ci(f, [at, at + 14], [0, 1], EXPO);
          if (f < at) return null;
          const fl = Math.sin(f / 14 + i * 2) * 8;
          return (
            <MBlur key={s.id} x={e * (1 - e) * 80} y={(1 - p) * p * 40} style={{position: 'absolute', left: 960 - 170 + s.x, top: 540 - 135 + s.y, opacity: Math.min(1, p * 3), transform: `translate(${s.x * e * 2.4}px, ${s.y * e * 2.6 + fl}px) translateZ(${(1 - p) * -1800 + e * 500}px) rotate(${s.r * (1 + e * 4)}deg) rotateY(${(s.x > 0 ? -1 : 1) * (10 + (1 - p) * 40)}deg)`}}>
              <div style={{position: 'relative'}}>
                <MiniCard {...s} w={340} on={0.35 + 0.3 * Math.sin(f / 9 + i)} />
                <Beam f={f} r={26} w={2.5} speed={7} phase={i * 90} />
              </div>
            </MBlur>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ───────── 6 → 11. The product tour: the real TrackBlox screens, a camera walking through them ───────── */
const VX = 60, VY = 30, VW = 1800, BAR = 46, VH = 770;
type Key = [number, number, number, number, number]; // frame, duration, centre x, centre y (page px), zoom
const camAt = (keys: Key[], f: number) => {
  let [, , x, y, z] = keys[0];
  for (const [at, dur, nx, ny, nz] of keys.slice(1)) {
    if (f <= at) break;
    const p = ci(f, [at, at + dur], [0, 1], INOUT);
    x += (nx - x) * p; y += (ny - y) * p; z += (nz - z) * p;
  }
  return {x, y, z};
};
const Layer: React.FC<{f: number; keys: Key[]; children: (z: number, y: number) => React.ReactNode}> = ({f, keys, children}) => {
  const c = camAt(keys, f);
  const p = camAt(keys, f - 1);
  const bx = Math.min(46, Math.max(0, Math.abs((c.x - p.x) * c.z) * 0.3 + Math.abs(c.z - p.z) * 60 - 7));
  const by = Math.min(46, Math.max(0, Math.abs((c.y - p.y) * c.z) * 0.3 + Math.abs(c.z - p.z) * 40 - 7));
  return (
    <MBlur x={bx} y={by} style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1600, transformOrigin: '0 0', transform: `translate(${VW / 2 - c.x * c.z}px, ${VH / 2 - c.y * c.z}px) scale(${c.z})`}}>{children(c.z, c.y)}</div>
    </MBlur>
  );
};
/* Neon frame lighting up around a region of the page, like a fluorescent tube; `dim` darkens everything else. */
const Box: React.FC<{f: number; a: number; b: number; x: number; y: number; w: number; h: number; z: number; r?: number; dim?: boolean; pad?: number; beam?: boolean}> = ({f, a, b, x, y, w, h, z, r = 8, dim, pad = 5, beam = true}) => {
  if (f < a || f > b + 5) return null;
  const k = f - a;
  const out = ci(f, [b, b + 5], [1, 0]);
  const o = (k < FL.length ? FL[k] : 1) * out;
  const s = 1 + 0.08 * (1 - ci(k, [0, 9], [0, 1], EXPO));
  return (
    <div style={{position: 'absolute', left: x - pad, top: y - pad, width: w + pad * 2, height: h + pad * 2, borderRadius: r, boxSizing: 'border-box', border: `${2.4 / z}px solid rgba(124,157,255,${o})`, boxShadow: `0 0 ${34 / z}px rgba(51,95,255,${0.95 * o}), inset 0 0 ${26 / z}px rgba(51,95,255,${0.4 * o})${dim ? `, 0 0 0 4000px rgba(3,4,8,${0.55 * out * Math.min(1, k / 4)})` : ''}`, transform: `scale(${s})`}}>
      {beam ? <Beam f={f} r={r} w={2.6 / z} speed={9} on={o} /> : null}
    </div>
  );
};
const GAME_TILES = [0, 1, 2, 3];
const CARD = (i: number) => 272 + i * 263.2;

const SW = T.money - 13; // the grid gives way to the game page
const GRID_KEYS: Key[] = [
  [0, 0, 800, 342, 1.125],
  [T.pick - 4, 12, 600, 300, 1.7],
  [T.thirty + 10, 14, 800, 360, 1.18],
  [T.see + 4, 60, 800, 400, 1.3],
  [T.like - 4, 11, 397, 378, 1.9],
  [T.days - 3, 10, 360, 378, 3.1],
  [T.money - 24, 8, 397, 378, 1.9],
];
const GAME_KEYS: Key[] = [
  [SW, 0, 924, 330, 1.38],
  [T.money + 4, 12, 1440, 349, 3.0],
  [T.month - 8, 13, 924, 1030, 1.38],
  [T.wow - 1, 5, 1000, 990, 1.75],
  [T.players - 6, 9, 886, 272, 3.0],
  [T.visits - 4, 8, 1163, 272, 3.0],
  [T.revenue - 4, 8, 1440, 349, 3.0],
  [T.live - 6, 10, 594, 667, 2.3],
  [T.live + 16, 14, 1253, 667, 2.3],
  [T.pass - 7, 11, 540, 3890, 2.2],
  [T.robux - 6, 9, 1440, 4112, 3.4],
  [T.robux + 24, 13, 924, 4280, 1.38],
  [T.where - 7, 11, 924, 2150, 1.38],
  [T.where + 15, 9, 1424, 2060, 2.4],
  [T.when - 6, 10, 924, 2540, 1.4],
  [T.rivals - 6, 10, 924, 2850, 1.38],
  [T.copies - 6, 10, 760, 3200, 1.65],
  [T.copies + 8, 44, 760, 3470, 1.65],
  [T.found - 7, 12, 800, 330, 1.5],
  [T.hit - 5, 9, 502, 440, 2.6],
];
const CAPS: [number, string][] = [
  [T.pick, 'Pick the *last 30 days.*'], [T.see, 'See *every new game* blowing up.'], [T.like, 'Like *this one.*'], [T.days, '*22 days* old.'], [T.money, '*$240k* a month.'], [T.wow, '*Wow.*'],
  [T.players, '*Players.*'], [T.visits, '*Visits.*'], [T.revenue, '*Revenue.*'], [T.live, '*Live.*'], [T.pass, 'Every *game pass.*'], [T.robux, 'Every *Robux spent.*'],
  [T.where, 'Where *the players are.*'], [T.when, 'And *when they play.*'], [T.rivals, 'Its *closest rivals.*'], [T.copies, 'Even *its copies.*'], [T.found, 'Found *a winner?*'], [T.hit, 'Hit *copy.*'], [T.ai, '*Builblox AI* builds your version.'],
];
const AI = ['Studying the game', 'Writing the instruction', 'Building your version'];

const Tour: React.FC<{f: number}> = ({f}) => {
  const a = T.pick - 7;
  const b = T.stop - 9;
  if (f < a || f > b + 8) return null;
  const inP = ci(f, [a, a + 14], [0, 1], EXPO);
  const outP = ci(f, [b, b + 7], [0, 1], IN);
  const open1 = T.pick + 10;
  const pick = T.thirty + 6;
  const fx = pick + 3;
  const swap = ci(f, [fx, fx + 5], [0, 1]);
  const cardClick = SW - 2;
  const copyClick = T.hit + 9;
  const morph = T.ai - 2;
  const ai = ci(f, [morph, morph + 8], [0, 1], EXPO);
  const ready = b - 24;
  const span = (ready - morph - 8) / AI.length;
  const tt = (f - morph - 8) / span;
  const cur = Math.max(0, Math.min(AI.length - 1, Math.floor(tt)));
  const done = ci(f, [ready, ready + 7], [0, 1], EXPO);
  const hitP = 1 + 0.05 * ci(f, [copyClick, copyClick + 4], [0, 1], EXPO) * ci(f, [copyClick + 6, copyClick + 16], [1, 0], EXPO) + 0.035 * ci(f, [T.wow, T.wow + 3], [0, 1], EXPO) * ci(f, [T.wow + 5, T.wow + 16], [1, 0], EXPO);
  const [sx, sy] = shake(f, copyClick, 9, 7);
  const [wx, wy] = shake(f, T.wow, 8, 6);
  const gridOut = ci(f, [SW, SW + 6], [0, 1], IN);
  const gameIn = ci(f, [SW + 1, SW + 11], [1, 0], EXPO);
  const step = Math.max(0, Math.min(11, Math.floor((f - (T.copies + 5)) / 4)));
  const flash = Math.max(ci(f, [fx, fx + 2, fx + 10], [0, 0.5, 0]), ci(f, [T.wow, T.wow + 2, T.wow + 12], [0, 0.35, 0]), ci(f, [copyClick, copyClick + 2, copyClick + 12], [0, 0.5, 0]));
  return (
    <AbsoluteFill style={{transform: `translate(${sx + wx}px, ${sy + wy}px)`}}>
      <AbsoluteFill style={{perspective: 2200}}>
        <MBlur y={(1 - inP) * inP * 120 + outP * (1 - outP) * 160} style={{position: 'absolute', left: VX, top: VY, width: VW, height: BAR + VH, transformOrigin: '50% 40%', transform: `translateY(${(1 - inP) * 1100 + outP * 1200}px) rotateX(${(1 - inP) * 24}deg) scale(${hitP * (1 - ai * 0.05)})`, filter: ai > 0 ? `brightness(${1 - ai * 0.62})` : undefined}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', background: '#000', boxShadow: `0 0 0 1.5px rgba(124,157,255,0.55), 0 0 90px rgba(51,95,255,${0.45 + flash}), 0 60px 120px -40px #000`}}>
            <div style={{height: BAR, background: '#0B0D13', borderBottom: '1.5px solid #1C2030', display: 'flex', alignItems: 'center', padding: '0 20px', gap: 9, position: 'relative', fontFamily: SANS}}>
              {[0, 1, 2].map((i) => <span key={i} style={{width: 13, height: 13, borderRadius: '50%', background: '#262B3A'}} />)}
              <div style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', height: 30, padding: '0 26px', borderRadius: 15, background: '#151821', fontSize: 16, fontWeight: 500, color: C.grey, display: 'flex', alignItems: 'center', gap: 8}}>
                <span style={{width: 8, height: 8, borderRadius: '50%', background: C.green}} />builblox.com · TrackBlox
              </div>
            </div>
            <div style={{position: 'relative', width: VW, height: VH, overflow: 'hidden'}}>
              {/* the grid of tracked games */}
              {f < SW + 8 ? (
                <MBlur x={gridOut * (1 - gridOut) * 160} style={{position: 'absolute', inset: 0, transform: `translateX(${-gridOut * 1900}px)`}}>
                  <Layer f={f} keys={GRID_KEYS}>
                    {(z) => (
                      <>
                        <Img src={staticFile('thumbs/fe/grid.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1600, height: 1000}} />
                        {swap > 0 ? <Img src={staticFile('thumbs/fe/g30.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1600, height: 1000, opacity: swap}} /> : null}
                        {f >= fx && f < fx + 12 ? <div style={{position: 'absolute', left: 248, width: 1352, top: 150 + ci(f, [fx, fx + 12], [0, 850], EXPO), height: 5, background: 'linear-gradient(90deg, rgba(124,157,255,0), #7C9DFF, rgba(124,157,255,0))', boxShadow: GLOW(1)}} /> : null}
                        {f >= open1 - 1 && f < pick + 3 ? (
                          <>
                            <div style={{position: 'absolute', left: 272, top: 114, width: 99, height: 32, borderRadius: 8, boxShadow: '0 0 0 2px #7C9DFF, 0 0 24px rgba(51,95,255,0.9)'}} />
                            <Img src={staticFile('thumbs/fe/dd.jpg')} style={{position: 'absolute', left: 270, top: 148, width: 678, height: 366, borderRadius: 10, opacity: ci(f, [open1, open1 + 3], [0, 1]) * ci(f, [pick + 1, pick + 3], [1, 0]), transformOrigin: '10% 0', transform: `scale(${0.94 + 0.06 * ci(f, [open1, open1 + 5], [0, 1], EXPO)})`, boxShadow: '0 30px 60px #000'}} />
                            {f >= T.thirty ? <div style={{position: 'absolute', left: 277, top: 188, width: 126, height: 30, borderRadius: 7, background: `rgba(51,95,255,${f >= pick ? 0.6 : 0.3})`, boxShadow: '0 0 0 1.5px #7C9DFF, 0 0 18px rgba(51,95,255,0.9)', opacity: ci(f, [pick + 1, pick + 3], [1, 0])}} /> : null}
                          </>
                        ) : null}
                        <Box f={f} a={fx + 3} b={T.see + 2} x={272} y={114} w={190} h={32} z={z} pad={3} />
                        {[0, 1, 2, 3, 4].map((i) => <Box key={'c' + i} f={f} a={T.see + 8 + i * 4} b={T.blow - 2} x={CARD(i) + 9} y={371} w={88} h={16} z={z} pad={3} r={5} beam={false} />)}
                        {[0, 1, 2, 4].map((i, n) => <Box key={'g' + i} f={f} a={T.blow + n * 4} b={T.like - 5} x={CARD(i) + 186} y={468} w={58} h={18} z={z} pad={3} r={5} beam={false} />)}
                        <Box f={f} a={T.like - 2} b={T.days - 3} x={272} y={183} w={250} h={390} z={z} r={10} pad={1} dim />
                        <Box f={f} a={T.days} b={T.money - 24} x={281} y={370} w={88} h={18} z={z} pad={3} r={5} dim />
                        <Box f={f} a={T.money - 22} b={SW + 6} x={272} y={183} w={250} h={390} z={z} r={10} pad={1} dim />
                        <Mouse f={f} a={T.pick - 4} b={T.thirty + 20} size={64 / z} ring={150 / z} path={[[T.pick - 4, 1100, 560], [open1 - 2, 330, 136], [T.thirty, 330, 136], [pick - 2, 348, 208], [T.thirty + 20, 470, 330]]} clicks={[open1, pick]} />
                        <Mouse f={f} a={T.money - 26} b={SW + 6} size={64 / z} ring={150 / z} path={[[T.money - 26, 640, 540], [cardClick - 2, 420, 290], [SW + 6, 424, 296]]} clicks={[cardClick]} />
                      </>
                    )}
                  </Layer>
                </MBlur>
              ) : null}
              {/* the page of one game */}
              {f >= SW ? (
                <MBlur x={gameIn * (1 - gameIn) * 200} style={{position: 'absolute', inset: 0, transform: `translateX(${gameIn * 1900}px)`}}>
                  <Layer f={f} keys={GAME_KEYS}>
                    {(z, cy) => (
                      <>
                        {GAME_TILES.filter((i) => i * 1400 < cy + VH / z + 500 && (i + 1) * 1400 > cy - VH / z - 500).map((i) => (
                          <Img key={i} src={staticFile(`thumbs/fe/p${i}.jpg`)} style={{position: 'absolute', left: 0, top: i * 1400, width: 1600, height: 1400}} />
                        ))}
                        <Box f={f} a={T.money + 10} b={T.month - 9} x={1306} y={314} w={269} h={69} z={z} dim />
                        <Box f={f} a={T.month + 4} b={T.players - 7} x={272} y={818} w={1304} h={422} z={z} r={12} pad={0} />
                        <Box f={f} a={T.players - 1} b={T.visits - 4} x={752} y={237} w={269} h={69} z={z} dim />
                        <Box f={f} a={T.visits - 1} b={T.revenue - 4} x={1029} y={237} w={269} h={69} z={z} dim />
                        <Box f={f} a={T.revenue - 1} b={T.live - 6} x={1306} y={314} w={269} h={69} z={z} dim />
                        <Box f={f} a={T.live - 1} b={T.live + 16} x={272} y={537} w={644} h={260} z={z} r={12} pad={0} dim />
                        <Box f={f} a={T.live + 24} b={T.pass - 8} x={932} y={537} w={644} h={260} z={z} r={12} pad={0} dim />
                        {f >= T.live && f < T.pass - 6 ? (
                          <div style={{position: 'absolute', left: 428, top: 547, height: 22, padding: '0 9px', borderRadius: 11, background: 'rgba(43,213,118,0.16)', border: '1px solid rgba(43,213,118,0.7)', display: 'flex', alignItems: 'center', gap: 5, color: C.green, fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', transform: `scale(${spring(f, T.live, 12)})`, boxShadow: '0 0 16px rgba(43,213,118,0.6)'}}>
                            <span style={{width: 6, height: 6, borderRadius: '50%', background: C.green, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 3))}} />LIVE
                          </div>
                        ) : null}
                        <Box f={f} a={T.pass + 1} b={T.robux - 7} x={289} y={3734} w={245} h={312} z={z} r={12} pad={0} />
                        <Box f={f} a={T.pass + 12} b={T.robux - 7} x={545} y={3734} w={245} h={312} z={z} r={12} pad={0} />
                        <Box f={f} a={T.robux} b={T.robux + 23} x={1330} y={4097} w={232} h={30} z={z} dim />
                        <Box f={f} a={T.robux + 32} b={T.where - 8} x={272} y={4085} w={1304} h={385} z={z} r={12} pad={0} />
                        <Box f={f} a={T.where + 1} b={T.where + 14} x={289} y={1909} w={985} h={491} z={z} r={12} pad={0} />
                        <Box f={f} a={T.where + 20} b={T.when - 7} x={1290} y={1909} w={269} h={300} z={z} r={12} pad={0} dim />
                        <Box f={f} a={T.when} b={T.rivals - 7} x={283} y={2508} w={1282} h={122} z={z} r={10} dim />
                        {[0, 1, 2, 3, 4].map((i) => <Box key={'r' + i} f={f} a={T.rivals + 1 + i * 4} b={T.copies - 7} x={289 + i * 256} y={2742} w={246} h={212} z={z} r={10} pad={0} />)}
                        <Box f={f} a={T.copies + 5} b={T.found - 8} x={289} y={3053 + step * 50} w={1270} h={46} z={z} r={8} pad={2} beam={false} />
                        <Box f={f} a={T.hit - 2} b={T.ai} x={272} y={450} w={460} h={42} z={z} r={10} pad={3} dim />
                        <Mouse f={f} a={T.hit - 8} b={copyClick + 12} size={64 / z} ring={150 / z} path={[[T.hit - 8, 860, 640], [copyClick - 2, 520, 476], [copyClick + 12, 524, 480]]} clicks={[copyClick]} />
                      </>
                    )}
                  </Layer>
                </MBlur>
              ) : null}
              <AbsoluteFill style={{background: `rgba(124,157,255,${flash})`, mixBlendMode: 'screen'}} />
            </div>
          </div>
          <Beam f={f} r={26} w={3} speed={4} len={34} />
          <Beam f={f} r={26} w={3} speed={4} len={34} phase={180} />
        </MBlur>
      </AbsoluteFill>
      {/* captions */}
      <div style={{opacity: 1 - outP}}>
        <Head f={f} end={b} items={CAPS} top={880} size={104} />
      </div>
      {/* Builblox AI builds the copy */}
      {f >= morph ? (
        <Fly f={f} a={morph + 1} b={b + 1} from={[0, 900]} to={[0, 1100]} din={10}>
          <div style={{position: 'absolute', left: 525, top: 130, width: 870, height: 600, borderRadius: 44, ...surf(0.85), boxSizing: 'border-box', padding: 44, fontFamily: SANS, transform: `scale(${1 + 0.03 * Math.sin(done * Math.PI)})`}}>
            <Beam f={f} r={44} w={3} speed={9} />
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
                <div style={{flex: 1}} />
                <Img src={th('g05')} style={{width: 150, height: 84, objectFit: 'cover', borderRadius: 14, boxShadow: '0 0 0 1.5px rgba(124,157,255,0.6)'}} />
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
    </AbsoluteFill>
  );
};

/* ───────── 12. Stop guessing. Spy. Copy. Ship. ───────── */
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
      <LightStage f={f} />
      <Intro f={f} />
      <Search f={f} />
      <Backdrop f={f} />
      <Until f={f} />
      <Meet f={f} />
      <Catalogue f={f} />
      <Tour f={f} />
      <End f={f} />
      <Audio src={staticFile('soundtrack.wav')} />
    </AbsoluteFill>
  );
};
