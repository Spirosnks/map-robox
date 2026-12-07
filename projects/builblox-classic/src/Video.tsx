import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import {Block, C, EXPO, IN, INOUT, Ico, Mouse, SANS, Words, ci, typed} from './lib';
import {T} from './t';
import {App, MODELS, PromptBox, SHADOW, TallApp, Window} from './ui';

const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center'};
/* damped overshoot, 0 → 1 */
const spring = (f: number, a: number, d = 16) => {
  const t = Math.max(0, Math.min(1, (f - a) / d));
  return 1 - Math.exp(-6 * t) * Math.cos(9 * t) * (1 - t);
};
const BTN: [number, number] = [1338, 630]; // centre of the Generate button when the prompt box sits at top 480

/* ───────── Brand: blue cube + wordmark ───────── */
const Brand: React.FC<{h: number; icon?: number; wipe?: number; spin?: number}> = ({h, icon = 1, wipe = 0, spin = 0}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: h * 0.3}}>
    <Img src={staticFile('builblox-cube.png')} style={{height: h * 1.35, width: h * 1.35, borderRadius: h * 0.32, transform: `scale(${icon}) rotate(${spin}deg)`, boxShadow: `0 ${h * 0.2}px ${h * 0.5}px -${h * 0.15}px rgba(51,95,255,0.55)`}} />
    <Img src={staticFile('builblox-logo-light.png')} style={{height: h, clipPath: `inset(0 ${wipe}% 0 0)`}} />
  </div>
);

/* ───────── Intro: Meet Lovable, but for Roblox games → Welcome to Builblox ───────── */
const Intro: React.FC<{f: number}> = ({f}) => {
  const out = ci(f, [T.welcome - 8, T.welcome - 1], [0, 1], IN);
  const lov = spring(f, T.meet + 6, 14);
  const lovIn = ci(f, [T.meet + 6, T.meet + 10], [0, 1]);
  // Builblox lock-up
  const ic = spring(f, T.welcome - 2, 18);
  const wipe = ci(f, [T.welcome + 4, T.builblox + 8], [100, 0], EXPO);
  const punch = 1 + 0.08 * Math.sin(ci(f, [T.builblox, T.builblox + 12], [0, 1]) * Math.PI);
  const move = ci(f, [T.type - 14, T.type + 4], [0, 1], INOUT);
  const end = ci(f, [T.end - 14, T.end - 6], [1, 0]);
  const h = 128 - move * 96;
  const y = 560 - move * 498;
  return (
    <>
      {f < T.welcome + 2 ? (
        <AbsoluteFill style={{opacity: 1 - out, transform: `translateY(${-out * 90}px) scale(${1 + f * 0.0006})`}}>
          <div style={{...center, top: 340, alignItems: 'center', gap: 34, fontFamily: SANS, fontSize: 150, fontWeight: 700, letterSpacing: '-0.045em', color: C.ink}}>
            <Words text="Meet" f={f - T.meet + 2} size={150} color={C.soft} />
            <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: lovIn, transform: `scale(${0.5 + lov * 0.5})`}}>
              <Img src={staticFile('logos/lovable.svg')} style={{height: 132, transform: `rotate(${(1 - lov) * -40}deg)`}} />
              Lovable
            </div>
          </div>
          <div style={{...center, top: 570}}>
            <Words text="but for Roblox games." f={f - T.but} size={104} dim={['but', 'for']} />
          </div>
        </AbsoluteFill>
      ) : null}
      {f >= T.welcome - 4 ? (
        <>
          <div style={{...center, top: 372, opacity: ci(f, [T.type - 16, T.type - 8], [1, 0])}}>
            <Words text="Welcome to" f={f - T.welcome} size={64} weight={600} color={C.grey} />
          </div>
          <div style={{...center, top: y - (h * 1.35) / 2, opacity: end, transform: `scale(${punch})`}}>
            <Brand h={h} icon={ic} wipe={wipe} spin={(1 - Math.min(1, ic)) * -90} />
          </div>
        </>
      ) : null}
    </>
  );
};

