import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring as rspring, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';

/* A talking-head short (1080×1920) with illustrations above the speaker, timed on the words he says.
   Parts 1 and 2 use cards in the free space over his head; part 3 slides him down and plays real Builblox screens. */
const SANS = 'Geist';
[400, 500, 600, 700].forEach((w) => loadFont({family: SANS, url: staticFile(`geist-latin-${w}-normal.woff2`), weight: String(w)}));
export const DURATION = 1700;
const EXPO = Easing.bezier(0.16, 1, 0.3, 1), IN = Easing.bezier(0.7, 0, 0.84, 0), INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const ci = (f: number, a: number[], b: number[], easing?: (n: number) => number) => interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
const sp = (f: number, at: number, damping = 13, stiffness = 170) => (f < at ? 0 : rspring({frame: f - at, fps: 30, config: {damping, stiffness, mass: 0.7}}));
const BLUE = '#335FFF', INK = '#0B0D12', GREY = '#6B7385', GREEN = '#12B76A', RED = '#F04438', LINE = '#E6E9F0';
const nb = (n: number) => Math.round(n).toLocaleString('en-US').replace(/,/g, ' ');

/* ───────── building blocks ───────── */
/* a white card that drops in at `a` and leaves at `b` */
const Card: React.FC<{f: number; a: number; b: number; x?: number; y?: number; w?: number; h?: number; children: React.ReactNode; dark?: boolean; tilt?: number}> = ({f, a, b, x = 50, y = 64, w = 980, h = 430, children, dark, tilt = 0}) => {
  if (f < a || f >= b) return null;
  const p = sp(f, a), out = ci(f, [b - 5, b], [0, 1], IN);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 44, background: dark ? '#0E1326' : '#fff', boxShadow: '0 40px 90px -30px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.08)', overflow: 'hidden', fontFamily: SANS, color: dark ? '#fff' : INK,
      transform: `translateY(${(1 - p) * -520 - out * 80}px) scale(${0.86 + 0.14 * p - 0.08 * out}) rotate(${(1 - p) * -5 + tilt}deg)`, opacity: Math.min(1, p * 3) * (1 - out)}}>
      {children}
    </div>
  );
};
const Pop: React.FC<{f: number; at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number}> = ({f, at, children, style, from = 40}) => {
  const p = sp(f, at, 11, 220);
  return <div style={{...style, opacity: Math.min(1, p * 2.5), transform: `${style?.transform ?? ''} translateY(${(1 - p) * from}px) scale(${0.6 + 0.4 * p})`}}>{children}</div>;
};
const Num: React.FC<{f: number; at: number; n: number}> = ({f, at, n}) => {
  const p = sp(f, at, 9, 240);
  return <div style={{width: 132, height: 132, borderRadius: 38, background: BLUE, color: '#fff', fontSize: 96, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${p}) rotate(${(1 - p) * -40}deg)`, boxShadow: '0 18px 40px -12px rgba(51,95,255,0.8)'}}>{n}</div>;
};
const Emo: React.FC<{c: string; size: number; style?: React.CSSProperties}> = ({c, size, style}) => <span style={{fontSize: size, lineHeight: 1, fontFamily: '"Noto Color Emoji", sans-serif', display: 'inline-block', ...style}}>{c}</span>;
const Chip: React.FC<{f: number; at: number; emo: string; label: string; plus?: string}> = ({f, at, emo, label, plus}) => (
  <Pop f={f} at={at} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: 270, padding: '22px 0 20px', borderRadius: 30, background: '#F4F6FB', border: `2px solid ${LINE}`}}>
    <Emo c={emo} size={84} />
    <div style={{fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em'}}>{label}</div>
    {plus ? <div style={{fontSize: 34, fontWeight: 700, color: GREEN, opacity: ci(f, [at + 6, at + 11], [0, 1]), transform: `translateY(${ci(f, [at + 6, at + 14], [14, 0], EXPO)}px)`}}>{plus}</div> : null}
  </Pop>
);
const Title: React.FC<{f: number; at: number; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({f, at, children, size = 64, style}) => {
  const p = sp(f, at, 14);
  return <div style={{fontSize: size, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.04, opacity: Math.min(1, p * 2), transform: `translateX(${(1 - p) * 60}px)`, ...style}}>{children}</div>;
};
const Roblox: React.FC<{size: number; color?: string}> = ({size, color = INK}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink: 0}}><g transform="rotate(15 50 50)"><path fill={color} fillRule="evenodd" d="M10 10h80v80H10Z M39 39v22h22V39Z" /></g></svg>
);
/* a vending machine drawn in CSS */
const Vending: React.FC<{f: number; s?: number}> = ({f, s = 1}) => (
  <div style={{width: 190 * s, height: 290 * s, borderRadius: 22 * s, background: 'linear-gradient(160deg, #3F6BFF, #1E3FD0)', position: 'relative', boxShadow: '0 20px 40px -16px rgba(30,63,208,0.8)', flexShrink: 0}}>
    <div style={{position: 'absolute', left: 16 * s, top: 16 * s, width: 112 * s, height: 190 * s, borderRadius: 12 * s, background: '#DDE7FF', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 * s, padding: 8 * s, boxSizing: 'border-box'}}>
      {['#FF5A5A', '#FFB020', '#12B76A', '#335FFF', '#FF5A5A', '#B26BFF', '#FFB020', '#12B76A', '#FF5A5A', '#335FFF', '#B26BFF', '#FFB020'].map((c, i) => <div key={i} style={{borderRadius: 6 * s, background: c, opacity: 0.55 + 0.45 * Math.abs(Math.sin(f / 9 + i))}} />)}
    </div>
    <div style={{position: 'absolute', right: 16 * s, top: 20 * s, width: 34 * s, height: 60 * s, borderRadius: 8 * s, background: '#0B1A66'}} />
    <div style={{position: 'absolute', right: 22 * s, top: 92 * s, width: 22 * s, height: 22 * s, borderRadius: '50%', background: '#FFD25E'}} />
    <div style={{position: 'absolute', left: 16 * s, bottom: 20 * s, width: 158 * s, height: 44 * s, borderRadius: 10 * s, background: '#0B1A66'}} />
  </div>
);
const Mouse: React.FC<{x: number; y: number; click?: number; f: number}> = ({x, y, click = -99, f}) => {
  const k = f - click, press = k >= 0 && k < 6 ? 0.82 : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, zIndex: 20, pointerEvents: 'none'}}>
      {k >= 0 && k < 14 ? <div style={{position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: '50%', border: `5px solid ${BLUE}`, opacity: 1 - k / 14, transform: `scale(${0.3 + k / 10})`}} /> : null}
      <svg width="58" height="58" viewBox="0 0 24 24" style={{transform: `scale(${press})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 8px rgba(0,0,0,0.45))'}}><path d="M4 2l15 9-6.5 1.6L9 19z" fill="#0B0D12" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
    </div>
  );
};

