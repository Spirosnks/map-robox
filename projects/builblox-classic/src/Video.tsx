import React from 'react';
import {AbsoluteFill, Audio, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {C, EXPO, Fly, IN, INOUT, Ico, Line, MBlur, Mouse, RobloxMark, SANS, ci, fly, shake, spring, typed} from './lib';
import {T} from './t';
import {App, MODELS, PromptBox, SHADOW, TallApp, Window} from './ui';

const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center'};
const BTN: [number, number] = [1399, 668]; // centre of Generate when the prompt box sits at top 470
const PLAY = {dir: 'play2', count: 246};

/* Camera punch-in on a point: fast in, hold, eased back. */
const punch = (f: number, at: number, amount = 0.3, hold = 12) =>
  1 + amount * (ci(f, [at - 2, at + 3], [0, 1], EXPO) - ci(f, [at + hold, at + hold + 14], [0, 1], INOUT));

/* ───────── Brand: blue cube + wordmark ───────── */
const Brand: React.FC<{h: number; icon?: number; wipe?: number; spin?: number}> = ({h, icon = 1, wipe = 0, spin = 0}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: h * 0.3}}>
    <Img src={staticFile('builblox-cube.png')} style={{height: h * 1.35, width: h * 1.35, borderRadius: h * 0.32, transform: `scale(${icon}) rotate(${spin}deg)`, boxShadow: `0 ${h * 0.2}px ${h * 0.5}px -${h * 0.15}px rgba(51,95,255,0.55)`}} />
    <Img src={staticFile('builblox-logo-light.png')} style={{height: h, clipPath: `inset(0 ${wipe}% 0 0)`}} />
  </div>
);

