import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Loop, OffthreadVideo, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';
import data from './data.json';

/* full presentation: real pages of the site fill the frame under the spoken sentence; a ring marks what is being described */
const FONT = 'Geist, system-ui, sans-serif', INK = '#0B0D14', MUT = '#A3A9B8', BLUE = '#3A63FF';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);
type R = [number, number, number, number];
type Seg = {k: string; ch: number; img: string | null; clip: string | null; a: number; b: number; start: number; dur: number; chunks: [string, number][][]; zoom: R | null; hl: R[]};
const SEGS = data.segs as unknown as Seg[];
const CH = data.ch as string[];
const F = (s: number) => Math.round(s * 30);
const BAND = 168, PW = 1600, PH = 760, K = 1.2; // page px -> video px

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
  const n = c.reduce((s, w) => s + w[0].length + 1, 0);
  return (
    <div style={{fontFamily: FONT, fontWeight: 600, fontSize: n > 95 ? 40 : 46, lineHeight: 1.18, letterSpacing: '-0.025em', textAlign: 'center', padding: '0 120px', textWrap: 'balance' as any, opacity: o, transform: `translateY(${(1 - o) * 8}px)`}}>
      {c.map(([w, s], i) => <span key={i} style={{color: t >= s - 0.03 ? INK : MUT}}>{w}{' '}</span>)}
    </div>
  );
};

/* zoom target of a segment as scale + offsets (page px) */
const view = (z: R | null) => {
  if (!z) return {s: 1, x: 0, y: 0};
  const s = Math.min(2.1, Math.min(PW / z[2], PH / z[3]));
  const x = Math.min(Math.max(z[0] + z[2] / 2 - PW / s / 2, 0), PW - PW / s), y = Math.min(Math.max(z[1] + z[3] / 2 - PH / s / 2, 0), PH - PH / s);
  return {s, x, y};
};

const Page: React.FC<{seg: Seg; prev: Seg | null; f: number}> = ({seg, prev, f}) => {
  const same = prev && prev.img === seg.img;
  const from = same ? view(prev!.zoom) : {s: 1, x: 0, y: 0}, to = view(seg.zoom);
  const p = interpolate(f, [same ? 0 : 8, same ? 22 : 34], [0, 1], {...clamp, easing: Easing.bezier(0.45, 0, 0.2, 1)});
  const s = from.s + (to.s - from.s) * p, x = from.x + (to.x - from.x) * p, y = from.y + (to.y - from.y) * p;
  const o = same ? 1 : interpolate(f, [0, 8], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 0, top: BAND, width: 1920, height: 912, overflow: 'hidden', opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, transformOrigin: '0 0', transform: `scale(${K * s}) translate(${-x}px, ${-y}px)`}}>
        <Img src={staticFile(`shots/${seg.img}.jpg`)} style={{width: PW, height: PH, display: 'block'}} />
        {seg.hl.map((r, i) => {
          const a = interpolate(f, [16 + i * 8, 28 + i * 8], [0, 1], {...clamp, easing: ease});
          const pulse = 1 + 0.25 * Math.max(0, Math.sin((f - 28) / 9)) * (f > 28 ? 1 : 0);
          return <div key={i} style={{position: 'absolute', left: r[0] - 4, top: r[1] - 4, width: r[2] + 8, height: r[3] + 8, borderRadius: 12, border: `${3 / Math.max(1, s * 0.8)}px solid ${BLUE}`, boxShadow: `0 0 0 ${5 * pulse}px rgba(58,99,255,.22)`, opacity: a, transform: `scale(${1.06 - 0.06 * a})`}} />;
        })}
      </div>
    </div>
  );
};

const Clip: React.FC<{seg: Seg; first: boolean; f: number}> = ({seg, first, f}) => {
  const span = Math.max(0.2, seg.b - seg.a), rate = Math.min(1.8, Math.max(0.45, span / (seg.dur + 0.12)));
  const o = first ? interpolate(f, [0, 9], [0, 1], clamp) : 1;
  const H = 912 + 36, W = H * 1400 / 1106;
  return (
    <div style={{position: 'absolute', left: 0, top: BAND, width: 1920, height: 912, overflow: 'hidden', opacity: o, background: '#fff'}}>
      <OffthreadVideo src={staticFile(`broll/${seg.clip}.mp4`)} muted startFrom={Math.round(seg.a * 30)} endAt={Math.round(seg.b * 30)} playbackRate={rate} style={{position: 'absolute', left: (1920 - W) / 2, top: -36, width: W, height: H}} />
    </div>
  );
};

const Inner: React.FC<{seg: Seg; prev: Seg | null}> = ({seg, prev}) => {
  const f = useCurrentFrame();
  return (
    <>
      {seg.clip ? <Clip seg={seg} first={!prev || prev.clip !== seg.clip} f={f} /> : <Page seg={seg} prev={prev} f={f} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 54, height: BAND - 58, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Sub seg={seg} f={f} /></div>
    </>
  );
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
        return (
          <Sequence key={s.k} from={from} durationInFrames={to - from} layout="none">
            <Inner seg={s} prev={i ? SEGS[i - 1] : null} />
            <Audio src={staticFile(`vo/${s.k}.wav`)} />
            {i > 0 && SEGS[i - 1].ch !== s.ch ? <Audio src={staticFile('sfx/s_swish1.wav')} volume={0.14} /> : null}
          </Sequence>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 14, display: 'flex', justifyContent: 'center', gap: 8, fontFamily: FONT}}>
        {CH.map((c, i) => <div key={c} style={{height: 34, padding: '0 14px', borderRadius: 17, display: 'flex', alignItems: 'center', fontSize: 17, fontWeight: 600, background: i === ch ? INK : '#F1F3F8', color: i === ch ? '#fff' : i < ch ? '#5B6172' : '#A3A9B8'}}>{i + 1} · {c}</div>)}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: BAND - 1, height: 1, background: '#E6E9F0'}} />
      <Loop durationInFrames={485}><Audio src={staticFile('sfx/bed_a.wav')} volume={0.08} /></Loop>
    </AbsoluteFill>
  );
};