/* ───────── part 0 · the hook ───────── */
const Hook: React.FC<{f: number}> = ({f}) => (
  <>
    <Card f={f} a={3} b={104}>
      <div style={{padding: '46px 56px'}}>
        <Title f={f} at={5} size={70}>Les business les plus</Title>
        <Title f={f} at={38} size={104} style={{color: BLUE, marginTop: 4}}>rentables</Title>
        <div style={{display: 'flex', gap: 16, marginTop: 30}}>
          {[0, 1, 2, 3, 4].map((i) => <Pop key={i} f={f} at={62 + i * 5} style={{padding: '12px 26px', borderRadius: 40, background: '#E7F8EF', color: GREEN, fontSize: 44, fontWeight: 700}}>+€{'€'.repeat(i > 2 ? 2 : i)}</Pop>)}
        </div>
      </div>
      <Emo c="💰" size={170} style={{position: 'absolute', right: 56, top: 150, transform: `rotate(${Math.sin(f / 7) * 8}deg) scale(${sp(f, 60, 8)})`}} />
    </Card>
    <Card f={f} a={104} b={146}>
      <div style={{display: 'flex', gap: 26, padding: '50px 46px 0', justifyContent: 'center'}}>
        {[1, 2, 3].map((n) => {
          const last = n === 3, sh = last ? Math.sin(f * 1.7) * ci(f, [118, 124, 140], [0, 7, 3]) : 0;
          return (
            <Pop key={n} f={f} at={106 + n * 4} style={{width: 270, height: 250, borderRadius: 34, background: last ? INK : '#F4F6FB', border: `2px solid ${last ? INK : LINE}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, transform: `rotate(${sh}deg)`}}>
              <div style={{fontSize: 34, fontWeight: 600, color: last ? '#9AA7FF' : GREY}}>N° {n}</div>
              <div style={{fontSize: 130, fontWeight: 700, lineHeight: 1, color: last ? '#fff' : '#C9D0DE'}}>{last ? '?' : '•••'}</div>
            </Pop>
          );
        })}
      </div>
      <Title f={f} at={124} size={50} style={{textAlign: 'center', marginTop: 26}}>Le dernier va te <span style={{color: BLUE}}>choquer</span></Title>
    </Card>
  </>
);

/* ───────── part 1 · renting chairs ───────── */
const Chairs: React.FC<{f: number}> = ({f}) => (
  <>
    <Card f={f} a={145} b={212}>
      <div style={{display: 'flex', alignItems: 'center', gap: 36, padding: '54px 56px'}}>
        <Num f={f} at={149} n={1} />
        <div>
          <Title f={f} at={166} size={84}>Louer des <span style={{color: BLUE}}>chaises</span></Title>
          <Title f={f} at={188} size={46} style={{color: GREY, fontWeight: 500, marginTop: 10}}>pour les événements</Title>
        </div>
      </div>
      <div style={{position: 'absolute', left: 60, bottom: 34, display: 'flex', gap: 10}}>
        {Array.from({length: 9}, (_, i) => <Emo key={i} c="🪑" size={86} style={{transform: `translateY(${(1 - sp(f, 172 + i * 3, 9, 260)) * 200}px)`}} />)}
      </div>
    </Card>
    <Card f={f} a={212} b={313}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '36px 40px 0'}}>
        <Pop f={f} at={216} style={{width: 216, height: 300, flexShrink: 0, borderRadius: 30, background: INK, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
          <Emo c="🪑" size={100} />
          <div style={{fontSize: 34, fontWeight: 600}}>Achat</div>
          <div style={{fontSize: 52, fontWeight: 700, color: '#9AB0FF', whiteSpace: 'nowrap', transform: `scale(${1 + 0.25 * ci(f, [232, 236, 244], [0, 1, 0])})`}}>1 fois</div>
        </Pop>
        <svg width="50" height="60" viewBox="0 0 50 60" style={{opacity: ci(f, [250, 258], [0, 1]), flexShrink: 0}}><path d="M4 30h36M26 12l16 18-16 18" fill="none" stroke={BLUE} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <div style={{display: 'flex', gap: 12, transform: 'scale(0.78)', transformOrigin: '0 50%', flexShrink: 0}}>
          <Chip f={f} at={269} emo="💍" label="Mariage" plus="+ €" />
          <Chip f={f} at={281} emo="🎂" label="Anniversaire" plus="+ €" />
          <Chip f={f} at={303} emo="🎉" label="Fête" plus="+ €" />
        </div>
      </div>
      <Title f={f} at={254} size={40} style={{position: 'absolute', left: 300, bottom: 30, color: GREY, fontWeight: 500}}>Louées à <span style={{color: INK, fontWeight: 700}}>chaque</span> événement</Title>
    </Card>
    <Card f={f} a={313} b={409}>
      <div style={{padding: '40px 54px'}}>
        <Title f={f} at={316} size={56}>Remboursées en <span style={{color: BLUE}}>quelques locations</span></Title>
        <div style={{marginTop: 22, height: 44, borderRadius: 22, background: '#EEF1F6', overflow: 'hidden', position: 'relative'}}>
          <div style={{width: `${ci(f, [322, 352], [0, 100], INOUT)}%`, height: '100%', background: `linear-gradient(90deg, ${BLUE}, ${GREEN})`, borderRadius: 22}} />
          <div style={{position: 'absolute', right: 18, top: 4, fontSize: 30, fontWeight: 700, color: '#fff', opacity: ci(f, [350, 356], [0, 1])}}>100 % ✓</div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 16, height: 170, marginTop: 26}}>
          {[1, 2, 3, 4, 5, 6].map((y) => {
            const p = sp(f, 366 + y * 6, 10, 220);
            return (
              <div key={y} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                <div style={{fontSize: 26, fontWeight: 700, color: GREEN, opacity: p}}>+€</div>
                <div style={{width: '100%', height: (40 + y * 16) * p, borderRadius: 12, background: GREEN, opacity: 0.35 + 0.65 * (y / 6)}} />
                <div style={{fontSize: 24, color: GREY, fontWeight: 500}}>an {y}</div>
              </div>
            );
          })}
          <Title f={f} at={382} size={40} style={{width: 250, marginLeft: 10, alignSelf: 'center'}}>pendant des <span style={{color: GREEN}}>années</span></Title>
        </div>
      </div>
    </Card>
  </>
);

/* ───────── part 2 · vending machines ───────── */
const Vend: React.FC<{f: number}> = ({f}) => (
  <>
    <Card f={f} a={408} b={463}>
      <div style={{display: 'flex', alignItems: 'center', gap: 34, padding: '50px 50px'}}>
        <Num f={f} at={412} n={2} />
        <div style={{flex: 1}}>
          <Title f={f} at={425} size={76}>Distributeurs</Title>
          <Title f={f} at={444} size={76} style={{color: BLUE}}>automatiques</Title>
        </div>
        <div style={{transform: `scale(${sp(f, 428, 9)}) rotate(${Math.sin(f / 6) * 2}deg)`}}><Vending f={f} s={1.05} /></div>
      </div>
    </Card>
    <Card f={f} a={463} b={529}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, padding: '44px 40px 0'}}>
        <Chip f={f} at={489} emo="🏋️" label="Salle de sport" />
        <Pop f={f} at={466} style={{}}><Vending f={f} s={0.92} /></Pop>
        <Chip f={f} at={517} emo="🏢" label="Bureau" />
      </div>
      <Title f={f} at={468} size={42} style={{textAlign: 'center', marginTop: 16, color: GREY, fontWeight: 500}}>Tu en poses <span style={{color: INK, fontWeight: 700}}>un</span></Title>
    </Card>
    <Card f={f} a={529} b={569}>
      <div style={{padding: '40px 50px'}}>
        <Title f={f} at={532} size={60}>Remplir <span style={{color: BLUE}}>1 fois</span> par semaine</Title>
        <div style={{display: 'flex', gap: 14, marginTop: 36}}>
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => {
            const on = i === 0, p = sp(f, 536 + i * 2, 12);
            return (
              <div key={i} style={{flex: 1, height: 170, borderRadius: 24, background: on ? BLUE : '#F4F6FB', border: `2px solid ${on ? BLUE : LINE}`, color: on ? '#fff' : GREY, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, transform: `scale(${p * (on ? 1 + 0.08 * ci(f, [547, 551, 558], [0, 1, 0]) : 1)})`}}>
                <div style={{fontSize: 38, fontWeight: 700}}>{d}</div>
                {on ? <Emo c="📦" size={62} style={{transform: `scale(${sp(f, 547, 8, 260)})`}} /> : <div style={{width: 20, height: 20, borderRadius: '50%', background: '#D5DAE5'}} />}
              </div>
            );
          })}
        </div>
      </div>
    </Card>
    <Card f={f} a={569} b={608} dark>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 80% 10%, #2B3C9A, #0B1026 60%)'}} />
      {Array.from({length: 22}, (_, i) => <div key={i} style={{position: 'absolute', left: (i * 137) % 960, top: (i * 61) % 240, width: 5, height: 5, borderRadius: '50%', background: '#fff', opacity: 0.3 + 0.7 * Math.abs(Math.sin(f / 6 + i))}} />)}
      <Emo c="🌙" size={130} style={{position: 'absolute', right: 56, top: 36, transform: `scale(${sp(f, 586, 9)})`}} />
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 40, padding: '44px 54px'}}>
        <Vending f={f} s={1.0} />
        <div>
          <Title f={f} at={572} size={52} style={{color: '#B9C4FF', fontWeight: 500}}>Il encaisse</Title>
          <div style={{fontSize: 130, fontWeight: 700, letterSpacing: '-0.05em', color: '#7CF0B3', lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>+{nb(ci(f, [574, 606], [0, 384]))} €</div>
          <Title f={f} at={586} size={44} style={{color: '#fff'}}>pendant que tu dors <Emo c="😴" size={50} /></Title>
        </div>
      </div>
      {Array.from({length: 7}, (_, i) => { const k = (f - 574 - i * 4) % 26; return k >= 0 && f > 574 + i * 4 ? <Emo key={i} c="🪙" size={46} style={{position: 'absolute', left: 80 + ((i * 53) % 120), top: 300 - k * 9, opacity: 1 - k / 26}} /> : null; })}
    </Card>
  </>
);

/* ───────── part 3 · Roblox games: the numbers ───────── */
const Games: React.FC<{f: number}> = ({f}) => (
  <>
    <Card f={f} a={607} b={676}>
      <div style={{display: 'flex', alignItems: 'center', gap: 34, padding: '40px 50px 0'}}>
        <Num f={f} at={611} n={3} />
        <div style={{flex: 1}}>
          <Title f={f} at={638} size={72}>Créer des jeux</Title>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 4, opacity: sp(f, 660), transform: `scale(${0.7 + 0.3 * sp(f, 660, 8, 260)})`, transformOrigin: '0 50%'}}><Roblox size={84} color={BLUE} /><span style={{fontSize: 96, fontWeight: 700, letterSpacing: '-0.04em', color: BLUE}}>Roblox</span></div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 28, display: 'flex', gap: 14, transform: `translateX(${-f * 3 % 1000 + 60}px)`}}>
        {Array.from({length: 16}, (_, i) => <Img key={i} src={staticFile(`thumbs/g0${i % 8}.jpg`)} style={{width: 224, height: 126, objectFit: 'cover', borderRadius: 18, opacity: sp(f, 640 + (i % 8) * 2)}} />)}
      </div>
    </Card>
    <Card f={f} a={676} b={727}>
      <div style={{display: 'flex', alignItems: 'center', gap: 40, padding: '70px 60px'}}>
        <Emo c="🧸" size={200} style={{transform: `scale(${sp(f, 680, 9)}) rotate(${Math.sin(f / 5) * 5}deg)`, filter: f >= 722 ? 'grayscale(1)' : undefined}} />
        <div style={{position: 'relative'}}>
          <Title f={f} at={682} size={46} style={{color: GREY, fontWeight: 500}}>« Tout le monde pense que c'est…</Title>
          <Title f={f} at={700} size={86} style={{marginTop: 8}}>un jeu pour enfants »</Title>
          <div style={{position: 'absolute', left: -10, top: 96, height: 12, borderRadius: 6, background: RED, width: `${ci(f, [719, 726], [0, 104], EXPO)}%`, transform: 'rotate(-3deg)'}} />
        </div>
      </div>
    </Card>
    <Card f={f} a={727} b={851}>
      {Array.from({length: 14}, (_, i) => { const k = f - 796 - i; return k >= 0 && k < 30 ? <Emo key={i} c="💵" size={56} style={{position: 'absolute', left: 60 + ((i * 71) % 860), top: 30 + k * (7 + (i % 4)), opacity: 0.55 * (1 - k / 30), transform: `rotate(${k * (i % 2 ? 9 : -9)}deg)`}} /> : null; })}
      <div style={{padding: '36px 54px', textAlign: 'center', position: 'relative'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, fontSize: 40, fontWeight: 600, color: GREY}}><Roblox size={42} color={GREY} /> Roblox a reversé en 1 an</div>
        <div style={{fontSize: 190, fontWeight: 700, letterSpacing: '-0.06em', lineHeight: 1.02, color: BLUE, fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.1 * ci(f, [796, 800, 812], [0, 1, 0], EXPO)})`}}>{ci(f, [768, 798], [0, 1.7], EXPO).toFixed(1).replace('.', ',')} Md $</div>
        <Title f={f} at={822} size={52} style={{marginTop: 2}}>aux <span style={{color: BLUE}}>créateurs</span> de jeux</Title>
      </div>
    </Card>
    <Card f={f} a={851} b={949}>
      <div style={{display: 'flex', alignItems: 'center', gap: 30, padding: '46px 50px'}}>
        <div style={{width: 330}}>
          <Title f={f} at={854} size={50} style={{color: GREY, fontWeight: 500}}>Le top</Title>
          <Title f={f} at={862} size={120}>1 000</Title>
          <Title f={f} at={873} size={44} style={{color: GREY, fontWeight: 500}}>des jeux Roblox</Title>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16}}>{Array.from({length: 40}, (_, i) => <div key={i} style={{width: 24, height: 24, borderRadius: 7, background: BLUE, opacity: 0.25 + 0.75 * sp(f, 866 + i, 14), transform: `scale(${sp(f, 866 + i * 0.6, 12)})`}} />)}</div>
        </div>
        <div style={{flex: 1, borderRadius: 34, background: INK, color: '#fff', padding: '34px 36px', transform: `scale(${sp(f, 896, 10, 220)})`}}>
          <div style={{fontSize: 38, fontWeight: 500, color: '#9AA7C7'}}>gagne environ</div>
          <div style={{fontSize: 150, fontWeight: 700, letterSpacing: '-0.05em', lineHeight: 1.05, color: '#7CF0B3'}}>{ci(f, [909, 922], [0, 1], EXPO) < 1 ? nb(ci(f, [909, 922], [0, 1000000], EXPO)) : '1 M'} <span style={{fontSize: 100}}>$</span></div>
          <div style={{fontSize: 40, fontWeight: 600}}>par an, <span style={{color: '#9AB0FF'}}>chacun</span></div>
        </div>
      </div>
    </Card>
    <Card f={f} a={949} b={1004}>
      <div style={{display: 'flex', alignItems: 'center', gap: 36, padding: '50px 50px'}}>
        <div style={{width: 400, height: 320, borderRadius: 26, background: '#0E1326', padding: '26px 28px', boxSizing: 'border-box', fontFamily: 'ui-monospace, "DejaVu Sans Mono", monospace', fontSize: 27, lineHeight: 1.55, color: '#8FA2D8', position: 'relative', transform: `rotate(${ci(f, [990, 998], [0, -4], EXPO)}deg)`, opacity: 1 - 0.45 * ci(f, [990, 998], [0, 1])}}>
          {['local part = Instance', '  .new("Part")', 'part.Anchored = true', 'for i = 1, 100 do', '  spawn(enemy)', 'end'].map((l, i) => <div key={i} style={{opacity: sp(f, 953 + i * 3)}}>{l}</div>)}
          <div style={{position: 'absolute', left: -14, top: 150, height: 14, borderRadius: 7, background: RED, width: `${ci(f, [988, 996], [0, 107], EXPO)}%`, transform: 'rotate(-12deg)'}} />
        </div>
        <div style={{flex: 1}}>
          <Title f={f} at={964} size={50} style={{color: GREY, fontWeight: 500}}>Aujourd'hui</Title>
          <Title f={f} at={972} size={78}>plus besoin de <span style={{color: RED}}>coder</span></Title>
        </div>
      </div>
    </Card>
  </>
);

/* ───────── part 3 · the method, on real Builblox screens ───────── */
const B0 = 1004, B1 = 1484; // speaker slides down between these frames
const PW = 980, PH = 830, BAR = 70, SC = PW / 1280; // a browser panel showing 1280-wide captures
type Cam = {t: number; x: number; y: number; z: number};
const CAM: Cam[] = [ // focus point (capture px) and zoom over time
  {t: 1004, x: 640, y: 400, z: 1}, {t: 1046, x: 640, y: 400, z: 1}, {t: 1058, x: 330, y: 300, z: 1.7}, {t: 1078, x: 420, y: 330, z: 1.5},
  {t: 1090, x: 470, y: 230, z: 2.1}, {t: 1122, x: 470, y: 250, z: 2.1}, {t: 1136, x: 400, y: 440, z: 2.35}, {t: 1164, x: 400, y: 450, z: 2.5},
  {t: 1172, x: 640, y: 420, z: 1.05}, {t: 1194, x: 640, y: 420, z: 1.12},
];
const cam = (f: number) => {
  let i = 0; while (i < CAM.length - 2 && f >= CAM[i + 1].t) i++;
  const a = CAM[i], b = CAM[i + 1], u = ci(f, [a.t, b.t], [0, 1], INOUT);
  return {x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, z: a.z + (b.z - a.z) * u};
};
const MP: [number, number, number][] = [ // cursor path: frame, x, y (capture px)
  [1030, 900, 700], [1058, 72, 134], [1084, 200, 190], [1091, 344, 166], [1100, 344, 190], [1108, 340, 239], [1128, 420, 330], [1146, 366, 420], [1168, 366, 420],
];
const CLICKS = [1060, 1092, 1109];
const Shot: React.FC<{name: string; style?: React.CSSProperties}> = ({name, style}) => <Img src={staticFile(`cap/${name}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 'auto', ...style}} />;
const Browser: React.FC<{f: number; children: React.ReactNode; url: string}> = ({f, children, url}) => (
  <div style={{position: 'absolute', left: 50, top: 50, width: PW, height: PH, borderRadius: 34, background: '#fff', overflow: 'hidden', boxShadow: '0 50px 110px -30px #000, 0 0 0 1px rgba(255,255,255,0.1)', fontFamily: SANS}}>
    <div style={{height: BAR, background: '#F1F3F7', display: 'flex', alignItems: 'center', gap: 12, padding: '0 24px', borderBottom: `1px solid ${LINE}`}}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: '50%', background: c}} />)}
      <div style={{flex: 1, height: 44, marginLeft: 16, borderRadius: 22, background: '#fff', border: `1px solid ${LINE}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 27, fontWeight: 500, color: INK}}><span style={{color: GREEN, marginRight: 10, fontSize: 20}}>●</span>{url}{f % 16 < 8 && url.length < 12 ? <span style={{color: BLUE}}>|</span> : null}</div>
    </div>
    <div style={{position: 'relative', height: PH - BAR, overflow: 'hidden'}}>{children}</div>
  </div>
);
const IDEA = 'Un jeu où tu élèves des animaux, tu les vends et tu agrandis ta ferme. Map colorée, boutique et classement.';
const Method: React.FC<{f: number}> = ({f}) => {
  if (f < B0 - 2 || f >= B1 + 6) return null;
  const inn = sp(f, B0, 15, 150), out = ci(f, [B1 - 4, B1 + 6], [0, 1], IN);
  const wrap: React.CSSProperties = {transform: `translateY(${(1 - inn) * -950 - out * 950}px)`, position: 'absolute', inset: 0};
  const label = (a: number, b: number, n: string, t: React.ReactNode) => f >= a && f < b ? (
    <div style={{position: 'absolute', left: 80, top: 800, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 26px 14px 14px', borderRadius: 40, background: INK, color: '#fff', fontFamily: SANS, fontSize: 36, fontWeight: 600, boxShadow: '0 18px 40px -12px #000', transform: `scale(${sp(f, a, 11, 220)})`, transformOrigin: '0 50%', zIndex: 30}}>
      <span style={{width: 52, height: 52, borderRadius: '50%', background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>{n}</span>{t}
    </div>
  ) : null;
  let body: React.ReactNode = null;
  if (f < 1194) { // builblox.com → TrackBlox → last 30 days → a game that takes off → screenshot
    const c = cam(f), s = SC * c.z;
    const tx = PW / 2 - c.x * s, ty = (PH - BAR) / 2 - c.y * s;
    const shot = f < 1060 ? 'home_typed' : f < 1092 ? 'tb0' : f < 1109 ? 'tb1' : f < 1168 ? 'tb2' : 'game0';
    let i = 0; while (i < MP.length - 2 && f >= MP[i + 1][0]) i++;
    const u = ci(f, [MP[i][0], MP[i + 1][0]], [0, 1], INOUT), mx = MP[i][1] + (MP[i + 1][1] - MP[i][1]) * u, my = MP[i][2] + (MP[i + 1][2] - MP[i][2]) * u;
    const click = CLICKS.reduce((m, k) => (f >= k ? k : m), -99);
    const url = 'builblox.com'.slice(0, Math.max(0, Math.round((f - 1012) / 1.6)));
    const ring = sp(f, 1142, 10, 200), flash = ci(f, [1180, 1183, 1192], [0, 1, 0]);
    body = (
      <Browser f={f} url={url}>
        <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${Math.min(0, Math.max(PW - 1280 * s, tx))}px, ${Math.min(0, ty)}px) scale(${s})`}}>
          <Shot name={shot} />
          {shot === 'home_typed' ? <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: '#fff'}} /> : null}
          {shot === 'tb2' && f >= 1140 ? <div style={{position: 'absolute', left: 279, top: 266, width: 173, height: 340, borderRadius: 14, border: `4px solid ${BLUE}`, boxShadow: `0 0 0 ${2000 * ring}px rgba(11,13,18,${0.45 * ring})`, opacity: ring}} /> : null}
          {f < 1168 ? <Mouse x={mx} y={my} f={f} click={click} /> : null}
        </div>
        {flash > 0 ? <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} /> : null}
        {f >= 1178 ? <div style={{position: 'absolute', inset: 18 * ci(f, [1178, 1186], [0, 1], EXPO), border: `6px dashed ${BLUE}`, borderRadius: 20, opacity: ci(f, [1178, 1182], [0, 1])}} /> : null}
      </Browser>
    );
  } else if (f < 1290) { // the screenshot goes to ChatGPT, which answers with a similar game idea
    const sent = sp(f, 1200, 12), ask = sp(f, 1212, 12), ans = sp(f, 1236, 12);
    const n = Math.max(0, Math.round((f - 1240) * 2.6));
    body = (
      <Browser f={f} url="chatgpt.com">
        <div style={{position: 'absolute', inset: 0, background: '#fff', padding: '26px 34px', boxSizing: 'border-box'}}>
          <div style={{fontSize: 34, fontWeight: 700, color: INK, paddingBottom: 14, borderBottom: `1px solid ${LINE}`}}>ChatGPT</div>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12, marginTop: 22}}>
            <div style={{width: 380, height: 214, borderRadius: 22, overflow: 'hidden', border: `3px solid ${LINE}`, position: 'relative', transform: `scale(${sent}) translateY(${(1 - sent) * 80}px)`, transformOrigin: '100% 100%'}}><Img src={staticFile('cap/game0.jpg')} style={{position: 'absolute', left: -224, top: -6, width: 760}} /></div>
            <div style={{maxWidth: 640, padding: '18px 26px', borderRadius: '28px 28px 6px 28px', background: '#F1F3F7', fontSize: 34, fontWeight: 500, color: INK, transform: `scale(${ask})`, transformOrigin: '100% 0', opacity: ask}}>Fais-moi une idée de jeu similaire</div>
          </div>
          <div style={{display: 'flex', gap: 16, marginTop: 26, opacity: ans}}>
            <div style={{width: 54, height: 54, borderRadius: '50%', background: INK, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 28}}>✦</div>
            <div style={{flex: 1, padding: '18px 26px', borderRadius: '6px 28px 28px 28px', border: `2px solid ${BLUE}`, background: '#F5F7FF', fontSize: 34, lineHeight: 1.32, fontWeight: 500, color: INK, minHeight: 150}}><b style={{color: BLUE}}>Idée de jeu · </b>{IDEA.slice(0, n)}{n < IDEA.length ? <span style={{color: BLUE}}>▍</span> : null}</div>
          </div>
        </div>
      </Browser>
    );
  } else if (f < 1352) { // the prompt goes into Builblox AI
    const z = ci(f, [1290, 1304, 1338, 1350], [1.25, 1.62, 1.62, 1.75], INOUT), s = SC * z;
    const paste = ci(f, [1306, 1309], [0, 1]);
    const mxy = [ci(f, [1322, 1338], [820, 1092], INOUT), ci(f, [1322, 1338], [470, 388], INOUT)];
    body = (
      <Browser f={f} url="builblox.com">
        <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${PW / 2 - 765 * s}px, ${(PH - BAR) / 2 - 300 * s}px) scale(${s})`}}>
          <Shot name="home_typed" />
          <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: '#fff', opacity: 1 - paste}} />
          {f >= 1306 && f < 1322 ? <div style={{position: 'absolute', left: 405, top: 272, width: 716, height: 70, background: 'rgba(51,95,255,0.22)', borderRadius: 8, opacity: 1 - ci(f, [1312, 1322], [0, 1])}} /> : null}
          <Mouse x={mxy[0]} y={mxy[1]} f={f} click={1340} />
        </div>
      </Browser>
    );
  } else if (f < 1438) { // the game is ready, then published
    const pub = f >= 1418;
    body = (
      <Browser f={f} url="builblox.com">
        <Sequence from={1352} layout="none"><OffthreadVideo src={staticFile('clips/g4.mp4')} muted style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH - BAR, objectFit: 'cover', transform: `scale(${1.02 + (f - 1352) * 0.0012})`}} /></Sequence>
        <div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${ci(f, [1352, 1356, 1366], [1, 0.8, 0])})`}} />
        <Pop f={f} at={1378} style={{position: 'absolute', left: 30, top: 30, padding: '16px 30px', borderRadius: 40, background: GREEN, color: '#fff', fontSize: 44, fontWeight: 700, boxShadow: '0 16px 40px -10px rgba(0,0,0,0.6)'}}>✓ Ton jeu est prêt</Pop>
        <div style={{position: 'absolute', right: 30, bottom: 30, display: 'flex', alignItems: 'center', gap: 14, padding: '20px 34px', borderRadius: 26, background: pub ? GREEN : BLUE, color: '#fff', fontSize: 42, fontWeight: 700, boxShadow: '0 16px 40px -10px rgba(0,0,0,0.7)', transform: `scale(${sp(f, 1398, 10, 220) * (1 - 0.08 * ci(f, [1416, 1419, 1424], [0, 1, 0]))})`, transformOrigin: '100% 100%'}}>
          <Roblox size={44} color="#fff" />{pub ? 'Publié sur Roblox ✓' : 'Publier sur Roblox'}
        </div>
        {f >= 1404 && f < 1432 ? <Mouse x={ci(f, [1404, 1416], [420, 760], INOUT)} y={ci(f, [1404, 1416], [420, 690], INOUT)} f={f} click={1418} /> : null}
      </Browser>
    );
  } else { // Roblox pays you
    const amt = ci(f, [1452, 1482], [0, 12480], EXPO);
    body = (
      <div style={{position: 'absolute', left: 50, top: 50, width: PW, height: PH, borderRadius: 34, background: '#fff', overflow: 'hidden', boxShadow: '0 50px 110px -30px #000', fontFamily: SANS, transform: `scale(${0.9 + 0.1 * sp(f, 1438, 12)})`}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '150px 90px 0'}}>
          <Pop f={f} at={1440} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}><div style={{width: 210, height: 210, borderRadius: 54, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Roblox size={130} color="#fff" /></div><div style={{fontSize: 44, fontWeight: 700}}>Roblox</div></Pop>
          <div style={{flex: 1, height: 14, margin: '0 26px 60px', borderRadius: 7, background: '#EEF1F6', position: 'relative'}}>
            {Array.from({length: 6}, (_, i) => { const k = ((f - 1446 - i * 5) % 30 + 30) % 30; return f > 1446 + i * 5 ? <Emo key={i} c="💵" size={74} style={{position: 'absolute', left: `${k * 3.3}%`, top: -36, opacity: Math.sin((k / 30) * Math.PI)}} /> : null; })}
          </div>
          <Pop f={f} at={1456} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}><div style={{width: 210, height: 210, borderRadius: 54, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 100, fontWeight: 700}}>Toi</div><div style={{fontSize: 44, fontWeight: 700}}>Créateur</div></Pop>
        </div>
        <div style={{textAlign: 'center', marginTop: 50, fontSize: 44, fontWeight: 500, color: GREY}}>Roblox te rémunère</div>
        <div style={{textAlign: 'center', fontSize: 170, fontWeight: 700, letterSpacing: '-0.05em', color: GREEN, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>+{nb(amt)} $</div>
        <div style={{textAlign: 'center', fontSize: 28, color: '#9AA3B5', marginTop: 6}}>montant d'exemple</div>
      </div>
    );
  }
  return (
    <div style={wrap}>
      {body}
      {label(1010, 1048, '1', 'Va sur builblox.com')}
      {label(1050, 1082, '2', 'Ouvre TrackBlox')}
      {label(1084, 1126, '3', 'Filtre : 30 derniers jours')}
      {label(1128, 1168, '4', 'Prends un jeu qui cartonne')}
      {label(1170, 1196, '5', 'Fais un screen')}
      {label(1198, 1290, '6', 'Demande une idée similaire')}
      {label(1292, 1352, '7', 'Colle le prompt dans Builblox AI')}
      {label(1400, 1438, '8', 'Publie sur Roblox')}
    </div>
  );
};

/* ───────── outro · the three again, and his favourite ───────── */
const Outro: React.FC<{f: number}> = ({f}) => (
  <Card f={f} a={1488} b={DURATION + 10}>
    <div style={{display: 'flex', gap: 22, padding: '66px 36px 0', justifyContent: 'center', alignItems: 'flex-start'}}>
      {[0, 1, 2].map((i) => {
        const fav = i === 2, k = fav ? sp(f, 1600, 9, 200) : 0, dim = fav ? 0 : ci(f, [1596, 1610], [0, 1]);
        return (
          <Pop key={i} f={f} at={1492 + i * 9} style={{width: 286, height: 262, borderRadius: 34, background: fav && k > 0.1 ? BLUE : '#F4F6FB', color: fav && k > 0.1 ? '#fff' : INK, border: `2px solid ${fav && k > 0.1 ? BLUE : LINE}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: 1 - 0.55 * dim, transform: `scale(${1 + 0.1 * k - 0.06 * dim}) rotate(${fav ? Math.sin(f / 8) * 1.5 * k : 0}deg)`, boxShadow: fav ? `0 ${30 * k}px ${60 * k}px -20px rgba(51,95,255,0.9)` : undefined, position: 'relative'}}>
            {i === 0 ? <Emo c="🪑" size={104} /> : i === 1 ? <Vending f={f} s={0.5} /> : <Roblox size={104} color={fav && k > 0.1 ? '#fff' : INK} />}
            <div style={{fontSize: 40, fontWeight: 700, letterSpacing: '-0.02em'}}>{['Chaises', 'Distributeurs', 'Jeux Roblox'][i]}</div>
            {fav ? <Emo c="👑" size={90} style={{position: 'absolute', top: -58, left: 98, transform: `scale(${sp(f, 1591, 8, 240)}) rotate(-8deg)`}} /> : null}
          </Pop>
        );
      })}
    </div>
    <div style={{display: 'flex', gap: 16, justifyContent: 'center', marginTop: 16}}>
      <Pop f={f} at={1646} style={{padding: '10px 28px', borderRadius: 40, background: '#EEF2FF', color: BLUE, fontSize: 40, fontWeight: 700}}>🎮 Fun</Pop>
      <Pop f={f} at={1668} style={{padding: '10px 28px', borderRadius: 40, background: '#E7F8EF', color: GREEN, fontSize: 40, fontWeight: 700}}>💰 Très rentable</Pop>
    </div>
  </Card>
);

