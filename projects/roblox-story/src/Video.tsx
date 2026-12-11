import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {Beam, C, EXPO, IN, INOUT, Fly, Line, Mouse, RobloxMark, SANS, ci, shake, spring, typed, Ico} from './lib';
import {T, W, LANG, CLIP, DURATION} from './t';

/* "What if you stopped playing?": a storytelling film. Hours played → games that earn → one sentence in Builblox →
   four games built with it → every device → the choice. French and English: X picks the wording. */
const FR = (LANG as string) === 'fr';
function X<V>(en: V, fr: V): V { return FR ? fr : en; }
/* cue words are indexed on the French lines; the English lines put some of them elsewhere */
const EN_IDX: Record<string, Record<number, number>> = {v3: {4: 2}, v4: {2: 4}, p2: {7: 8}, p3: {12: 11}, v5: {3: 5, 5: 8, 9: 11}, v7: {12: 11}, v13: {2: 3}};
const at = (k: string, i0: number) => { const i = (LANG as string) === 'fr' ? i0 : EN_IDX[k]?.[i0] ?? i0; return W[k][Math.min(i, W[k].length - 1)]; };
const RED = '#FF3B4E', GOLD = '#FFB020';
const MONO = 'ui-monospace, "DejaVu Sans Mono", Menlo, monospace';
const Cube: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => <Img src={staticFile('builblox-cube.png')} style={{width: size, height: size, objectFit: 'contain', ...style}} />;
const nb = (n: number) => Math.round(n).toLocaleString('en-US').replace(/,/g, ' ');

/* ───────── backdrop: black sky, slow blue clouds (they swell with `k`) ───────── */
const Backdrop: React.FC<{f: number; k: number}> = ({f, k}) => {
  const blob = (x: number, y: number, w: number, h: number, c: string, rot: number, sp: number, ph: number): React.CSSProperties => ({
    position: 'absolute', left: x - w / 2 + Math.sin(f / sp + ph) * 90, top: y - h / 2 + Math.cos(f / (sp * 1.3) + ph) * 60, width: w, height: h,
    background: `radial-gradient(closest-side, ${c}, transparent)`, transform: `rotate(${rot + Math.sin(f / (sp * 2) + ph) * 8}deg) scale(${0.9 + 0.25 * k})`, mixBlendMode: 'screen',
  });
  return (
    <AbsoluteFill style={{background: '#020308', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.3 + 0.7 * k}}>
        <div style={blob(140, 1010, 1500, 760, 'rgba(38,78,255,0.95)', -28, 46, 0)} />
        <div style={blob(1830, 60, 1500, 700, 'rgba(46,92,255,0.9)', -30, 52, 2)} />
        <div style={blob(1700, 1060, 1100, 520, 'rgba(22,34,150,0.9)', 24, 60, 4)} />
        <div style={blob(60, 40, 1000, 460, 'rgba(18,28,130,0.85)', 22, 64, 1)} />
        <div style={blob(330, 1120, 760, 300, 'rgba(96,190,255,0.75)', -30, 38, 3)} />
        <div style={blob(1660, -40, 720, 280, 'rgba(110,170,255,0.7)', -32, 42, 5)} />
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 62% 58% at 50% 50%, rgba(2,3,8,0.9) 30%, rgba(2,3,8,0) 100%)'}} />
      <AbsoluteFill style={{opacity: 0.5, backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1.4px)', backgroundSize: '34px 34px'}} />
    </AbsoluteFill>
  );
};
const Head: React.FC<{f: number; a: number; b: number; text: string; size?: number; top?: number; accent?: string}> = ({f, a, b, text, size = 84, top = 96, accent}) => {
  if (f < a || f > b) return null;
  const out = ci(f, [b - 6, b], [0, 1], IN);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top, display: 'flex', justifyContent: 'center', opacity: 1 - out, transform: `translateY(${-out * 50}px)`}}>
      <Line text={text} f={f - a} size={size} stagger={2} regular={500} accent={accent} />
    </div>
  );
};

/* a tilted clock with real thickness: the hands race while the hours add up */
const Clock: React.FC<{f: number; prog: number}> = ({f, prog}) => {
  const R = 190, D = 2 * R;
  const speed = Math.max(0, 1 - prog) ** 0.6;
  const min = 360 * 22 * (1 - (1 - prog) ** 2.2), hr = 360 * 3 * (1 - (1 - prog) ** 2.2);
  const hand = (deg: number, len: number, w: number, c: string) => <div style={{position: 'absolute', left: R - w / 2, top: R - len, width: w, height: len, borderRadius: w, background: c, transformOrigin: `50% ${len}px`, transform: `rotate(${deg}deg)`, boxShadow: `0 0 18px ${c}`}} />;
  return (
    <div style={{width: D, height: D, perspective: 1300, flexShrink: 0}}>
      <div style={{position: 'relative', width: D, height: D, transformStyle: 'preserve-3d', transform: `rotateY(${-30 + Math.sin(f / 16) * 7}deg) rotateX(${14 + Math.cos(f / 19) * 4}deg)`}}>
        {Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', inset: 0, borderRadius: '50%', background: i === 13 ? 'radial-gradient(circle at 35% 30%, #1B2550, #070A16 70%)' : `rgb(${20 + i * 4},${34 + i * 6},${120 + i * 9})`, transform: `translateZ(${(i - 13) * 4}px)`, boxShadow: i === 0 ? '0 60px 90px -20px #000' : undefined}} />)}
        <svg width={D} height={D} style={{position: 'absolute', inset: 0, transform: 'rotate(-90deg) translateZ(2px)'}}>
          <circle cx={R} cy={R} r={R - 12} fill="none" stroke="#1D2748" strokeWidth={14} />
          <circle cx={R} cy={R} r={R - 12} fill="none" stroke="#7C9DFF" strokeWidth={14} strokeLinecap="round" strokeDasharray={2 * Math.PI * (R - 12)} strokeDashoffset={2 * Math.PI * (R - 12) * (1 - prog)} style={{filter: 'drop-shadow(0 0 14px rgba(124,157,255,1))'}} />
        </svg>
        {Array.from({length: 12}, (_, i) => <div key={i} style={{position: 'absolute', left: R - (i % 3 ? 2.5 : 5), top: 34, width: i % 3 ? 5 : 10, height: i % 3 ? 16 : 28, borderRadius: 5, background: i % 3 ? '#5E6C9A' : '#fff', transformOrigin: `50% ${R - 34}px`, transform: `rotate(${i * 30}deg)`}} />)}
        <div style={{position: 'absolute', inset: 30, borderRadius: '50%', background: `conic-gradient(from ${min - 70}deg, rgba(124,157,255,0) 0deg, rgba(124,157,255,${0.55 * speed}) 70deg, rgba(124,157,255,0) 70deg)`}} />
        {hand(hr, 92, 14, '#fff')}
        {hand(min, 138, 9, '#8FB0FF')}
        <div style={{position: 'absolute', left: R - 16, top: R - 16, width: 32, height: 32, borderRadius: '50%', background: '#fff', boxShadow: '0 0 20px #7C9DFF'}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(125deg, rgba(255,255,255,0.22), rgba(255,255,255,0) 42%)', transform: 'translateZ(6px)'}} />
      </div>
    </div>
  );
};
/* one rolling digit of the hours counter */
const Digit: React.FC<{v: number; lead?: boolean; snap?: boolean; gap?: boolean; moving: boolean}> = ({v, lead, snap, gap, moving}) => {
  const H = 250, pos = v % 10;
  const roll = lead || snap ? Math.floor(pos) + ci(pos % 1, [0.8, 1], [0, 1]) : pos;
  if (lead && v < 0.999) return <div style={{width: 0}} />;
  return (
    <div style={{height: H, width: 168, overflow: 'hidden', marginRight: gap === undefined ? 0 : 0, marginLeft: gap ? 26 : 0, filter: moving && !lead && !snap ? 'blur(2.5px)' : undefined}}>
      <div style={{transform: `translateY(${-roll * H}px)`}}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, i) => <div key={i} style={{height: H, lineHeight: `${H}px`, textAlign: 'center', fontSize: 290, fontWeight: 700, letterSpacing: '-0.06em', color: '#fff', fontVariantNumeric: 'tabular-nums'}}>{n}</div>)}
      </div>
    </div>
  );
};

