import React from 'react';
import {AbsoluteFill, Audio, Img, staticFile, useCurrentFrame} from 'remotion';
import {Block, C, EXPO, IN, INOUT, Ico, SANS, Words, ci, typed} from './lib';
import {T} from './t';
import {App, MODELS, PromptBox, SHADOW, TallApp, Window} from './ui';

const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center'};

/* ───────── Logo: wipes in at the centre, then settles as a small header for the whole film ───────── */
const Logo: React.FC<{f: number}> = ({f}) => {
  const wipe = ci(f, [6, 34], [100, 0], EXPO);
  const move = ci(f, [T.type - 12, T.type + 8], [0, 1], INOUT);
  const out = ci(f, [T.end - 16, T.end - 6], [1, 0]);
  const h = 150 - move * 116;
  const y = 540 - move * 484;
  return (
    <div style={{...center, top: y - h / 2, opacity: out}}>
      <Img src={staticFile('builblox-logo-light.png')} style={{height: h, clipPath: `inset(0 ${wipe}% 0 0)`, transform: `scale(${1.04 - ci(f, [6, 40], [0, 0.04], EXPO)})`}} />
    </div>
  );
};

/* ───────── Prompt: type the idea, send it ───────── */
const IDEA = 'Create a Hunter x Hunter game';
const PromptScene: React.FC<{f: number}> = ({f}) => {
  const out = T.hxh - 26;
  const press = ci(f, [170, 173, 178], [0, 1, 0]);
  const leave = ci(f, [out, out + 12], [0, 1], IN);
  return (
    <Block f={f} a={T.type - 4} b={out + 4}>
      <div style={{...center, top: 250}}>
        {f < T.get - 2 ? <Words text="Type any idea." f={f - T.type} size={104} out={T.get - T.type - 9} /> : <Words text="Get a real Roblox game." f={f - T.get} size={104} dim={['Get', 'a']} />}
      </div>
      <div style={{...center, top: 480, transform: `scale(${1 - leave * 0.06})`}}>
        <PromptBox text={typed(IDEA, f, 97, 1.85)} press={press} caret={f < 168} />
      </div>
    </Block>
  );
};

