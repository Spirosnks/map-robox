import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring as rspring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {WORDS} from './words';

/* A talking-head short (1080×1920), illustrated on the words he says. Three layouts alternate:
   FULL  – the speaker fills the frame, a line icon and a capital title sit above his head;
   SPLIT – he slides down and a dark panel takes the top, with small quiet widgets;
   DARK  – the whole frame goes dark for real Builblox screens.
   Subtitles run two words at a time, key words in blue italics. */
const SANS = 'Geist', SERIF = 'Playfair Display';
[400, 500, 600, 700].forEach((w) => loadFont({family: SANS, url: staticFile(`geist-latin-${w}-normal.woff2`), weight: String(w)}));
loadFont({family: SERIF, url: staticFile('playfair-display-latin-500-italic.woff2'), weight: '500', style: 'italic'});
export const DURATION = 1700;
const EXPO = Easing.bezier(0.16, 1, 0.3, 1), IN = Easing.bezier(0.7, 0, 0.84, 0), INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const ci = (f: number, a: number[], b: number[], easing?: (n: number) => number) => interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const sp = (f: number, at: number, damping = 16, stiffness = 170) => (f < at ? 0 : rspring({frame: f - at, fps: 30, config: {damping, stiffness, mass: 0.7}}));
const BG = '#15161D', CARD = '#21222C', EDGE = 'rgba(255,255,255,0.07)', MUTE = '#8D91A6', SKY = '#9DB4FF', BLUE = '#4F74FF', GREEN = '#63E6A4', RED = '#FF7A6B', INK = '#0B0D12';
const nb = (n: number) => Math.round(n).toLocaleString('en-US').replace(/,/g, ' ');
const SEAM = 860, SHIFT = 440;

/* ───────── layout over time ───────── */
const SPLITS: [number, number][] = [[145, 408], [461, 607], [675, 948], [1003, 1700]];
const DARKS: [number, number][] = [];
const amount = (f: number, spans: [number, number][], lead = 0) => Math.max(0, ...spans.map(([a, b]) => sp(f, a - lead, 18, 140) * (b >= DURATION ? 1 : 1 - ci(f, [b - 2, b + 9], [0, 1], INOUT))));