/* ───────── 1 · the hours you played; the counter flips into a game of your own ───────── */
const FLIP = at('v2', 6) - 4;
const WALL0 = at('v3', 4) - 6;
const G24 = [30, 22, 26, 25, 40, 44, 52, 50, 66, 62, 70, 84, 80, 92, 88, 100];
const G14 = [8, 10, 9, 14, 20, 26, 40, 46, 60, 58, 72, 86, 94, 100];
const spark = (v: number[], w: number, h: number) => v.map((y, i) => `${i ? 'L' : 'M'}${((i / (v.length - 1)) * w).toFixed(0)} ${(h - (y / 100) * h).toFixed(0)}`).join(' ');
const Hours: React.FC<{f: number}> = ({f}) => {
  const b = WALL0 + 4;
  const hours = 2000 * ci(f, [6, T.v1e + 6], [0, 1], (t) => 1 - (1 - t) ** 3);
  const p = ci(f, [FLIP, FLIP + 14], [0, 1], INOUT);
  const inP = spring(f, 2, 16);
  const pulse = 1 + 0.03 * ci(f, [T.v1e + 6, T.v1e + 9, T.v1e + 16], [0, 1, 0]);
  return (
    <>
      {Array.from({length: 10}, (_, i) => {
        const side = i % 2 ? 1 : -1, row = Math.floor(i / 2);
        const q = spring(f, 3 + i * 2, 16);
        const x = 960 + side * (660 + (row % 2) * 170) - 150, y = 250 + row * 150 + Math.sin(f / 22 + i) * 14;
        return <Img key={i} src={staticFile(`thumbs/w/c${i}.jpg`)} style={{position: 'absolute', left: x + side * (1 - q) * 500, top: y, width: 300, height: 169, borderRadius: 18, objectFit: 'cover', opacity: 0.42 * q * (1 - p * 0.6), transform: `rotate(${side * (4 + row)}deg) scale(${0.9 + 0.04 * Math.sin(f / 30 + i)})`, filter: 'blur(1.5px) saturate(1.1)', border: '1px solid rgba(255,255,255,0.14)'}} />;
      })}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 46% 50% at 50% 54%, rgba(2,3,8,0.94) 40%, rgba(2,3,8,0) 100%)'}} />
      <Head f={f} a={2} b={T.v2 - 2} text={X('You play Roblox *every single day.*', 'Tu joues à Roblox *tous les jours.*')} />
      <Head f={f} a={T.v2} b={FLIP + 2} text={X('What if, with *all that time…*', 'Et si, avec *tout ce temps…*')} />
      <Head f={f} a={FLIP + 4} b={b} text={X('…you had built *your own game?*', '…tu avais créé *ton propre jeu ?*')} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, height: 520, display: 'flex', justifyContent: 'center', alignItems: 'center', perspective: 1600}}>
        <div style={{position: 'relative', width: 980, height: 440, transform: `rotateX(${p * 180}deg) scale(${(0.8 + 0.2 * inP) * pulse})`, opacity: Math.min(1, inP * 1.5)}}>
          {p < 0.5 ? (
            <div style={{position: 'absolute', inset: '-30px -170px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 70, fontFamily: SANS}}>
              <Clock f={f} prog={hours / 2000} />
              <div>
                <div style={{display: 'flex', alignItems: 'flex-end', height: 250, filter: 'drop-shadow(0 0 40px rgba(51,95,255,0.9))'}}>
                  {[3, 2, 1, 0].map((d) => <Digit key={d} v={hours / 10 ** d} lead={d === 3} snap={d === 2} gap={d === 2} moving={hours < 1999.5} />)}
                  <span style={{fontSize: 150, fontWeight: 700, color: C.sky, marginLeft: 18, lineHeight: '210px'}}>h</span>
                </div>
                <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 16, fontSize: 46, fontWeight: 500, color: '#B9C4DA', letterSpacing: '-0.02em'}}><RobloxMark size={46} color="#fff" />{X('played on Roblox', 'de jeu sur Roblox')}</div>
              </div>
            </div>
          ) : (
            <div style={{position: 'absolute', inset: '-40px -60px', transform: 'rotateX(180deg)', borderRadius: 36, background: '#0A0C11', border: '2px solid rgba(124,157,255,0.7)', boxShadow: `0 0 ${90 + 30 * Math.sin(f / 5)}px rgba(51,95,255,0.75), 0 50px 100px -40px #000`, display: 'flex', gap: 34, padding: 28, boxSizing: 'border-box', fontFamily: SANS}}>
              <Beam f={f} r={36} w={3} speed={8} />
              {(() => {
                const k = f - FLIP - 8;
                const grow = ci(k, [0, 70], [0, 1], (t) => 1 - (1 - t) ** 2);
                const GW2 = 500;
                return (
                  <>
                    <div style={{position: 'relative', width: 500, height: 464, borderRadius: 24, overflow: 'hidden', flexShrink: 0}}>
                      <Img src={staticFile('thumbs/g3.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + k * 0.001})`}} />
                      <div style={{position: 'absolute', left: 18, bottom: 18, height: 60, padding: '0 22px', borderRadius: 30, background: 'rgba(10,12,17,0.85)', display: 'flex', alignItems: 'center', gap: 12, fontSize: 32, fontWeight: 600, color: '#fff', fontVariantNumeric: 'tabular-nums'}}>
                        <span style={{width: 14, height: 14, borderRadius: '50%', background: C.green, boxShadow: `0 0 12px ${C.green}`}} />{nb(48210 * grow)}
                      </div>
                      <div style={{position: 'absolute', right: 18, top: 18, height: 50, padding: '0 18px', borderRadius: 25, background: 'rgba(43,213,118,0.9)', color: '#04130A', fontSize: 28, fontWeight: 700, display: 'flex', alignItems: 'center', transform: `scale(${spring(f, FLIP + 22, 10)})`}}>+{Math.round(670 * grow)} %</div>
                    </div>
                    <div style={{flex: 1, minWidth: 0}}>
                      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                        <span style={{fontSize: 76, fontWeight: 700, letterSpacing: '-0.05em', color: '#fff', lineHeight: 1}}>{X('Your game', 'Ton jeu')}</span>
                        <span style={{height: 38, padding: '0 14px', borderRadius: 19, border: '1px solid #3A4156', color: '#8A93A8', fontSize: 20, display: 'flex', alignItems: 'center', marginTop: 10}}>{X('example', 'exemple')}</span>
                      </div>
                      <div style={{marginTop: 8, fontSize: 30, color: '#8A93A8', display: 'flex', alignItems: 'center', gap: 10}}>{X('made by you', 'créé par toi')}<Ico name="check" size={26} color="#5B82FF" stroke={3} /><span style={{marginLeft: 12}}>{X('created 22 d ago', 'créé il y a 22 j')}</span></div>
                      <svg width={GW2} height={84} style={{marginTop: 22, overflow: 'visible'}}><clipPath id="c24"><rect x={0} y={-10} width={GW2 * grow} height={110} /></clipPath><path clipPath="url(#c24)" d={spark(G24, GW2, 80)} fill="none" stroke={C.green} strokeWidth={5} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 10px ${C.green})`}} /></svg>
                      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#8A93A8'}}><span>24 h</span><span style={{color: C.green, fontWeight: 600}}>{X('players', 'joueurs')} ↗</span></div>
                      <div style={{height: 1.5, background: '#232838', margin: '14px 0'}} />
                      <svg width={GW2} height={84} style={{overflow: 'visible'}}><clipPath id="c14"><rect x={0} y={-10} width={GW2 * grow} height={110} /></clipPath><path clipPath="url(#c14)" d={spark(G14, GW2, 80)} fill="none" stroke={GOLD} strokeWidth={5} strokeLinejoin="round" style={{filter: 'drop-shadow(0 0 10px rgba(255,176,32,0.9))'}} /></svg>
                      <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 2}}>
                        <span style={{fontSize: 26, color: '#8A93A8'}}>14 j</span><div style={{flex: 1}} />
                        <span style={{fontSize: 64, fontWeight: 700, letterSpacing: '-0.04em', color: GOLD, fontVariantNumeric: 'tabular-nums', textShadow: '0 0 30px rgba(255,176,32,0.6)'}}>${(10.4 * grow).toFixed(1).replace('.', FR ? ',' : '.')} k</span>
                        <span style={{fontSize: 28, color: '#8A93A8'}}>{X('/month', '/mois')}</span>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

/* ───────── 2 ·          )}
        </div>
      </div>
    </>
  );
};

/* ───────── 2 · while you play, others cash in: a tilted wall of real games and their monthly revenue ───────── */
const GAMES: [string, string][] = [['Adopt Me!', '$2 M'], ['Steal An Egg', '$719,5 k'], ['Blox Fruits', '$606,8 k'], ['Pet Simulator 99', '$338,7 k'], ['Brookhaven RP', '$579,1 k'], ['Snipe For Animals', '$231,3 k'], ['99 Nights in the Forest', '$202,4 k'], ['RIVALS', '$175,6 k'], ['Fish It!', '$115,9 k'], ['Anime Crusaders X', '$118,1 k']];
const money = (s: string) => (FR ? s : s.replace(',', '.'));
const Wall: React.FC<{f: number}> = ({f}) => {
  const a = WALL0;
  const zoom = ci(f, [T.v4 - 10, T.v4 + 2], [0, 1], IN);
  return (
    <>
      <Head f={f} a={a + 2} b={T.v4 - 4} text={X('While you play, *others cash in.*', 'Pendant que tu joues, *d’autres encaissent.*')} accent={GOLD} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, height: 700, perspective: 1700, opacity: 1 - zoom}}>
        <div style={{position: 'absolute', left: 83, top: 0, width: 1754, transform: `rotateX(${24 - 6 * ci(f, [a, T.v4], [0, 1])}deg) rotateZ(-3deg) translateY(${-ci(f, [a, T.v4], [0, 40])}px) scale(${1 + zoom * 0.5})`, transformOrigin: '50% 60%', display: 'flex', flexWrap: 'wrap', gap: 26}}>
          {GAMES.map(([name, rev], i) => {
            const q = spring(f, a + 4 + i * 2, 14);
            const chipAt = a + 16 + i * 3;
            const hot = i === 5 ? ci(f, [T.v4 - 16, T.v4 - 8], [0, 1]) : 0;
            return (
              <div key={name} style={{position: 'relative', width: 330, borderRadius: 22, background: 'linear-gradient(180deg, #11141C, #0A0C11)', border: `1.5px solid ${hot > 0 ? 'rgba(255,176,32,0.9)' : '#232838'}`, boxShadow: hot > 0 ? `0 0 ${60 * hot}px rgba(255,176,32,0.7)` : '0 30px 60px -30px #000', padding: 12, boxSizing: 'border-box', fontFamily: SANS, transform: `translateY(${(1 - q) * 400}px) scale(${1 + hot * 0.08})`, opacity: Math.min(1, q * 2)}}>
                <Img src={staticFile(`thumbs/w/c${i}.jpg`)} style={{width: '100%', height: 172, objectFit: 'cover', borderRadius: 14, display: 'block'}} />
                <div style={{marginTop: 10, fontSize: 23, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{name}</div>
                <div style={{marginTop: 4, height: 54, display: 'flex', alignItems: 'baseline', gap: 8, transform: `scale(${spring(f, chipAt, 9)})`, transformOrigin: '0 50%'}}>
                  <span style={{fontSize: 42, fontWeight: 700, letterSpacing: '-0.04em', color: GOLD, textShadow: '0 0 24px rgba(255,176,32,0.6)'}}>{money(rev)}</span>
                  <span style={{fontSize: 22, color: '#8A93A8'}}>{X('/month', '/mois')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: SANS, fontSize: 22, color: '#7C869C', opacity: ci(f, [a + 20, a + 30], [0, 1]) * (1 - zoom)}}>{X('Estimated monthly revenue · source: TrackBlox', 'Revenus mensuels estimés · source : TrackBlox')}</div>
    </>
  );
};

/* ───────── 3 · that one: 22 days old, its estimated monthly revenue ───────── */
const CURVE = [[0, 20.8], [0.11, 18], [0.22, 32], [0.33, 95], [0.44, 118], [0.555, 150], [0.665, 200], [0.775, 331], [0.885, 300], [1, 231]];
const Snipe: React.FC<{f: number}> = ({f}) => {
  const a = T.v4 - 2;
  const p = spring(f, a, 14);
  const dAt = at('v4', 2), mAt = at('v4', 8);
  const cnt = 231.3 * ci(f, [mAt, mAt + 34], [0, 1], (t) => 1 - (1 - t) ** 3);
  const GW = 760, GH = 230;
  const draw = ci(f, [mAt, mAt + 40], [0, 1], INOUT);
  const pts = CURVE.map(([x, v]) => [x * GW, GH - (v / 340) * GH]);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(0)} ${y.toFixed(0)}`).join(' ');
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 210, width: 860, perspective: 1600}}>
        <div style={{position: 'relative', borderRadius: 34, overflow: 'hidden', border: '2px solid rgba(255,176,32,0.8)', boxShadow: `0 0 ${80 + 20 * Math.sin(f / 6)}px rgba(255,176,32,0.45), 0 60px 120px -50px #000`, transform: `rotateY(${18 - 10 * p + Math.sin(f / 30) * 2}deg) rotateX(${4 - 2 * p}deg) scale(${0.6 + 0.4 * p + (f - a) * 0.0004})`, opacity: Math.min(1, p * 2)}}>
          <Img src={staticFile('thumbs/snipe.jpg')} style={{width: 860, height: 484, objectFit: 'cover', display: 'block'}} />
          <Beam f={f} r={34} w={3} speed={7} color="255,190,80" />
        </div>
        <div style={{marginTop: 34, fontFamily: SANS, opacity: ci(f, [a + 6, a + 14], [0, 1])}}>
          <div style={{fontSize: 66, fontWeight: 700, letterSpacing: '-0.04em', color: '#fff'}}>Snipe For Animals</div>
          <div style={{fontSize: 30, color: '#8A93A8', marginTop: 2}}>Marde Studios · Roblox</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1040, top: 200, width: 780, fontFamily: SANS}}>
        {f >= dAt ? (
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, height: 76, padding: '0 30px', borderRadius: 38, background: 'rgba(51,95,255,0.18)', border: '1.5px solid rgba(124,157,255,0.7)', color: '#E3EAFF', fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', transform: `scale(${spring(f, dAt, 11)})`, transformOrigin: '0 50%', boxShadow: '0 0 40px rgba(51,95,255,0.45)'}}>
            <span style={{width: 14, height: 14, borderRadius: '50%', background: C.green, boxShadow: `0 0 14px ${C.green}`}} />{X('Released 22 days ago', 'Sorti il y a 22 jours')}
          </div>
        ) : null}
        {f >= mAt - 2 ? (
          <div style={{marginTop: 30, transform: `translateY(${(1 - spring(f, mAt - 2, 12)) * 60}px)`, opacity: ci(f, [mAt - 2, mAt + 4], [0, 1])}}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
              <span style={{fontSize: 190, fontWeight: 700, letterSpacing: '-0.06em', lineHeight: 1, color: GOLD, fontVariantNumeric: 'tabular-nums', textShadow: '0 0 70px rgba(255,176,32,0.65)'}}>${cnt.toFixed(1).replace('.', FR ? ',' : '.')}<span style={{fontSize: 110, marginLeft: 12}}>k</span></span>
            </div>
            <div style={{fontSize: 46, fontWeight: 500, color: '#D5DBEA', marginTop: -4}}>{X('per month', 'par mois')} <span style={{fontSize: 26, color: '#7C869C'}}>· {X('TrackBlox estimate', 'estimation TrackBlox')}</span></div>
            <svg width={GW} height={GH + 20} style={{marginTop: 34, overflow: 'visible'}}>
              <defs><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(255,176,32,0.4)" /><stop offset="1" stopColor="rgba(255,176,32,0)" /></linearGradient>
                <clipPath id="gc"><rect x={0} y={-20} width={GW * draw} height={GH + 40} /></clipPath></defs>
              {[0, 0.5, 1].map((g) => <line key={g} x1={0} x2={GW} y1={GH * g} y2={GH * g} stroke="#232838" strokeWidth={1.5} />)}
              <g clipPath="url(#gc)"><path d={`${d} L${GW} ${GH} L0 ${GH} Z`} fill="url(#gf)" /><path d={d} fill="none" stroke={GOLD} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" style={{filter: 'drop-shadow(0 0 12px rgba(255,176,32,0.9))'}} /></g>
            </svg>
          </div>
        ) : null}
      </div>
    </>
  );
};

