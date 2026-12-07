import React from 'react';
import {AbsoluteFill, Audio, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {BLUE_BTN, Beam, C, EXPO, Fly, GLOW, IN, INOUT, Ico, Line, MBlur, Mouse, RobloxMark, SANS, ci, shake, spring, surf, typed} from './lib';
import {T, LANG} from './t';

/* The film exists in English and in French: X picks the wording, FE the folder of interface captures. */
const FR = (LANG as string) === 'fr';
function X<V>(en: V, fr: V): V { return FR ? fr : en; }
const FE = FR ? 'thumbs/fe-fr' : 'thumbs/fe';

/* Every figure and every screen of the product tour is the real TrackBlox front-end, captured in the dark theme. */
const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center'};
const th = (id: string) => staticFile(`thumbs/${id}.jpg`);
const label: React.CSSProperties = {fontFamily: SANS, fontSize: 22, fontWeight: 500, letterSpacing: '0.12em', color: C.grey, textTransform: 'uppercase'};
const FL = [0, 1, 0.1, 0.85, 0.25, 1, 0.55, 1, 0.8, 1];
const CLICK = T.make + 15; // the cursor presses the search button
const ERR = CLICK + 2;
const CUT = ERR + 17; // the glitch collapses to black

/* ───────── Stage: black, dot grid, blue aurora rising from the bottom ───────── */
const Backdrop: React.FC<{f: number}> = ({f}) => {
  const rise = ci(f, [T.until - 2, T.today + 14], [0.3, 1], EXPO);
  const hits = [T.every, T.today, T.track, T.over + 40, T.like, T.money + 8, T.wow, T.live, T.robux, T.when, T.copies, T.hit + 9, T.identical, T.spy, T.copy, T.ship, T.voEnd + 6];
  const bump = Math.max(...hits.map((h) => ci(f, [h, h + 4, h + 26], [0, 1, 0])));
  const k = rise * (0.5 + 0.08 * Math.sin(f / 22)) + bump * 0.32;
  return (
    <AbsoluteFill style={{background: '#030406', overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1.5px)', backgroundSize: '36px 36px', backgroundPosition: `0 ${-f * 0.3}px`, opacity: rise}} />
      <div style={{position: 'absolute', inset: -300, backgroundImage: 'repeating-linear-gradient(100deg, #335FFF 10%, #1E3A8A 15%, #5B82FF 20%, #4338CA 25%, #2B55F5 30%)', backgroundSize: '300% 200%', backgroundPosition: `${f * 0.4}% 50%`, filter: 'blur(80px)', opacity: (0.22 + bump * 0.2) * rise, WebkitMaskImage: 'radial-gradient(ellipse 70% 50% at 50% 112%, #000 20%, transparent 75%)', maskImage: 'radial-gradient(ellipse 70% 50% at 50% 112%, #000 20%, transparent 75%)'}} />
      <div style={{position: 'absolute', left: -500, right: -500, bottom: -640 + bump * 60, height: 1150, borderRadius: '50%', background: `radial-gradient(ellipse at center, rgba(70,115,255,${k}) 0%, rgba(51,95,255,${k * 0.55}) 30%, rgba(51,95,255,0) 68%)`}} />
      <div style={{position: 'absolute', left: 300, right: 300, top: -700, height: 900, borderRadius: '50%', background: `radial-gradient(ellipse at center, rgba(51,95,255,${k * 0.3}) 0%, rgba(51,95,255,0) 65%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)'}} />
    </AbsoluteFill>
  );
};

/* Neon Roblox mark spinning on the floor, with a blue light rising out of it. */
const Floor: React.FC<{f: number}> = ({f}) => {
  if (f > CUT) return null;
  const on = ci(f, [0, 16], [0, 1], EXPO) * (f >= ERR ? 0.25 : 1);
  const hit = ci(f, [T.every, T.every + 3, T.every + 22], [0, 1, 0]);
  const k = Math.floor(f / 1) ;
  const fl = k < FL.length ? FL[k] : 1;
  const mark = (blur: number, w: number, o: number) => (
    <svg width={560} height={560} viewBox="0 0 100 100" style={{position: 'absolute', left: 0, top: 0, filter: blur ? `blur(${blur}px)` : undefined, opacity: o, overflow: 'visible'}}>
      <g transform={`rotate(${15 + f * 2.6} 50 50)`}>
        <path d="M10 10h80v80H10Z M39 39v22h22V39Z" fill="rgba(51,95,255,0.10)" stroke="#7C9DFF" strokeWidth={w} strokeLinejoin="round" />
      </g>
    </svg>
  );
  return (
    <AbsoluteFill style={{opacity: on * fl}}>
      <div style={{position: 'absolute', left: 660, top: 860 - hit * 20, width: 600, height: 420, background: `radial-gradient(ellipse at 50% 100%, rgba(91,130,255,${0.55 + hit * 0.4}) 0%, rgba(51,95,255,0.25) 35%, rgba(51,95,255,0) 70%)`, filter: 'blur(20px)', transform: `scaleY(${1.2 + hit * 1.2})`, transformOrigin: '50% 100%'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, height: 560, perspective: 1300}}>
        <div style={{position: 'absolute', left: 680, top: 80, width: 560, height: 560, transform: `rotateX(66deg) scale(${1 + hit * 0.12})`}}>
          {mark(26, 5, 0.9)}
          {mark(7, 2.4, 1)}
          {mark(0, 1.1, 1)}
        </div>
      </div>
      {[0, 1, 2].map((i) => {
        const p = ((f + i * 16) % 48) / 48;
        return <div key={i} style={{position: 'absolute', left: 960 - 380 * (0.5 + p), top: 968 - 60 * (0.5 + p), width: 760 * (0.5 + p), height: 120 * (0.5 + p), borderRadius: '50%', border: '2px solid #7C9DFF', boxShadow: '0 0 24px rgba(51,95,255,0.9)', opacity: (1 - p) * 0.6}} />;
      })}
    </AbsoluteFill>
  );
};

const Head: React.FC<{f: number; items: [number, string][]; top?: number; size?: number; end: number}> = ({f, items, top = 110, size = 108, end}) => (
  <>
    {items.map(([at, text], i) => {
      const out = i < items.length - 1 ? items[i + 1][0] - 5 : end;
      return (
        <Fly key={text + at} f={f} a={at - 1} b={out} from={[0, 0]} to={[-1900, 0]} dout={4}>
          <div style={{...center, top}}>
            <Line text={text} f={f - at} size={size} />
          </div>
        </Fly>
      );
    })}
  </>
);

/* ───────── 1. Roblox gives you … everything: a word drum rolls on the right ───────── */
const ROLL = X(['players', 'visits', 'likes', 'favourites', 'everything'], ['joueurs', 'visites', 'likes', 'favoris', 'tout']);
const SOFT = '0 0 34px rgba(255,255,255,0.4)';
const Intro: React.FC<{f: number}> = ({f}) => {
  const b = T.except - 6;
  if (f > b + 8) return null;
  const open = ci(f, [T.gives - 8, T.gives + 4], [0, 1], INOUT);
  const start = T.every - (ROLL.length - 1) * 4;
  const raw = Math.max(0, Math.min(ROLL.length - 1, (f - start) / 4));
  const pos = Math.floor(raw) + EXPO(raw - Math.floor(raw));
  const land = ci(f, [T.every, T.every + 3, T.every + 14], [0, 1, 0]);
  const lit = f >= T.every ? (f - T.every < FL.length ? FL[f - T.every] : 0.9 + 0.08 * Math.sin(f / 4)) : 0.55;
  const pop = spring(f, 2, 13);
  const out = ci(f, [b, b + 7], [0, 1], IN);
  const k = (1.55 - 0.55 * open) * (1 + f * 0.0012 + land * 0.04);
  return (
    <MBlur x={open * (1 - open) * 70} y={out * (1 - out) * 80} style={{position: 'absolute', inset: 0, opacity: 1 - ci(out, [0.5, 1], [0, 1]), transform: `scale(${k}, ${k * (1 - out * 0.92)})`, transformOrigin: '50% 470px'}}>
      <div style={{...center, top: 398, alignItems: 'center'}}>
        <div style={{transform: `scale(${pop}) rotate(${(1 - Math.min(1, pop)) * -220 + f * 0.6}deg)`, filter: 'drop-shadow(0 0 22px rgba(255,255,255,0.45))', marginRight: 30}}>
          <RobloxMark size={92} color="#fff" />
        </div>
        <div style={{textShadow: SOFT, transform: `scale(${0.7 + 0.3 * ci(f, [3, 11], [0, 1], EXPO)})`, opacity: ci(f, [3, 7], [0, 1]), filter: f < 10 ? `blur(${ci(f, [3, 10], [14, 0])}px)` : undefined}}>
          <Line text="Roblox" f={99} size={108} regular={500} />
        </div>
        <div style={{width: open * 478, height: 144, position: 'relative'}}>
          <div style={{position: 'absolute', left: 30, top: 11, width: 460, textShadow: SOFT}}>
            <Line text={X('gives you', 'te donne')} f={f - (T.gives - 4)} size={108} stagger={4} regular={500} align="flex-start" />
          </div>
        </div>
        <div style={{position: 'relative', width: open * X(590, 410), height: 144, marginLeft: open * 30}}>
          {ROLL.map((w, i) => {
            const d = i - pos;
            if (f < start - 3 || Math.abs(d) > 1.6) return null;
            const near = 1 - Math.min(1, Math.abs(d));
            const last = i === ROLL.length - 1;
            return (
              <div key={w} style={{position: 'absolute', left: 0, top: 0, height: 144, display: 'flex', alignItems: 'center', fontFamily: SANS, fontSize: 108, fontWeight: 600, letterSpacing: '-0.045em', color: C.sky, whiteSpace: 'nowrap', transform: `translateY(${d * 104}px) scale(${0.86 + near * 0.14})`, transformOrigin: '0 50%', opacity: (0.12 + near * 0.88) * ci(f, [start - 3, start], [0, 1]), filter: near < 0.95 ? `blur(${(1 - near) * 7}px)` : undefined, textShadow: GLOW((last ? lit : 0.55) * near)}}>
                {w}
              </div>
            );
          })}
        </div>
      </div>
    </MBlur>
  );
};

/* ───────── 2. …except the two questions that matter. Ask, click: the whole screen glitches red. ───────── */
const Q1 = X('Which game is going viral right now?', 'Quel jeu devient viral en ce moment ?');
const Q2 = X('How much does it really make?', 'Combien rapporte-t-il vraiment ?');
const Search: React.FC<{f: number}> = ({f}) => {
  const a = T.except - 6;
  if (f < a || f > CUT) return null;
  const bad = f >= ERR;
  const k = f - ERR;
  const grow = ci(f, [a, a + 12], [0, 1], EXPO);
  const second = f >= T.and + 2;
  const sel = ci(f, [T.and - 3, T.and - 1, T.and + 1, T.and + 2], [0, 1, 1, 0]);
  const txt = second ? typed(Q2, f, T.how - 1, (T.make + 7 - T.how) / Q2.length) : typed(Q1, f, T.which - 2, (T.now + 7 - T.which) / Q1.length);
  const press = ci(f, [CLICK - 2, CLICK, CLICK + 4], [0, 1, 0]);
  const rgb = bad ? '255,45,70' : '124,157,255';
  const W = 1320 * (0.12 + 0.88 * grow);
  const amp = bad ? ci(k, [0, 2, 9, 14], [0.5, 1, 1, 0.3]) : 0;
  const die = ci(k, [12, 17], [0, 1], IN);
  const bar = (
    <div style={{position: 'absolute', left: 960 - W / 2, top: 400, width: W, height: 140, borderRadius: 46, opacity: Math.min(1, grow * 3), transform: `scale(${1 - press * 0.012})`}}>
      <div style={{position: 'absolute', left: 80, right: 80, top: 150, height: 120, borderRadius: '50%', background: `rgba(${bad ? '255,45,70' : '51,95,255'},0.45)`, filter: 'blur(50px)'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 46, overflow: 'hidden', background: bad ? 'linear-gradient(90deg,#1A050B,#2A0914)' : 'linear-gradient(90deg,#0A0C12,#12151E)', boxShadow: `inset 0 0 0 1.5px rgba(${rgb},${bad ? 0.9 : 0.28}), 0 0 90px -10px rgba(${bad ? '255,45,70' : '51,95,255'},0.75)`}}>
        <div style={{position: 'absolute', left: -60, top: -30, width: 420, height: 200, background: `linear-gradient(90deg, rgba(${rgb},0.3), rgba(${rgb},0))`, filter: 'blur(40px)'}} />
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 240, left: ((f * 30) % (W + 700)) - 350, background: 'linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,0.08), rgba(255,255,255,0))'}} />
      </div>
      <Beam f={f} r={46} w={3} speed={8} color={bad ? '255,120,135' : '190,205,255'} len={40} />
      {grow > 0.7 ? (
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 20px 0 44px', fontFamily: SANS, opacity: ci(grow, [0.7, 1], [0, 1])}}>
          <div style={{position: 'relative', fontSize: 54, fontWeight: 500, letterSpacing: '-0.035em', color: bad ? '#FF8A96' : '#fff', whiteSpace: 'pre', textShadow: SOFT}}>
            {sel > 0 ? <span style={{position: 'absolute', inset: '-6px -10px', borderRadius: 10, background: `rgba(51,95,255,${0.55 * sel})`}} /> : null}
            <span style={{position: 'relative'}}>{txt || <span style={{color: 'rgba(255,255,255,0.3)', textShadow: 'none'}}>{X('Ask Roblox…', 'Demande à Roblox…')}</span>}</span>
            {!bad ? <span style={{position: 'relative', display: 'inline-block', width: 4, height: 56, background: C.sky, marginLeft: 6, verticalAlign: 'middle', opacity: Math.floor(f / 6) % 2 ? 1 : 0.2, boxShadow: GLOW(0.4)}} /> : null}
          </div>
          <div style={{flex: 1}} />
          <div style={{width: 104, height: 104, borderRadius: 32, background: bad ? 'linear-gradient(180deg,#FF5A6E,#D81E3A)' : 'linear-gradient(180deg,#C9D6FF,#8FA9FF)', boxShadow: `0 0 ${46 + press * 70}px rgba(${bad ? '255,45,70' : '124,157,255'},0.95), inset 0 2px 0 rgba(255,255,255,0.6)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - press * 0.16})`}}>
            {bad ? (
              <svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            ) : (
              <svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round"><circle cx={11} cy={11} r={6.5} /><path d="m20 20-4-4" /></svg>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
  if (!bad) {
    return (
      <AbsoluteFill style={{transform: `scale(${1 + (f - a) * 0.0006})`}}>
        {bar}
        <Mouse f={f} a={T.how - 6} b={ERR} path={[[T.how - 6, 1500, 1060], [CLICK - 4, 1560, 478], [ERR, 1566, 484]]} clicks={[CLICK]} />
      </AbsoluteFill>
    );
  }
  /* error: the picture tears into bands, splits into red and cyan, then collapses like a dying screen */
  const N = 16;
  const t = Math.floor(f / 2);
  const [sx, sy] = shake(f, ERR, 40, 16);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px) scale(${1 + die * 0.4}, ${1 - die * 0.985})`, transformOrigin: '50% 470px', filter: `brightness(${1 + die * 2})`}}>
      <AbsoluteFill style={{background: `rgba(255,20,50,${(0.16 + 0.2 * random(`rf${f}`)) * amp})`}} />
      {[['rgba(255,0,60,0.9)', -1], ['rgba(0,220,255,0.7)', 1]].map(([c, d]) => (
        <AbsoluteFill key={c as string} style={{transform: `translateX(${(d as number) * (14 + 40 * random(`ch${t}`)) * amp}px)`, mixBlendMode: 'screen', opacity: 0.8, filter: `drop-shadow(0 0 0 ${c})`}}>
          <div style={{position: 'absolute', inset: 0, opacity: 0.55}}>{bar}</div>
        </AbsoluteFill>
      ))}
      {Array.from({length: N}, (_, i) => {
        const dx = random(`sl${i}-${t}`) > 0.45 ? (random(`sx${i}-${t}`) - 0.5) * 520 * amp : 0;
        return (
          <AbsoluteFill key={i} style={{clipPath: `inset(${(i / N) * 100}% 0 ${100 - ((i + 1) / N) * 100}% 0)`, transform: `translateX(${dx}px) skewX(${dx * 0.02}deg)`}}>
            {bar}
          </AbsoluteFill>
        );
      })}
      {Array.from({length: 14}, (_, i) => {
        const y = random(`by${i}-${t}`) * 1080;
        const h = 3 + random(`bh${i}-${t}`) * (i < 4 ? 90 : 14);
        const x = random(`bx${i}-${t}`) * 900 - 200;
        return <div key={i} style={{position: 'absolute', left: x, width: 600 + random(`bw${i}-${t}`) * 1500, top: y, height: h, background: i % 3 === 0 ? `rgba(255,255,255,${0.5 * amp})` : `rgba(255,35,65,${(0.35 + 0.5 * random(`bo${i}-${t}`)) * amp})`, boxShadow: `0 0 30px rgba(255,35,65,${0.8 * amp})`, mixBlendMode: 'screen'}} />;
      })}
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0 2px, rgba(0,0,0,0) 2px 5px)', opacity: amp}} />
      <AbsoluteFill style={{boxShadow: `inset 0 0 ${340 * amp}px rgba(255,30,60,${0.75 * amp})`}} />
    </AbsoluteFill>
  );
};