/* ───────── Prompt: type the idea, the mouse clicks Generate ───────── */
const IDEA = 'Create a Hunter x Hunter game';
const PromptScene: React.FC<{f: number}> = ({f}) => {
  const out = T.hxh - 26;
  const click = T.hit + 17;
  const busy = ci(f, [click + 2, out], [0, 1]);
  const head = f < T.hit - 2 ? 0 : f < T.get - 2 ? 1 : 2;
  return (
    <Block f={f} a={T.type - 6} b={out}>
      <div style={{...center, top: 262}}>
        {head === 0 ? <Words text="Type any idea." f={f - T.type} size={100} out={T.hit - T.type - 9} /> : null}
        {head === 1 ? <Words text="Hit generate." f={f - T.hit} size={100} out={T.get - T.hit - 9} /> : null}
        {head === 2 ? <Words text="Get a real Roblox game." f={f - T.get} size={100} dim={['Get', 'a']} /> : null}
      </div>
      <div style={{...center, top: 480, transform: `scale(${1 + 0.03 * Math.sin(ci(f, [click, click + 10], [0, 1]) * Math.PI)})`}}>
        <PromptBox text={typed(IDEA, f, T.type + 2, 0.92)} press={ci(f, [click - 2, click, click + 5], [0, 1, 0])} caret={f < click} busy={f > click ? Math.max(0.02, busy) : 0} f={f} />
      </div>
      <Mouse f={f} a={T.type + 6} b={click + 22} path={[[T.type + 6, 1700, 980], [T.hit - 6, 1560, 800], [click - 2, BTN[0], BTN[1]], [click + 22, BTN[0] + 30, BTN[1] + 40]]} clicks={[click]} />
    </Block>
  );
};