/* ───────── 3b · how it pays: Game Passes, play time, and what the top 1,000 creators earned ───────── */
const PASSES: [string, number, string][] = [['X2 GROWTH SPEED!', 467, 'Steal An Egg'], ['X2 MONEY!', 299, 'Steal An Egg'], ['Fruit Notifier', 2700, 'Blox Fruits'], ['Dark Blade', 1200, 'Blox Fruits'], ['2x Money', 450, 'Blox Fruits'], ['2x Mastery', 450, 'Blox Fruits'], ['2x Boss Drops', 350, 'Blox Fruits']];
const Robux: React.FC<{size: number; color?: string}> = ({size, color = GOLD}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 1.6 21 6.8v10.4l-9 5.2-9-5.2V6.8Z" fill="none" stroke={color} strokeWidth={2.4} /><rect x="8.6" y="8.6" width="6.8" height="6.8" fill={color} /></svg>
);
const PassCard: React.FC<{i: number; w: number; style?: React.CSSProperties}> = ({i, w, style}) => (
  <div style={{width: w, borderRadius: w * 0.08, background: '#fff', overflow: 'hidden', boxShadow: '0 30px 70px -24px #000, 0 0 50px rgba(255,176,32,0.35)', fontFamily: SANS, ...style}}>
    <div style={{width: w, height: w, backgroundImage: `url(${staticFile(`thumbs/gp/p${i}.png`)})`, backgroundSize: `${w}px auto`, backgroundPosition: '0 0', backgroundColor: '#EEF1F6'}} />
    <div style={{padding: `${w * 0.05}px ${w * 0.07}px ${w * 0.07}px`}}>
      <div style={{fontSize: w * 0.092, fontWeight: 600, color: '#0B0D12', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{PASSES[i][0]}</div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: w * 0.03}}>
        <span style={{fontSize: w * 0.065, color: '#6B7385'}}>{PASSES[i][2]}</span>
        <span style={{display: 'flex', alignItems: 'center', gap: w * 0.025, height: w * 0.15, padding: `0 ${w * 0.05}px`, borderRadius: w * 0.075, background: '#FFF3DC', color: '#E58A00', fontSize: w * 0.095, fontWeight: 700}}><Robux size={w * 0.1} color="#E58A00" />{nb(PASSES[i][1])}</span>
      </div>
    </div>
  </div>
);
const HUES = [222, 262, 198, 328, 24, 150, 46, 284];
const Pay: React.FC<{f: number}> = ({f}) => {
  const a = T.p1 - 4;
  const pass = at('p1', 3) - 3, buy = T.p2 - 2, play = at('p2', 7) - 3, top = T.p3 - 4, mil = at('p3', 12) - 2, poss = T.p4 - 3;
  const panelsOut = ci(f, [top - 6, top], [0, 1], IN);
  const sales = Math.max(0, Math.floor((f - buy - 6) / 4));
  const robux = Math.min(sales, 60) * 299;
  const hrs = ci(f, [play + 4, top - 8], [0, 1]);
  const million = 1000000 * ci(f, [mil, mil + 22], [0, 1], (t) => 1 - (1 - t) ** 4);
  const [sx, sy] = shake(f, mil + 22, 16, 9);
  const panel = (on: boolean, x: number, dir: number, at0: number, node: React.ReactNode) => {
    if (f < at0) return null;
    const q = spring(f, at0, 13);
    return (
      <div style={{position: 'absolute', left: x, top: 300, width: 830, height: 640, perspective: 1800}}>
        <div style={{width: '100%', height: '100%', borderRadius: 40, background: 'linear-gradient(180deg, #11141C, #090B10)', border: `2px solid ${on ? 'rgba(255,176,32,0.85)' : 'rgba(124,157,255,0.4)'}`, boxShadow: on ? '0 0 80px rgba(255,176,32,0.4), 0 50px 100px -40px #000' : '0 50px 100px -40px #000', boxSizing: 'border-box', padding: 40, fontFamily: SANS, overflow: 'hidden', transform: `translateX(${dir * ((1 - q) * 900 + panelsOut * 1300)}px) rotateY(${dir * (-8 + 4 * q) + Math.sin(f / 20 + x) * 1.5}deg) scale(${0.85 + 0.15 * q})`, opacity: Math.min(1, q * 2)}}>{node}</div>
      </div>
    );
  };
  return (
    <>
      <Head f={f} a={a + 2} b={buy} text={X('How? *It’s simple.*', 'Comment ? *C’est simple.*')} size={110} top={110} />
      <Head f={f} a={buy + 2} b={play} text={X('The more they *buy,* the more you *earn.*', 'Plus ils *achètent,* plus tu *encaisses.*')} top={90} accent={GOLD} />
      <Head f={f} a={play + 2} b={top - 2} text={X('The more they *play,* the more Roblox *pays you.*', 'Plus ils *jouent,* plus Roblox *te paie.*')} top={90} accent={GOLD} />
      {/* the Game Pass itself, first alone in the middle, then filed in the left panel */}
      {f >= pass && f < buy + 10 ? (
        <AbsoluteFill style={{opacity: 1 - ci(f, [buy, buy + 8], [0, 1]), transform: `scale(${1 + ci(f, [buy, buy + 8], [0, 0.25], IN)})`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: SANS, fontSize: 44, fontWeight: 600, color: GOLD, letterSpacing: '0.12em', opacity: ci(f, [pass, pass + 8], [0, 1])}}>GAME PASS</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 400, height: 460, perspective: 1700}}>
            {PASSES.map((_, i) => {
              const q = spring(f, pass + i * 2, 13);
              const o = i - 3;
              return <PassCard key={i} i={i} w={236} style={{position: 'absolute', left: 960 + o * 258 - 118, top: 20 + Math.abs(o) * 14 + Math.sin(f / 10 + i) * 8, transform: `translateY(${(1 - q) * 700}px) rotateY(${o * -9}deg) rotateZ(${o * 1.5}deg) scale(${0.6 + 0.4 * q})`, opacity: Math.min(1, q * 2)}} />;
            })}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: SANS, fontSize: 22, color: '#7C869C', opacity: ci(f, [pass + 10, pass + 18], [0, 1])}}>{X('Real Game Passes · Steal An Egg and Blox Fruits · captured on TrackBlox', 'Vrais Game Pass · Steal An Egg et Blox Fruits · captures TrackBlox')}</div>
        </AbsoluteFill>
      ) : null}
      {panel(f < play, 110, -1, buy + 2, (
        <>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 36, fontWeight: 700, letterSpacing: '0.1em', color: GOLD}}><Robux size={44} />GAME PASS</div>
          <PassCard i={1} w={250} style={{position: 'absolute', right: 40, top: 40, transform: `rotate(${4 + Math.sin(f / 12) * 2}deg) scale(${1 + 0.04 * (sales % 2)})`}} />
          <div style={{marginTop: 60, fontSize: 34, color: '#8A93A8'}}>{X('Sales', 'Ventes')}</div>
          <div style={{fontSize: 96, fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>{Math.min(sales, 60)}</div>
          <div style={{marginTop: 30, fontSize: 34, color: '#8A93A8'}}>{X('You earn', 'Tu encaisses')}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 132, fontWeight: 700, letterSpacing: '-0.05em', color: GOLD, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums', textShadow: '0 0 50px rgba(255,176,32,0.6)', transform: `scale(${1 + 0.03 * (sales % 2)})`, transformOrigin: '0 50%'}}><Robux size={104} />{nb(robux)}</div>
          {Array.from({length: 7}, (_, i) => {
            const n = sales - i;
            if (n < 1 || n > 60) return null;
            const t0 = buy + 6 + n * 4, q = ci(f, [t0, t0 + 22], [0, 1]);
            return <div key={n} style={{position: 'absolute', right: 330 + ((n * 67) % 150), top: 540 - q * 430, height: 58, padding: '0 22px', borderRadius: 29, background: 'rgba(255,176,32,0.18)', border: '1.5px solid rgba(255,176,32,0.8)', color: GOLD, fontSize: 32, fontWeight: 700, display: 'flex', alignItems: 'center', opacity: 1 - q * q, transform: `scale(${0.7 + 0.5 * ci(f, [t0, t0 + 5], [0, 1], EXPO)})`}}>+299</div>;
          })}
        </>
      ))}
      {panel(true, 980, 1, play, (
        <>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 36, fontWeight: 700, letterSpacing: '0.1em', color: C.sky}}><Ico name="play" size={40} color={C.sky} />{X('PLAY TIME', 'TEMPS DE JEU')}</div>
          <svg width={330} height={330} style={{position: 'absolute', right: 44, top: 150, transform: 'rotate(-90deg)'}}>
            <circle cx={165} cy={165} r={140} fill="none" stroke="#1B2030" strokeWidth={26} />
            <circle cx={165} cy={165} r={140} fill="none" stroke="#5B82FF" strokeWidth={26} strokeLinecap="round" strokeDasharray={880} strokeDashoffset={880 * (1 - hrs)} style={{filter: 'drop-shadow(0 0 16px rgba(51,95,255,0.9))'}} />
          </svg>
          <div style={{position: 'absolute', right: 44, top: 150, width: 330, height: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff'}}>
            <div style={{fontSize: 76, fontWeight: 700, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums'}}>{nb(hrs * 9400)}</div><div style={{fontSize: 28, color: '#8A93A8'}}>{X('hours played', 'heures jouées')}</div>
          </div>
          <div style={{marginTop: 60, fontSize: 34, color: '#8A93A8'}}>{X('Players', 'Joueurs')}</div>
          <div style={{fontSize: 96, fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>{nb(hrs * 3120)}</div>
          <div style={{marginTop: 110, fontSize: 34, color: '#8A93A8'}}>{X('Roblox pays you', 'Roblox te paie')}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 132, fontWeight: 700, letterSpacing: '-0.05em', color: GOLD, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums', textShadow: '0 0 50px rgba(255,176,32,0.6)'}}><Robux size={104} />{nb(hrs * 18650)}</div>
        </>
      ))}
      {/* the top 1,000 creators: a thousand dots, then the figure */}
      {f >= top && f < poss + 4 ? (
        <AbsoluteFill style={{opacity: 1 - ci(f, [poss - 4, poss + 2], [0, 1]), transform: `translate(${sx}px, ${sy}px) scale(${1 + ci(f, [poss - 4, poss + 2], [0, 0.5], IN)})`}}>
          {(() => {
            const COLS = 6, RH = 124, rows = Math.ceil(1000 / COLS);
            const sc = ci(f, [top + 4, mil + 6], [0, rows - 5.4], (t) => t * t * (3 - 2 * t));
            const r0 = Math.floor(sc);
            const dim = ci(f, [mil - 2, mil + 10], [0, 1]);
            return (
              <div style={{position: 'absolute', left: 90, top: 210, width: 1740, height: 700, overflow: 'hidden', perspective: 1600, opacity: 1 - 0.72 * dim, filter: dim > 0 ? `blur(${dim * 5}px)` : undefined, WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)'}}>
                <div style={{transform: 'rotateX(16deg)', transformOrigin: '50% 50%'}}>
                  {Array.from({length: 8}, (_, k) => r0 + k - 1).filter((r) => r >= 0 && r < rows).map((r) => Array.from({length: COLS}, (_, c) => {
                    const n = r * COLS + c + 1;
                    if (n > 1000) return null;
                    const hue = HUES[(n * 7) % HUES.length];
                    const inq = r < 6 ? spring(f, top + 2 + r * 2 + c, 10) : 1;
                    return (
                      <div key={n} style={{position: 'absolute', left: c * 290, top: (r - sc) * RH + 40, width: 270, height: 104, borderRadius: 52, background: 'linear-gradient(180deg, #141824, #0B0E15)', border: '1.5px solid rgba(255,176,32,0.45)', display: 'flex', alignItems: 'center', gap: 16, padding: '0 14px', boxSizing: 'border-box', fontFamily: SANS, transform: `scale(${inq})`, boxShadow: '0 16px 30px -16px #000'}}>
                        <div style={{position: 'relative', width: 76, height: 76, borderRadius: '50%', background: `linear-gradient(160deg, hsl(${hue},85%,62%), hsl(${hue + 30},80%,38%))`, overflow: 'hidden', flexShrink: 0}}>
                          <div style={{position: 'absolute', left: 25, top: 13, width: 26, height: 26, borderRadius: 7, background: 'rgba(255,255,255,0.95)'}} />
                          <div style={{position: 'absolute', left: 14, top: 44, width: 48, height: 44, borderRadius: '12px 12px 0 0', background: 'rgba(255,255,255,0.95)'}} />
                        </div>
                        <div>
                          <div style={{fontSize: 21, color: '#8A93A8'}}>{X('Creator', 'Créateur')}</div>
                          <div style={{fontSize: 38, fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>#{n}</div>
                        </div>
                        <div style={{flex: 1}} /><span style={{fontSize: 30, fontWeight: 700, color: GOLD, marginRight: 8}}>$</span>
                      </div>
                    );
                  }))}
                </div>
              </div>
            );
          })()}
          <div style={{position: 'absolute', left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center'}}>
            <div style={{height: 78, padding: '0 34px', borderRadius: 39, background: 'rgba(10,12,17,0.9)', border: '1.5px solid rgba(255,176,32,0.8)', color: '#FFE2A6', fontFamily: SANS, fontSize: 38, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 14, transform: `scale(${spring(f, top + 2, 12)})`}}><RobloxMark size={36} color="#FFE2A6" />{X('2025 · Top 1,000 Roblox creators', '2025 · Top 1 000 créateurs Roblox')}</div>
          </div>
          {f >= mil ? (
            <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: SANS}}>
              <div style={{display: 'inline-block', padding: '0 60px', background: 'radial-gradient(closest-side, rgba(2,3,8,0.95) 60%, rgba(2,3,8,0))', fontSize: 280, fontWeight: 700, letterSpacing: '-0.06em', lineHeight: 1, color: GOLD, fontVariantNumeric: 'tabular-nums', textShadow: '0 0 90px rgba(255,176,32,0.8)', transform: `scale(${0.7 + 0.3 * spring(f, mil, 12) + 0.06 * ci(f, [mil + 22, mil + 25, mil + 34], [0, 1, 0])})`}}>+{nb(million)} $</div>
              <div style={{marginTop: 10, fontSize: 64, fontWeight: 600, letterSpacing: '-0.03em', color: '#fff', opacity: ci(f, [mil + 20, mil + 28], [0, 1])}}>{X('a year, on average, each', 'par an, en moyenne, chacun')}</div>
            </div>
          ) : null}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: SANS, fontSize: 22, color: '#7C869C'}}>{X('Source: Roblox, 2025 annual results', 'Source : Roblox, résultats annuels 2025')}</div>
        </AbsoluteFill>
      ) : null}
      {f >= poss ? (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `scale(${1 + (f - poss) * 0.003})`}}>
          <Line text={X('Anything is *possible.*', 'Tout est *possible.*')} f={f - poss} size={X(180, 176)} stagger={3} regular={600} bold={700} accent={GOLD} />
        </AbsoluteFill>
      ) : null}
    </>
  );
};

/* ───────── 4 · before: code, months, a team. Three panes of glass, and each one shatters. ───────── */
const OLD = X(['Coding.', 'Months of work.', 'A team.'], ['Coder.', 'Des mois.', 'Une équipe.']);
const P0 = at('v6', 3) - 5;
const SC = 7, SR = 3;
const Pane: React.FC<{f: number; i: number; a: number; w: number; top: number}> = ({f, i, a, w, top}) => {
  if (f < a) return null;
  const h = 196, brk = a + 24, k = f - brk;
  const q = spring(f, a, 10);
  const body = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: 'linear-gradient(135deg, rgba(150,180,255,0.6), rgba(210,225,255,0.28) 45%, rgba(120,150,255,0.5))', border: '2.5px solid rgba(255,255,255,0.55)', boxShadow: 'inset 0 0 40px rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontSize: 138, fontWeight: 700, letterSpacing: '-0.055em', color: '#fff', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: '-10%', top: -30, width: '34%', height: 300, background: 'rgba(255,255,255,0.16)', transform: 'rotate(18deg)'}} />
      {OLD[i]}
    </div>
  );
  const left = 960 - w / 2;
  if (k < 0) {
    const hit = ci(f, [brk - 5, brk], [0, 1], IN);
    return (
      <div style={{position: 'absolute', left, top, width: w, height: h, transform: `translateY(${(1 - q) * 120}px) scale(${0.7 + 0.3 * q}) rotate(${(i - 1) * -2}deg)`, opacity: Math.min(1, q * 2)}}>
        {body}
        <div style={{position: 'absolute', left: -30, top: h / 2 - 9, width: (w + 60) * hit, height: 18, borderRadius: 9, background: RED, boxShadow: `0 0 50px ${RED}`, transform: 'rotate(-4deg)', transformOrigin: '0 50%'}} />
      </div>
    );
  }
  if (k > 46) return null;
  const pt = (c: number, r: number): [number, number] => [c === 0 ? 0 : c === SC ? w : (c / SC) * w + (random(`px${i}-${c}-${r}`) - 0.5) * (w / SC) * 0.7, r === 0 ? 0 : r === SR ? h : (r / SR) * h + (random(`py${i}-${c}-${r}`) - 0.5) * (h / SR) * 0.7];
  const shards: React.ReactNode[] = [];
  for (let r = 0; r < SR; r++) for (let c = 0; c < SC; c++) {
    const A = pt(c, r), B = pt(c + 1, r), Cc = pt(c + 1, r + 1), D = pt(c, r + 1);
    [[A, B, Cc], [A, Cc, D]].forEach((tri, n) => {
      const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
      const id = `${i}-${r}-${c}-${n}`;
      const dx = cx - w / 2, dy = cy - h / 2, d = Math.hypot(dx, dy) + 40;
      const sp = 9 + random('v' + id) * 16;
      const x = (dx / d) * sp * k * (1 - k * 0.006), y = (dy / d) * sp * k - 7 * k + 0.75 * k * k;
      shards.push(<div key={id} style={{position: 'absolute', inset: 0, clipPath: `polygon(${tri.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(',')})`, transformOrigin: `${cx}px ${cy}px`, transform: `translate(${x}px, ${y}px) rotate(${(random('r' + id) - 0.5) * 28 * k}deg) rotateY(${random('q' + id) * 14 * k}deg) scale(${1 - k * 0.008})`, opacity: 1 - ci(k, [26, 46], [0, 1]), filter: `brightness(${1 + 1.6 * ci(k, [0, 6], [1, 0])})`}}>{body}</div>);
    });
  }
  return <div style={{position: 'absolute', left, top, width: w, height: h, transform: `rotate(${(i - 1) * -2}deg)`}}>{shards}</div>;
};
const Before: React.FC<{f: number}> = ({f}) => {
  const ats = [at('v5', 3) - 7, at('v5', 5) - 7, at('v5', 9) - 7];
  const s = ats.map((t) => shake(f, t + 24, 20, 9)).reduce((p, c) => [p[0] + c[0], p[1] + c[1]], [0, 0]);
  const fin = T.v6 - 3;
  return (
    <AbsoluteFill style={{transform: `translate(${s[0]}px, ${s[1]}px)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: SANS, fontSize: 58, fontWeight: 500, color: '#8A93A8', letterSpacing: '-0.02em', opacity: ci(f, [T.v5 - 2, T.v5 + 6], [0, 1]) * (1 - ci(f, [fin - 6, fin], [0, 1]))}}>{X('Before, you needed…', 'Avant, il fallait…')}</div>
      {[0, 1, 2].map((i) => <Pane key={i} f={f} i={i} a={ats[i]} w={[640, 860, 980][i]} top={250 + i * 226} />)}
      {ats.map((t) => (f >= t + 24 && f < t + 30 ? <AbsoluteFill key={t} style={{background: '#fff', opacity: ci(f, [t + 24, t + 30], [0.4, 0])}} /> : null))}
      {f >= fin ? (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: 1 - ci(f, [P0 - 2, P0 + 5], [0, 1]), transform: `scale(${1 + (f - fin) * 0.003 + ci(f, [P0 - 2, P0 + 5], [0, 0.4], IN)})`}}>
          <Line text={X('Now, *that’s over.*', 'Maintenant, *c’est fini.*')} f={f - fin} size={X(150, 146)} stagger={3} regular={600} bold={700} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────── 5 · today: one sentence in the Builblox prompt box ───────── */
const Svg: React.FC<{size: number; color?: string; sw?: number; children: React.ReactNode}> = ({size, color = '#94A3B8', sw = 2, children}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const PROMPT = X('Build me a Tokyo Ghoul fighting game: a night map, combat and a boss.', 'Crée-moi un jeu de combat Tokyo Ghoul : map de nuit, combats et boss.');
const BW = 1320, BH = 330, BX = (1920 - BW) / 2, BY = 400;
const SEND = at('v7', 8) - 3;
const TYPE0 = T.v7 - 4;
const SENDX = BX + BW - 34 - 30, SENDY = BY + BH - 30 - 30;
const Prompt: React.FC<{f: number}> = ({f}) => {
  const a = P0;
  const inP = spring(f, a + 2, 16);
  const text = typed(PROMPT, f, TYPE0, (SEND - 14 - TYPE0) / PROMPT.length);
  const flash = ci(f, [SEND, SEND + 4, SEND + 14], [0, 1, 0]);
  const gone = ci(f, [SEND + 8, SEND + 20], [0, 1], IN);
  if (gone >= 1) return null;
  const ready = text.length === PROMPT.length;
  return (
    <>
      <Head f={f} a={a + 2} b={SEND + 10} text={X('All you need is *one sentence.*', 'Il te suffit *d’une phrase.*')} size={96} top={150} />
      <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, boxSizing: 'border-box', borderRadius: 34, background: '#0A0A0A', border: `3px solid rgba(51,95,255,${0.55 + 0.25 * Math.sin(f / 4)})`, boxShadow: `0 0 0 1px rgba(51,95,255,0.14), 0 40px 100px -30px rgba(51,95,255,0.85), 0 0 ${90 + 30 * Math.sin(f / 5)}px rgba(51,95,255,0.3)`, padding: 34, fontFamily: SANS, overflow: 'hidden',
        transform: `translateY(${(1 - inP) * 120 - gone * 700}px) scale(${(0.86 + 0.14 * inP) * (1 - gone * 0.3)})`, opacity: Math.min(1, inP * 1.5) * (1 - gone)}}>
        <Beam f={f} r={34} w={3} speed={7} />
        {flash > 0 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(100deg, #335FFF, #63B8FF 45%, #8A5BFF 80%, #335FFF)', opacity: flash * 0.9}} /> : null}
        <div style={{position: 'relative', fontSize: 46, lineHeight: '62px', letterSpacing: '-0.02em', color: '#F8FAFC', padding: '0 8px', height: 190}}>
          {text.length ? text : <span style={{color: '#64748B'}}>{X('Describe your game…', 'Décris ton jeu…')}</span>}
          {f < SEND ? <span style={{color: '#5B82FF', opacity: Math.floor(f / 7) % 2 || (text.length > 0 && !ready) ? 1 : 0.2}}>|</span> : null}
        </div>
        <div style={{position: 'absolute', left: 34, right: 34, bottom: 30, height: 60, display: 'flex', alignItems: 'center', gap: 18}}>
          <Svg size={34}><path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l8.6-8.6a4 4 0 0 1 5.7 5.7l-8.6 8.5a2 2 0 0 1-2.8-2.8l8.5-8.5" /></Svg>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 28, fontWeight: 500, color: '#F8FAFC'}}><Cube size={34} />Builblox AI</div>
          <div style={{height: 46, padding: '0 18px', borderRadius: 23, background: 'linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', gap: 10, fontSize: 21, color: 'rgba(248,250,252,0.9)'}}>
            <span style={{width: 10, height: 10, borderRadius: '50%', background: C.green, boxShadow: `0 0 10px ${C.green}`}} />{X('Roblox Studio connected', 'Roblox Studio connecté')}
          </div>
          <div style={{flex: 1}} />
          <div style={{width: 60, height: 60, borderRadius: 18, background: '#335FFF', opacity: text.length ? 1 : 0.45, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: ready ? `0 0 ${30 + 14 * Math.sin(f / 3)}px rgba(51,95,255,0.95)` : undefined, transform: `scale(${1 - 0.16 * ci(f, [SEND - 1, SEND + 1, SEND + 6], [0, 1, 0])})`}}>
            <Svg size={30} color="#fff"><path d="M21.5 2.5 11 13M21.5 2.5 15 21l-4-8-8-4 18.5-6.5Z" /></Svg>
          </div>
        </div>
      </div>
      <Mouse f={f} size={64} ring={170} path={[[TYPE0 + 10, 1500, 1010], [SEND - 5, SENDX + 8, SENDY + 10], [SEND + 6, SENDX + 8, SENDY + 10]]} clicks={[SEND]} b={SEND + 10} />
    </>
  );
};

/* ───────── 6 · Builblox, the most capable AI right now; then the game assembling in Roblox Studio ───────── */
const BUILD0 = at('v7', 15) - 4;
const Brand: React.FC<{f: number}> = ({f}) => {
  const a = SEND + 10, b = BUILD0 + 2;
  if (f < a || f > b + 8) return null;
  const p = spring(f, a, 14);
  const out = ci(f, [b, b + 8], [0, 1], IN);
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + out * 0.3 + (f - a) * 0.0008})`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2)}}>
        <Img src={staticFile('builblox-logo-dark.png')} style={{height: 170, filter: 'drop-shadow(0 0 50px rgba(51,95,255,0.9))'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center'}}>
        <Line text={X('The *most capable AI* right now', 'L’IA *la plus performante* du moment')} f={f - at('v7', 9) + 2} size={92} stagger={2} regular={500} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center'}}>
        <div style={{height: 70, padding: '0 30px', borderRadius: 35, background: 'rgba(51,95,255,0.18)', border: '1.5px solid rgba(124,157,255,0.6)', display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontSize: 34, fontWeight: 500, color: '#DCE5FF', transform: `scale(${spring(f, at('v7', 12), 12)})`}}>
          <RobloxMark size={34} color="#fff" />{X('to build Roblox games', 'pour créer des jeux Roblox')}
        </div>
      </div>
    </AbsoluteFill>
  );
};
const STAGES = [1, 5, 14, 26];
const GX = 16, GY = 9;
const CHECKS = X(['The map', 'The code', 'The combat', 'Everything.'], ['La map', 'Le code', 'Les combats', 'Tout.']);
const Build: React.FC<{f: number}> = ({f}) => {
  const a = BUILD0, b = T.v9 - 8;
  if (f < a || f > b + 8) return null;
  const p = spring(f, a, 16);
  const out = ci(f, [b, b + 8], [0, 1], IN);
  const span = (T.v8e - a - 6) / STAGES.length;
  const prog = ci(f, [a + 8, T.v8e - 4], [0, 1]);
  const Wd = 1090, H = Wd * 0.5625;
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `translateY(${-out * 120}px)`}}>
      <div style={{position: 'absolute', left: 90, top: 190, perspective: 1800}}>
        <div style={{width: Wd + 32, borderRadius: 28, background: 'rgba(8,10,16,0.94)', border: '1.5px solid rgba(124,157,255,0.55)', boxShadow: `0 0 ${70 + 30 * Math.sin(f / 5)}px rgba(51,95,255,0.5), 0 50px 100px -40px #000`, padding: '0 16px 16px', boxSizing: 'border-box', opacity: Math.min(1, p * 2), transform: `rotateY(${10 - 4 * p + Math.sin(f / 26) * 1.5}deg) translateY(${(1 - p) * 200}px) scale(${0.88 + 0.12 * p + (f - a) * 0.0003})`, transformOrigin: '30% 50%'}}>
          <div style={{height: 60, display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontSize: 23, color: '#CBD5E1', padding: '0 8px'}}>
            <RobloxMark size={26} color="#fff" /><span style={{color: '#fff', fontWeight: 600}}>Roblox Studio</span><span style={{color: '#64748B'}}>—</span>Tokyo Ghoul
            <div style={{flex: 1}} />
            <span style={{width: 10, height: 10, borderRadius: '50%', background: C.green, boxShadow: `0 0 12px ${C.green}`}} />{X('Builblox AI is building', 'Builblox AI construit')}
          </div>
          <div style={{position: 'relative', width: Wd, height: H, borderRadius: 16, overflow: 'hidden', background: '#05070C'}}>
            <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(124,157,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(124,157,255,0.12) 1px, transparent 1px)', backgroundSize: `${Wd / GX}px ${H / GY}px`}} />
            {STAGES.map((s, si) => {
              const s0 = a + 6 + si * span;
              if (f < s0) return null;
              if (si < STAGES.length - 1 && f > s0 + span * 2) return null;
              return Array.from({length: GX * GY}, (_, i) => {
                const t0 = s0 + random(`t${si}-${i}`) * (span - 8);
                if (f < t0) return null;
                const q = ci(f, [t0, t0 + 5], [0, 1], EXPO);
                const cx = i % GX, cy = Math.floor(i / GX);
                return <div key={`${si}-${i}`} style={{position: 'absolute', left: (cx * Wd) / GX, top: (cy * H) / GY, width: Wd / GX + 0.6, height: H / GY + 0.6, backgroundImage: `url(${staticFile(`thumbs/tg/s${s}.jpg`)})`, backgroundSize: `${Wd}px ${H}px`, backgroundPosition: `${-(cx * Wd) / GX}px ${-(cy * H) / GY}px`, transform: `translateY(${(1 - q) * -40}px) scale(${0.3 + 0.7 * q})`, opacity: q, boxShadow: q < 1 ? '0 0 18px rgba(124,157,255,0.9)' : undefined}} />;
              });
            })}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '14px 8px 0', fontFamily: SANS, fontSize: 23, color: '#CBD5E1'}}>
            <div style={{flex: 1, height: 10, borderRadius: 5, background: '#151821', overflow: 'hidden'}}><div style={{width: `${prog * 100}%`, height: '100%', background: 'linear-gradient(90deg,#335FFF,#7CC4FF)', boxShadow: '0 0 16px rgba(51,95,255,0.9)'}} /></div>
            <span style={{fontVariantNumeric: 'tabular-nums', color: '#fff', fontWeight: 600, width: 190, textAlign: 'right'}}>{nb(prog * 6214)} {X('parts', 'pièces')}</span>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1300, top: 250, width: 520, display: 'flex', flexDirection: 'column', gap: 22}}>
        {CHECKS.map((c, i) => {
          const t0 = at('v8', i * 2) - 2;
          if (f < t0) return null;
          const q = spring(f, t0, 11);
          const last = i === 3;
          return (
            <div key={c} style={{height: last ? 150 : 112, borderRadius: 28, padding: '0 30px', background: last ? 'linear-gradient(180deg,#5B82FF,#2B55F5)' : 'rgba(13,15,21,0.92)', border: `2px solid ${last ? 'rgba(255,255,255,0.5)' : 'rgba(43,213,118,0.65)'}`, boxShadow: last ? '0 0 80px rgba(51,95,255,0.95)' : '0 0 30px rgba(43,213,118,0.25)', display: 'flex', alignItems: 'center', gap: 22, fontFamily: SANS, fontSize: last ? 76 : 50, fontWeight: 600, letterSpacing: '-0.03em', color: '#fff', transform: `translateX(${(1 - q) * 300}px) scale(${0.8 + 0.2 * q})`, opacity: Math.min(1, q * 2)}}>
              <div style={{width: last ? 70 : 56, height: last ? 70 : 56, borderRadius: '50%', background: last ? '#fff' : C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${spring(f, t0 + 4, 9)})`}}>
                <Ico name="check" size={last ? 46 : 36} color={last ? '#2B55F5' : '#04130A'} stroke={3.4} />
              </div>
              {c}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── 7 · the proof: four games built with it, five seconds each ───────── */
const NAMES = ['Hunter x Hunter', 'Tokyo Ghoul', X('Ring the Bell', 'Frappe la cloche'), X('Sniper Animals', 'Sniper Animaux')];
const WIDE = [false, true, false, false];
const Proof: React.FC<{f: number}> = ({f}) => {
  const a = T.v9 - 4, b = T.c1;
  if (f < a || f > b + 2) return null;
  const fan = at('v9', 1) - 2;
  const out = ci(f, [b - 7, b], [0, 1], IN);
  return (
    <AbsoluteFill style={{opacity: 1 - out * 0.4}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center', transform: `scale(${1 + out * 0.4})`}}>
        <Line text={X('The *proof?*', 'La *preuve ?*')} f={f - a} size={150} stagger={3} regular={600} bold={700} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, height: 520, perspective: 1600}}>
        {[0, 1, 2, 3].map((i) => {
          const q = spring(f, fan + i * 3, 13);
          const w = WIDE[i] ? 470 : 330, h = WIDE[i] ? 264 : 357;
          const zoom = i === 0 ? out : 0;
          return (
            <div key={i} style={{position: 'absolute', left: 960 + (i - 1.5) * 420 - w / 2, top: 180 - h / 2 + Math.sin(f / 14 + i) * 8, width: w, height: h, borderRadius: 24, overflow: 'hidden', border: '2px solid rgba(124,157,255,0.75)', boxShadow: '0 0 50px rgba(51,95,255,0.55), 0 40px 80px -40px #000', transform: `translateY(${(1 - q) * 600}px) rotateY(${(i - 1.5) * -14 * (1 - zoom)}deg) rotateZ(${(i - 1.5) * 3 * (1 - zoom)}deg) scale(${(0.5 + 0.5 * q) * (1 + zoom * 1.4)})`, opacity: Math.min(1, q * 2) * (i === 0 ? 1 : 1 - out)}}>
              <Img src={staticFile(`thumbs/g${i + 1}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, display: 'flex', justifyContent: 'center', opacity: 1 - out}}>
        <Line text={X('All of these were *built with it.*', 'Tous ces jeux ont été *créés avec.*')} f={f - fan - 4} size={64} stagger={2} regular={500} />
      </div>
    </AbsoluteFill>
  );
};
const Showcase: React.FC<{f: number; i: number}> = ({f, i}) => {
  const a = T.c1 + i * CLIP, b = a + CLIP;
  if (f < a || f >= b) return null;
  const k = f - a;
  const left = i % 2 === 0;
  const wide = WIDE[i];
  const cw = wide ? 1150 : 810, ch = wide ? 647 : 878;
  const cx = left ? 110 : 1920 - 110 - cw, cy = (1080 - ch) / 2 - 10;
  const p = ci(k, [0, 14], [0, 1], EXPO);
  const S3 = Math.round(CLIP / 3), seg = Math.min(2, Math.floor(k / S3)), sk = k - seg * S3;
  const punch = [0, 0.06, 0.03][seg] + (seg ? ci(sk, [0, 9], [0.09, 0], EXPO) : 0);
  const yaw = [9, -5, 5][seg], roll = [0, -1.6, 1.2][seg];
  const out = ci(k, [CLIP - 5, CLIP], [0, 1], IN);
  const dir = left ? 1 : -1;
  const tx = left ? cx + cw + 70 : 110;
  const tw = 1920 - cw - 290;
  const size = wide ? 108 : 122;
  return (
    <AbsoluteFill style={{background: '#020308'}}>
      <Img src={staticFile(`thumbs/g${i + 1}.jpg`)} style={{position: 'absolute', inset: -120, width: 2160, height: 1320, objectFit: 'cover', filter: 'blur(70px) saturate(1.5) brightness(0.5)', transform: `scale(${1.1 + k * 0.0008})`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(2,3,8,0.5), rgba(2,3,8,0.2) 40%, rgba(2,3,8,0.75))'}} />
      <div style={{position: 'absolute', left: cx, top: cy, width: cw, height: ch, perspective: 1900}}>
        <div style={{position: 'relative', width: cw, height: ch, borderRadius: 40, overflow: 'hidden', border: '2.5px solid rgba(255,255,255,0.55)', boxShadow: `0 0 ${90 + 20 * Math.sin(f / 6)}px rgba(51,95,255,0.6), 0 70px 140px -50px #000`, transform: `translateX(${dir * -(1 - p) * 900 + dir * out * -1200}px) rotateY(${dir * (42 * (1 - p) + yaw - sk * 0.05)}deg) rotateX(${3 - sk * 0.03}deg) rotateZ(${roll}deg) scale(${0.8 + 0.2 * p + punch + k * 0.0003})`, transformOrigin: left ? '0% 50%' : '100% 50%'}}>
          <Sequence from={a} layout="none">
            <OffthreadVideo src={staticFile(`clips/g${i + 1}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
          <AbsoluteFill style={{background: `rgba(200,215,255,${ci(sk, [0, 3, 12], [seg ? 0.7 : 0.9, 0.5, 0])})`}} />
          <Beam f={f} r={40} w={3} speed={8} />
        </div>
      </div>
      <div style={{position: 'absolute', left: tx, top: 250, width: tw, fontFamily: SANS, opacity: 1 - out, transform: `translateX(${dir * out * 300}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: C.sky, letterSpacing: '0.04em', opacity: ci(k, [4, 10], [0, 1])}}>0{i + 1} <span style={{color: '#5E6676'}}>/ 04</span></div>
        <div style={{marginTop: 18}}><Line text={`*${NAMES[i]}*`} f={k - 5} size={size} stagger={3} bold={700} accent="#fff" align="flex-start" /></div>
        <div style={{marginTop: 36, display: 'inline-flex', alignItems: 'center', gap: 14, height: 78, padding: '0 28px 0 18px', borderRadius: 39, background: 'rgba(6,8,14,0.8)', border: '1.5px solid rgba(124,157,255,0.7)', fontSize: 34, fontWeight: 500, color: '#fff', transform: `scale(${spring(k, 16, 11)})`, transformOrigin: '0 50%', boxShadow: '0 0 40px rgba(51,95,255,0.5)'}}>
          <Cube size={44} />{X('Built with Builblox AI', 'Créé avec Builblox AI')}
        </div>
        <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 12, fontSize: 32, color: '#C5CEE3', opacity: ci(k, [26, 34], [0, 1]), transform: `translateY(${(1 - ci(k, [26, 36], [0, 1], EXPO)) * 30}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 4, height: 34}}>{Array.from({length: 5}, (_, n) => <div key={n} style={{width: 5, borderRadius: 3, background: C.sky, height: 8 + 26 * random(`eq${n}-${Math.floor(f / 2)}`)}} />)}</div>{X('Game sound on', 'Son du jeu')}
        </div>
      </div>
      <div style={{position: 'absolute', left: 110, right: 110, bottom: 46, display: 'flex', gap: 14}}>
        {[0, 1, 2, 3].map((n) => (
          <div key={n} style={{flex: 1, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.22)', overflow: 'hidden'}}>
            <div style={{width: `${n < i ? 100 : n === i ? (k / CLIP) * 100 : 0}%`, height: '100%', background: '#fff', boxShadow: '0 0 12px #fff'}} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── 8 · computer, tablet, phone: straight in the browser ───────── */
const Devices: React.FC<{f: number}> = ({f}) => {
  const a = T.dev, b = T.v12 - 4;
  const ats = [at('v10', 6), at('v10', 8), at('v10', 11)];
  const out = ci(f, [b - 6, b], [0, 1], IN);
  const bar = T.v11 - 2;
  const lab = X(['Computer', 'Tablet', 'Phone'], ['Ordi', 'Tablette', 'Téléphone']);
  const dev = (i: number, x: number, y: number, w: number, h: number, src: string, r: number, bezel: number, ry: number) => {
    if (f < ats[i]) return null;
    const q = spring(f, ats[i], 14);
    return (
      <div key={i} style={{position: 'absolute', left: x, top: y, width: w, transform: `translateY(${(1 - q) * 500}px) rotateY(${ry + Math.sin(f / 24 + i) * 2.5}deg) rotateX(${6 * (1 - q) + 2}deg) scale(${0.7 + 0.3 * q})`, opacity: Math.min(1, q * 2)}}>
        <div style={{width: w, height: h, borderRadius: r, background: '#0B0D13', border: '2px solid #3A4156', padding: bezel, boxSizing: 'border-box', boxShadow: '0 0 70px rgba(51,95,255,0.55), 0 60px 120px -50px #000'}}>
          <Img src={staticFile(`thumbs/${src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0', borderRadius: r - bezel, display: 'block'}} />
        </div>
        {i === 0 ? <div style={{margin: '0 auto', width: w * 1.16, marginLeft: -w * 0.08, height: 22, borderRadius: '4px 4px 22px 22px', background: 'linear-gradient(180deg,#4A5168,#1B1F2B)'}} /> : null}
        <div style={{marginTop: 22, textAlign: 'center', fontFamily: SANS, fontSize: 42, fontWeight: 600, letterSpacing: '-0.02em', color: '#fff', transform: `scale(${spring(f, ats[i] + 5, 10)})`}}>{lab[i]}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + out * 0.2})`}}>
      <Head f={f} a={a + 2} b={bar - 2} text={X('On *any screen.*', 'Sur *tous tes écrans.*')} size={92} top={70} />
      <div style={{position: 'absolute', inset: 0, perspective: 2000, transform: `scale(${1 + (f - a) * 0.0003})`}}>
        {dev(1, 150, 300, 420, 560, 'dev_tablet', 30, 14, 16)}
        {dev(0, 600, 250, 880, 550, 'dev_desktop', 22, 12, 0)}
        {dev(2, 1500, 310, 262, 548, 'dev_mobile', 40, 10, -18)}
      </div>
      {f >= bar ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0}}>
          <div style={{width: 900, height: 110, borderRadius: 55, background: '#11141C', border: '2px solid rgba(124,157,255,0.7)', boxShadow: '0 0 70px rgba(51,95,255,0.7), 0 30px 60px -30px #000', display: 'flex', alignItems: 'center', gap: 22, padding: '0 40px', boxSizing: 'border-box', fontFamily: SANS, fontSize: 56, fontWeight: 500, letterSpacing: '-0.02em', color: '#fff', transform: `translateY(${(1 - spring(f, bar, 13)) * -260}px)`}}>
            <Svg size={44} color="#7C9DFF" sw={2.2}><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></Svg>
            <span>{typed('builblox.com', f, bar + 6, 1.4)}<span style={{color: '#5B82FF', opacity: Math.floor(f / 6) % 2 ? 1 : 0.2}}>|</span></span>
            <div style={{flex: 1}} />
            {f >= at('v11', 4) ? <div style={{height: 64, padding: '0 24px', borderRadius: 32, background: 'rgba(43,213,118,0.16)', border: '1.5px solid rgba(43,213,118,0.75)', color: C.green, fontSize: 30, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10, transform: `scale(${spring(f, at('v11', 4), 10)})`}}><Ico name="check" size={30} color={C.green} stroke={3.2} />{X('Nothing to install', 'Rien à installer')}</div> : null}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ───────── 9 · no more excuses; keep playing, or build yours ───────── */
const Excuse: React.FC<{f: number}> = ({f}) => {
  const a = T.v12 - 3, b = T.v13 - 4;
  const [sx, sy] = shake(f, at('v12', 2), 22, 10);
  const out = ci(f, [b - 5, b], [0, 1], IN);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `translate(${sx}px, ${sy}px) scale(${1 + (f - a) * 0.002 + out * 0.5})`, opacity: 1 - out}}>
      <Line text={X('No more *excuses.*', 'Plus aucune *excuse.*')} f={f - a} size={X(190, 168)} stagger={4} regular={600} bold={700} />
    </AbsoluteFill>
  );
};
const BTN = {x: 1290, y: 600, w: 640, h: 170};
const Choice: React.FC<{f: number}> = ({f}) => {
  const a = T.v13 - 2;
  const pA = at('v13', 2) - 2, pB = at('v13', 6) - 2;
  const done = ci(f, [T.click, T.click + 10], [0, 1], EXPO);
  const end = ci(f, [T.click + 6, T.click + 16], [0, 1], IN);
  if (end >= 1) return null;
  const press = ci(f, [T.click - 1, T.click + 1, T.click + 6], [0, 1, 0]);
  return (
    <AbsoluteFill style={{opacity: 1 - end, transform: `scale(${1 + end * 0.6})`, transformOrigin: `${BTN.x}px ${BTN.y}px`}}>
      <Head f={f} a={a + 2} b={T.click + 20} text={X('So… *what do you pick?*', 'Alors… *tu choisis quoi ?*')} size={96} top={190} />
      {f >= pA ? (
        <div style={{position: 'absolute', left: 630 - BTN.w / 2, top: BTN.y - BTN.h / 2, width: BTN.w, height: BTN.h, borderRadius: 50, background: '#11141C', border: '2px solid #2A3042', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: SANS, fontSize: 60, fontWeight: 600, letterSpacing: '-0.03em', color: `rgba(255,255,255,${0.75 - 0.5 * ci(f, [pB, pB + 10], [0, 1])})`, transform: `scale(${spring(f, pA, 12) * (1 - 0.1 * ci(f, [pB, pB + 10], [0, 1]))}) translateY(${done * 700}px) rotate(${done * -14}deg)`}}>
          <Ico name="play" size={50} color="rgba(255,255,255,0.5)" />{X('Keep playing', 'Continuer à jouer')}
        </div>
      ) : null}
      {f >= pB ? (
        <div style={{position: 'absolute', left: BTN.x - BTN.w / 2, top: BTN.y - BTN.h / 2, width: BTN.w, height: BTN.h, borderRadius: 50, background: 'linear-gradient(180deg,#5B82FF,#2B55F5)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: SANS, fontSize: 66, fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', transform: `scale(${spring(f, pB, 12) * (1.06 - 0.1 * press)})`, boxShadow: `0 0 ${90 + 30 * Math.sin(f / 4)}px rgba(51,95,255,0.95), inset 0 2px 0 rgba(255,255,255,0.4)`}}>
          <Beam f={f} r={50} w={3.5} speed={10} />
          <Ico name="spark" size={56} color="#fff" />{X('Build mine', 'Créer le mien')}
        </div>
      ) : null}
      <Mouse f={f} size={72} ring={240} path={[[pB + 4, 960, 1000], [T.click - 4, BTN.x + 90, BTN.y + 30], [T.click + 6, BTN.x + 90, BTN.y + 30]]} clicks={[T.click]} b={T.click + 8} />
    </AbsoluteFill>
  );
};
const End: React.FC<{f: number}> = ({f}) => {
  const a = T.click + 10;
  if (f < a) return null;
  const p = spring(f, a, 16);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + (f - a) * 0.0004})`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, display: 'flex', justifyContent: 'center', transform: `scale(${0.5 + 0.5 * p})`, opacity: Math.min(1, p * 2)}}>
        <Img src={staticFile('builblox-logo-dark.png')} style={{height: 180, filter: 'drop-shadow(0 0 60px rgba(51,95,255,0.9))'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}>
        <Line text={X('Describe your game. *We build it all.*', 'Décris ton jeu. *On construit tout.*')} f={f - at('v14', 1) + 2} size={96} stagger={3} regular={500} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 730, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', height: 100, padding: '0 56px', borderRadius: 50, background: 'linear-gradient(180deg,#5B82FF,#2B55F5)', color: '#fff', fontFamily: SANS, fontSize: 46, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', transform: `scale(${spring(f, T.v14e - 14, 14)})`, boxShadow: `0 0 ${60 + 20 * Math.sin(f / 6)}px rgba(51,95,255,0.9), inset 0 2px 0 rgba(255,255,255,0.4)`}}>
          <Beam f={f} r={50} w={2.5} speed={8} />builblox.com
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* cuts: an accent flash, a punch-in that settles, and a light streak crossing the frame */
const MIL = at('p3', 12) - 2;
const CUTS = [WALL0, T.v4 - 2, T.p1 - 4, T.p2 - 2, T.p3 - 4, T.p4 - 3, T.v5 - 4, T.v6 - 3, P0, BUILD0, T.v9 - 4, T.c1, T.c1 + CLIP, T.c1 + 2 * CLIP, T.c1 + 3 * CLIP, T.dev, T.v12 - 3, T.v13 - 2, T.click + 8];
const HITS = [FLIP + 7, MIL + 22, SEND, at('v12', 2), T.click];
/* smaller accents on spoken beats: a quick punch, no flash */
const BEATS = [at('v4', 2), at('v4', 8), at('p1', 3), at('p2', 3), at('p2', 7), at('v5', 3), at('v5', 5), at('v5', 9), at('v8', 0), at('v8', 2), at('v8', 4), at('v8', 6), at('v10', 6), at('v10', 8), at('v10', 11), at('v11', 4), at('v13', 2), at('v13', 6), ...[0, 1, 2, 3].flatMap((i) => [T.c1 + i * CLIP + Math.round(CLIP / 3), T.c1 + i * CLIP + 2 * Math.round(CLIP / 3)])];
const Sparks: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: 44}, (_, i) => {
      const sp = 2.4 + random(`ss${i}`) * 5.5, x = random(`sx${i}`) * 1920 + Math.sin(f / 30 + i) * 30, y = 1080 - ((f * sp + random(`sy${i}`) * 1200) % 1200);
      const z = 2 + random(`sz${i}`) * 5;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: z, height: z * (1 + sp), borderRadius: z, background: i % 5 ? '#8FB0FF' : '#fff', opacity: 0.18 + 0.5 * random(`so${i}`), boxShadow: '0 0 12px rgba(124,157,255,0.9)'}} />;
    })}
  </AbsoluteFill>
);
const Burst: React.FC<{f: number; at0: number}> = ({f, at0}) => {
  const k = f - at0;
  if (k < 0 || k > 16) return null;
  const p = ci(k, [0, 16], [0, 1], EXPO);
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: 1 - p, mixBlendMode: 'screen'}}>
      <div style={{position: 'absolute', inset: -600, background: 'repeating-conic-gradient(from 0deg, rgba(160,190,255,0.9) 0deg 1.2deg, transparent 1.2deg 7deg)', WebkitMaskImage: `radial-gradient(circle, transparent ${12 + 30 * p}%, #000 ${22 + 34 * p}%, transparent ${46 + 30 * p}%)`, transform: `scale(${0.8 + 0.5 * p}) rotate(${k * 2}deg)`}} />
      <div style={{position: 'absolute', left: 960 - 900 * p, top: 540 - 900 * p, width: 1800 * p, height: 1800 * p, borderRadius: '50%', border: `${14 * (1 - p)}px solid rgba(190,210,255,0.9)`}} />
    </AbsoluteFill>
  );
};
export const Story: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(1.3, 0.55 + 0.5 * ci(f, [FLIP, FLIP + 8, FLIP + 40], [0, 1, 0.3]) + 0.3 * ci(f, [P0, P0 + 10], [0, 1]) + 0.5 * ci(f, [SEND, SEND + 5, SEND + 30], [0, 1, 0]) - 0.45 * ci(f, [T.v5 - 4, T.v5 + 4, P0 - 6, P0], [0, 1, 1, 0]) - 0.6 * ci(f, [T.v12 - 3, T.v12, T.v13 - 6, T.v13], [0, 1, 1, 0]) + 0.5 * ci(f, [T.click, T.click + 8], [0, 1]));
  const flash = Math.max(0, ...CUTS.map((c) => ci(f, [c - 1, c + 1, c + 7], [0, 0.45, 0])));
  const punch = Math.max(0, ...CUTS.map((c) => (f >= c ? ci(f, [c, c + 9], [0.11, 0], EXPO) : 0)), ...HITS.map((c) => (f >= c ? ci(f, [c, c + 10], [0.12, 0], EXPO) : 0)), ...BEATS.map((c) => (f >= c ? ci(f, [c, c + 7], [0.045, 0], EXPO) : 0)));
  const cut = CUTS.reduce((m, c) => (f >= c ? c : m), -99);
  const streak = ci(f, [cut, cut + 10], [0, 1], INOUT);
  const nxt = CUTS.reduce((m, c) => (c > f && c < m ? c : m), DURATION);
  const push = 0.05 * ci(f, [cut, nxt], [0, 1]);
  const whip = ci(f, [cut, cut + 5], [1, 0], EXPO), side = cut % 2 ? 1 : -1;
  const hit = Math.max(0, ...HITS.map((c) => (f >= c ? ci(f, [c, c + 12], [1, 0]) : 0)));
  const shx = hit * 22 * Math.sin(f * 7.3), shy = hit * 16 * Math.cos(f * 9.1);
  const sc = (a: number, b: number, from: [number, number], to: [number, number], node: React.ReactNode) => <Fly f={f} a={a} b={b - 7} from={from} to={to}>{node}</Fly>;
  return (
    <AbsoluteFill style={{background: '#020308'}}>
      <Backdrop f={f} k={k} />
      <Sparks f={f} />
      <AbsoluteFill style={{transform: `translate(${shx + side * whip * 90}px, ${shy}px) scale(${1 + punch + push}) rotate(${punch * 3 * Math.sin(cut) + push * 8 * side}deg)`, filter: whip > 0.05 ? `blur(${whip * 14}px)` : undefined}}>
        {sc(0, WALL0 + 4, [0, 0], [0, -1100], <Hours f={f} />)}
        {sc(WALL0, T.v4 + 4, [0, 1100], [0, 0], <Wall f={f} />)}
        {sc(T.v4 - 2, T.p1 - 2, [0, 0], [-2000, 0], <Snipe f={f} />)}
        {f >= T.p1 - 4 && f < T.v5 - 4 ? <Pay f={f} /> : null}
        {f >= T.v5 - 4 && f < P0 + 6 ? <Before f={f} /> : null}
        {f >= P0 && f < SEND + 22 ? <Prompt f={f} /> : null}
        <Brand f={f} />
        <Build f={f} />
        <Proof f={f} />
        {[0, 1, 2, 3].map((i) => <Showcase key={i} f={f} i={i} />)}
        {f >= T.dev && f < T.v12 - 3 ? <Devices f={f} /> : null}
        {f >= T.v12 - 3 && f < T.v13 - 3 ? <Excuse f={f} /> : null}
        {f >= T.v13 - 2 ? <Choice f={f} /> : null}
        <End f={f} />
      </AbsoluteFill>
      {HITS.map((h) => <Burst key={h} f={f} at0={h} />)}
      {streak > 0 && streak < 1 ? <div style={{position: 'absolute', left: -700 + 3300 * streak, top: -200, width: 420, height: 1500, background: 'linear-gradient(90deg, transparent, rgba(170,200,255,0.55), #fff, rgba(170,200,255,0.55), transparent)', transform: 'skewX(-22deg)', filter: 'blur(26px)', mixBlendMode: 'screen', opacity: 0.55}} /> : null}
      {flash > 0 ? <AbsoluteFill style={{background: '#7C9DFF', opacity: flash, mixBlendMode: 'screen'}} /> : null}
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
      <Audio src={staticFile(X('soundtrack-en.wav', 'soundtrack-fr.wav'))} />
    </AbsoluteFill>
  );
};