/* ───────── Carousel: the games filmed by the team, on a 3D ring ───────── */
const GAMES = [
  {id: 'hxh', name: 'Hunter x Hunter'},
  {id: 'pac', name: 'Pac-Man'},
  {id: 'op', name: 'One Piece'},
  {id: 'gta', name: 'GTA 6'},
  {id: 'up', name: 'Up'},
  {id: 'polar', name: 'Polar Express'},
  {id: 'katana', name: 'Katana Ninja'},
  {id: 'slide', name: 'Water Park'},
];
const CARD_W = 480;
const CARD_H = 512;
const R = 660;
const ringIndex = (f: number) => {
  const seg: [number, number, number, number][] = [
    [T.hxh - 22, T.hxh + 2, -1.4, 0],
    [T.pac - 9, T.pac + 6, 0, 1],
    [T.op - 9, T.op + 6, 1, 2],
    [T.gta - 9, T.gta + 6, 2, 3],
    [T.any - 2, T.chat - 4, 3, 8],
  ];
  let v = -1.4;
  for (const [a, b, from, to] of seg) {
    if (f >= a) v = ci(f, [a, b], [from, to], to - from > 2 ? INOUT : EXPO);
  }
  return v;
};
const Carousel: React.FC<{f: number}> = ({f}) => {
  const a = T.hxh - 24;
  const b = T.chat - 8;
  if (f < a || f > b + 12) return null;
  const idx = ringIndex(f);
  const enter = ci(f, [a, a + 16], [0, 1], EXPO);
  const exit = ci(f, [b, b + 10], [0, 1], IN);
  const pull = ci(f, [T.any, T.any + 30], [0, 1], INOUT);
  const active = Math.max(0, Math.min(3, Math.round(idx)));
  const starts = [T.hxh - 14, T.pac - 6, T.op - 6, T.gta - 6];
  const frameNo = Math.max(1, Math.min(228, f - a + 1));
  return (
    <AbsoluteFill style={{opacity: enter * (1 - exit), transform: `translateY(${(1 - enter) * 40 - exit * 30}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 150, width: 1920, height: CARD_H, perspective: 1900, perspectiveOrigin: '50% 45%', transform: `scale(${1 - pull * 0.08})`}}>
        {GAMES.map((g, i) => {
          const ang = ((i - idx) * Math.PI * 2) / GAMES.length;
          const cos = Math.cos(ang);
          if (cos < -0.02) return null;
          const x = Math.sin(ang) * R;
          const z = cos * R - R;
          const fade = ci(cos, [-0.02, 0.25], [0, 1]);
          return (
            <div
              key={g.id}
              style={{
                position: 'absolute', left: 960 - CARD_W / 2, top: 0, width: CARD_W, height: CARD_H, zIndex: Math.round(cos * 100),
                transform: `translateX(${x}px) translateZ(${z}px) rotateY(${(ang * 180) / Math.PI}deg)`,
                borderRadius: 30, overflow: 'hidden', background: '#EEF0F3', boxShadow: SHADOW, opacity: fade,
              }}
            >
              <Img src={staticFile(`clips/${g.id}/${String(frameNo).padStart(3, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: (1 - cos) * 0.55}} />
              <div style={{position: 'absolute', left: 18, bottom: 18, height: 46, padding: '0 18px', borderRadius: 999, background: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', fontFamily: SANS, fontSize: 22, fontWeight: 700, color: C.ink, letterSpacing: '-0.01em'}}>
                {g.name}
              </div>
            </div>
          );
        })}
      </div>
      {/* title under the ring */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 730, height: 260, fontFamily: SANS}}>
        {f < T.any - 4 ? (
          <>
            <div style={{...center, top: 0, fontSize: 40, fontWeight: 600, color: C.soft, letterSpacing: '-0.02em', opacity: ci(f, [T.any - 12, T.any - 5], [1, 0])}}>Create your own</div>
            {GAMES.slice(0, 4).map((g, i) => {
              if (i !== active && i !== active - 1) return null;
              const inP = ci(f, [starts[i], starts[i] + 10], [0, 1], EXPO);
              const outP = i < 3 ? ci(f, [starts[i + 1] - 4, starts[i + 1] + 3], [0, 1], IN) : ci(f, [T.any - 12, T.any - 5], [0, 1], IN);
              return (
                <div key={g.id} style={{...center, top: 52, fontSize: 124, fontWeight: 800, letterSpacing: '-0.045em', color: C.ink, opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 34 - outP * 30}px)`, filter: inP < 1 ? `blur(${(1 - inP) * 10}px)` : undefined}}>
                  {g.name}
                </div>
              );
            })}
          </>
        ) : (
          <div style={{...center, top: 40}}>
            <Words text="Anything you can imagine." f={f - T.any} size={110} weight={800} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── Interface: chat on the left, the game on the right ───────── */
const Tag: React.FC<{children: React.ReactNode; p: number}> = ({children, p}) => (
  <div style={{height: 54, padding: '0 24px', borderRadius: 999, background: C.ink, color: '#fff', fontFamily: SANS, fontSize: 26, fontWeight: 600, display: 'flex', alignItems: 'center', opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
    {children}
  </div>
);
const Interface: React.FC<{f: number}> = ({f}) => {
  const a = T.chat - 9;
  const b = T.models - 12;
  return (
    <Block f={f} a={a} b={b} rise={90}>
      <div style={{position: 'absolute', left: 180, top: 118, width: 440, display: 'flex', justifyContent: 'center'}}>
        <Tag p={ci(f, [T.chat, T.chat + 10], [0, 1], EXPO)}>Chat on the left</Tag>
      </div>
      <div style={{position: 'absolute', left: 620, top: 118, width: 1120, display: 'flex', justifyContent: 'center'}}>
        <Tag p={ci(f, [T.right, T.right + 10], [0, 1], EXPO)}>Your game on the right</Tag>
      </div>
      <div style={{position: 'absolute', left: 180, top: 196, transform: `scale(${1 + ci(f, [a, b], [0, 0.015])})`, transformOrigin: '50% 60%'}}>
        <Window w={1560} h={780}>
          <App p={f - T.chat + 4} />
        </Window>
      </div>
    </Block>
  );
};

/* ───────── Models ───────── */
const Models: React.FC<{f: number}> = ({f}) => {
  const b = T.build - 10;
  const pick = ci(f, [T.models + 36, T.models + 46], [0, 1], EXPO);
  return (
    <Block f={f} a={T.models - 4} b={b}>
      <div style={{...center, top: 250}}>
        <Words text="Pick the best AI models." f={f - T.models} size={104} dim={['Pick', 'the']} />
      </div>
      <div style={{...center, top: 500, gap: 28}}>
        {MODELS.map((m, i) => {
          const p = ci(f, [T.models + 6 + i * 5, T.models + 20 + i * 5], [0, 1], EXPO);
          const on = i === 1 ? pick : 0;
          return (
            <div key={m.name} style={{width: 380, height: 250, borderRadius: 30, background: C.white, border: `2px solid ${on > 0.5 ? C.ink : C.line}`, boxShadow: SHADOW, boxSizing: 'border-box', padding: 30, fontFamily: SANS, opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${1 + on * 0.04})`, position: 'relative'}}>
              <Img src={staticFile(m.logo)} style={{height: 64, width: 64, objectFit: 'contain'}} />
              <div style={{fontSize: 36, fontWeight: 700, letterSpacing: '-0.03em', color: C.ink, marginTop: 44}}>{m.name}</div>
              <div style={{fontSize: 22, fontWeight: 500, color: C.grey, marginTop: 4}}>{m.by}</div>
              <div style={{position: 'absolute', right: 26, top: 26, width: 36, height: 36, borderRadius: '50%', background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: on, transform: `scale(${0.6 + on * 0.4})`}}>
                <Ico name="check" size={20} color="#fff" stroke={3} />
              </div>
            </div>
          );
        })}
      </div>
    </Block>
  );
};