/* ───────── Carousel: the games filmed by the team, on a 3D ring ───────── */
const GAMES = [
  {id: 'hxh', name: 'Hunter x Hunter'},
  {id: 'pac', name: 'Pac-Man'},
  {id: 'op', name: 'Boxing Fight'},
  {id: 'gta', name: 'GTA 6'},
  {id: 'up', name: 'Up'},
  {id: 'polar', name: 'Polar Express'},
  {id: 'katana', name: 'Katana Ninja'},
  {id: 'slide', name: 'Water Park'},
];
const CARD_W = 480;
const CARD_H = 512;
const R = 660;
const STEPS = [T.hxh, T.pac, T.box, T.gta];
const ringIndex = (f: number) => {
  const seg: [number, number, number, number][] = [
    [T.hxh - 24, T.hxh + 2, -2.2, 0],
    [T.pac - 10, T.pac + 6, 0, 1],
    [T.box - 10, T.box + 6, 1, 2],
    [T.gta - 10, T.gta + 6, 2, 3],
    [T.any - 2, T.chat - 4, 3, 8],
  ];
  let v = -2.2;
  for (const [a, b, from, to] of seg) {
    if (f >= a) v = ci(f, [a, b], [from, to], to - from > 2.5 ? INOUT : EXPO);
  }
  return v;
};
const Carousel: React.FC<{f: number}> = ({f}) => {
  const a = T.hxh - 26;
  const b = T.chat - 8;
  if (f < a || f > b + 10) return null;
  const idx = ringIndex(f);
  const enter = ci(f, [a, a + 14], [0, 1], EXPO);
  const exit = ci(f, [b, b + 8], [0, 1], IN);
  const pull = ci(f, [T.any, T.any + 30], [0, 1], INOUT);
  const active = Math.max(0, Math.min(3, Math.round(idx)));
  const starts = STEPS.map((s, i) => (i === 0 ? s - 14 : s - 6));
  const frameNo = Math.max(1, Math.min(228, f - a + 1));
  // the front card breathes on each step
  const beat = Math.max(...STEPS.map((s) => Math.sin(ci(f, [s - 4, s + 14], [0, 1]) * Math.PI))) * 0.05;
  return (
    <AbsoluteFill style={{opacity: enter * (1 - exit), transform: `translateY(${(1 - enter) * 60 - exit * 60}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 150, width: 1920, height: CARD_H, perspective: 1900, perspectiveOrigin: '50% 45%', transform: `scale(${(0.9 + enter * 0.1) * (1 - pull * 0.07)})`}}>
        {GAMES.map((g, i) => {
          const ang = ((i - idx) * Math.PI * 2) / GAMES.length;
          const cos = Math.cos(ang);
          if (cos < -0.02) return null;
          const x = Math.sin(ang) * R;
          const z = cos * R - R;
          const fade = ci(cos, [-0.02, 0.25], [0, 1]);
          const front = ci(cos, [0.92, 1], [0, 1]);
          const bob = Math.sin(f / 13 + i * 1.7) * 7;
          return (
            <div
              key={g.id}
              style={{
                position: 'absolute', left: 960 - CARD_W / 2, top: 0, width: CARD_W, height: CARD_H, zIndex: Math.round(cos * 100),
                transform: `translateX(${x}px) translateY(${bob}px) translateZ(${z}px) rotateY(${(ang * 180) / Math.PI}deg) scale(${1 + front * (0.04 + beat)})`,
                borderRadius: 30, overflow: 'hidden', background: '#EEF0F3', boxShadow: SHADOW, opacity: fade,
                outline: front > 0.5 ? `4px solid ${C.blue}` : undefined, outlineOffset: 6,
              }}
            >
              <Img src={staticFile(`clips/${g.id}/${String(frameNo).padStart(3, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: (1 - cos) * 0.55}} />
              <div style={{position: 'absolute', left: 18, bottom: 18, height: 46, padding: '0 18px', borderRadius: 999, background: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', fontFamily: SANS, fontSize: 20, fontWeight: 700, color: C.ink, letterSpacing: '-0.01em'}}>
                {g.name}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 736, height: 260, fontFamily: SANS}}>
        {f < T.any - 4 ? (
          <>
            <div style={{...center, top: 0, fontSize: 36, fontWeight: 600, color: C.blue, letterSpacing: '-0.02em', opacity: ci(f, [T.any - 12, T.any - 5], [1, 0])}}>Create your own</div>
            {GAMES.slice(0, 4).map((g, i) => {
              if (i !== active && i !== active - 1 && i !== active + 1) return null;
              const inP = ci(f, [starts[i], starts[i] + 10], [0, 1], EXPO);
              const sc = 1 + 0.1 * Math.sin(ci(f, [starts[i], starts[i] + 14], [0, 1]) * Math.PI);
              const outP = i < 3 ? ci(f, [starts[i + 1] - 5, starts[i + 1] + 1], [0, 1], IN) : ci(f, [T.any - 12, T.any - 5], [0, 1], IN);
              return (
                <div key={g.id} style={{...center, top: 44, fontSize: 116, fontWeight: 800, letterSpacing: '-0.05em', color: C.ink, opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 44 - outP * 40}px) scale(${sc})`, filter: inP < 1 ? `blur(${(1 - inP) * 10}px)` : undefined}}>
                  {g.name}
                </div>
              );
            })}
          </>
        ) : (
          <div style={{...center, top: 36}}>
            <Words text="Anything you can imagine." f={f - T.any} size={102} weight={800} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── Interface: chat on the left, the game on the right ───────── */
const Tag: React.FC<{children: React.ReactNode; f: number; at: number}> = ({children, f, at}) => {
  const p = spring(f, at, 14);
  return (
    <div style={{height: 56, padding: '0 26px', borderRadius: 999, background: C.blue, color: '#fff', fontFamily: SANS, fontSize: 25, fontWeight: 600, display: 'flex', alignItems: 'center', opacity: ci(f, [at, at + 4], [0, 1]), transform: `translateY(${(1 - p) * 24}px) scale(${0.7 + p * 0.3})`}}>
      {children}
    </div>
  );
};
const Interface: React.FC<{f: number}> = ({f}) => {
  const a = T.chat - 10;
  const b = T.models - 10;
  if (f < a || f > b + 10) return null;
  const p = ci(f, [a, a + 18], [0, 1], EXPO);
  const q = ci(f, [b, b + 8], [0, 1], IN);
  const hl = (at: number) => ci(f, [at, at + 6, at + 22, at + 30], [0, 1, 1, 0]);
  return (
    <AbsoluteFill style={{opacity: Math.min(1, p * 2) * (1 - q), perspective: 2200}}>
      <div style={{position: 'absolute', left: 180, top: 112, width: 440, display: 'flex', justifyContent: 'center'}}>
        <Tag f={f} at={T.chat}>Chat on the left</Tag>
      </div>
      <div style={{position: 'absolute', left: 620, top: 112, width: 1120, display: 'flex', justifyContent: 'center'}}>
        <Tag f={f} at={T.right}>Your game on the right</Tag>
      </div>
      <div style={{position: 'absolute', left: 180, top: 196, transformOrigin: '50% 100%', transform: `translateY(${(1 - p) * 220 - q * 80}px) rotateX(${(1 - p) * 26}deg) scale(${0.9 + p * 0.1 + (f - a) * 0.00018})`}}>
        <Window w={1560} h={780}>
          <App p={f - T.chat + 4} />
        </Window>
        <div style={{position: 'absolute', left: 4, top: 50, width: 436, height: 726, borderRadius: '0 0 0 20px', border: `5px solid ${C.blue}`, boxSizing: 'border-box', opacity: hl(T.chat)}} />
        <div style={{position: 'absolute', left: 444, top: 50, width: 1112, height: 726, borderRadius: '0 0 20px 0', border: `5px solid ${C.blue}`, boxSizing: 'border-box', opacity: hl(T.right)}} />
      </div>
    </AbsoluteFill>
  );
};

/* ───────── Models ───────── */
const Models: React.FC<{f: number}> = ({f}) => {
  const b = T.build - 9;
  const click = T.models + 34;
  const pick = ci(f, [click, click + 8], [0, 1], EXPO);
  return (
    <Block f={f} a={T.models - 5} b={b}>
      <div style={{...center, top: 240}}>
        <Words text="Pick the best AI models." f={f - T.models} size={98} dim={['Pick', 'the']} />
      </div>
      <div style={{...center, top: 490, gap: 28}}>
        {MODELS.map((m, i) => {
          const at = T.models + 4 + i * 4;
          const p = spring(f, at, 16);
          const on = i === 1 ? pick : 0;
          return (
            <div key={m.name} style={{width: 380, height: 258, borderRadius: 30, background: C.white, border: `${on > 0.5 ? 3 : 2}px solid ${on > 0.5 ? C.blue : C.line}`, boxShadow: on > 0.5 ? `0 0 0 8px rgba(51,95,255,0.10), ${SHADOW}` : SHADOW, boxSizing: 'border-box', padding: 30, fontFamily: SANS, opacity: ci(f, [at, at + 5], [0, 1]), transform: `translateY(${(1 - p) * 70}px) scale(${0.85 + p * 0.15 + on * 0.05})`, position: 'relative'}}>
              <Img src={staticFile(m.logo)} style={{height: 68, width: 68, objectFit: 'contain', borderRadius: i === 0 ? 16 : 0}} />
              <div style={{fontSize: 31, fontWeight: 700, letterSpacing: '-0.035em', color: C.ink, marginTop: 42}}>{m.name}</div>
              <div style={{fontSize: 21, fontWeight: 500, color: C.grey, marginTop: 2}}>{m.by}</div>
              <div style={{position: 'absolute', right: 26, top: 26, width: 38, height: 38, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on, transform: `scale(${0.4 + on * 0.6})`}}>
                <Ico name="check" size={21} color="#fff" stroke={3} />
              </div>
            </div>
          );
        })}
      </div>
      <Mouse f={f} a={T.models + 10} b={b} path={[[T.models + 10, 1500, 900], [click - 2, 800, 660], [b, 830, 700]]} clicks={[click]} />
    </Block>
  );
};

/* ───────── Devices ───────── */
const Devices: React.FC<{f: number}> = ({f}) => {
  const b = T.noinst - 9;
  const at = [T.build + 12, T.tablet - 2, T.mobile - 2];
  const d = at.map((t) => spring(f, t, 18));
  const o = at.map((t) => ci(f, [t, t + 5], [0, 1]));
  const label = (txt: string, p: number) => (
    <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 27, fontWeight: 600, color: C.ink, marginTop: 24, opacity: p}}>{txt}</div>
  );
  return (
    <Block f={f} a={T.build - 5} b={b}>
      <div style={{...center, top: 140}}>
        <Words text="Build on desktop, tablet, or mobile." f={f - T.build} size={76} dim={['Build', 'on', 'or']} />
      </div>
      <div style={{position: 'absolute', left: 150, top: 420, width: 930, opacity: o[0], transform: `translateX(${(1 - d[0]) * -160}px) scale(${0.9 + d[0] * 0.1})`}}>
        <div style={{margin: '0 auto', width: 846, height: 398 + 24, background: '#0E0F12', borderRadius: '22px 22px 0 0', padding: 12, boxSizing: 'border-box'}}>
          <div style={{width: 822, height: 398, overflow: 'hidden', borderRadius: 8}}>
            <div style={{transform: 'scale(0.527)', transformOrigin: '0 0'}}>
              <App p={999} />
            </div>
          </div>
        </div>
        <div style={{height: 18, borderRadius: '0 0 18px 18px', background: 'linear-gradient(#D9DBE0,#B9BCC4)'}} />
        {label('Desktop', o[0])}
      </div>
      <div style={{position: 'absolute', left: 1130, top: 320, width: 400, opacity: o[1], transform: `translateY(${(1 - d[1]) * 140}px) scale(${0.9 + d[1] * 0.1})`}}>
        <div style={{width: 400, height: 540, background: '#0E0F12', borderRadius: 30, padding: 14, boxSizing: 'border-box'}}>
          <div style={{width: 372, height: 512, borderRadius: 16, overflow: 'hidden'}}>
            <TallApp w={372} h={512} p={999} k={0.95} />
          </div>
        </div>
        {label('Tablet', o[1])}
      </div>
      <div style={{position: 'absolute', left: 1580, top: 392, width: 226, opacity: o[2], transform: `translateX(${(1 - d[2]) * 160}px) scale(${0.9 + d[2] * 0.1})`}}>
        <div style={{width: 226, height: 468, background: '#0E0F12', borderRadius: 38, padding: 10, boxSizing: 'border-box'}}>
          <div style={{width: 206, height: 448, borderRadius: 28, overflow: 'hidden'}}>
            <TallApp w={206} h={448} p={999} k={0.56} />
          </div>
        </div>
        {label('Mobile', o[2])}
      </div>
    </Block>
  );
};

/* ───────── No install. No code. ───────── */
const Slam: React.FC<{text: string; f: number; at: number; top: number}> = ({text, f, at, top}) => {
  if (f < at - 1) return null;
  const p = ci(f, [at - 1, at + 7], [0, 1], EXPO);
  const bar = ci(f, [at + 4, at + 16], [0, 1], EXPO);
  const x = spring(f, at + 2, 14);
  return (
    <div style={{...center, top, alignItems: 'center', gap: 34, opacity: Math.min(1, p * 2), transform: `scale(${1.5 - p * 0.5})`}}>
      <div style={{width: 112, height: 112, borderRadius: 30, background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${x}) rotate(${(1 - x) * -90}deg)`}}>
        <Ico name="x" size={64} color="#fff" stroke={3.2} />
      </div>
      <div style={{position: 'relative', fontFamily: SANS, fontSize: 164, fontWeight: 800, letterSpacing: '-0.05em', color: C.ink, lineHeight: 1.1}}>
        {text}
        <div style={{position: 'absolute', left: 0, bottom: 4, height: 12, borderRadius: 6, width: `${bar * 100}%`, background: C.blue}} />
      </div>
    </div>
  );
};
const NoNo: React.FC<{f: number}> = ({f}) => (
  <Block f={f} a={T.noinst - 3} b={T.change - 9} rise={0}>
    <Slam text="No install." f={f} at={T.noinst} top={310} />
    <Slam text="No code." f={f} at={T.nocode} top={540} />
  </Block>
);

/* ───────── Want a change? Just ask. ───────── */
const CHANGE = 'Add police chases at night';
const Change: React.FC<{f: number}> = ({f}) => {
  const click = T.ask + 14;
  return (
    <Block f={f} a={T.change - 4} b={T.play - 9}>
      <div style={{...center, top: 262}}>
        {f < T.ask - 2 ? <Words text="Want a change?" f={f - T.change} size={100} out={T.ask - T.change - 9} /> : <Words text="Just ask." f={f - T.ask} size={100} />}
      </div>
      <div style={{...center, top: 480, transform: `scale(${1 + 0.03 * Math.sin(ci(f, [click, click + 10], [0, 1]) * Math.PI)})`}}>
        <PromptBox text={typed(CHANGE, f, T.change + 3, 0.85)} placeholder="Ask for a change…" press={ci(f, [click - 2, click, click + 5], [0, 1, 0])} caret={f < click} busy={f > click ? ci(f, [click, T.play - 6], [0.05, 1]) : 0} f={f} />
      </div>
      <Mouse f={f} a={T.change + 8} b={T.play - 6} path={[[T.change + 8, 1640, 940], [click - 2, BTN[0], BTN[1]], [T.play - 6, BTN[0] + 20, BTN[1] + 30]]} clicks={[click]} />
    </Block>
  );
};

/* ───────── Play it, publish it ───────── */
const PlayPublish: React.FC<{f: number}> = ({f}) => {
  const b = T.end - 14;
  const click = T.publish + 12;
  const done = ci(f, [click + 4, click + 12], [0, 1], EXPO);
  const x2 = ci(f, [T.publish - 6, T.publish + 10], [0, 1]);
  const badge = spring(f, click + 6, 18);
  return (
    <Block f={f} a={T.play - 5} b={b} rise={90}>
      <div style={{...center, top: 122}}>
        {f < T.publish - 2 ? <Words text="Then play it." f={f - T.play} size={82} out={T.publish - T.play - 9} dim={['Then']} /> : <Words text="Publish it on Roblox." f={f - T.publish} size={82} />}
      </div>
      <div style={{...center, top: 262}}>
        <Window
          w={1320}
          h={750}
          right={
            <div style={{height: 32, padding: '0 14px', borderRadius: 999, background: done > 0.5 ? C.green : C.blue, color: '#fff', fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, transform: `scale(${1 - ci(f, [click - 2, click, click + 5], [0, 1, 0]) * 0.1})`}}>
              {done > 0.5 ? <Ico name="check" size={15} color="#fff" stroke={3} /> : null}
              {done > 0.5 ? 'Published' : 'Publish to'}
              {done > 0.5 ? null : <Img src={staticFile('logos/roblox.svg')} style={{height: 13}} />}
            </div>
          }
        >
          <Img src={staticFile('cap/gta_p1.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.03 + (f - T.play) * 0.0009})`}} />
          <Img src={staticFile('cap/gta_p2.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: x2, transform: `scale(${1.03 + (f - T.play) * 0.0009})`}} />
          <div style={{position: 'absolute', left: 22, top: 20, height: 46, padding: '0 18px 0 14px', borderRadius: 12, background: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', gap: 8, fontFamily: SANS, fontSize: 19, fontWeight: 700, color: C.ink}}>
            <Ico name="play" size={18} />
            Playing
          </div>
          {f > click + 5 ? (
            <div style={{position: 'absolute', left: 0, right: 0, top: 270, display: 'flex', justifyContent: 'center', opacity: ci(f, [click + 5, click + 9], [0, 1])}}>
              <div style={{height: 104, padding: '0 44px 0 30px', borderRadius: 999, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 20, fontFamily: SANS, fontSize: 40, fontWeight: 700, color: C.ink, transform: `scale(${0.6 + badge * 0.4})`}}>
                <div style={{width: 60, height: 60, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Ico name="check" size={34} color="#fff" stroke={3.2} />
                </div>
                Live on
                <Img src={staticFile('logos/roblox_light.svg')} style={{height: 30}} />
              </div>
            </div>
          ) : null}
        </Window>
      </div>
      <Mouse f={f} a={T.publish - 6} b={b} path={[[T.publish - 6, 1300, 800], [click - 2, 1540, 286], [b, 1570, 330]]} clicks={[click]} />
    </Block>
  );
};

/* ───────── End ───────── */
const End: React.FC<{f: number}> = ({f}) => {
  if (f < T.end - 8) return null;
  const ic = spring(f, T.end - 6, 18);
  const wipe = ci(f, [T.end, T.end + 20], [100, 0], EXPO);
  const url = spring(f, T.voEnd - 4, 16);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + (f - T.end) * 0.00022})`}}>
      <div style={{...center, top: 250}}>
        <Brand h={128} icon={ic} wipe={wipe} spin={(1 - Math.min(1, ic)) * -90} />
      </div>
      <div style={{...center, top: 520}}>
        <Words text="Say your idea." f={f - T.say} size={76} weight={600} color={C.grey} />
      </div>
      <div style={{...center, top: 626}}>
        <Words text="Leave with your game." f={f - T.leave} size={76} weight={700} />
      </div>
      <div style={{...center, top: 800, opacity: ci(f, [T.voEnd - 4, T.voEnd], [0, 1]), transform: `scale(${0.7 + url * 0.3})`}}>
        <div style={{height: 76, padding: '0 40px', borderRadius: 999, background: C.blue, color: '#fff', fontFamily: SANS, fontSize: 31, fontWeight: 600, display: 'flex', alignItems: 'center', boxShadow: '0 18px 40px -14px rgba(51,95,255,0.7)'}}>builblox.com</div>
      </div>
    </AbsoluteFill>
  );
};

export const BuilbloxClassic: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.white}}>
      <PromptScene f={f} />
      <Carousel f={f} />
      <Interface f={f} />
      <Models f={f} />
      <Devices f={f} />
      <NoNo f={f} />
      <Change f={f} />
      <PlayPublish f={f} />
      <End f={f} />
      <Intro f={f} />
      <Audio src={staticFile('soundtrack.wav')} />
    </AbsoluteFill>
  );
};