/* ───────── Intro ───────── */
const SHARDS = Array.from({length: 22}, (_, i) => ({
  a: random(`sa${i}`) * Math.PI * 2, v: 260 + random(`sv${i}`) * 520, s: 14 + random(`ss${i}`) * 34, r: random(`sr${i}`) * 360, blue: i % 3 === 0,
}));
const Intro: React.FC<{f: number}> = ({f}) => {
  const slam = T.roblox + 1; // the Roblox mark lands
  const lovOut = T.but - 4;
  const exit = T.welcome - 8;
  const [sx, sy] = shake(f, slam, 22, 10);
  // line 1
  const icon1 = spring(f, T.meet + 5, 14);
  // roblox mark
  const drop = ci(f, [slam - 5, slam], [0, 1], IN);
  const size = 150;
  // Builblox lock-up
  const ic = spring(f, T.welcome + 4, 18);
  const wipe = ci(f, [T.builblox - 6, T.builblox + 8], [100, 0], EXPO);
  const bump = 1 + 0.07 * Math.sin(ci(f, [T.builblox, T.builblox + 12], [0, 1]) * Math.PI);
  const move = ci(f, [T.type - 14, T.type + 2], [0, 1], INOUT);
  const end = ci(f, [T.end - 14, T.end - 8], [1, 0]);
  const h = 132 - move * 100;
  const y = 570 - move * 508;
  return (
    <>
      {/* Meet Lovable → whips out to the left */}
      <Fly f={f} a={0} b={lovOut} from={[0, 0]} to={[-2100, 0]} dout={8}>
        <div style={{...center, top: 430, alignItems: 'center', gap: 44, transform: `scale(${1 + f * 0.0012})`}}>
          <Line text="Meet" f={f - T.meet} size={size} />
          <div style={{display: 'flex', alignItems: 'center', gap: 26, fontFamily: SANS, fontSize: size, fontWeight: 700, letterSpacing: '-0.045em', color: C.ink, lineHeight: 1.12}}>
            <Img src={staticFile('logos/lovable.svg')} style={{height: 138, opacity: ci(f, [T.meet + 5, T.meet + 8], [0, 1]), transform: `scale(${icon1}) rotate(${(1 - icon1) * -50}deg)`}} />
            <Line text="*Lovable*" f={f - T.lovable + 2} size={size} />
          </div>
        </div>
      </Fly>
      {/* but for [Roblox] Roblox games. → slam */}
      <Fly f={f} a={T.but - 2} b={exit} from={[2100, 0]} to={[0, -1100]} din={9} dout={7}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${sx}px, ${sy}px) scale(${1 + 0.05 * Math.sin(ci(f, [slam, slam + 10], [0, 1]) * Math.PI) + (f - T.but) * 0.0009})`}}>
          <div style={{...center, top: 430, alignItems: 'center', gap: 40}}>
            <Line text="but for" f={f - T.but} size={size} />
            <div style={{width: 150, height: 150, position: 'relative'}}>
              {f >= slam - 5 ? (
                <div style={{position: 'absolute', inset: 0, opacity: ci(f, [slam - 5, slam - 3], [0, 1]), transform: `scale(${6 - drop * 5}) rotate(${(1 - drop) * -120}deg)`}}>
                  <RobloxMark size={150} />
                </div>
              ) : null}
              {/* shockwave + shards */}
              {f >= slam && f < slam + 18 ? (
                <>
                  {[0, 1].map((k) => {
                    const r = ci(f, [slam + k * 3, slam + 16 + k * 2], [0, 1], EXPO);
                    return <div key={k} style={{position: 'absolute', left: 75 - 420 * r, top: 75 - 420 * r, width: 840 * r, height: 840 * r, borderRadius: '50%', border: `${14 * (1 - r) + 1}px solid ${k ? C.blue : C.ink}`, opacity: (1 - r) * 0.9}} />;
                  })}
                  {SHARDS.map((s, i) => {
                    const t = (f - slam) / 18;
                    const d = s.v * (1 - (1 - t) ** 3);
                    return <div key={i} style={{position: 'absolute', left: 75 + Math.cos(s.a) * d - s.s / 2, top: 75 + Math.sin(s.a) * d + 380 * t * t - s.s / 2, width: s.s, height: s.s, borderRadius: 4, background: s.blue ? C.blue : C.ink, opacity: 1 - t ** 2, transform: `rotate(${s.r + t * 400}deg) scale(${1 - t * 0.5})`}} />;
                  })}
                </>
              ) : null}
            </div>
            <Line text="*Roblox games.*" f={f - T.roblox + 3} size={size} />
          </div>
        </div>
      </Fly>
      {/* white flash on the slam */}
      {f >= slam && f < slam + 5 ? <AbsoluteFill style={{background: C.blue, opacity: ci(f, [slam, slam + 5], [0.22, 0])}} /> : null}
      {/* Welcome to Builblox, then the lock-up becomes the header */}
      {f >= T.welcome - 4 ? (
        <>
          <Fly f={f} a={T.welcome - 2} b={T.type - 16} from={[0, 500]} to={[0, -500]}>
            <div style={{...center, top: 372}}>
              <Line text="Welcome to" f={f - T.welcome} size={72} />
            </div>
          </Fly>
          <div style={{...center, top: y - (h * 1.35) / 2, opacity: end, transform: `scale(${bump})`}}>
            <Brand h={h} icon={ic} wipe={wipe} spin={(1 - Math.min(1, ic)) * -120} />
          </div>
        </>
      ) : null}
    </>
  );
};

/* ───────── Prompt: type, the mouse hits Generate, camera punches in ───────── */
const Head: React.FC<{f: number; items: [number, string][]; top?: number; size?: number; end: number}> = ({f, items, top = 215, size = 124, end}) => (
  <>
    {items.map(([at, text], i) => {
      const out = i < items.length - 1 ? items[i + 1][0] - 7 : end;
      return (
        <Fly key={text} f={f} a={at - 1} b={out} from={[0, 0]} to={[-1900, 0]} dout={7}>
          <div style={{...center, top}}>
            <Line text={text} f={f - at} size={size} />
          </div>
        </Fly>
      );
    })}
  </>
);
const IDEA = 'Create a Hunter x Hunter game';
const PromptScene: React.FC<{f: number}> = ({f}) => {
  const a = T.type - 10;
  const out = T.hxh - 24;
  const click = T.hit + 12;
  if (f < a || f > out + 10) return null;
  const cam = punch(f, click, 0.34, 10);
  const [sx, sy] = shake(f, click, 8, 7);
  const m = fly(f, a + 2, out, [0, 800], [0, -900], 11, 7);
  const busy = ci(f, [click + 2, out + 2], [0.04, 1]);
  return (
    <AbsoluteFill style={{transformOrigin: `${BTN[0] - 160}px ${BTN[1] - 30}px`, transform: `translate(${sx}px, ${sy}px) scale(${cam})`}}>
      <Head f={f} end={out} items={[[T.type, 'Type any *idea.*'], [T.hit, 'Hit *generate.*'], [T.get, 'Get a real *Roblox game.*']]} />
      <MBlur y={m.by} style={{...center, top: 470, transform: `translateY(${m.y}px)`}}>
        <PromptBox text={typed(IDEA, f, T.type + 3, 0.85)} press={ci(f, [click - 2, click, click + 5], [0, 1, 0])} caret={f < click} busy={f > click ? busy : 0} f={f} />
      </MBlur>
      <Mouse f={f} a={T.type + 14} b={click + 16} path={[[T.type + 14, 1780, 1040], [click - 3, BTN[0], BTN[1]], [click + 16, BTN[0] + 14, BTN[1] + 18]]} clicks={[click]} />
    </AbsoluteFill>
  );
};

/* ───────── Carousel ───────── */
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
const CARD_W = 440;
const CARD_H = 470;
const R = 620;
const STEPS = [T.hxh, T.pac, T.box, T.gta];
const ringIndex = (f: number) => {
  const seg: [number, number, number, number][] = [
    [T.hxh - 22, T.hxh - 4, -3, 0],
    [T.pac - 5, T.pac + 3, 0, 1],
    [T.box - 5, T.box + 3, 1, 2],
    [T.gta - 5, T.gta + 3, 2, 3],
    [T.any - 3, T.chat - 12, 3, 8],
  ];
  let v = -3;
  for (const [a, b, from, to] of seg) {
    if (f >= a) v = ci(f, [a, b], [from, to], to - from > 4 ? INOUT : EXPO);
  }
  return v;
};
const Carousel: React.FC<{f: number}> = ({f}) => {
  const a = T.hxh - 24;
  const b = T.chat - 10;
  if (f < a || f > b + 8) return null;
  const idx = ringIndex(f);
  const vel = Math.abs(idx - ringIndex(f - 1));
  const m = fly(f, a, b, [0, 900], [0, -1000], 12, 7);
  const active = Math.max(0, Math.min(3, Math.round(idx)));
  const frameNo = Math.max(1, Math.min(228, f - a + 1));
  const beat = Math.max(...STEPS.map((s) => Math.sin(ci(f, [s - 2, s + 12], [0, 1]) * Math.PI)));
  const anyMode = f >= T.any - 4;
  // the prompt pill retypes the game name on each step
  const pillText = anyMode
    ? typed('Anything you can imagine', f, T.any - 2, 0.6)
    : 'Create a ' + typed(GAMES[active].name + ' game', f, STEPS[active] - 4, 0.5);
  return (
    <MBlur y={m.by} style={{position: 'absolute', inset: 0, transform: `translateY(${m.y}px)`}}>
      {/* prompt pill (what was typed, survives from the prompt scene) */}
      <div style={{...center, top: 128}}>
        <div style={{height: 88, padding: '0 14px 0 28px', minWidth: 700, borderRadius: 28, background: C.white, border: `2px solid ${C.line}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 16, fontFamily: SANS, fontSize: 34, fontWeight: 400, letterSpacing: '-0.03em', color: C.ink, boxSizing: 'border-box', transform: `scale(${1 + beat * 0.03})`}}>
          <Ico name="spark" size={30} color={C.blue} />
          <span style={{whiteSpace: 'pre'}}>{pillText}</span>
          <span style={{width: 3, height: 36, background: C.blue, borderRadius: 2, marginLeft: -8}} />
          <div style={{flex: 1}} />
          <div style={{width: 60, height: 60, borderRadius: 20, background: 'linear-gradient(180deg,#4F78FF,#2B55F5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Ico name="up" size={30} color="#fff" stroke={2.6} />
          </div>
        </div>
      </div>
      <MBlur x={Math.min(40, vel * 70)} style={{position: 'absolute', left: 0, top: 262, width: 1920, height: CARD_H, perspective: 1900, perspectiveOrigin: '50% 45%'}}>
        {GAMES.map((g, i) => {
          const ang = ((i - idx) * Math.PI * 2) / GAMES.length;
          const cos = Math.cos(ang);
          if (cos < -0.02) return null;
          const front = ci(cos, [0.9, 1], [0, 1]);
          return (
            <div
              key={g.id}
              style={{
                position: 'absolute', left: 960 - CARD_W / 2, top: 0, width: CARD_W, height: CARD_H, zIndex: Math.round(cos * 100),
                transform: `translateX(${Math.sin(ang) * R}px) translateY(${Math.sin(f / 13 + i * 1.7) * 6}px) translateZ(${cos * R - R}px) rotateY(${(ang * 180) / Math.PI}deg) scale(${1 + front * (0.05 + beat * 0.05)})`,
                borderRadius: 32, overflow: 'hidden', background: '#EEF0F3', boxShadow: SHADOW, opacity: ci(cos, [-0.02, 0.25], [0, 1]),
                outline: front > 0.5 ? `5px solid ${C.blue}` : undefined, outlineOffset: 7,
              }}
            >
              <Img src={staticFile(`clips/${g.id}/${String(frameNo).padStart(3, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: (1 - cos) * 0.6}} />
            </div>
          );
        })}
      </MBlur>
      {/* big title: the old name whips out to the left, the new one comes from the right */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 792, height: 220}}>
        {!anyMode
          ? GAMES.slice(0, 4).map((g, i) => {
              const at = i === 0 ? T.hxh - 12 : STEPS[i] - 5;
              const out = i < 3 ? STEPS[i + 1] - 9 : T.any - 9;
              return (
                <Fly key={g.id} f={f} a={at} b={out} from={[1700, 0]} to={[-1900, 0]} din={8} dout={6}>
                  <div style={{...center, top: 0, fontFamily: SANS, fontSize: 132, fontWeight: 700, letterSpacing: '-0.05em', color: C.ink, lineHeight: 1.1}}>{g.name}</div>
                </Fly>
              );
            })
          : (
            <div style={{...center, top: 8}}>
              <Line text="Anything you can *imagine.*" f={f - T.any} size={112} />
            </div>
          )}
      </div>
    </MBlur>
  );
};

/* ───────── Interface ───────── */
const Tag: React.FC<{children: React.ReactNode; f: number; at: number}> = ({children, f, at}) => {
  const p = spring(f, at, 14);
  return (
    <div style={{height: 64, padding: '0 30px', borderRadius: 22, background: C.ink, color: '#fff', fontFamily: SANS, fontSize: 30, fontWeight: 500, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', opacity: ci(f, [at, at + 3], [0, 1]), transform: `translateY(${(1 - p) * 30}px) scale(${0.7 + p * 0.3})`}}>
      {children}
    </div>
  );
};
const Interface: React.FC<{f: number}> = ({f}) => {
  const a = T.chat - 12;
  const b = T.models - 9;
  if (f < a || f > b + 8) return null;
  const p = ci(f, [a, a + 16], [0, 1], EXPO);
  const m = fly(f, a, b, [0, 0], [-2100, 0], 1, 7);
  const hl = (at: number, to: number) => ci(f, [at, at + 5, to - 6, to], [0, 1, 1, 0]);
  // camera leans toward the side being described
  const lean = ci(f, [T.chat, T.chat + 12, T.right - 4, T.right + 10, T.live, T.live + 14], [0, 1, 1, -1, -1, 0], INOUT);
  return (
    <MBlur x={m.bx} style={{position: 'absolute', inset: 0, transform: `translateX(${m.x}px)`, opacity: Math.min(1, p * 3), perspective: 2200}}>
      <div style={{position: 'absolute', left: 180, top: 96, width: 440, display: 'flex', justifyContent: 'center'}}>
        <Tag f={f} at={T.chat}>Chat on the left</Tag>
      </div>
      <div style={{position: 'absolute', left: 620, top: 96, width: 1120, display: 'flex', justifyContent: 'center'}}>
        <Tag f={f} at={T.right}>Your game on the right</Tag>
      </div>
      <div style={{position: 'absolute', left: 180, top: 196, transformOrigin: '50% 100%', transform: `translateY(${(1 - p) * 420}px) translateX(${lean * 46}px) rotateX(${(1 - p) * 32}deg) rotateY(${lean * -3}deg) scale(${0.86 + p * 0.14 + (f - a) * 0.00022 + Math.abs(lean) * 0.03})`}}>
        <Window w={1560} h={780}>
          <App p={f - T.chat + 4} />
        </Window>
        <div style={{position: 'absolute', left: 0, top: 46, width: 442, height: 734, borderRadius: '0 0 0 22px', border: `6px solid ${C.blue}`, boxSizing: 'border-box', opacity: hl(T.chat, T.right)}} />
        <div style={{position: 'absolute', left: 442, top: 46, width: 1118, height: 734, borderRadius: '0 0 22px 0', border: `6px solid ${C.blue}`, boxSizing: 'border-box', opacity: hl(T.right, T.live + 16)}} />
      </div>
    </MBlur>
  );
};

/* ───────── Models ───────── */
const Models: React.FC<{f: number}> = ({f}) => {
  const a = T.models - 6;
  const b = T.build - 8;
  const click = T.models + 30;
  const pick = ci(f, [click, click + 7], [0, 1], EXPO);
  if (f < a || f > b + 8) return null;
  return (
    <AbsoluteFill style={{transformOrigin: '810px 640px', transform: `scale(${punch(f, click, 0.12, 8)})`}}>
      <Head f={f} end={b} items={[[T.models, 'Pick the *best AI models.*']]} top={200} size={116} />
      {MODELS.map((m, i) => {
        const at = T.models + 3 + i * 3;
        const on = i === 1 ? pick : 0;
        return (
          <Fly key={m.name} f={f} a={at} b={b + i} from={[0, 700]} to={[-2100, 0]} din={10}>
            <div style={{position: 'absolute', left: 148 + i * 412, top: 480, width: 388, height: 300, borderRadius: 36, background: C.white, border: `${on > 0.5 ? 4 : 2}px solid ${on > 0.5 ? C.blue : C.line}`, boxShadow: on > 0.5 ? `0 0 0 10px rgba(51,95,255,0.12), ${SHADOW}` : SHADOW, boxSizing: 'border-box', padding: 34, fontFamily: SANS, transform: `scale(${1 + on * 0.06})`}}>
              <Img src={staticFile(m.logo)} style={{height: 84, width: 84, objectFit: 'contain', borderRadius: i === 0 ? 20 : 0}} />
              <div style={{fontSize: 38, fontWeight: 600, letterSpacing: '-0.04em', color: C.ink, marginTop: 52}}>{m.name}</div>
              <div style={{fontSize: 25, fontWeight: 400, color: C.grey, marginTop: 4, letterSpacing: '-0.02em'}}>{m.by}</div>
              <div style={{position: 'absolute', right: 30, top: 30, width: 46, height: 46, borderRadius: '50%', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on, transform: `scale(${0.4 + on * 0.6})`}}>
                <Ico name="check" size={26} color="#fff" stroke={3} />
              </div>
            </div>
          </Fly>
        );
      })}
      <Mouse f={f} a={T.models + 12} b={b} path={[[T.models + 12, 1500, 1040], [click - 3, 810, 680], [b, 830, 700]]} clicks={[click]} />
    </AbsoluteFill>
  );
};

/* ───────── Devices ───────── */
const Devices: React.FC<{f: number}> = ({f}) => {
  const a = T.build - 6;
  const b = T.noinst - 8;
  if (f < a || f > b + 8) return null;
  const label = (txt: string) => (
    <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 32, fontWeight: 500, color: C.ink, marginTop: 26, letterSpacing: '-0.03em'}}>{txt}</div>
  );
  return (
    <AbsoluteFill style={{transform: `scale(${1 + (f - a) * 0.0003})`}}>
      <Head f={f} end={b} items={[[T.build, 'Build on *desktop, tablet,* or *mobile.*']]} top={138} size={92} />
      <Fly f={f} a={T.build + 8} b={b} from={[-1500, 0]} to={[0, 1100]} din={11}>
        <div style={{position: 'absolute', left: 150, top: 420, width: 930}}>
          <div style={{margin: '0 auto', width: 846, height: 398 + 24, background: '#0E0F12', borderRadius: '22px 22px 0 0', padding: 12, boxSizing: 'border-box'}}>
            <div style={{width: 822, height: 398, overflow: 'hidden', borderRadius: 8}}>
              <div style={{transform: 'scale(0.527)', transformOrigin: '0 0'}}>
                <App p={999} />
              </div>
            </div>
          </div>
          <div style={{height: 18, borderRadius: '0 0 18px 18px', background: 'linear-gradient(#D9DBE0,#B9BCC4)'}} />
          {label('Desktop')}
        </div>
      </Fly>
      <Fly f={f} a={T.tablet - 4} b={b + 1} from={[0, 1000]} to={[0, 1100]} din={11}>
        <div style={{position: 'absolute', left: 1130, top: 320, width: 400}}>
          <div style={{width: 400, height: 540, background: '#0E0F12', borderRadius: 30, padding: 14, boxSizing: 'border-box'}}>
            <div style={{width: 372, height: 512, borderRadius: 16, overflow: 'hidden'}}>
              <TallApp w={372} h={512} p={999} k={0.95} />
            </div>
          </div>
          {label('Tablet')}
        </div>
      </Fly>
      <Fly f={f} a={T.mobile - 4} b={b + 2} from={[900, 0]} to={[0, 1100]} din={11}>
        <div style={{position: 'absolute', left: 1580, top: 392, width: 226}}>
          <div style={{width: 226, height: 468, background: '#0E0F12', borderRadius: 38, padding: 10, boxSizing: 'border-box'}}>
            <div style={{width: 206, height: 448, borderRadius: 28, overflow: 'hidden'}}>
              <TallApp w={206} h={448} p={999} k={0.56} />
            </div>
          </div>
          {label('Mobile')}
        </div>
      </Fly>
    </AbsoluteFill>
  );
};

/* ───────── No install. No code. — the word gets struck through ───────── */
const Strike: React.FC<{no: string; word: string; f: number; at: number; top: number; b: number}> = ({word, f, at, top, b}) => {
  const bar = ci(f, [at + 9, at + 15], [0, 1], EXPO);
  const [sx, sy] = shake(f, at + 9, 10, 7);
  return (
    <Fly f={f} a={at - 2} b={b} from={[0, 0]} to={[-2100, 0]} dout={7}>
      <div style={{...center, top, alignItems: 'baseline', gap: 60, transform: `translate(${sx}px, ${sy}px)`}}>
        <Line text="No" f={f - at} size={216} />
        <div style={{position: 'relative'}}>
          <Line text={`*${word}*`} f={f - at - 3} size={216} />
          <div style={{position: 'absolute', left: -14, top: '54%', height: 20, borderRadius: 10, width: `calc(${bar * 100}% + ${bar * 28}px)`, background: C.blue}} />
        </div>
      </div>
    </Fly>
  );
};
const NoNo: React.FC<{f: number}> = ({f}) => {
  const b = T.change - 9;
  const up = ci(f, [T.nocode - 5, T.nocode + 5], [0, 1], EXPO);
  if (f < T.noinst - 3 || f > b + 8) return null;
  return (
    <AbsoluteFill style={{transform: `scale(${1 + (f - T.noinst) * 0.0005})`}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-up * 135}px)`}}>
        <Strike no="No" word="install." f={f} at={T.noinst} top={410} b={b} />
      </div>
      {f >= T.nocode - 3 ? <Strike no="No" word="code." f={f} at={T.nocode} top={545} b={b + 1} /> : null}
    </AbsoluteFill>
  );
};

/* ───────── Want a change? Just ask. ───────── */
const CHANGE = 'Add police chases at night';
const Change: React.FC<{f: number}> = ({f}) => {
  const a = T.change - 6;
  const b = T.play - 9;
  const click = T.ask + 12;
  if (f < a || f > b + 8) return null;
  const m = fly(f, a + 1, b, [0, 800], [0, -900], 11, 7);
  const [sx, sy] = shake(f, click, 8, 7);
  return (
    <AbsoluteFill style={{transformOrigin: `${BTN[0] - 160}px ${BTN[1] - 30}px`, transform: `translate(${sx}px, ${sy}px) scale(${punch(f, click, 0.3, 8)})`}}>
      <Head f={f} end={b} items={[[T.change, 'Want a *change?*'], [T.ask, 'Just *ask.*']]} />
      <MBlur y={m.by} style={{...center, top: 470, transform: `translateY(${m.y}px)`}}>
        <PromptBox text={typed(CHANGE, f, T.change + 4, 0.75)} placeholder="Ask for a change…" press={ci(f, [click - 2, click, click + 5], [0, 1, 0])} caret={f < click} busy={f > click ? ci(f, [click, b], [0.05, 1]) : 0} f={f} />
      </MBlur>
      <Mouse f={f} a={T.change + 12} b={b} path={[[T.change + 12, 1780, 1040], [click - 3, BTN[0], BTN[1]], [b, BTN[0] + 12, BTN[1] + 16]]} clicks={[click]} />
    </AbsoluteFill>
  );
};

/* ───────── Play it, publish it ───────── */
const PlayPublish: React.FC<{f: number}> = ({f}) => {
  const a = T.play - 6;
  const b = T.end - 14;
  const click = T.publish + 14;
  if (f < a || f > b + 8) return null;
  const m = fly(f, a, b, [0, 1000], [0, -1100], 12, 7);
  const done = f > click + 3;
  const badge = spring(f, click + 5, 18);
  const n = Math.max(1, Math.min(PLAY.count, f - a + 1));
  const P: [number, number] = [1522, 282];
  return (
    <AbsoluteFill style={{transformOrigin: `${P[0] - 300}px 60px`, transform: `scale(${punch(f, click, 0.1, 8)})`}}>
      <Head f={f} end={b} items={[[T.play, 'Then *play it.*'], [T.publish - 4, '*Publish* it on Roblox.']]} top={96} size={96} />
      <MBlur y={m.by} style={{...center, top: 250, transform: `translateY(${m.y}px)`}}>
        <Window
          w={1400}
          h={770}
          bar={64}
          right={
            <div style={{height: 44, padding: '0 20px', borderRadius: 14, background: done ? C.green : 'linear-gradient(180deg,#4F78FF,#2B55F5)', color: '#fff', fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 10, transform: `scale(${1 - ci(f, [click - 2, click, click + 5], [0, 1, 0]) * 0.12})`}}>
              {done ? <Ico name="check" size={20} color="#fff" stroke={3} /> : null}
              {done ? 'Published' : 'Publish to'}
              {done ? null : <Img src={staticFile('logos/roblox.svg')} style={{height: 17}} />}
            </div>
          }
        >
          <Img src={staticFile(`clips/${PLAY.dir}/${String(n).padStart(3, '0')}.jpg`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
          <div style={{position: 'absolute', left: 24, top: 22, height: 52, padding: '0 20px 0 16px', borderRadius: 16, background: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', gap: 10, fontFamily: SANS, fontSize: 22, fontWeight: 600, color: C.ink}}>
            <Ico name="play" size={20} />
            Playing
          </div>
          {f > click + 4 ? (
            <div style={{position: 'absolute', left: 0, right: 0, top: 280, display: 'flex', justifyContent: 'center', opacity: ci(f, [click + 4, click + 7], [0, 1])}}>
              <div style={{height: 124, padding: '0 54px 0 34px', borderRadius: 40, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 24, fontFamily: SANS, fontSize: 48, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink, transform: `scale(${0.5 + badge * 0.5})`}}>
                <div style={{width: 72, height: 72, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Ico name="check" size={40} color="#fff" stroke={3.2} />
                </div>
                Live on
                <Img src={staticFile('logos/roblox_light.svg')} style={{height: 36}} />
              </div>
            </div>
          ) : null}
        </Window>
      </MBlur>
      <Mouse f={f} a={T.publish - 8} b={b} path={[[T.publish - 8, 1300, 900], [click - 3, P[0], P[1]], [b, P[0] + 14, P[1] + 20]]} clicks={[click]} />
    </AbsoluteFill>
  );
};

/* ───────── End ───────── */
const End: React.FC<{f: number}> = ({f}) => {
  if (f < T.end - 8) return null;
  const ic = spring(f, T.end - 6, 18);
  const wipe = ci(f, [T.end, T.end + 16], [100, 0], EXPO);
  const url = spring(f, T.voEnd - 6, 16);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + (f - T.end) * 0.00025})`}}>
      <div style={{...center, top: 240}}>
        <Brand h={132} icon={ic} wipe={wipe} spin={(1 - Math.min(1, ic)) * -120} />
      </div>
      <div style={{...center, top: 510}}>
        <Line text="Say your *idea.*" f={f - T.say} size={88} />
      </div>
      <div style={{...center, top: 618}}>
        <Line text="Leave with your *game.*" f={f - T.leave} size={88} />
      </div>
      <div style={{...center, top: 800, opacity: ci(f, [T.voEnd - 6, T.voEnd - 3], [0, 1]), transform: `scale(${0.6 + url * 0.4})`}}>
        <div style={{height: 88, padding: '0 46px', borderRadius: 28, background: 'linear-gradient(180deg,#4F78FF,#2B55F5)', color: '#fff', fontFamily: SANS, fontSize: 36, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', boxShadow: '0 22px 44px -16px rgba(51,95,255,0.7)'}}>builblox.com</div>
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