/* ───────── Devices ───────── */
const Devices: React.FC<{f: number}> = ({f}) => {
  const b = T.noinst - 10;
  const pop = (t: number) => ci(f, [t - 4, t + 12], [0, 1], EXPO);
  const d = [pop(T.build + 14), pop(T.tablet), pop(T.mobile)];
  const label = (txt: string, p: number) => (
    <div style={{textAlign: 'center', fontFamily: SANS, fontSize: 28, fontWeight: 600, color: C.grey, marginTop: 26, opacity: p}}>{txt}</div>
  );
  return (
    <Block f={f} a={T.build - 4} b={b}>
      <div style={{...center, top: 138}}>
        <Words text="Build on desktop, tablet, or mobile." f={f - T.build} size={84} dim={['Build', 'on', 'or']} />
      </div>
      {/* laptop */}
      <div style={{position: 'absolute', left: 150, top: 420, width: 930, opacity: d[0], transform: `translateY(${(1 - d[0]) * 50}px)`}}>
        <div style={{margin: '0 auto', width: 846, height: 398 + 24, background: '#0E0F12', borderRadius: '22px 22px 0 0', padding: '12px 12px 12px', boxSizing: 'border-box'}}>
          <div style={{width: 822, height: 398, overflow: 'hidden', borderRadius: 8}}>
            <div style={{transform: 'scale(0.527)', transformOrigin: '0 0'}}>
              <App p={999} />
            </div>
          </div>
        </div>
        <div style={{height: 18, borderRadius: '0 0 18px 18px', background: 'linear-gradient(#D9DBE0,#B9BCC4)'}} />
        {label('Desktop', d[0])}
      </div>
      {/* tablet */}
      <div style={{position: 'absolute', left: 1130, top: 320, width: 400, opacity: d[1], transform: `translateY(${(1 - d[1]) * 50}px)`}}>
        <div style={{width: 400, height: 540, background: '#0E0F12', borderRadius: 30, padding: 14, boxSizing: 'border-box'}}>
          <div style={{width: 372, height: 512, borderRadius: 16, overflow: 'hidden'}}>
            <TallApp w={372} h={512} p={999} k={0.95} />
          </div>
        </div>
        {label('Tablet', d[1])}
      </div>
      {/* phone */}
      <div style={{position: 'absolute', left: 1580, top: 392, width: 226, opacity: d[2], transform: `translateY(${(1 - d[2]) * 50}px)`}}>
        <div style={{width: 226, height: 468, background: '#0E0F12', borderRadius: 38, padding: 10, boxSizing: 'border-box'}}>
          <div style={{width: 206, height: 448, borderRadius: 28, overflow: 'hidden'}}>
            <TallApp w={206} h={448} p={999} k={0.56} />
          </div>
        </div>
        {label('Mobile', d[2])}
      </div>
    </Block>
  );
};

/* ───────── No install. No code. ───────── */
const NoNo: React.FC<{f: number}> = ({f}) => (
  <Block f={f} a={T.noinst - 3} b={T.change - 10}>
    <div style={{...center, top: 350}}>
      <Words text="No install." f={f - T.noinst} size={170} weight={800} />
    </div>
    <div style={{...center, top: 550}}>
      <Words text="No code." f={f - T.nocode} size={170} weight={800} color={C.soft} />
    </div>
  </Block>
);