/* ───────── small parts ───────── */
const In: React.FC<{f: number; at: number; out?: number; children: React.ReactNode; style?: React.CSSProperties; y?: number; hold?: boolean}> = ({f, at, out = 99999, children, style, y = 26, hold}) => {
  if (f < at && hold) return <div style={{...style, visibility: 'hidden'}}>{children}</div>;
  if (f < at || f >= out) return null;
  const p = sp(f, at, 15, 200), o = ci(f, [out - 5, out], [0, 1], IN);
  return <div style={{...style, opacity: Math.min(1, p * 2.2) * (1 - o), transform: `${style?.transform ?? ''} translateY(${(1 - p) * y - o * 14}px) scale(${0.94 + 0.06 * p})`}}>{children}</div>;
};
const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties; light?: boolean}> = ({children, style, light}) => (
  <div style={{borderRadius: 26, background: light ? '#fff' : CARD, border: `1.5px solid ${light ? '#fff' : EDGE}`, color: light ? INK : '#fff', boxShadow: '0 24px 60px -24px rgba(0,0,0,0.8)', fontFamily: SANS, boxSizing: 'border-box', ...style}}>{children}</div>
);
const Tag: React.FC<{children: React.ReactNode; style?: React.CSSProperties; light?: boolean}> = ({children, style, light = true}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, height: 50, padding: '0 22px', borderRadius: 25, background: light ? '#fff' : CARD, color: light ? INK : '#fff', border: light ? undefined : `1.5px solid ${EDGE}`, fontFamily: SANS, fontSize: 25, fontWeight: 600, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
const Cap: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{fontFamily: SANS, fontSize: 21, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: MUTE, ...style}}>{children}</div>;
/* emojis are always the Apple drawings, as images */
const APPLE = new Set(['1fa91', '1f48d', '1f382', '1f389', '1f3cb-fe0f', '1f3e2', '1f4e6', '1f319', '1f9f8', '1f964', '1f451', '1f3ae', '1f4b0', '1f4c8', '1f5d3-fe0f', '1f525', '1f4f8', '1f512']);
const Emo: React.FC<{c: string; size: number; style?: React.CSSProperties}> = ({c, size, style}) => {
  const code = Array.from(c).map((ch) => ch.codePointAt(0)!.toString(16)).join('-');
  const name = APPLE.has(code) ? code : APPLE.has(code + '-fe0f') ? code + '-fe0f' : code.replace('-fe0f', '');
  return <Img src={staticFile(`cap/emo/${name}.png`)} style={{width: size, height: size, display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style}} />;
};
const Roblox: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0}}><g transform="rotate(15 50 50)"><path fill={color} fillRule="evenodd" d="M10 10h80v80H10Z M39 39v22h22V39Z" /></g></svg>
);
/* widgets live in the dark panel, centred on its middle */
const Stage: React.FC<{children: React.ReactNode; top?: number}> = ({children, top = 170}) => <div style={{position: 'absolute', left: 0, right: 0, top, height: SEAM - top - 130, transform: 'scale(1.2)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>{children}</div>;

/* line icons that draw themselves, with a capital title: the FULL layout */
const ICONS: Record<string, string[]> = {
  trend: ['M14 86h72', 'M18 70l20-22 16 12 26-34', 'M64 26h18v18'],
  bolt: ['M56 8 22 56h24l-6 36 38-50H54z'],
  vend: ['M24 8h52v84H24z', 'M32 18h26v46H32z', 'M66 20v16', 'M32 74h36v10H32z', 'M40 26v8M50 26v8M40 42v8M50 42v8'],
  pad: ['M26 34h48a18 18 0 0 1 17 22l-5 22a10 10 0 0 1-18 3l-7-11H39l-7 11a10 10 0 0 1-18-3l-5-22a18 18 0 0 1 17-22z', 'M30 48v14M23 55h14', 'M66 50h.1M76 58h.1'],
  code: ['M36 30 14 50l22 20', 'M64 30l22 20-22 20', 'M10 90 90 10'],
};
const Mark: React.FC<{f: number; a: number; b: number; icon: string; small?: string; big: string; hot?: boolean; bag?: boolean; orbit?: boolean}> = ({f, a, b, icon, small, big, hot, bag, orbit}) => {
  if (f < a || f >= b) return null;
  const o = ci(f, [a, a + 5], [0, 1]) * (1 - ci(f, [b - 5, b], [0, 1]));
  const d = ci(f, [a + 1, a + 20], [1, 0], INOUT), p = sp(f, a + 4, 13, 190);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 84, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o, fontFamily: SANS, textShadow: '0 4px 24px rgba(0,0,0,0.9)'}}>
      {orbit ? Array.from({length: 8}, (_, i) => {
        /* game thumbnails circling the title: far ones small and dim behind it, near ones in front */
        const th = (i / 8) * Math.PI * 2 + (f - a) * 0.05, grow = sp(f, a + 5 + i * 2, 13, 150), z = Math.sin(th), near = (z + 1) / 2;
        const x = 540 + 440 * grow * Math.cos(th), y = 215 + 240 * grow * z, size = 150 * (0.58 + 0.42 * near);
        return <Img key={i} src={staticFile(`thumbs/g0${i}.jpg`)} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, objectFit: 'cover', borderRadius: size * 0.17, border: '3px solid rgba(255,255,255,0.9)', boxShadow: '0 14px 34px -8px rgba(0,0,0,0.85)', opacity: grow * (0.5 + 0.5 * near), zIndex: z > 0 ? 3 : 0, transform: `rotate(${Math.cos(th) * 9}deg)`, filter: `brightness(${0.7 + 0.3 * near})`}} />;
      }) : null}
      <svg width={170} height={170} viewBox="0 0 100 100" style={{position: 'relative', zIndex: 1, filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.8))'}}>
        {(ICONS[icon] ?? []).map((path, i) => <path key={i} d={path} fill="none" stroke={icon === 'code' && i === 2 ? RED : '#fff'} strokeWidth={icon === 'code' && i === 2 ? 5 : 3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={icon === 'code' && i === 2 ? ci(f, [a + 22, a + 32], [1, 0], EXPO) : d} />)}
      </svg>
      {small ? <div style={{fontSize: 56, fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase', color: '#fff', transform: `scaleX(0.74) translateY(${(1 - p) * 20}px)`, opacity: p, marginTop: 14, whiteSpace: 'nowrap', position: 'relative', zIndex: 1}}>{small}</div> : null}
      <div style={{fontSize: 100, fontWeight: 700, letterSpacing: '0.01em', textTransform: 'uppercase', color: hot ? RED : SKY, transform: `translateX(${bag ? -56 : 0}px) scaleX(0.74) scale(${0.8 + 0.2 * sp(f, a + 9, 10, 230)})`, opacity: sp(f, a + 9), lineHeight: 1.02, whiteSpace: 'nowrap', position: 'relative', zIndex: 1}}>{big}
        {bag ? <Emo c="💰" size={112} style={{position: 'absolute', left: '100%', top: -8, marginLeft: 14, transformOrigin: '0 60%', transform: `scaleX(1.351) translateY(${-Math.abs(Math.sin((f - a - 16) / 9)) * 12 * ci(f, [a + 16, a + 30], [0, 1])}px) scale(${sp(f, a + 15, 8, 230)}) rotate(${Math.sin((f - a) / 7) * 9}deg)`, filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.7))'}} /> : null}
      </div>
    </div>
  );
};

/* ───────── subtitles: two words at a time ───────── */
const KEY = /^(rentables|d'argent|choquer|chaises|mariage|années|distributeurs|automatiques|dors|Roblox|milliard|million|coder|builblox\.com|TrackBlox|cartonne|ChatGPT|prompt|Builblox|prêt|rémunère|préféré|fun|rentable|1,7|jours|screen|semaine|événements)[.,?!]*$/i;
type Chunk = {w: [string, number, number][]; a: number; b: number};
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = []; let cur: [string, number, number][] = [];
  const flush = () => { if (cur.length) out.push({w: cur, a: cur[0][1], b: cur[cur.length - 1][2]}); cur = []; };
  WORDS.forEach((w, i) => {
    cur.push(w);
    const nxt = WORDS[i + 1];
    const len = cur.reduce((n, x) => n + x[0].length, 0);
    if (/[.,?!]$/.test(w[0]) || (nxt && len + nxt[0].length > 17) || cur.length >= 2 && len > 7 || cur.length >= 3 || (nxt && nxt[1] - w[2] > 9)) flush();
  });
  flush();
  out.forEach((c, i) => { c.b = out[i + 1] ? Math.min(out[i + 1].a, c.b + 14) : c.b + 14; });
  return out;
})();
const Subs: React.FC<{f: number; y: number}> = ({f, y}) => {
  const c = CHUNKS.find((k) => f >= k.a - 1 && f < k.b);
  if (!c) return null;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: y, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 20, pointerEvents: 'none'}}>
      {c.w.map(([t, a], i) => {
        const key = KEY.test(t), txt = t.replace(/[.,!]+$/, '');
        const o = ci(f, [a - 1, a + 3], [0.25, 1]);
        return <span key={i} style={key
          ? {fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500, fontSize: 92, color: SKY, opacity: o, textShadow: '0 4px 22px rgba(0,0,0,0.85)', transform: `translateY(${ci(f, [a - 1, a + 5], [10, 0], EXPO)}px)`, lineHeight: 1}
          : {fontFamily: SANS, fontWeight: 700, fontSize: 70, letterSpacing: '-0.02em', color: '#fff', opacity: o, textShadow: '0 3px 18px rgba(0,0,0,0.9), 0 0 4px rgba(0,0,0,0.6)', lineHeight: 1}}>{txt}</span>;
      })}
    </div>
  );
};

