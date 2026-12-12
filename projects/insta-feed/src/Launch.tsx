import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {BLUE, FONT, Fonts, INK, Sfx, Typing, clamp, ease} from './kit';

/* Model-launch film, 16:9. Seven beats cut on a 120 bpm grid (15 frames a beat). */
export const LAUNCH_DUR = 660;
export const MODEL = 'GPT-6.3';
const ASK = 'An open-world city game with cars, police chases and missions.';
const ci = (f: number, a: number[], b: number[]) => interpolate(f, a, b, {...clamp, easing: ease});
const li = (f: number, a: number[], b: number[]) => interpolate(f, a, b, clamp);
const sp = (f: number, at: number, d = 14, s = 190) => spring({frame: f - at, fps: 30, config: {damping: d, stiffness: s, mass: 0.8}});

const OpenAI: React.FC<{size: number; dark?: boolean; style?: React.CSSProperties}> = ({size, dark, style}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.235, background: dark ? '#fff' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style}}>
    <Img src={staticFile('img/openai.svg')} style={{width: size * 0.62, height: size * 0.62, filter: dark ? 'none' : 'invert(1)'}} />
  </div>
);
const Bb: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => <Img src={staticFile('img/bb-app.png')} style={{width: size, height: size, borderRadius: size * 0.235, flexShrink: 0, ...style}} />;
const Cursor: React.FC<{x: number; y: number; press?: number}> = ({x, y, press = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `scale(${1 - 0.18 * press})`, transformOrigin: '0 0', filter: 'drop-shadow(0 8px 14px rgba(0,0,0,.35))', zIndex: 20}}>
    <svg width={54} height={54} viewBox="0 0 24 24"><path d="M4 2l6.5 17 2.4-6.6L19.5 10z" fill="#0B0D12" stroke="#fff" strokeWidth={1.5} strokeLinejoin="round" /></svg>
  </div>
);
/* letters that drop in one by one, out of a blur */
const Kin: React.FC<{text: string; f: number; at: number; size: number; color?: string; gap?: number; weight?: number}> = ({text, f, at, size, color = INK, gap = 1.2, weight = 700}) => (
  <div style={{fontSize: size, fontWeight: weight, letterSpacing: '-0.055em', lineHeight: 1, color, whiteSpace: 'pre', display: 'flex'}}>
    {Array.from(text).map((ch, i) => { const p = sp(f, at + i * gap, 13, 220); return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * size * 0.5}px) scale(${0.7 + 0.3 * p})`, filter: `blur(${(1 - Math.min(1, p)) * 14}px)`}}>{ch}</span>; })}
  </div>
);
const Grid: React.FC<{dark?: boolean}> = ({dark}) => <AbsoluteFill style={{background: dark ? '#07080C' : '#fff', backgroundImage: `radial-gradient(${dark ? 'rgba(255,255,255,.09)' : 'rgba(11,13,18,.09)'} 1.6px, transparent 1.6px)`, backgroundSize: '44px 44px'}} />;
const Glow: React.FC<{f: number; power?: number; y?: number}> = ({f, power = 1, y = 78}) => <AbsoluteFill style={{background: `radial-gradient(60% 55% at ${50 + 6 * Math.sin(f / 40)}% ${y}%, rgba(58,99,255,${0.55 * power}), rgba(58,99,255,0) 70%)`}} />;

/* 1 · "Introducing" (0-30) */
const S1: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.08 * li(f, [0, 30], [0, 1])})`}}>
    <Grid /><Kin text="Introducing" f={f} at={2} size={230} />
  </AbsoluteFill>
);
/* 2 · the model's name, then "now in Builblox" (30-120) */
const S2: React.FC<{f: number}> = ({f}) => {
  const a = sp(f, 30, 11, 200), b = sp(f, 78, 14, 180), up = ci(f, [74, 92], [0, 1]);
  return (
    <AbsoluteFill><Grid dark /><Glow f={f} power={0.5 + 0.5 * b} />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', color: '#fff', transform: `translateY(${-110 * up}px) scale(${1 + 0.04 * li(f, [30, 120], [0, 1])})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 56}}>
          <OpenAI size={250} dark style={{transform: `scale(${a}) rotate(${(1 - a) * -120}deg)`, boxShadow: '0 0 120px rgba(58,99,255,.9)'}} />
          <Kin text={MODEL} f={f} at={36} size={330} color="#fff" gap={1.6} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', color: '#fff'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 380, opacity: Math.min(1, b), transform: `translateY(${(1 - b) * 70}px)`, fontSize: 104, fontWeight: 600, letterSpacing: '-0.04em'}}>
          <span style={{color: '#9FB6FF'}}>now in</span><Bb size={120} style={{transform: `rotate(${(1 - b) * 40}deg)`}} /><span>Builblox</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* the prompt box, shared by beats 3 and 4 */
const Box: React.FC<{f: number}> = ({f}) => {
  const open = f >= 165 && f < 222, picked = f >= 216, hover = f >= 196;
  const typed = ASK.slice(0, Math.max(0, Math.round((f - 262) * 0.78))), done = typed.length >= ASK.length;
  const ring = ci(f, [216, 222, 246], [0, 1, 0]), press = ci(f, [340, 344, 350], [0, 1, 0]);
  const row = (on: boolean, logo: React.ReactNode, name: string, sub: string, badge?: boolean) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 22px', borderRadius: 22, background: on ? '#EEF2FF' : 'transparent'}}>
      {logo}<div style={{flex: 1}}><div style={{fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 14}}>{name}{badge ? <span style={{fontSize: 20, fontWeight: 700, letterSpacing: '0.08em', color: '#fff', background: BLUE, borderRadius: 12, padding: '4px 12px'}}>NEW</span> : null}</div><div style={{fontSize: 25, color: '#7B7F8E', marginTop: 2}}>{sub}</div></div>
      {on ? <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg> : null}
    </div>
  );
  return (
    <div style={{position: 'relative', width: 1380, height: 400, borderRadius: 48, background: '#fff', border: '2px solid #E3E6EF', boxShadow: `0 0 0 ${10 + 6 * Math.sin(f / 9)}px rgba(58,99,255,.10), 0 60px 140px -40px rgba(58,99,255,.55)`, fontFamily: FONT, color: INK}}>
      <div style={{position: 'absolute', left: 52, top: 46, right: 52, fontSize: 50, fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.25, color: typed ? INK : '#A3A7B5'}}>{typed || 'Describe your Roblox game…'}{typed && !done && f % 14 < 8 ? <span style={{color: BLUE}}>|</span> : null}</div>
      {/* model chip */}
      <div style={{position: 'absolute', left: 46, bottom: 40, height: 84, padding: '0 28px 0 18px', borderRadius: 42, display: 'flex', alignItems: 'center', gap: 16, fontSize: 36, fontWeight: 600, background: picked ? INK : '#F3F5FA', color: picked ? '#fff' : INK, border: `2px solid ${picked ? INK : '#E3E6EF'}`, boxShadow: `0 0 0 ${ring * 22}px rgba(58,99,255,${0.35 * (1 - ring * 0.6)})`, transform: `scale(${1 + 0.06 * ci(f, [216, 221, 232], [0, 1, 0]) - 0.04 * ci(f, [160, 164, 170], [0, 1, 0])})`}}>
        {picked ? <OpenAI size={52} dark /> : <Bb size={52} />}{picked ? MODEL : 'Builblox AI'}
        <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </div>
      {/* send */}
      <div style={{position: 'absolute', right: 44, bottom: 40, width: 84, height: 84, borderRadius: 42, background: typed.length > 4 ? BLUE : '#D6DAE6', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.16 * press})`, boxShadow: typed.length > 4 ? '0 14px 40px -8px rgba(58,99,255,.9)' : 'none'}}>
        <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </div>
      {/* model menu */}
      {open ? (
        <div style={{position: 'absolute', left: 46, bottom: 140, width: 640, borderRadius: 34, background: '#fff', border: '2px solid #E3E6EF', padding: 14, boxShadow: '0 40px 100px -24px rgba(11,13,18,.45)', transformOrigin: '10% 100%', transform: `scale(${0.8 + 0.2 * sp(f, 165, 15, 240)})`, opacity: Math.min(1, sp(f, 165, 15, 240) * 1.5) * (1 - li(f, [218, 222], [0, 1]))}}>
          <div style={{fontSize: 22, fontWeight: 600, letterSpacing: '0.12em', color: '#9A9DAB', padding: '8px 22px 10px'}}>MODEL</div>
          {row(!hover, <Bb size={64} />, 'Builblox AI', 'Fast and reliable')}
          {row(hover, <OpenAI size={64} />, MODEL, 'The newest model from OpenAI', true)}
        </div>
      ) : null}
    </div>
  );
};
/* 3 · pick the model (120-255) · 4 · type and send (255-360) */
const S34: React.FC<{f: number}> = ({f}) => {
  const inn = sp(f, 120, 15, 160);
  const zoom = 1 + 0.75 * ci(f, [150, 172], [0, 1]) - 0.75 * ci(f, [236, 258], [0, 1]) + 0.05 * li(f, [258, 360], [0, 1]);
  const cx = li(f, [128, 158, 176, 200, 222, 300, 338], [1500, 420, 420, 560, 560, 1200, 1560]), cy = li(f, [128, 158, 176, 200, 222, 300, 338], [900, 742, 742, 610, 610, 800, 745]);
  const press = ci(f, [158, 162, 168], [0, 1, 0]) + ci(f, [210, 214, 220], [0, 1, 0]) + ci(f, [338, 342, 348], [0, 1, 0]);
  const head = f < 255 ? 'Pick the model.' : 'Describe your game.';
  return (
    <AbsoluteFill style={{fontFamily: FONT}}><Grid /><Glow f={f} power={0.35} y={96} />
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '22% 72%'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center', opacity: inn * (f < 255 ? 1 - ci(f, [148, 158], [0, 1]) : 1)}}><Kin key={head} text={head} f={f} at={f < 255 ? 122 : 256} size={150} /></div>
        <div style={{position: 'absolute', left: 270, top: 430, opacity: Math.min(1, inn * 1.3), transform: `translateY(${(1 - inn) * 120}px)`}}><Box f={f} /></div>
        <Cursor x={cx} y={cy} press={press} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/* 5 · the build (360-465) */
const STEPS = ['Game plan', 'Map and buildings', 'Cars and police', 'Scripts', 'Shop and interface'];
const S5: React.FC<{f: number}> = ({f}) => {
  const pct = Math.round(li(f, [366, 456], [0, 100]));
  return (
    <AbsoluteFill style={{fontFamily: FONT, color: '#fff'}}><Grid dark /><Glow f={f} power={0.4 + pct / 160} y={60} />
      <div style={{position: 'absolute', left: 150, top: 120, display: 'flex', alignItems: 'center', gap: 26, fontSize: 60, fontWeight: 600, letterSpacing: '-0.03em', opacity: sp(f, 360)}}>
        <OpenAI size={92} dark style={{transform: `rotate(${f * 5}deg)`}} />{MODEL} is building your game
      </div>
      <div style={{position: 'absolute', left: 150, top: 290, display: 'flex', flexDirection: 'column', gap: 22}}>
        {STEPS.map((s, i) => { const at = 368 + i * 17, p = sp(f, at, 15, 200), ok = f >= at + 15; return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, width: 800, height: 104, borderRadius: 30, padding: '0 30px', boxSizing: 'border-box', background: 'rgba(255,255,255,.07)', border: `2px solid ${ok ? 'rgba(74,222,128,.7)' : 'rgba(255,255,255,.14)'}`, fontSize: 46, fontWeight: 600, letterSpacing: '-0.02em', opacity: Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * -120}px)`}}>
            <div style={{width: 56, height: 56, borderRadius: 28, background: ok ? '#22C55E' : 'transparent', border: ok ? 'none' : '4px solid rgba(255,255,255,.35)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok ? 0.7 + 0.3 * sp(f, at + 15, 9, 260) : 1})`}}>{ok ? <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg> : null}</div>{s}
          </div>
        ); })}
      </div>
      <div style={{position: 'absolute', right: 150, top: 300, width: 700, textAlign: 'right'}}>
        <div style={{fontSize: 400, fontWeight: 700, letterSpacing: '-0.07em', lineHeight: 0.9, fontVariantNumeric: 'tabular-nums'}}>{pct}<span style={{fontSize: 150, color: '#9FB6FF'}}>%</span></div>
        <div style={{height: 22, borderRadius: 11, background: 'rgba(255,255,255,.14)', marginTop: 50, overflow: 'hidden'}}><div style={{height: '100%', width: `${pct}%`, borderRadius: 11, background: 'linear-gradient(90deg,#3A63FF,#9FB6FF)', boxShadow: '0 0 30px rgba(58,99,255,1)'}} /></div>
      </div>
    </AbsoluteFill>
  );
};
/* 6 · the game, playing (465-570) */
const S6: React.FC<{f: number}> = ({f}) => {
  const p = sp(f, 465, 15, 150), press = ci(f, [546, 550, 556], [0, 1, 0]), got = f >= 550;
  return (
    <AbsoluteFill style={{fontFamily: FONT, color: INK}}><Grid /><Glow f={f} power={0.4} y={100} />
      <div style={{position: 'absolute', left: 100, top: 170, width: 640}}>
        <Kin text="A full game." f={f} at={468} size={104} />
        <div style={{height: 14}} /><Kin text="From one" f={f} at={482} size={104} color={BLUE} /><Kin text="sentence." f={f} at={490} size={104} color={BLUE} />
        <div style={{marginTop: 60, display: 'inline-flex', alignItems: 'center', gap: 16, height: 76, padding: '0 28px', borderRadius: 38, background: '#F1F3F9', fontSize: 32, fontWeight: 600, opacity: sp(f, 500)}}><OpenAI size={46} />Built with {MODEL}</div>
      </div>
      <div style={{position: 'absolute', left: 790, top: 130, width: 1040, height: 820, borderRadius: 40, background: '#fff', border: '2px solid #E3E6EF', overflow: 'hidden', boxShadow: '0 70px 160px -40px rgba(58,99,255,.6)', opacity: Math.min(1, p * 1.3), transform: `translateY(${(1 - p) * 160}px) scale(${0.9 + 0.1 * p + 0.03 * li(f, [480, 570], [0, 1])})`}}>
        <div style={{height: 100, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 18, borderBottom: '2px solid #EDEFF5'}}>
          <Bb size={52} /><div style={{fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em'}}>Studio</div><div style={{flex: 1}} />
          <div style={{height: 64, padding: '0 28px', borderRadius: 32, background: got ? '#12B76A' : BLUE, color: '#fff', fontSize: 30, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${1 - 0.1 * press})`, boxShadow: `0 12px 34px -8px ${got ? 'rgba(18,183,106,.9)' : 'rgba(58,99,255,.9)'}`}}>{got ? 'Downloaded ✓' : 'Download for Roblox Studio'}</div>
        </div>
        <Sequence from={465} layout="none"><OffthreadVideo muted src={staticFile('clips/l_city.mp4')} style={{width: 1040, height: 720, objectFit: 'cover', display: 'block'}} /></Sequence>
      </div>
      {f >= 520 ? <Cursor x={li(f, [520, 546], [1900, 1640])} y={li(f, [520, 546], [520, 190])} press={press} /> : null}
    </AbsoluteFill>
  );
};
/* 7 · end card (570-660) */
const S7: React.FC<{f: number}> = ({f}) => {
  const a = sp(f, 572, 12, 200), b = sp(f, 580, 12, 200);
  return (
    <AbsoluteFill style={{fontFamily: FONT, color: '#fff', alignItems: 'center', justifyContent: 'center'}}><Grid dark /><Glow f={f} power={0.9} y={96} />
      <div style={{display: 'flex', alignItems: 'center', gap: 44, marginBottom: 60}}>
        <OpenAI size={190} dark style={{transform: `translateX(${(1 - a) * -300}px) rotate(${(1 - a) * -90}deg)`, opacity: Math.min(1, a * 1.5)}} />
        <div style={{fontSize: 96, fontWeight: 500, color: '#fff', opacity: Math.min(1, sp(f, 586)), position: 'relative', zIndex: 2}}>×</div>
        <Bb size={190} style={{transform: `translateX(${(1 - b) * 300}px) rotate(${(1 - b) * 90}deg)`, opacity: Math.min(1, b * 1.5), boxShadow: '0 0 120px rgba(58,99,255,.9)'}} />
      </div>
      <Kin text={`${MODEL} is live.`} f={f} at={590} size={190} color="#fff" />
      <div style={{marginTop: 54, height: 96, padding: '0 46px', borderRadius: 48, background: '#fff', color: INK, fontSize: 46, fontWeight: 600, display: 'flex', alignItems: 'center', opacity: sp(f, 612), transform: `translateY(${(1 - sp(f, 612)) * 50}px)`}}>Try it on builblox.com</div>
    </AbsoluteFill>
  );
};

const CUTS = [30, 120, 255, 360, 465, 570];
export const Launch: React.FC = () => {
  const f = useCurrentFrame();
  /* a one-beat white punch on every cut */
  const flash = Math.max(0, ...CUTS.map((c) => li(f, [c - 1, c, c + 6], [0, 0.55, 0])));
  return (
    <AbsoluteFill style={{background: '#fff', fontFamily: FONT}}>
      <Fonts />
      {f < 30 ? <S1 f={f} /> : f < 120 ? <S2 f={f} /> : f < 360 ? <S34 f={f} /> : f < 465 ? <S5 f={f} /> : f < 570 ? <S6 f={f} /> : <S7 f={f} />}
      <AbsoluteFill style={{background: '#fff', opacity: flash, pointerEvents: 'none'}} />
      <Audio src={staticFile('sfx/bed_launch.wav')} volume={0.5} />
      <Sfx at={30} name="s_thump" vol={0.5} /><Sfx at={78} name="s_swish1" vol={0.3} /><Sfx at={120} name="s_swish2" vol={0.3} />
      <Sfx at={159} name="s_tap" vol={0.5} /><Sfx at={165} name="s_pop" vol={0.35} /><Sfx at={211} name="s_tap" vol={0.5} /><Sfx at={216} name="s_chime" vol={0.4} />
      <Typing from={262} to={340} vol={0.45} /><Sfx at={339} name="enter" vol={0.5} />
      <Sfx at={360} name="s_thump" vol={0.45} />{STEPS.map((_, i) => <Sfx key={i} at={383 + i * 17} name="s_ding" vol={0.22} />)}
      <Sfx at={465} name="s_swish3" vol={0.35} /><Sfx at={547} name="s_tap" vol={0.5} /><Sfx at={550} name="s_chime" vol={0.4} /><Sfx at={570} name="s_thump" vol={0.55} />
    </AbsoluteFill>
  );
};