/* ───────── Want a change? Just ask. ───────── */
const CHANGE = 'Add police chases at night';
const Change: React.FC<{f: number}> = ({f}) => {
  const press = ci(f, [T.ask + 12, T.ask + 15, T.ask + 20], [0, 1, 0]);
  return (
    <Block f={f} a={T.change - 3} b={T.play - 10}>
      <div style={{...center, top: 250}}>
        {f < T.ask - 2 ? <Words text="Want a change?" f={f - T.change} size={104} out={T.ask - T.change - 9} /> : <Words text="Just ask." f={f - T.ask} size={104} />}
      </div>
      <div style={{...center, top: 480}}>
        <PromptBox text={typed(CHANGE, f, T.change + 8, 1.3)} placeholder="Ask for a change…" press={press} caret={f < T.ask + 10} />
      </div>
    </Block>
  );
};

/* ───────── Play it, publish it ───────── */
const PlayPublish: React.FC<{f: number}> = ({f}) => {
  const b = T.end - 14;
  const press = ci(f, [T.publish + 6, T.publish + 9, T.publish + 14], [0, 1, 0]);
  const done = ci(f, [T.publish + 16, T.publish + 24], [0, 1], EXPO);
  const x2 = ci(f, [T.publish - 6, T.publish + 10], [0, 1]);
  return (
    <Block f={f} a={T.play - 4} b={b} rise={70}>
      <div style={{...center, top: 122}}>
        {f < T.publish - 2 ? <Words text="Then play it." f={f - T.play} size={88} out={T.publish - T.play - 9} dim={['Then']} /> : <Words text="Publish it on Roblox." f={f - T.publish} size={88} />}
      </div>
      <div style={{...center, top: 262}}>
        <Window
          w={1320}
          h={750}
          right={
            <div style={{height: 32, padding: '0 14px', borderRadius: 999, background: done > 0.5 ? C.green : C.ink, color: '#fff', fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, transform: `scale(${1 - press * 0.1})`}}>
              {done > 0.5 ? <Ico name="check" size={15} color="#fff" stroke={3} /> : null}
              {done > 0.5 ? 'Published' : 'Publish to'}
              {done > 0.5 ? null : <Img src={staticFile('logos/roblox.svg')} style={{height: 13}} />}
            </div>
          }
        >
          <Img src={staticFile('cap/gta_p1.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.03 + (f - T.play) * 0.0006})`}} />
          <Img src={staticFile('cap/gta_p2.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: x2, transform: `scale(${1.03 + (f - T.play) * 0.0006})`}} />
          <div style={{position: 'absolute', left: 22, top: 20, height: 46, padding: '0 18px 0 14px', borderRadius: 12, background: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', gap: 8, fontFamily: SANS, fontSize: 20, fontWeight: 700, color: C.ink}}>
            <Ico name="play" size={18} />
            Playing
          </div>
        </Window>
      </div>
    </Block>
  );
};

/* ───────── End ───────── */
const End: React.FC<{f: number}> = ({f}) => {
  if (f < T.end - 8) return null;
  const wipe = ci(f, [T.end - 6, T.end + 20], [100, 0], EXPO);
  const url = ci(f, [T.voEnd + 4, T.voEnd + 18], [0, 1], EXPO);
  return (
    <AbsoluteFill>
      <div style={{...center, top: 300}}>
        <Img src={staticFile('builblox-logo-light.png')} style={{height: 150, clipPath: `inset(0 ${wipe}% 0 0)`}} />
      </div>
      <div style={{...center, top: 530}}>
        <Words text="Say your idea." f={f - T.say} size={78} weight={600} color={C.grey} />
      </div>
      <div style={{...center, top: 630}}>
        <Words text="Leave with your game." f={f - T.leave} size={78} weight={700} />
      </div>
      <div style={{...center, top: 800, opacity: url, transform: `translateY(${(1 - url) * 16}px)`}}>
        <div style={{height: 68, padding: '0 34px', borderRadius: 999, background: C.ink, color: '#fff', fontFamily: SANS, fontSize: 30, fontWeight: 600, display: 'flex', alignItems: 'center'}}>builblox.com</div>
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
      <Logo f={f} />
      <Audio src={staticFile('soundtrack.wav')} />
    </AbsoluteFill>
  );
};