/* ───────── sound effects under his voice ───────── */
const SFX: [string, number, number][] = [
  ['whoosh1', 3, 0.3], ['pop', 62, 0.3], ['whoosh2', 104, 0.3], ['impact', 124, 0.25],
  ['whoosh3', 145, 0.35], ['pop', 149, 0.4], ['whoosh1', 212, 0.25], ['pop', 269, 0.3], ['pop', 281, 0.3], ['pop', 303, 0.3], ['whoosh2', 313, 0.25], ['success', 350, 0.2], ['tick', 372, 0.3],
  ['whoosh3', 408, 0.35], ['pop', 412, 0.4], ['whoosh1', 463, 0.25], ['pop', 489, 0.3], ['pop', 517, 0.3], ['whoosh2', 529, 0.25], ['pop', 547, 0.3], ['whoosh3', 569, 0.25], ['count', 574, 0.25],
  ['whoosh1', 607, 0.35], ['pop', 611, 0.4], ['impact', 660, 0.25], ['whoosh2', 676, 0.25], ['whoosh3', 727, 0.25], ['count', 768, 0.3], ['impact', 798, 0.3], ['whoosh1', 851, 0.25], ['impact', 911, 0.25], ['whoosh2', 949, 0.25], ['keys', 953, 0.2],
  ['whoosh3', 1004, 0.4], ['keys', 1014, 0.25], ['click', 1060, 0.5], ['click', 1092, 0.5], ['click', 1109, 0.5], ['pop', 1142, 0.35], ['whoosh1', 1168, 0.25], ['impact', 1181, 0.3], ['whoosh2', 1194, 0.25], ['pop', 1212, 0.3], ['keys', 1240, 0.2],
  ['whoosh3', 1290, 0.25], ['pop', 1307, 0.35], ['click', 1340, 0.5], ['whoosh1', 1352, 0.3], ['success', 1378, 0.3], ['click', 1418, 0.5], ['whoosh2', 1438, 0.25], ['count', 1452, 0.3],
  ['whoosh3', 1486, 0.35], ['pop', 1492, 0.3], ['pop', 1501, 0.3], ['pop', 1510, 0.3], ['success', 1600, 0.3], ['pop', 1646, 0.3], ['pop', 1668, 0.3],
];
const PUNCH = [147, 410, 609, 772, 911, 1484, 1600];

export const Short: React.FC = () => {
  const f = useCurrentFrame();
  const down = sp(f, B0, 15, 150) - ci(f, [B1 - 4, B1 + 8], [0, 1], INOUT);
  const punch = Math.max(0, ...PUNCH.map((c) => (f >= c ? ci(f, [c, c + 12], [0.07, 0], EXPO) : 0)));
  const drift = 1.02 + 0.012 * Math.sin(f / 70);
  return (
    <AbsoluteFill style={{background: '#08090C'}}>
      <AbsoluteFill style={{transform: `translateY(${down * 400}px) scale(${drift + punch})`, transformOrigin: '50% 45%'}}>
        <OffthreadVideo src={staticFile('src/talk.mp4')} style={{width: 1080, height: 1920}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0) 30%)', pointerEvents: 'none'}} />
      <Hook f={f} />
      <Chairs f={f} />
      <Vend f={f} />
      <Games f={f} />
      <Method f={f} />
      <Outro f={f} />
      {SFX.map(([n, at, v], i) => <Sequence key={i} from={at} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx/${n}.wav`)} volume={v * 0.6} /></Sequence>)}
    </AbsoluteFill>
  );
};