/* ───────── SPLIT widgets ───────── */
const Row: React.FC<{f: number; at: number; emo: string; label: string; val: string}> = ({f, at, emo, label, val}) => (
  <In f={f} at={at} style={{display: 'flex', alignItems: 'center', gap: 16, width: 470, height: 68, padding: '0 20px', borderRadius: 18, background: CARD, border: `1.5px solid ${EDGE}`, fontFamily: SANS, boxSizing: 'border-box'}}>
    <Emo c={emo} size={34} /><span style={{fontSize: 30, fontWeight: 600, color: '#fff', flex: 1}}>{label}</span><span style={{fontSize: 30, fontWeight: 700, color: GREEN}}>{val}</span>
  </In>
);
const Chairs: React.FC<{f: number}> = ({f}) => (
  <>
    {f < 212 ? <Stage>
      <In f={f} at={150} out={211}><Box style={{padding: '30px 44px', textAlign: 'center'}}>
        <Cap>Business n° 1</Cap>
        <div style={{fontSize: 68, fontWeight: 700, letterSpacing: '-0.035em', marginTop: 8}}>Louer des <span style={{color: SKY}}>chaises</span></div>
        <div style={{display: 'flex', gap: 8, justifyContent: 'center', marginTop: 18}}>{Array.from({length: 7}, (_, i) => <Emo key={i} c="🪑" size={50} style={{opacity: sp(f, 172 + i * 3), transform: `translateY(${(1 - sp(f, 172 + i * 3, 10, 240)) * 30}px)`}} />)}</div>
      </Box></In>
      <In f={f} at={190} out={211}><Tag>pour les événements</Tag></In>
    </Stage> : f < 313 ? <Stage>
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <In f={f} at={215} out={312}><Box style={{width: 230, padding: '26px 0', textAlign: 'center'}}>
          <Cap>Achat</Cap><Emo c="🪑" size={84} style={{margin: '12px 0 6px'}} />
          <div style={{fontSize: 56, fontWeight: 700, color: SKY, letterSpacing: '-0.03em', transform: `scale(${1 + 0.15 * ci(f, [232, 236, 246], [0, 1, 0])})`}}>1 fois</div>
        </Box></In>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, height: 228}}>
          <Row f={f} at={269} emo="💍" label="Mariage" val="+ €" />
          <Row f={f} at={281} emo="🎂" label="Anniversaire" val="+ €" />
          <Row f={f} at={303} emo="🎉" label="Fête" val="+ €" />
        </div>
      </div>
      <In f={f} at={254} out={312}><Tag light={false}>louées à chaque événement</Tag></In>
    </Stage> : <Stage>
      <In f={f} at={316} out={407}><Box style={{width: 560, padding: '26px 40px 32px', textAlign: 'center'}}>
        <Cap>Remboursées</Cap>
        <div style={{fontSize: 120, fontWeight: 700, letterSpacing: '-0.04em', color: ci(f, [322, 352], [0, 100]) >= 100 ? GREEN : RED, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums'}}>{Math.round(ci(f, [322, 352], [0, 100], INOUT))} %</div>
        <div style={{height: 12, borderRadius: 6, background: '#33353F', marginTop: 10, overflow: 'hidden'}}><div style={{width: `${ci(f, [322, 352], [0, 100], INOUT)}%`, height: '100%', borderRadius: 6, background: ci(f, [322, 352], [0, 100]) >= 100 ? GREEN : RED}} /></div>
      </Box></In>
      <In f={f} at={346} out={368}><Tag>✓ en quelques locations</Tag></In>
      <In f={f} at={368} out={407} style={{display: 'flex', alignItems: 'flex-end', gap: 10, height: 90}}>
        {[1, 2, 3, 4, 5, 6, 7].map((y) => <div key={y} style={{width: 54, height: (20 + y * 9) * sp(f, 368 + y * 5, 11, 220), borderRadius: 9, background: GREEN, opacity: 0.4 + 0.6 * (y / 7)}} />)}
        <Tag light={false} style={{marginLeft: 14, color: GREEN}}>+ € pendant des années</Tag>
      </In>
    </Stage>}
  </>
);
const Vend: React.FC<{f: number}> = ({f}) => (
  f < 529 ? <Stage>
    <In f={f} at={466} out={528}><Cap>Tu en poses un</Cap></In>
    <div style={{display: 'flex', gap: 22}}>
      {[['🏋️', 'Salle de sport', 489], ['🏢', 'Bureau', 517]].map(([e, l, at]) => <In key={l as string} f={f} at={at as number} out={528} hold><Box style={{width: 300, padding: '28px 0', textAlign: 'center'}}><Emo c={e as string} size={90} /><div style={{fontSize: 36, fontWeight: 700, marginTop: 12}}>{l}</div></Box></In>)}
    </div>
  </Stage> : f < 569 ? <Stage>
    <In f={f} at={531} out={568}><Box style={{padding: '26px 34px', textAlign: 'center'}}>
      <Cap>Remplissage</Cap>
      <div style={{display: 'flex', gap: 10, marginTop: 18}}>
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <div key={i} style={{width: 66, height: 86, borderRadius: 16, background: i === 0 ? BLUE : '#2B2D38', color: i === 0 ? '#fff' : MUTE, fontSize: 30, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(f, 534 + i * 2, 12) * (i === 0 ? 1 + 0.14 * ci(f, [547, 551, 560], [0, 1, 0]) : 1)})`}}>{d}</div>)}
      </div>
    </Box></In>
    <In f={f} at={547} out={568}><Tag><Emo c="📦" size={30} /> 1 fois par semaine</Tag></In>
  </Stage> : <Stage>
    <In f={f} at={571} out={606}><Box style={{width: 560, padding: '26px 40px 30px', textAlign: 'center'}}>
      <Cap>Il encaisse</Cap>
      <div style={{fontSize: 124, fontWeight: 700, letterSpacing: '-0.04em', color: GREEN, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums'}}>+{nb(ci(f, [574, 606], [0, 384]))} €</div>
    </Box></In>
    <In f={f} at={586} out={606}><Tag><Emo c="🌙" size={30} /> pendant que tu dors</Tag></In>
  </Stage>
);
const Games: React.FC<{f: number}> = ({f}) => (
  f < 727 ? <Stage>
    <In f={f} at={680} out={726}><Box style={{padding: '30px 46px', textAlign: 'center', position: 'relative'}}>
      <Cap>Tout le monde pense</Cap>
      <div style={{fontSize: 66, fontWeight: 700, letterSpacing: '-0.03em', marginTop: 8, opacity: sp(f, 697)}}>« un jeu pour enfants »</div>
      <div style={{position: 'absolute', left: 36, top: 104, height: 8, borderRadius: 4, background: RED, width: `${ci(f, [718, 725], [0, 88], EXPO)}%`, transform: 'rotate(-2deg)'}} />
    </Box></In>
    <In f={f} at={706} out={726}><Emo c="🧸" size={70} /></In>
  </Stage> : f < 851 ? <Stage>
    <In f={f} at={730} out={850}><Box style={{width: 640, padding: '28px 40px 30px', textAlign: 'center'}}>
      <Cap style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}><Roblox size={22} color={MUTE} /> Roblox a reversé · en 1 an</Cap>
      <div style={{fontSize: 136, fontWeight: 700, letterSpacing: '-0.05em', color: SKY, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.08 * ci(f, [797, 801, 812], [0, 1, 0], EXPO)})`}}>{ci(f, [768, 798], [0, 1.7], EXPO).toFixed(1).replace('.', ',')} Md $</div>
    </Box></In>
    <In f={f} at={822} out={850}><Tag>aux créateurs de jeux</Tag></In>
  </Stage> : <Stage>
    <In f={f} at={854} out={947}><Box style={{padding: '22px 44px', textAlign: 'center'}}>
      <Cap>Top des jeux Roblox</Cap>
      <div style={{fontSize: 84, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.12}}>{nb(ci(f, [862, 880], [0, 1000], EXPO))} <span style={{color: MUTE, fontSize: 50}}>×</span> <span style={{color: SKY}}>~1 M $</span></div>
    </Box></In>
    <In f={f} at={909} out={947}><Box light style={{padding: '18px 44px', textAlign: 'center'}}>
      <Cap style={{color: '#6B7385'}}>Environ, par an, chacun</Cap>
      <div style={{fontSize: 92, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.1}}>1 000 000 $</div>
    </Box></In>
  </Stage>
);
const Pay: React.FC<{f: number}> = ({f}) => (
  <Stage>
    <In f={f} at={1442} out={1483}><Box style={{width: 640, padding: '26px 40px 30px', textAlign: 'center'}}>
      <Cap style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}><Roblox size={22} color={MUTE} /> Roblox te rémunère</Cap>
      <div style={{whiteSpace: 'nowrap', fontSize: 108, fontWeight: 700, letterSpacing: '-0.04em', color: GREEN, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums'}}>+{nb(ci(f, [1448, 1480], [0, 12480], EXPO))} $</div>
    </Box></In>
    <In f={f} at={1456} out={1483}><Tag light={false} style={{color: MUTE}}>montant d'exemple</Tag></In>
  </Stage>
);
const Outro: React.FC<{f: number}> = ({f}) => (
  <Stage>
    <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
      {[['🪑', 'Chaises'], ['🥤', 'Distributeurs'], ['', 'Jeux Roblox']].map(([e, l], i) => {
        const fav = i === 2, k = fav ? sp(f, 1600, 10, 200) : 0, dim = fav ? 0 : ci(f, [1596, 1612], [0, 1]);
        return (
          <In key={l} f={f} at={1492 + i * 9}><Box light={fav && k > 0.5} style={{width: 250, padding: '28px 0 24px', textAlign: 'center', opacity: 1 - 0.6 * dim, transform: `scale(${1 + 0.12 * k - 0.06 * dim})`, position: 'relative'}}>
            {fav ? <Roblox size={84} color={k > 0.5 ? INK : '#fff'} /> : <Emo c={e} size={84} />}
            <div style={{fontSize: 34, fontWeight: 700, marginTop: 12}}>{l}</div>
            {fav ? <Emo c="👑" size={72} style={{position: 'absolute', top: -50, left: 89, transform: `scale(${sp(f, 1591, 9, 240)}) rotate(-8deg)`}} /> : null}
          </Box></In>
        );
      })}
    </div>
    <div style={{display: 'flex', gap: 14, height: 50, marginTop: 26}}>
      <In f={f} at={1646} hold><Tag><Emo c="🎮" size={30} /> fun</Tag></In>
      <In f={f} at={1668} hold><Tag style={{color: '#0A7A45'}}><Emo c="💰" size={30} /> très rentable</Tag></In>
    </div>
  </Stage>
);

/* ───────── DARK: the method, on real Builblox screens ───────── */
const WW = 940, WH = 690, SC = WW / 1280, WX = 70, WY = 124;
type Cam = {t: number; x: number; y: number; z: number};
const CAM: Cam[] = [
  {t: 1004, x: 640, y: 380, z: 1}, {t: 1046, x: 640, y: 380, z: 1}, {t: 1058, x: 330, y: 300, z: 1.7}, {t: 1078, x: 420, y: 330, z: 1.5},
  {t: 1090, x: 470, y: 230, z: 2.1}, {t: 1122, x: 470, y: 250, z: 2.1}, {t: 1136, x: 400, y: 440, z: 2.3}, {t: 1164, x: 400, y: 450, z: 2.45},
  {t: 1172, x: 640, y: 420, z: 1.05}, {t: 1194, x: 640, y: 420, z: 1.12},
];
const cam = (f: number) => {
  let i = 0; while (i < CAM.length - 2 && f >= CAM[i + 1].t) i++;
  const a = CAM[i], b = CAM[i + 1], u = ci(f, [a.t, b.t], [0, 1], INOUT);
  return {x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, z: a.z + (b.z - a.z) * u};
};
const MP: [number, number, number][] = [[1030, 900, 700], [1058, 72, 134], [1084, 200, 190], [1091, 344, 166], [1100, 344, 190], [1108, 340, 239], [1128, 420, 330], [1146, 366, 420], [1168, 366, 420]];
const CLICKS = [1060, 1092, 1109];
const Mouse: React.FC<{x: number; y: number; click?: number; f: number}> = ({x, y, click = -99, f}) => {
  const k = f - click;
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 20}}>
      {k >= 0 && k < 14 ? <div style={{position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', border: `5px solid ${BLUE}`, opacity: 1 - k / 14, transform: `scale(${0.3 + k / 10})`}} /> : null}
      <svg width="54" height="54" viewBox="0 0 24 24" style={{transform: `scale(${k >= 0 && k < 6 ? 0.82 : 1})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.45))'}}><path d="M4 2l15 9-6.5 1.6L9 19z" fill="#0B0D12" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    </div>
  );
};
const Shot: React.FC<{name: string}> = ({name}) => <Img src={staticFile(`cap/${name}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 'auto'}} />;
const Url: React.FC<{f: number; text: string; at: number}> = ({f, text, at}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 36, display: 'flex', justifyContent: 'center'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, width: 560, height: 64, padding: '0 28px', borderRadius: 32, background: '#fff', color: INK, fontFamily: SANS, fontSize: 36, fontWeight: 700, boxSizing: 'border-box', boxShadow: '0 0 0 6px rgba(79,116,255,0.25), 0 20px 50px -16px #000', transform: `scale(${0.9 + 0.1 * sp(f, at, 12, 200)})`, opacity: sp(f, at)}}>
      <span style={{fontSize: 24}}><Emo c="🔒" size={30} /></span>{text}
    </div>
  </div>
);
const Win: React.FC<{children: React.ReactNode; f: number; at: number}> = ({children, f, at}) => (
  <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 26, background: '#fff', overflow: 'hidden', boxShadow: '0 40px 110px -30px rgba(79,116,255,0.5), 0 0 0 1.5px rgba(255,255,255,0.14)', transform: `translateY(${(1 - sp(f, at, 16, 150)) * 60}px) scale(${0.94 + 0.06 * sp(f, at, 16, 150)})`, opacity: sp(f, at)}}>{children}</div>
);
const IDEA = 'Un jeu où tu élèves des animaux, tu les vends et tu agrandis ta ferme. Map colorée, boutique et classement.';
const Method: React.FC<{f: number}> = ({f}) => {
  const corner = (a: number, b: number, t: React.ReactNode) => <In f={f} at={a} out={b} style={{position: 'absolute', right: WX + 16, top: WY + WH - 30}}><Tag style={{boxShadow: '0 12px 30px -8px #000'}}>{t}</Tag></In>;
  let body: React.ReactNode;
  if (f < 1194) {
    const c = cam(f), s = SC * c.z, tx = WW / 2 - c.x * s, ty = WH / 2 - c.y * s;
    const shot = f < 1060 ? 'home_typed' : f < 1092 ? 'tb0' : f < 1109 ? 'tb1' : f < 1168 ? 'tb2' : 'game0';
    let i = 0; while (i < MP.length - 2 && f >= MP[i + 1][0]) i++;
    const u = ci(f, [MP[i][0], MP[i + 1][0]], [0, 1], INOUT), mx = MP[i][1] + (MP[i + 1][1] - MP[i][1]) * u, my = MP[i][2] + (MP[i + 1][2] - MP[i][2]) * u;
    const click = CLICKS.reduce((m, k) => (f >= k ? k : m), -99), ring = sp(f, 1142, 12, 200), flash = ci(f, [1180, 1183, 1192], [0, 1, 0]);
    body = (
      <>
        <Url f={f} at={1008} text={'builblox.com'.slice(0, Math.max(0, Math.round((f - 1012) / 1.6)))} />
        <Win f={f} at={1016}>
          <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${Math.min(0, Math.max(WW - 1280 * s, tx))}px, ${Math.min(0, ty)}px) scale(${s})`}}>
            <Shot name={shot} />
            {shot === 'home_typed' ? <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: '#fff'}} /> : null}
            {shot === 'tb2' && f >= 1140 ? <div style={{position: 'absolute', left: 279, top: 266, width: 173, height: 340, borderRadius: 14, border: `4px solid ${BLUE}`, boxShadow: `0 0 0 ${2000 * ring}px rgba(11,13,18,${0.45 * ring})`, opacity: ring}} /> : null}
            {f < 1168 ? <Mouse x={mx} y={my} f={f} click={click} /> : null}
          </div>
          {flash > 0 ? <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} /> : null}
          {f >= 1178 ? <div style={{position: 'absolute', inset: 16 * ci(f, [1178, 1186], [0, 1], EXPO), border: `6px dashed ${BLUE}`, borderRadius: 18, opacity: ci(f, [1178, 1182], [0, 1])}} /> : null}
        </Win>
        {corner(1052, 1082, <><Emo c="📈" size={30} /> TrackBlox</>)}
        {corner(1094, 1126, <><Emo c="🗓" size={30} /> 30 derniers jours</>)}
        {corner(1142, 1168, <><Emo c="🔥" size={30} /> +721 % · $227,8 k / mois</>)}
        {corner(1180, 1194, <><Emo c="📸" size={30} /> screen</>)}
      </>
    );
  } else if (f < 1290) {
    const ASK = 'Fais-moi une idée de jeu similaire', sent = f >= 1256;
    const typed = ASK.slice(0, Math.max(0, Math.round((f - 1214) * 1.05))), n = Math.max(0, Math.round((f - 1263) * 4.2));
    const up = sp(f, 1256, 16, 190);
    body = (
      <>
        <Url f={f} at={1194} text="chatgpt.com" />
        <Win f={f} at={1194}>
          <div style={{position: 'absolute', inset: 0, fontFamily: SANS, color: INK}}>
            <div style={{position: 'absolute', left: 32, top: 26, display: 'flex', alignItems: 'center', gap: 14, fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em'}}><Img src={staticFile('cap/openai.svg')} style={{width: 48, height: 48}} />ChatGPT</div>
            {!sent ? <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontSize: 50, fontWeight: 600, letterSpacing: '-0.03em', opacity: sp(f, 1198)}}>Comment puis-je t'aider ?</div> : (
              <>
                <div style={{position: 'absolute', right: 40, top: 100, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, opacity: up, transform: `translateY(${(1 - up) * 240}px)`}}>
                  <div style={{width: 230, height: 130, borderRadius: 18, overflow: 'hidden', border: '2px solid #E3E4EA', position: 'relative'}}><Img src={staticFile('cap/game0.jpg')} style={{position: 'absolute', left: -136, top: -4, width: 460}} /></div>
                  <div style={{padding: '14px 24px', borderRadius: 28, background: '#F1F1F4', fontSize: 31, fontWeight: 500}}>{ASK}</div>
                </div>
                {f >= 1262 ? <div style={{position: 'absolute', left: 36, top: 322, display: 'flex', gap: 16, width: 800}}>
                  <div style={{width: 52, height: 52, borderRadius: 26, border: '2px solid #E3E4EA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Img src={staticFile('cap/openai.svg')} style={{width: 30, height: 30}} /></div>
                  <div style={{fontSize: 31, lineHeight: 1.36, fontWeight: 500, paddingTop: 4}}><b>Idée de jeu · </b>{IDEA.slice(0, n)}{n < IDEA.length ? <span style={{color: BLUE}}>▍</span> : null}</div>
                </div> : null}
              </>
            )}
            {/* the prompt box: screenshot attached, the ask typed, then sent */}
            <div style={{position: 'absolute', left: 40, right: 40, bottom: 34, borderRadius: 36, background: '#fff', border: `2.5px solid ${sent ? '#E3E4EA' : BLUE}`, boxShadow: sent ? '0 10px 30px -14px rgba(11,13,18,0.3)' : '0 0 0 7px rgba(79,116,255,0.16), 0 16px 40px -16px rgba(11,13,18,0.35)', padding: '20px 22px 18px 26px', transform: `translateY(${(1 - sp(f, 1197, 16, 160)) * 60}px) scale(${1 - 0.03 * ci(f, [1255, 1258, 1264], [0, 1, 0])})`, opacity: sp(f, 1197)}}>
              {!sent ? <div style={{width: 150, height: 86, borderRadius: 14, overflow: 'hidden', border: '2px solid #E3E4EA', position: 'relative', marginBottom: 14, transform: `scale(${sp(f, 1202, 11, 230)})`, transformOrigin: '0 100%'}}><Img src={staticFile('cap/game0.jpg')} style={{position: 'absolute', left: -88, top: -3, width: 300}} /></div> : null}
              <div style={{fontSize: 34, fontWeight: 500, minHeight: 46, color: sent || !typed ? '#9A9FAE' : INK}}>{sent ? 'Poser une question' : typed || 'Poser une question'}{!sent && typed ? <span style={{color: BLUE, opacity: f % 16 < 9 ? 1 : 0}}>|</span> : null}</div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12}}>
                <div style={{width: 52, height: 52, borderRadius: 26, border: '2px solid #E3E4EA', fontSize: 36, lineHeight: '46px', textAlign: 'center', color: '#5B6170'}}>+</div>
                <div style={{width: 58, height: 58, borderRadius: 29, background: !sent && typed.length > 3 ? INK : '#D5D7DE', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.18 * ci(f, [1254, 1257, 1262], [0, 1, 0])})`}}>
                  <svg width="30" height="30" viewBox="0 0 24 24"><path d="M12 19V6M6 12l6-6 6 6" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
            </div>
            {f >= 1240 && f < 1266 ? <Mouse x={ci(f, [1240, 1254], [600, 858], INOUT)} y={ci(f, [1240, 1254], [420, 622], INOUT)} f={f} click={1256} /> : null}
          </div>
        </Win>
      </>
    );
  } else if (f < 1352) {
    const z = ci(f, [1290, 1304, 1338, 1350], [1.25, 1.62, 1.62, 1.75], INOUT), s = SC * z, paste = ci(f, [1306, 1309], [0, 1]);
    body = (
      <>
        <Url f={f} at={1290} text="builblox.com" />
        <Win f={f} at={1290}>
          <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${WW / 2 - 765 * s}px, ${WH / 2 - 300 * s}px) scale(${s})`}}>
            <Shot name="home_typed" />
            <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: '#fff', opacity: 1 - paste}} />
            {f >= 1306 && f < 1322 ? <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: 'rgba(51,95,255,0.22)', borderRadius: 8, opacity: 1 - ci(f, [1312, 1322], [0, 1])}} /> : null}
            <Mouse x={ci(f, [1322, 1338], [820, 1092], INOUT)} y={ci(f, [1322, 1338], [470, 388], INOUT)} f={f} click={1340} />
          </div>
        </Win>
        {corner(1308, 1352, <>⌘V · prompt collé</>)}
      </>
    );
  } else {
    const pub = f >= 1418;
    body = (
      <>
        <Url f={f} at={1352} text="builblox.com" />
        <Win f={f} at={1352}>
          <Sequence from={1352} layout="none"><OffthreadVideo src={staticFile('clips/g4.mp4')} muted style={{position: 'absolute', left: 0, top: 0, width: WW, height: WH, objectFit: 'cover', transform: `scale(${1.02 + (f - 1352) * 0.0012})`}} /></Sequence>
          <div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${ci(f, [1352, 1356, 1366], [1, 0.8, 0])})`}} />
          <div style={{position: 'absolute', right: 26, bottom: 26, display: 'flex', alignItems: 'center', gap: 12, padding: '18px 30px', borderRadius: 22, background: pub ? '#12B76A' : BLUE, color: '#fff', fontFamily: SANS, fontSize: 36, fontWeight: 700, boxShadow: '0 16px 40px -10px rgba(0,0,0,0.7)', transform: `scale(${sp(f, 1398, 12, 220) * (1 - 0.08 * ci(f, [1416, 1419, 1424], [0, 1, 0]))})`, transformOrigin: '100% 100%'}}><Roblox size={38} />{pub ? 'Publié sur Roblox ✓' : 'Publier sur Roblox'}</div>
          {f >= 1404 && f < 1432 ? <Mouse x={ci(f, [1404, 1416], [420, 720], INOUT)} y={ci(f, [1404, 1416], [380, 620], INOUT)} f={f} click={1418} /> : null}
        </Win>
        <In f={f} at={1378} out={1438} style={{position: 'absolute', left: WX + 16, top: WY - 26}}><Tag style={{background: '#12B76A', color: '#fff'}}>✓ ton jeu est prêt</Tag></In>
      </>
    );
  }
  return <>{body}</>;
};

