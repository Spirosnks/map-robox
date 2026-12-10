import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Loop, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';
import data from './data.json';

/* how-to tour: the screen recording fills the frame, the spoken sentence sits above it, word by word */
const FONT = 'Geist, system-ui, sans-serif', INK = '#0B0D14', MUT = '#A3A9B8', BLUE = '#3A63FF';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
type Seg = {k: string; ch: number; clip: string | null; a: number; b: number; start: number; dur: number; chunks: [string, number][][]};
const SEGS = data.segs as unknown as Seg[];
const CH = data.ch as string[];
const F = (s: number) => Math.round(s * 30);
const W = 1400, BAND = 232, CW = 1400, CH_H = 1106, CUT = 38;

const Fonts: React.FC = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    Promise.all([400, 500, 600, 700].map((w) => new FontFace('Geist', `url(${staticFile(`geist-latin-${w}-normal.woff2`)})`, {weight: String(w)}).load().then((ff) => (document.fonts as any).add(ff)))).then(() => continueRender(h), () => continueRender(h));
  }, [h]);
  return null;
};

const Sub: React.FC<{seg: Seg; f: number}> = ({seg, f}) => {
  const t = f / 30;
  let ci = 0;
  seg.chunks.forEach((c, i) => { if (t >= c[0][1] - 0.08) ci = i; });
  const c = seg.chunks[ci], t0 = ci === 0 ? 0 : c[0][1] - 0.08;
  const o = interpolate(t, [t0, t0 + 0.14], [0, 1], clamp);
  return (
    <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 52, lineHeight: 1.16, letterSpacing: '-0.025em', textAlign: 'center', padding: '0 70px', textWrap: 'balance' as any, opacity: o, transform: `translateY(${(1 - o) * 8}px)`}}>
      {c.map(([w, s], i) => <span key={i} style={{color: t >= s - 0.03 ? INK : MUT}}>{w}{' '}</span>)}
    </div>
  );
};

const Screen: React.FC<{seg: Seg; f: number; first: boolean}> = ({seg, f, first}) => {
  const span = Math.max(0.2, seg.b - seg.a), len = seg.dur + 0.1;
  const rate = Math.min(1.8, Math.max(0.45, span / len));
  const o = first ? interpolate(f, [0, 9], [0, 1], {...clamp, easing: ease}) : 1;
  return (
    <div style={{position: 'absolute', left: 0, top: BAND, width: CW, height: CH_H - CUT, overflow: 'hidden', opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>
      <OffthreadVideo src={staticFile(`broll/${seg.clip}.mp4`)} muted startFrom={Math.round(seg.a * 30)} endAt={Math.round(seg.b * 30)} playbackRate={rate} style={{position: 'absolute', left: 0, top: -CUT, width: CW, height: CH_H}} />
    </div>
  );
};

const Card: React.FC<{seg: Seg; f: number}> = ({f}) => {
  const o = interpolate(f, [0, 12], [0, 1], {...clamp, easing: ease});
  return <div style={{position: 'absolute', left: 0, right: 0, top: BAND, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, transform: `scale(${0.96 + 0.04 * o})`}}><Img src={staticFile('logo-black.png')} style={{width: 560, marginBottom: 120}} /></div>;
};

export const Tour: React.FC = () => {
  const f = useCurrentFrame();
  const total = Math.ceil(data.total * 30);
  let cur = 0;
  SEGS.forEach((s, i) => { if (f >= F(s.start)) cur = i; });
  const ch = SEGS[cur].ch;
  return (
    <AbsoluteFill style={{background: '#fff'}}><Fonts />
      {SEGS.map((s, i) => {
        const from = F(s.start), to = i + 1 < SEGS.length ? F(SEGS[i + 1].start) : total;
        const newClip = i === 0 || SEGS[i - 1].clip !== s.clip;
        return (
          <Sequence key={s.k} from={from} durationInFrames={to - from} layout="none">
            <Inner seg={s} first={newClip} from={from} />
            <Audio src={staticFile(`vo/${s.k}.wav`)} />
            {i > 0 && SEGS[i - 1].ch !== s.ch ? <Audio src={staticFile('sfx/s_swish1.wav')} volume={0.14} /> : null}
          </Sequence>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 34, display: 'flex', justifyContent: 'center', gap: 10, fontFamily: FONT}}>
        {CH.map((c, i) => <div key={c} style={{height: 40, padding: '0 16px', borderRadius: 20, display: 'flex', alignItems: 'center', fontSize: 20, fontWeight: 600, background: i === ch ? INK : '#F1F3F8', color: i === ch ? '#fff' : i < ch ? '#5B6172' : '#A3A9B8'}}>{i + 1} · {c}</div>)}
      </div>
      <Loop durationInFrames={485}><Audio src={staticFile('sfx/bed_a.wav')} volume={0.09} /></Loop>
    </AbsoluteFill>
  );
};

const Inner: React.FC<{seg: Seg; first: boolean; from: number}> = ({seg, first}) => {
  const f = useCurrentFrame();
  return (
    <>
      {seg.clip ? <Screen seg={seg} f={f} first={first} /> : <Card seg={seg} f={f} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 92, height: BAND - 92, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Sub seg={seg} f={f} /></div>
    </>
  );
};
