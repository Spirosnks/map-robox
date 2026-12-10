import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Loop, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';
import data from './data.json';

const FONT = 'Geist, system-ui, sans-serif', INK = '#0B0D14', MUT = '#8A90A2', BLUE = '#3A63FF', LINE = '#E3E7F0';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const p = (f: number, at: number, len = 20) => interpolate(f, [at, at + len], [0, 1], {...clamp, easing: ease});
const CH = ['TrackBlox', 'Créer un jeu', 'Miniatures', 'Modèles 3D', 'Idées & Analyse'];
type Seg = {k: string; ch: number; title: string; clip: string | null; clipDur: number; start: number; dur: number; words: [string, number][]};
const SEGS = data.segs as unknown as Seg[];
const F = (s: number) => Math.round(s * 30);

const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    Promise.all([400, 500, 600, 700].map((w) => new FontFace('Geist', `url(${staticFile(`geist-latin-${w}-normal.woff2`)})`, {weight: String(w)}).load().then((ff) => (document.fonts as any).add(ff)))).then(() => continueRender(h), () => continueRender(h));
  }, [h]);
  return null;
};

const Back: React.FC = () => (
  <AbsoluteFill style={{background: '#fff'}}>
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(#F0F2F7 1.5px, transparent 1.5px), linear-gradient(90deg, #F0F2F7 1.5px, transparent 1.5px)', backgroundSize: '60px 60px', maskImage: 'radial-gradient(ellipse at 30% 40%, #000 20%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at 30% 40%, #000 20%, transparent 75%)'}} />
    <div style={{position: 'absolute', right: -260, bottom: -420, width: 1100, height: 900, borderRadius: '50%', background: BLUE, opacity: 0.13, filter: 'blur(140px)'}} />
  </AbsoluteFill>
);

/* the five tools across the top: done, current, to come */
const Nav: React.FC<{ch: number; f: number; at: number}> = ({ch, f, at}) => (
  <div style={{position: 'absolute', right: 80, top: 54, display: 'flex', gap: 10}}>
    {CH.map((c, i) => { const on = i === ch, done = i < ch, a = on ? p(f, at, 16) : 1;
      return <div key={c} style={{display: 'flex', alignItems: 'center', gap: 10, height: 50, padding: '0 20px', borderRadius: 25, fontFamily: FONT, fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em', color: on ? '#fff' : done ? INK : MUT, background: on ? INK : '#fff', border: `1.5px solid ${on ? INK : LINE}`, transform: `scale(${on ? 0.94 + a * 0.06 : 1})`}}>
        <span style={{width: 24, height: 24, borderRadius: 12, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? BLUE : done ? '#E7F6EC' : '#F1F3F8', color: on ? '#fff' : done ? '#12A150' : MUT}}>{done ? '✓' : i + 1}</span>{c}</div>; })}
  </div>
);

const Words: React.FC<{seg: Seg; t: number; size?: number; center?: boolean}> = ({seg, t, size = 34, center}) => (
  <div style={{fontFamily: FONT, fontSize: size, lineHeight: 1.42, fontWeight: 500, letterSpacing: '-0.015em', textAlign: center ? 'center' : 'left'}}>
    {seg.words.map(([w, s], i) => { const a = interpolate(t, [s - 0.05, s + 0.12], [0, 1], clamp); return <span key={i} style={{color: `rgba(11,13,20,${0.22 + a * 0.6})`}}>{w} </span>; })}
  </div>
);

const Step: React.FC<{seg: Seg; i: number}> = ({seg, i}) => {
  const f = useCurrentFrame(), t = f / 30, D = F(seg.dur);
  const inCh = SEGS.filter((s) => s.ch === seg.ch), n = inCh.findIndex((s) => s.k === seg.k), first = n === 0;
  const out = interpolate(f, [D - 7, D], [1, 0], clamp), a = p(f, 0, 18) * out, b = p(f, 5, 20) * out, c = p(f, 2, 24);
  const rate = Math.min(1.7, Math.max(0.5, seg.clipDur / seg.dur));
  const W = 1090, H = W * 790 / 1000;
  return (
    <AbsoluteFill>
      <Nav ch={seg.ch} f={f} at={first ? 0 : -99} />
      <div style={{position: 'absolute', left: 80, top: 230, width: 640}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, height: 52, padding: '0 22px', borderRadius: 26, background: '#EEF2FF', color: BLUE, fontFamily: FONT, fontSize: 24, fontWeight: 600, opacity: first ? a : out, transform: `translateY(${first ? (1 - p(f, 0, 18)) * 16 : 0}px)`}}>{String(seg.ch + 1).padStart(2, '0')} · {CH[seg.ch]}</div>
        <div style={{fontFamily: FONT, fontSize: 78, lineHeight: 1.03, fontWeight: 600, letterSpacing: '-0.045em', color: INK, whiteSpace: 'pre-line', marginTop: 30, opacity: a, transform: `translateY(${(1 - p(f, 0, 18)) * 30}px)`, filter: `blur(${(1 - p(f, 0, 14)) * 8}px)`}}>{seg.title}</div>
        <div style={{width: 96 * p(f, 8, 22), height: 7, borderRadius: 4, background: BLUE, marginTop: 28, opacity: out}} />
        <div style={{marginTop: 34, opacity: b, transform: `translateY(${(1 - p(f, 5, 20)) * 20}px)`}}><Words seg={seg} t={t} /></div>
      </div>
      {inCh.length > 1 ? <div style={{position: 'absolute', left: 80, bottom: 76, display: 'flex', alignItems: 'center', gap: 10, opacity: out}}>
        {inCh.map((s, j) => <div key={s.k} style={{height: 8, borderRadius: 4, width: j === n ? 20 + 44 * Math.min(1, f / D) : 20, background: j < n ? INK : j === n ? BLUE : '#DDE1EC'}} />)}
        <span style={{fontFamily: FONT, fontSize: 22, color: MUT, fontWeight: 500, marginLeft: 10}}>{n + 1} / {inCh.length}</span>
      </div> : null}
      <div style={{position: 'absolute', left: 1920 - 60 - W, top: 150, width: W, height: H, opacity: p(f, 2, 14) * out, transform: `translateY(${(1 - c) * 60}px) scale(${0.965 + c * 0.035 + 0.012 * (f / D)})`, transformOrigin: '60% 50%', filter: 'drop-shadow(0 40px 70px rgba(30,50,140,.16))'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: H * 0.034, bottom: 0, overflow: 'hidden'}}>{seg.clip ? <OffthreadVideo src={staticFile(`broll/${seg.clip}.mp4`)} muted playbackRate={rate} style={{position: 'absolute', left: 0, top: -H * 0.034, width: W, height: H}} /> : null}</div>
      </div>
    </AbsoluteFill>
  );
};

const Intro: React.FC<{seg: Seg}> = ({seg}) => {
  const f = useCurrentFrame(), D = F(seg.dur), out = interpolate(f, [D - 8, D], [1, 0], clamp);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: out}}>
      <Img src={staticFile('logo-black.png')} style={{height: 96, opacity: p(f, 2, 18), transform: `scale(${0.9 + p(f, 2, 22) * 0.1})`}} />
      <div style={{fontFamily: FONT, fontSize: 92, fontWeight: 600, letterSpacing: '-0.045em', color: INK, marginTop: 44, opacity: p(f, 10, 18), transform: `translateY(${(1 - p(f, 10, 18)) * 26}px)`}}>Le tour complet, <span style={{color: BLUE}}>outil par outil.</span></div>
      <div style={{display: 'flex', gap: 14, marginTop: 50}}>{CH.map((c, i) => { const a = p(f, 30 + i * 7, 16); return <div key={c} style={{display: 'flex', alignItems: 'center', gap: 12, height: 64, padding: '0 26px', borderRadius: 32, border: `1.5px solid ${LINE}`, background: '#fff', fontFamily: FONT, fontSize: 28, fontWeight: 600, color: INK, opacity: a, transform: `translateY(${(1 - a) * 24}px)`, boxShadow: '0 10px 30px rgba(30,50,140,.08)'}}><span style={{width: 30, height: 30, borderRadius: 15, background: '#EEF2FF', color: BLUE, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</span>{c}</div>; })}</div>
      <div style={{marginTop: 54, width: 1200}}><Words seg={seg} t={f / 30} size={32} center /></div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<{seg: Seg}> = ({seg}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <Img src={staticFile('logo-black.png')} style={{height: 110, opacity: p(f, 2, 18), transform: `scale(${0.9 + p(f, 2, 22) * 0.1})`}} />
      <div style={{fontFamily: FONT, fontSize: 104, fontWeight: 600, letterSpacing: '-0.045em', color: INK, marginTop: 44, opacity: p(f, 26, 18), transform: `translateY(${(1 - p(f, 26, 18)) * 26}px)`}}>À toi de <span style={{color: BLUE}}>créer.</span></div>
      <div style={{display: 'flex', gap: 14, marginTop: 44}}>{CH.map((c, i) => { const a = p(f, 34 + i * 5, 14); return <div key={c} style={{display: 'flex', alignItems: 'center', gap: 10, height: 54, padding: '0 22px', borderRadius: 27, border: `1.5px solid ${LINE}`, background: '#fff', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: INK, opacity: a}}><span style={{color: '#12A150'}}>✓</span>{c}</div>; })}</div>
      <div style={{marginTop: 50, height: 76, padding: '0 40px', borderRadius: 38, background: INK, color: '#fff', fontFamily: FONT, fontSize: 34, fontWeight: 600, display: 'flex', alignItems: 'center', opacity: p(f, 56, 16), transform: `scale(${0.92 + p(f, 56, 18) * 0.08})`}}>builblox.com</div>
    </AbsoluteFill>
  );
};

export const Tour: React.FC = () => {
  const total = Math.ceil(data.total * 30);
  return (
    <AbsoluteFill><Fonts /><Back />
      <Img src={staticFile('logo-black.png')} style={{position: 'absolute', left: 80, top: 62, height: 34}} />
      {SEGS.map((s, i) => { const next = SEGS[i + 1], len = next ? F(next.start) - F(s.start) : total - F(s.start);
        return <Sequence key={s.k} from={F(s.start)} durationInFrames={len}>
          {s.k === 'intro' ? <Intro seg={{...s, dur: len / 30}} /> : s.k === 'outro' ? <Outro seg={s} /> : <Step seg={{...s, dur: len / 30}} i={i} />}
          <Audio src={staticFile(`vo/${s.k}.wav`)} />
          {i > 0 ? <Audio src={staticFile(SEGS[i - 1].ch !== s.ch ? 'sfx/s_swish1.wav' : 'sfx/s_pop.wav')} volume={0.16} /> : null}
        </Sequence>; })}
      <Loop durationInFrames={485}><Audio src={staticFile('sfx/bed_a.wav')} volume={0.11} /></Loop>
    </AbsoluteFill>
  );
};