/* ───────── sound effects under his voice ───────── */
const SFX: [string, number, number][] = [
  ['s_swish1', 3, 0.2], ['s_swish2', 104, 0.2], ['s_swish3', 145, 0.22], ['s_pop', 215, 0.26], ['s_pop', 269, 0.22], ['s_pop', 281, 0.22], ['s_pop', 303, 0.22], ['s_ding', 352, 0.2],
  ['s_swish1', 408, 0.2], ['s_swish2', 461, 0.22], ['s_pop', 489, 0.24], ['s_pop', 517, 0.24], ['s_tap', 547, 0.26], ['s_ding', 604, 0.16],
  ['s_swish3', 607, 0.2], ['s_swish1', 675, 0.22], ['s_pop', 730, 0.24], ['s_chime', 798, 0.2], ['s_pop', 854, 0.22], ['s_thump', 909, 0.3], ['s_swish2', 948, 0.2],
  ['s_swish3', 1003, 0.24], ['s_tap', 1060, 0.3], ['s_tap', 1092, 0.3], ['s_tap', 1109, 0.3], ['s_pop', 1142, 0.24], ['s_thump', 1181, 0.26], ['s_swish1', 1194, 0.18], ['s_pop', 1202, 0.2], ['s_tap', 1256, 0.3],
  ['s_swish2', 1290, 0.18], ['s_pop', 1307, 0.26], ['s_tap', 1340, 0.3], ['s_swish3', 1352, 0.18], ['s_chime', 1378, 0.22], ['s_tap', 1418, 0.3], ['s_swish1', 1438, 0.18], ['s_ding', 1480, 0.18],
  ['s_pop', 1492, 0.22], ['s_pop', 1501, 0.22], ['s_pop', 1510, 0.22], ['s_chime', 1600, 0.22], ['s_pop', 1646, 0.22], ['s_pop', 1668, 0.22],
];