/* ───────── 3. until today ───────── */
const Until: React.FC<{f: number}> = ({f}) => (
  <Fly f={f} a={T.until - 3} b={T.meet - 7} from={[0, 700]} to={[0, -900]} din={8} dout={5}>
    <div style={{...center, top: 400, transform: `scale(${1 + (f - T.until) * 0.003})`}}>
      <Line text={X('Until *today.*', "Jusqu'à *aujourd'hui.*")} f={f - T.until} size={X(236, 168)} stagger={4} regular={500} />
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
          <Line text={X('Meet', 'Voici')} f={f - T.meet} size={76} />
        </div>
        <div style={{...center, top: 420}}>
          <Lockup f={f} at={T.track - 4} />
        </div>
        <div style={{...center, top: 680, opacity: ci(f, [by - 2, by + 2], [0, 1])}}>
          <div style={{height: 76, padding: '0 34px', borderRadius: 38, ...surf(1), position: 'relative', display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontSize: 34, fontWeight: 500, color: C.grey, letterSpacing: '-0.02em', transform: `scale(${pill})`}}>
            <Beam f={f} r={38} w={2.5} speed={8} />
            {X('by', 'par')} <Img src={staticFile('builblox-logo-dark.png')} style={{height: 30}} />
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
const MiniCard: React.FC<{id: string; name: string; rev: string; play: string; w?: number; on?: number}> = ({id, name, rev: rev0, play, w = 430, on = 0.5}) => { const rev = FR ? rev0.replace('/mo', '/mois') : rev0; return (
  <div style={{width: w, borderRadius: 26, padding: 14, boxSizing: 'border-box', ...surf(on), fontFamily: SANS}}>
    <Img src={th(id)} style={{width: '100%', height: (w - 28) * 0.5625, objectFit: 'cover', borderRadius: 16, display: 'block'}} />
    <div style={{display: 'flex', alignItems: 'flex-end', padding: '14px 8px 6px', gap: 10}}>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: w * 0.066, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{name}</div>
        <div style={{fontSize: w * 0.048, color: C.grey, marginTop: 2, display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={{width: 10, height: 10, borderRadius: '50%', background: C.green}} />
          {play} {X('playing', 'joueurs')}
        </div>
      </div>
      <div style={{fontSize: w * 0.07, fontWeight: 600, letterSpacing: '-0.03em', color: C.sky, whiteSpace: 'nowrap', textShadow: GLOW(0.5)}}>{rev}</div>
    </div>
  </div>
); };
const Catalogue: React.FC<{f: number}> = ({f}) => {
  const a = T.over - 6;
  const b = T.pick - 8;
  if (f < a || f > b + 12) return null;
  const inP = ci(f, [a, a + 18], [0, 1], EXPO);
  const e = ci(f, [b - 2, b + 10], [0, 1], IN);
  const scroll = (f - a) * 6 + inP * 500;
  const ROW = 196;
  const LAST = T.over + 14 + 5 * 5; // the last digit settles
  const lit = ci(f, [LAST, LAST + 5], [0, 1]);
  const k = f - LAST;
  const glow = k < 0 ? 0.2 : k < FL.length ? FL[k] : 0.85 + 0.08 * Math.sin(f / 5);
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
        <div style={{...center, top: 196, alignItems: 'flex-end', gap: 14, transform: `scale(${1 + 0.06 * Math.sin(lit * Math.PI) + (f - a) * 0.0004})`}}>
          {'400,000'.split('').map((ch, n) => {
            if (ch === ',') return <div key={n} style={{fontFamily: SANS, fontSize: 200, fontWeight: 600, color: lit > 0.5 ? C.sky : C.grey, lineHeight: 0.6, margin: '0 -6px', textShadow: GLOW(glow)}}>,</div>;
            const di = n > 3 ? n - 1 : n;
            const settle = T.over + 14 + di * 5;
            const t = ci(f, [T.over - 2, settle], [0, 1], EXPO);
            const val = Number(ch) + (1 - t) * (14 + di * 6);
            const d0 = Math.floor(val) % 10;
            const fr = val - Math.floor(val);
            const hit = ci(f, [settle, settle + 2, settle + 9], [0, 1, 0]);
            const H = 236;
            const cell = (d: number, y: number) => <div style={{position: 'absolute', left: 0, right: 0, top: y, height: H, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{d}</div>;
            return (
              <div key={n} style={{position: 'relative', width: 172, height: H, borderRadius: 26, overflow: 'hidden', background: 'linear-gradient(180deg, #171B27 0%, #0E1119 49.6%, #06070B 50.4%, #0B0D14 100%)', boxShadow: `inset 0 0 0 2px rgba(124,157,255,${0.3 + 0.7 * Math.max(hit, lit * glow)}), 0 0 ${50 * Math.max(hit, lit * glow)}px rgba(51,95,255,0.9), 0 30px 50px -20px #000`, transform: `translateY(${-hit * 14}px) scale(${1 + hit * 0.07})`, fontFamily: SANS, fontSize: 212, fontWeight: 600, letterSpacing: '-0.04em', color: f >= settle ? (lit > 0.5 ? C.sky : C.ink) : C.grey, fontVariantNumeric: 'tabular-nums', textShadow: f >= settle ? GLOW(0.4 + glow * lit) : undefined}}>
                <div style={{position: 'absolute', inset: 0, filter: t < 0.93 ? `blur(${(1 - t) * 9}px)` : undefined, transform: 'scaleY(1.02)'}}>
                  {cell(d0, fr * H)}
                  {cell((d0 + 1) % 10, (fr - 1) * H)}
                </div>
                <div style={{position: 'absolute', left: 0, right: 0, top: H / 2 - 2, height: 4, background: '#020305', boxShadow: '0 1px 0 rgba(255,255,255,0.08)'}} />
                <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: H / 2, background: 'linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0))'}} />
              </div>
            );
          })}
          <div style={{fontFamily: SANS, fontSize: 210, fontWeight: 600, color: C.sky, lineHeight: 1.05, textShadow: GLOW(glow), opacity: lit, transform: `scale(${spring(f, LAST, 12)})`, marginLeft: 4}}>+</div>
        </div>
        <div style={{...center, top: 566}}>
          <Line text={X('Roblox games,', 'jeux Roblox,')} f={f - (T.games - 14)} size={110} />
        </div>
        <div style={{...center, top: 704}}>
          <Line text={X('*tracked non-stop.*', '*suivis non-stop.*')} f={f - T.tracked} size={110} />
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
  [T.money + 2, 12, 924, 1030, 1.38],
  [T.money + 34, 13, 1380, 870, 2.7],
  [T.wow - 1, 5, 1330, 900, 2.2],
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
  [T.copies + 6, 20, 760, 3400, 1.65],
  [T.found - 7, 12, 800, 330, 1.5],
  [T.hit - 5, 9, 502, 440, 2.6],
];
const CAPS: [number, string][] = FR ? [
  [T.pick, 'Choisis *les 30 derniers jours.*'], [T.see, 'Chaque *nouveau jeu* qui explose.'], [T.like, 'Comme *celui-là.*'], [T.days, '*22 jours* seulement.'], [T.money, '*240 000 $* par mois.'], [T.wow, '*Wow.*'],
  [T.players, '*Joueurs.*'], [T.visits, '*Visites.*'], [T.revenue, '*Revenus.*'], [T.live, '*En direct.*'], [T.pass, 'Chaque *game pass.*'], [T.robux, 'Chaque *Robux dépensé.*'],
  [T.where, 'Où *sont les joueurs.*'], [T.when, 'Et *quand ils jouent.*'], [T.rivals, 'Ses *rivaux les plus proches.*'], [T.copies, 'Même *ses copies.*'], [T.found, 'Tu tiens *un gagnant ?*'], [T.hit, 'Clique sur *copier.*'], [T.ai, "*L'IA Builblox* construit ta version."], [T.identical, 'Un *clone complet.*'],
] : [
  [T.pick, 'Pick the *last 30 days.*'], [T.see, 'See *every new game* blowing up.'], [T.like, 'Like *this one.*'], [T.days, '*22 days* old.'], [T.money, '*$240k* a month.'], [T.wow, '*Wow.*'],
  [T.players, '*Players.*'], [T.visits, '*Visits.*'], [T.revenue, '*Revenue.*'], [T.live, '*Live.*'], [T.pass, 'Every *game pass.*'], [T.robux, 'Every *Robux spent.*'],
  [T.where, 'Where *the players are.*'], [T.when, 'And *when they play.*'], [T.rivals, 'Its *closest rivals.*'], [T.copies, 'Even *its copies.*'], [T.found, 'Found *a winner?*'], [T.hit, 'Hit *copy.*'], [T.ai, '*Builblox AI* builds your version.'], [T.identical, 'A *complete clone.*'],
];
const AI = X(['Studying the game', 'Writing the instruction', 'Building your version'], ['Analyse du jeu', 'Rédaction des instructions', 'Construction de ta version']);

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
  const [sx0, sy0] = shake(f, copyClick, 9, 7);
  const [ix, iy] = shake(f, T.identical + 4, 16, 8);
  const sx = sx0 + ix, sy = sy0 + iy;
  const [wx, wy] = shake(f, T.wow, 8, 6);
  const gridOut = ci(f, [SW, SW + 6], [0, 1], IN);
  const gameIn = ci(f, [SW + 1, SW + 11], [1, 0], EXPO);
  const step = Math.max(0, Math.min(11, Math.floor((f - (T.copies + 5)) / 2)));
  const flash = Math.max(ci(f, [fx, fx + 2, fx + 10], [0, 0.5, 0]), ci(f, [T.wow, T.wow + 2, T.wow + 12], [0, 0.35, 0]), ci(f, [copyClick, copyClick + 2, copyClick + 12], [0, 0.5, 0]));
  return (
    <AbsoluteFill style={{transform: `translate(${sx + wx}px, ${sy + wy}px)`}}>
      <AbsoluteFill style={{perspective: 2200}}>
        <MBlur y={(1 - inP) * inP * 120 + outP * (1 - outP) * 160} style={{position: 'absolute', left: VX, top: VY, width: VW, height: BAR + VH, transformOrigin: '50% 40%', transform: `translateY(${(1 - inP) * 1100 + outP * 1200}px) rotateX(${(1 - inP) * 24}deg) scale(${hitP * (1 - ai * 0.05)})`, filter: ai > 0 ? `brightness(${1 - ai * 0.8}) blur(${ai * 6}px)` : undefined}}>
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
                        <Img src={staticFile(`${FE}/grid.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: 1600, height: 1000}} />
                        {swap > 0 ? <Img src={staticFile(`${FE}/g30.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: 1600, height: 1000, opacity: swap}} /> : null}
                        {f >= fx && f < fx + 12 ? <div style={{position: 'absolute', left: 248, width: 1352, top: 150 + ci(f, [fx, fx + 12], [0, 850], EXPO), height: 5, background: 'linear-gradient(90deg, rgba(124,157,255,0), #7C9DFF, rgba(124,157,255,0))', boxShadow: GLOW(1)}} /> : null}
                        {f >= open1 - 1 && f < pick + 3 ? (
                          <>
                            <div style={{position: 'absolute', left: 272, top: 114, width: 99, height: 32, borderRadius: 8, boxShadow: '0 0 0 2px #7C9DFF, 0 0 24px rgba(51,95,255,0.9)'}} />
                            <Img src={staticFile(`${FE}/dd.jpg`)} style={{position: 'absolute', left: 270, top: 148, width: 678, height: 366, borderRadius: 10, opacity: ci(f, [open1, open1 + 3], [0, 1]) * ci(f, [pick + 1, pick + 3], [1, 0]), transformOrigin: '10% 0', transform: `scale(${0.94 + 0.06 * ci(f, [open1, open1 + 5], [0, 1], EXPO)})`, boxShadow: '0 30px 60px #000'}} />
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
                          <Img key={i} src={staticFile(`${FE}/p${i}.jpg`)} style={{position: 'absolute', left: 0, top: i * 1400, width: 1600, height: 1400}} />
                        ))}
                        <Box f={f} a={T.money + 10} b={T.money + 32} x={272} y={818} w={1304} h={422} z={z} r={12} pad={0} />
                        <Box f={f} a={T.money + 40} b={T.players - 7} x={1290} y={826} w={278} h={30} z={z} dim />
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
      <AbsoluteFill style={{background: `rgba(3,4,6,${ai * 0.84})`}} />
      {/* captions */}
      <div style={{opacity: 1 - outP}}>
        <Head f={f} end={b} items={CAPS} top={880} size={104} />
      </div>
      {/* Builblox AI builds the copy: original on the left, your version (real gameplay) on the right */}
      {f >= morph ? (() => {
        const rev = T.ai + 18;
        const build = ci(f, [morph + 6, rev], [0, 1]);
        const shown = f >= rev;
        const match = Math.round(100 * ci(f, [rev, T.identical], [0, 1], EXPO));
        const st = T.identical;
        const slam = ci(f, [st - 1, st + 5], [0, 1], EXPO);
        const seg = Math.floor((f - rev) / 31);
        const cutFlash = shown ? ci((f - rev) % 31, [0, 1, 6], [0.7, 0.5, 0]) : 0;
        const card = (x: number, top: number, w: number, bh: number, from: number, tag: string, sub: string, hot: boolean, body: React.ReactNode) => (
          <Fly f={f} a={morph + (hot ? 4 : 1)} b={b + 1} from={[from, 0]} to={[from, 0]} din={10} dout={6}>
            <div style={{position: 'absolute', left: x, top, width: w, borderRadius: 34, ...surf(hot ? 0.9 : 0.25), boxSizing: 'border-box', padding: 16, fontFamily: SANS, transform: `rotate(${hot ? 1.5 : -1.2}deg) translateY(${Math.sin(f / 13 + (hot ? 2 : 0)) * 5}px)`}}>
              {hot ? <Beam f={f} r={34} w={3} speed={9} /> : null}
              <div style={{position: 'relative', width: w - 32, height: bh, borderRadius: 22, overflow: 'hidden', background: '#07090E'}}>{body}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 6px 6px', whiteSpace: 'nowrap'}}>
                <div style={{height: 44, padding: '0 16px', borderRadius: 22, background: hot ? BLUE_BTN : C.wash, color: '#fff', fontSize: 20, fontWeight: 700, letterSpacing: '0.1em', display: 'flex', alignItems: 'center', boxShadow: hot ? '0 0 30px rgba(51,95,255,0.8)' : undefined}}>{tag}</div>
                <div style={{fontSize: hot ? 24 : 30, fontWeight: 500, letterSpacing: '-0.03em', color: C.ink}}>{sub}</div>
              </div>
            </div>
          </Fly>
        );
        return (
          <>
            {card(130, 190, 820, 443, -1500, 'ORIGINAL', 'Snipe For Animals', false, <Img src={th('s01')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />)}
            {card(1290, 44, 436, 718, 1500, X('YOUR VERSION', 'TA VERSION'), X('by Builblox AI', "par l'IA Builblox"), true, (
              <>
                {shown ? <Img src={staticFile(`thumbs/play2/${String(Math.max(1, Math.min(124, f - rev + 1))).padStart(3, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.2 - 0.2 * ci((f - rev) % 31, [0, 7], [0, 1], EXPO)})`}} /> : (
                  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26}}>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 44px)', gap: 9}}>
                      {Array.from({length: 48}, (_, i) => {
                        const on = build * 48 > ((i * 29) % 48);
                        return <div key={i} style={{width: 44, height: 44, borderRadius: 10, background: on ? BLUE_BTN : C.wash, boxShadow: on ? '0 0 16px rgba(51,95,255,0.9)' : undefined, transform: `scale(${on ? 1 : 0.7})`}} />;
                      })}
                    </div>
                    <div style={{fontSize: 30, fontWeight: 500, color: C.grey, letterSpacing: '-0.02em'}}>{`${X('Building…', 'Construction…')} ${Math.round(build * 100)} %`}</div>
                  </div>
                )}
                {shown ? <AbsoluteFill style={{background: `rgba(160,185,255,${cutFlash})`}} /> : null}
                {shown ? (
                  <div style={{position: 'absolute', left: 14, top: 14, height: 40, padding: '0 14px', borderRadius: 20, background: 'rgba(5,8,16,0.8)', color: '#fff', fontSize: 19, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8}}>
                    <span style={{width: 9, height: 9, borderRadius: '50%', background: C.green, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 3))}} />
                    {X(['Aim', 'Catch', 'Hatch', 'Farm'], ['Viser', 'Attraper', 'Éclore', 'Ferme'])[Math.max(0, Math.min(3, seg))]} · {X('tested', 'testé')}
                  </div>
                ) : null}
              </>
            ))}
            {/* match meter between the two */}
            {shown ? (
              <div style={{position: 'absolute', left: 1120 - 92, top: 300, width: 184, height: 184, borderRadius: '50%', background: '#080A10', boxShadow: `0 0 0 2px #7C9DFF, 0 0 70px rgba(51,95,255,0.95)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, transform: `scale(${spring(f, rev, 12) * (1 + 0.12 * Math.sin(slam * Math.PI))})`, zIndex: 5}}>
                <svg width={184} height={184} viewBox="0 0 184 184" style={{position: 'absolute', inset: 0, transform: 'rotate(-90deg)'}}><circle cx={92} cy={92} r={82} fill="none" stroke={match >= 100 ? C.green : C.sky} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${(match / 100) * 515} 515`} /></svg>
                <div style={{fontSize: 60, fontWeight: 600, letterSpacing: '-0.05em', color: match >= 100 ? C.green : C.ink, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{match}%</div>
                <div style={{fontSize: 18, fontWeight: 600, letterSpacing: '0.14em', color: C.grey, marginTop: 4}}>{X('MATCH', 'PAREIL')}</div>
              </div>
            ) : null}
            {/* the stamp */}
            {f >= st - 1 ? (
              <div style={{position: 'absolute', left: 60, width: 1200, top: 668, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, zIndex: 6}}>
                <div style={{padding: '8px 44px 12px', borderRadius: 30, border: '6px solid #7C9DFF', background: 'rgba(8,12,30,0.86)', fontFamily: SANS, fontSize: 112, fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', textShadow: GLOW(1.1), boxShadow: `${GLOW(1.2)}, inset 0 0 40px rgba(51,95,255,0.5)`, transform: `rotate(-5deg) scale(${3 - 2 * slam})`, opacity: Math.min(1, slam * 3), lineHeight: 1}}>{X('IDENTICAL', 'IDENTIQUE')}</div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                {X(['Full clone', 'Same gameplay'], ['Clone complet', 'Même gameplay']).map((c, i) => {
                  const at = st + 6 + i * 4;
                  if (f < at) return null;
                  return (
                    <div key={c} style={{height: 64, padding: '0 26px 0 18px', borderRadius: 32, background: 'rgba(43,213,118,0.16)', border: '2px solid rgba(43,213,118,0.8)', color: C.green, fontFamily: SANS, fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${spring(f, at, 12)}) rotate(${i ? 3 : -2}deg)`, boxShadow: '0 0 40px rgba(43,213,118,0.5)'}}>
                      <Ico name="check" size={36} color={C.green} stroke={3.4} />{c}
                    </div>
                  );
                })}
                </div>
              </div>
            ) : null}
          </>
        );
      })() : null}
    </AbsoluteFill>
  );
};

/* ───────── 12. Stop guessing. Spy. Copy. Ship. ───────── */
/* ───────── 12. Stop guessing. Spy. Copy. Ship. ───────── */
const End: React.FC<{f: number}> = ({f}) => {
  if (f < T.stop - 6) return null;
  const out = T.voEnd + 2;
  const W: [number, string][] = [[T.spy, X('Spy.', 'Espionne.')], [T.copy, X('Copy.', 'Copie.')], [T.ship, X('Ship.', 'Lance.')]];
  const WS = X(210, 156);
  const lock = T.voEnd + 8;
  const btn = spring(f, lock + 14, 16);
  return (
    <AbsoluteFill>
      <Fly f={f} a={T.stop - 2} b={T.spy - 8} from={[0, 700]} to={[-2100, 0]} din={9}>
        <div style={{...center, top: 420, transform: `scale(${1 + (f - T.stop) * 0.0015})`}}>
          <Line text={X('Stop *guessing.*', 'Arrête de *deviner.*')} f={f - T.stop} size={X(196, 176)} stagger={4} />
        </div>
      </Fly>
      {f >= T.spy - 3 ? (
        <Fly f={f} a={T.spy - 3} b={out} from={[0, 0]} to={[0, -1000]} dout={7}>
          <div style={{...center, top: 330, gap: 70, transform: `scale(${1 + (f - T.spy) * 0.0006})`}}>
            {W.map(([at, w]) => {
              if (f < at - 1) return <div key={w} style={{fontFamily: SANS, fontSize: WS, fontWeight: 600, letterSpacing: '-0.055em', opacity: 0}}>{w}</div>;
              const p = spring(f, at - 1, 12);
              const hot = ci(f, [at, at + 3, at + 16, at + 26], [0, 1, 1, 0.35]);
              return <div key={w} style={{fontFamily: SANS, fontSize: WS, fontWeight: 600, letterSpacing: '-0.055em', lineHeight: 1.1, color: hot > 0.5 ? C.sky : C.ink, textShadow: GLOW(hot), transform: `scale(${0.6 + p * 0.4})`}}>{w}</div>;
            })}
          </div>
          <div style={{...center, top: 640}}>
            <Line text={X('your next *viral game.*', 'ton prochain *jeu viral.*')} f={f - T.ship - 12} size={104} />
          </div>
        </Fly>
      ) : null}
      {f >= lock - 12 ? (
        <AbsoluteFill style={{transform: `scale(${1 + (f - lock) * 0.0004})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 64, height: 200, opacity: ci(f, [lock - 2, lock + 8], [0, 1]), WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent)', maskImage: 'linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent)', perspective: 1200}}>
            <div style={{display: 'flex', gap: 22, width: 'max-content', transform: `translateX(${1900 * (1 - ci(f, [lock - 2, lock + 16], [0, 1], EXPO)) - (((f - lock) * 9) % (36 * 362))}px) rotateX(8deg)`}}>
              {Array.from({length: 72}, (_, i) => (
                <div key={i} style={{position: 'relative', width: 340, height: 191, borderRadius: 18, overflow: 'hidden', flexShrink: 0, boxShadow: `0 0 0 1.5px rgba(124,157,255,${0.35 + 0.4 * Math.max(0, Math.sin(f / 7 + i * 1.7))}), 0 0 ${30 * Math.max(0, Math.sin(f / 7 + i * 1.7))}px rgba(51,95,255,0.8)`, transform: `translateY(${Math.sin(f / 11 + i) * 6}px)`}}>
                  <Img src={th(WALL[i % 36])} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                </div>
              ))}
            </div>
          </div>
          <Fly f={f} a={lock - 2} from={[0, 700]} din={11}>
            <div style={{...center, top: 360}}>
              <Lockup f={f} at={lock + 4} size={168} />
            </div>
            <div style={{...center, top: 610, alignItems: 'center', gap: 16, fontFamily: SANS, fontSize: 44, fontWeight: 400, color: C.grey, letterSpacing: '-0.03em', opacity: ci(f, [lock + 16, lock + 22], [0, 1])}}>
              {X('Live now on', 'Disponible sur')} <Img src={staticFile('builblox-logo-dark.png')} style={{height: 40, marginLeft: 6}} />
            </div>
            <div style={{...center, top: 730, opacity: ci(f, [lock + 14, lock + 17], [0, 1])}}>
              <div style={{height: 96, padding: '0 52px', borderRadius: 48, background: BLUE_BTN, color: '#fff', fontFamily: SANS, fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', boxShadow: `0 0 ${60 + 20 * Math.sin(f / 6)}px rgba(51,95,255,0.9), inset 0 2px 0 rgba(255,255,255,0.4)`, transform: `scale(${btn * (1 - 0.08 * ci(f, [lock + 44, lock + 46, lock + 51], [0, 1, 0]))})`}}>builblox.com</div>
            </div>
          </Fly>
          <Mouse f={f} a={lock + 24} b={lock + 200} path={[[lock + 24, 1500, 1040], [lock + 43, 1010, 790], [lock + 200, 1016, 796]]} clicks={[lock + 46]} />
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
      <Floor f={f} />
      <Intro f={f} />
      <Search f={f} />
      <Until f={f} />
      <Meet f={f} />
      <Catalogue f={f} />
      <Tour f={f} />
      <End f={f} />
      <Audio src={staticFile('soundtrack.wav')} />
    </AbsoluteFill>
  );
};