export const Short: React.FC = () => {
  const f = useCurrentFrame();
  const split = amount(f, SPLITS), dark = amount(f, DARKS);
  const drift = 1.02 + 0.012 * Math.sin(f / 70);
  const seam = SEAM * split;
  return (
    <AbsoluteFill style={{background: BG}}>
      <AbsoluteFill style={{transform: `translateY(${split * SHIFT + dark * 1300}px) scale(${drift})`, transformOrigin: '50% 45%', opacity: 1 - dark}}>
        <OffthreadVideo src={staticFile('src/talk.mp4')} style={{width: 1080, height: 1920}} />
      </AbsoluteFill>
      {/* the dark panel: it comes down as he slides, with a soft seam */}
      {split > 0.01 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: seam + 130, background: `linear-gradient(180deg, ${BG} 0, ${BG} ${Math.max(0, seam - 90)}px, rgba(21,22,29,0) ${seam + 130}px)`}}>
          <div style={{position: 'absolute', left: 90, right: 90, top: seam - 420, height: 440, background: 'radial-gradient(closest-side, rgba(79,116,255,0.26), rgba(79,116,255,0))', opacity: split}} />
        </div>
      ) : null}
      {dark > 0.01 ? <AbsoluteFill style={{opacity: dark, background: `radial-gradient(ellipse 70% 40% at 50% 46%, rgba(79,116,255,0.2), rgba(21,22,29,0) 70%), ${BG}`}} /> : null}
      {split < 0.5 && dark < 0.5 ? <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.6), rgba(0,0,0,0) 34%)'}} /> : null}

      <Mark f={f} a={3} b={104} icon="trend" small="Les business les plus" big="rentables" bag />
      <Mark f={f} a={104} b={145} icon="bolt" small="Le dernier va te" big="choquer" hot />
      <Mark f={f} a={410} b={461} icon="vend" small="N° 2 · Distributeurs" big="automatiques" />
      <Mark f={f} a={609} b={675} icon="pad" small="N° 3 · Créer des jeux" big="Roblox" orbit />
      <Mark f={f} a={950} b={1003} icon="code" small="Plus besoin de" big="coder" hot />

      <div style={{position: 'absolute', inset: 0, opacity: split > 0.6 ? 1 : 0}}>
        {f >= 147 && f < 408 ? <Chairs f={f} /> : null}
        {f >= 463 && f < 607 ? <Vend f={f} /> : null}
        {f >= 677 && f < 948 ? <Games f={f} /> : null}
        {f >= 1438 && f < 1484 ? <Pay f={f} /> : null}
        {f >= 1486 ? <Outro f={f} /> : null}
      </div>
      {f >= 1004 && f < 1438 ? <div style={{position: 'absolute', inset: 0, opacity: split}}><Method f={f} /></div> : null}

      <Subs f={f} y={dark > 0.5 ? 1340 : split > 0.5 ? SEAM + 30 : 1320} />
      <Audio src={staticFile('src/music.wav')} volume={0.1} />
      {SFX.map(([n, at, v], i) => <Sequence key={i} from={at} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx/${n}.wav`)} volume={v * 0.6} /></Sequence>)}
    </AbsoluteFill>
  );
};
