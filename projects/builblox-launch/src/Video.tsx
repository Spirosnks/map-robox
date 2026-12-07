import React from 'react';
import {AbsoluteFill, Audio, Freeze, Img, Sequence, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import warp from './warp.json';
import {C, Cursor, Drift, EXPO, IN, INOUT, Icon, MONO, Ripple, SANS, Words, ci, noise} from './lib';
import {FEATURES, PromptBox, Shot, StepRow, Window, shadow} from './ui';
import {Aurora, GlowBorder, LovableLogo, Shimmer, Sparkles, Sweep, glass} from './fx';

const PROMPT = 'Create a GTA 6 game in Roblox';
const GAME = 'Neon Shores';
const center: React.CSSProperties = {display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'};
/* real captures of the game being built in the online studio, in order */
const STAGES = ['cap/gta_0.png', 'cap/gta_1.png', 'cap/gta_2.png', 'cap/gta_3.png', 'cap/gta_4.png', 'cap/gta_5.png', 'cap/gta_6.png', 'cap/gta_7.png'];
const FINAL = STAGES[STAGES.length - 1];

/* ---------- Background ---------- */
const Background: React.FC = () => {
  const f = useCurrentFrame();
  return <Aurora dark={ci(f, [78, 90], [1, 0])} />;
};

/* ---------- S1 Hook 0-90 : Lovable-style opening ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const up = ci(f, [36, 48], [0, 1], EXPO);
  const out = ci(f, [79, 90], [0, 1], IN);
  return (
    <AbsoluteFill style={{transform: `translateX(${-out * 1100}px) scale(${1 + out * 0.25})`, opacity: 1 - out, filter: out > 0 ? `blur(${out * 34}px)` : undefined}}>
      <Drift seed="hook" amount={1.6} dur={90}>
        <AbsoluteFill style={center}>
          <div style={{...center, transform: `translateY(${-up * 150}px) scale(${1 - up * 0.4})`}}>
            <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 60, color: 'rgba(255,255,255,0.75)', letterSpacing: '-0.02em', marginBottom: 26, opacity: ci(f, [0, 6], [0, 1]), filter: f < 6 ? `blur(${(1 - f / 6) * 10}px)` : undefined}}>Meet</div>
            <LovableLogo f={f - 1} size={210} />
          </div>
          <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
            <Sweep text="but for Roblox games." f={f - 40} size={156} weight={700} color="rgba(255,255,255,0.72)" accent={[8, 21, '#FFFFFF']} />
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};

/* ---------- S2 Brand 90-150 ---------- */
const Brand: React.FC = () => {
  const f = useCurrentFrame();
  const wipe = ci(f, [0, 7], [0, 1], EXPO);
  const back = ci(f, [7, 18], [0, 1], EXPO);
  const logo = ci(f, [5, 19], [0, 1], EXPO);
  const out = ci(f, [50, 60], [0, 1], INOUT);
  return (
    <AbsoluteFill style={center}>
      <div style={{position: 'absolute', left: 960 - 1300 * wipe, top: 540 - 1300 * wipe, width: 2600 * wipe, height: 2600 * wipe, borderRadius: '50%', background: `radial-gradient(circle, #5B7DFF, ${C.blue})`, opacity: 1 - back}} />
      <AbsoluteFill style={{opacity: logo * (1 - out)}}><Sparkles n={46} /></AbsoluteFill>
      <Drift seed="brand" from={10} dur={50}>
        <AbsoluteFill style={center}>
          <div style={{position: 'absolute', width: 1300, height: 420, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,0.95), transparent)', opacity: logo * (1 - out)}} />
          <Img
            src={staticFile('builblox-logo-light.png')}
            style={{width: 1100, opacity: logo * (1 - out), transform: `scale(${(1.5 - 0.5 * logo) * (1 - out * 0.82)}) translate(${out * 2400}px, ${out * 900}px)`, filter: logo < 1 ? `blur(${(1 - logo) * 18}px)` : out > 0 ? `blur(${out * 8}px)` : undefined}}
          />
          <div style={{position: 'absolute', top: 690, opacity: ci(f, [20, 28, 46, 52], [0, 1, 1, 0])}}>
            <Shimmer text="The AI game builder for Roblox" size={50} period={34} />
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};

/* ---------- S3 + S4 Prompt 150-345 (195 f) ---------- */
const Prompt: React.FC = () => {
  const f = useCurrentFrame();
  const rise = ci(f, [0, 9], [0, 1], EXPO);
  const chars = ci(f, [12, 42], [0, PROMPT.length]);
  const punch = ci(f, [22, 32], [0, 1], EXPO) - ci(f, [46, 58], [0, 1], INOUT);
  const mic = f >= 50 && f < 100;
  const micPulse = mic ? 0.5 + 0.5 * Math.sin((f - 50) * 0.5) : 0;
  const g = f - 105;
  const chips = ['Builblox AI', 'Claude Opus 5.5', 'ChatGPT', 'Gemini'];
  const close = g >= 50 ? 1 : 0; // hard cut to close-up
  const cur = ci(g, [50, 57], [0, 1], EXPO);
  const press = ci(g, [58, 61], [0, 1]) - ci(g, [62, 67], [0, 1]);
  const fly = ci(g, [70, 82], [0, 1], IN);
  const scale = close ? 3.4 - ci(g, [50, 70], [0, 0.15]) : 1 + punch * 0.42;
  const origin = close ? '79.2% 62.5%' : `${30 + (chars / PROMPT.length) * 30}% 46%`;
  const title = f < 48 ? 'Type your idea.' : f < 105 ? 'Or just say it.' : 'Pick your AI.';
  const tf = f < 48 ? f - 2 : f < 105 ? f - 48 : g - 2;
  return (
    <AbsoluteFill style={{transform: `translateY(${-fly * 1300}px)`, filter: fly > 0 ? `blur(${fly * 14}px)` : undefined}}>
      <Drift seed="prompt" dur={195} amount={0.7}>
        <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: origin}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 180, opacity: close ? 0 : 1}}>
            <Words key={title} text={title} f={tf} size={112} weight={800} accent={{say: C.blue, AI: C.blue, idea: C.blue}} />
          </div>
          <div style={{position: 'absolute', left: 370, top: 400, opacity: rise, transform: `translateY(${(1 - rise) * 160}px) scale(${0.9 + rise * 0.1})`}}>
            <PromptBox text={PROMPT} chars={chars} caret={f < 50 && f % 16 < 10} wave={mic ? f - 50 : -1} micPulse={micPulse} sendPress={press} fontSize={52} />
          </div>
          {g >= 4 && !close ? (
            <div style={{position: 'absolute', left: 0, right: 0, top: 750, display: 'flex', justifyContent: 'center', gap: 22}}>
              {chips.map((c, i) => {
                const p = ci(g, [4 + i * 3, 12 + i * 3], [0, 1], EXPO);
                const sel = i === 0 ? ci(g, [24, 30], [0, 1], EXPO) : 0;
                const soon = i > 1;
                const inner = (
                  <div style={{padding: '20px 34px', borderRadius: 999, ...glass(0.7), boxShadow: '0 14px 34px rgba(40,70,200,0.14), inset 0 2px 0 #fff', fontFamily: SANS, fontSize: 36, fontWeight: 700, color: soon ? C.soft : C.ink, display: 'flex', alignItems: 'center', gap: 14}}>
                    {i === 0 ? <Img src={staticFile('builblox-icon.png')} style={{width: 34, height: 34, objectFit: 'contain'}} /> : null}
                    {c}
                    {soon ? <span style={{fontSize: 22, fontWeight: 700, color: C.grey, background: '#EEF1F7', padding: '4px 12px', borderRadius: 999}}>Soon</span> : null}
                  </div>
                );
                return (
                  <div key={c} style={{opacity: p, transform: `translateY(${(1 - p) * 60}px) scale(${0.8 + p * 0.2 + sel * 0.07})`, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined}}>
                    {sel > 0 ? <GlowBorder radius={999} width={4} strength={sel} speed={9}>{inner}</GlowBorder> : inner}
                  </div>
                );
              })}
            </div>
          ) : null}
          {close ? (
            <>
              <Ripple x={1306} y={630} f={g - 60} max={150} />
              <Cursor x={1306 + (1 - cur) * 90} y={632 + (1 - cur) * 60} press={press} size={34} />
            </>
          ) : null}
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};

/* ---------- S5 Plan 345-420 : plan card (layout: Builblox plan card + 21st.dev "Agent Plan") ---------- */
const STEPS = ['The coast & the road grid', 'Skyscrapers, hotels & neon', '3D cars', 'Driving & traffic', 'HUD & city goodies', 'Sounds, music & VFX', 'Test & fix'];
const DESC = 'Ocean, a long sandy beach, a pier, then Ocean Drive and a city road grid with palm trees.'.split(' ');
const Spinner: React.FC<{size: number; f: number}> = ({size, f}) => (
  <div style={{width: size, height: size, borderRadius: '50%', border: `${size * 0.14}px solid rgba(47,85,255,0.18)`, borderTopColor: C.blue, transform: `rotate(${f * 22}deg)`, boxSizing: 'border-box'}} />
);
const PlanRow: React.FC<{i: number; label: string; state: 'todo' | 'doing' | 'done'; p: number; f: number; desc?: boolean; size?: number}> = ({i, label, state, p, f, desc, size = 1}) => (
  <div style={{display: 'flex', gap: 22 * size, opacity: p, transform: `translateX(${(1 - p) * 60}px)`, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined}}>
    <div style={{width: 34 * size, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{height: 46 * size, display: 'flex', alignItems: 'center'}}>
        {state === 'doing' ? <Spinner size={30 * size} f={f} /> : state === 'done' ? (
          <div style={{width: 30 * size, height: 30 * size, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="check" size={20 * size} color="#fff" stroke={3.4} /></div>
        ) : <div style={{width: 12 * size, height: 12 * size, borderRadius: '50%', background: '#C3CAD8'}} />}
      </div>
      {i < 6 ? <div style={{flex: 1, borderLeft: `${2.5 * size}px dashed #D3D9E6`, minHeight: 10 * size}} /> : null}
    </div>
    <div style={{flex: 1, paddingBottom: 14 * size}}>
      <div style={{display: 'flex', alignItems: 'center', height: 46 * size, fontFamily: SANS, fontSize: 31 * size, fontWeight: 600, letterSpacing: '-0.02em', color: state === 'todo' ? '#4A5264' : C.ink}}>
        <span style={{color: C.soft, marginRight: 12 * size, fontFamily: MONO, fontSize: 24 * size}}>{i + 1}</span>
        <span style={{flex: 1, whiteSpace: 'nowrap'}}>{label}</span>
        <span style={{fontSize: 21 * size, fontWeight: 600, color: state === 'doing' ? C.blue : state === 'done' ? C.green : C.soft, background: state === 'doing' ? 'rgba(47,85,255,0.09)' : state === 'done' ? 'rgba(31,191,99,0.10)' : 'transparent', padding: `${5 * size}px ${14 * size}px`, borderRadius: 999}}>
          {state === 'doing' ? 'In progress' : state === 'done' ? 'Done' : 'Up next'}
        </span>
      </div>
      {desc ? (
        <div style={{fontFamily: SANS, fontSize: 23 * size, lineHeight: 1.45, color: C.grey, marginTop: 2, paddingRight: 30}}>
          {DESC.map((w, k) => <span key={k} style={{opacity: ci(f, [16 + k * 1.2, 20 + k * 1.2], [0, 1])}}>{w} </span>)}
        </div>
      ) : null}
    </div>
  </div>
);
const Plan: React.FC = () => {
  const f = useCurrentFrame();
  const card = ci(f, [0, 10], [0, 1], EXPO);
  const press = ci(f, [58, 61], [0, 1]) - ci(f, [62, 66], [0, 1]);
  const out = ci(f, [66, 75], [0, 1], IN);
  const cur = ci(f, [46, 57], [0, 1], EXPO);
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + out * 0.25})`, filter: out > 0 ? `blur(${out * 12}px)` : undefined}}>
      <Drift seed="plan" dur={75}>
        <div style={{position: 'absolute', left: 140, top: 370, width: 640}}>
          <Words text="First, a plan." f={f - 3} size={136} weight={800} align="left" accent={{plan: C.blue}} />
        </div>
        <div style={{position: 'absolute', left: 880, top: 70, width: 860, opacity: card, transform: `perspective(1800px) rotateY(${-10 + card * 6}deg) rotateX(${(1 - card) * 14}deg) translateY(${(1 - card) * 200}px) scale(${1.12 - card * 0.12})`, transformOrigin: '50% 50%'}}>
          <div style={{borderRadius: 40, ...glass(0.78), padding: '34px 40px 38px', boxSizing: 'border-box', fontFamily: SANS}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 22, marginBottom: 22, borderBottom: '2px solid #E6EAF3'}}>
              <div style={{width: 52, height: 52, borderRadius: 16, background: 'linear-gradient(135deg, #4F7BFF, #2F55FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(47,85,255,0.35)'}}><Icon name="spark" size={30} color="#fff" /></div>
              <div style={{fontSize: 42, fontWeight: 800, letterSpacing: '-0.03em', color: C.ink, flex: 1}}>{GAME}</div>
              <div style={{fontFamily: MONO, fontSize: 28, color: C.grey}}>0/7</div>
            </div>
            {STEPS.map((s, i) => (
              <PlanRow key={s} i={i} label={s} state={i === 0 ? 'doing' : 'todo'} p={ci(f, [6 + i * 3, 13 + i * 3], [0, 1], EXPO)} f={f} desc={i === 0} />
            ))}
            <div style={{marginTop: 16, opacity: ci(f, [34, 42], [0, 1]), transform: `scale(${1 - press * 0.05})`}}>
              <GlowBorder radius={24} width={4} speed={10} colors={['#FFFFFF', '#9FD8FF', '#FFFFFF']}>
                <div style={{height: 88, borderRadius: 24, background: 'linear-gradient(135deg, #4F7BFF, #2F55FF 55%, #1B34C9)', color: '#fff', fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, boxShadow: '0 18px 40px rgba(47,85,255,0.45)'}}>
                  <Icon name="spark" size={32} color="#fff" /> Generate
                </div>
              </GlowBorder>
            </div>
          </div>
        </div>
        <Ripple x={1310} y={955} f={f - 60} max={240} />
        <Cursor x={1310 + (1 - cur) * 320} y={950 + (1 - cur) * 160} press={press} />
      </Drift>
    </AbsoluteFill>
  );
};

/* ---------- S6 Build 420-540 : the real game, step after step ---------- */
/* real status lines shown by the studio while it builds */
const LIVE = ["I'm laying the beach and the pier", "I'm drawing the city road grid", "I'm setting a pink-orange golden hour", "I'm building pastel art deco hotels along Ocean Drive", "I'm modelling the sports cars", "I'm tuning the suspension", "I'm wiring the driving controls", "I'm adding traffic to the boulevards", "I'm placing the money HUD", "I'm hiding goodies around the city", "I'm mixing the engine sounds", "I'm adding neon glow and VFX", "I'm playing your game to test it", "I'm fixing what I found"];
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const win = ci(f, [0, 12], [0, 1], EXPO);
  const prog = ci(f, [10, 104], [0, 7]);
  const done = Math.min(7, Math.floor(prog));
  const pct = Math.floor(ci(f, [10, 104], [2, 100]));
  const tilt = 1 - ci(f, [0, 34], [0, 1], EXPO);
  const zoom = 1.16 - ci(f, [0, 110], [0, 0.16], EXPO);
  const out = ci(f, [112, 120], [0, 1], IN);
  const W = 1220;
  const H = 860;
  const per = 94 / 7;
  return (
    <AbsoluteFill style={{opacity: 1 - out, filter: out > 0 ? `blur(${out * 14}px)` : undefined}}>
      <AbsoluteFill style={{...center, transform: `perspective(2200px) rotateX(${tilt * 34}deg) scale(${zoom}) translateY(${(1 - win) * 300}px)`, opacity: win, transformOrigin: '50% 100%'}}>
        <div style={{display: 'flex', gap: 26, alignItems: 'stretch', marginBottom: 70}}>
          <div style={{width: 500, borderRadius: 34, ...glass(0.8), padding: '28px 28px 26px', boxSizing: 'border-box', fontFamily: SANS, display: 'flex', flexDirection: 'column'}}>
            <Img src={staticFile('builblox-logo-light.png')} style={{width: 200, marginBottom: 14}} />
            <div style={{alignSelf: 'flex-end', background: '#EEF1F7', borderRadius: '22px 22px 6px 22px', padding: '14px 20px', fontSize: 23, fontWeight: 500, color: C.ink, marginBottom: 18}}>{PROMPT}</div>
            <div style={{borderRadius: 24, background: '#fff', border: '2px solid #E6EAF3', padding: '18px 20px 6px'}}>
              <div style={{display: 'flex', fontSize: 25, fontWeight: 800, color: C.ink, marginBottom: 10}}><span style={{flex: 1}}>{GAME}</span><span style={{fontFamily: MONO, fontWeight: 500, color: C.blue}}>{done}/7</span></div>
              {STEPS.map((s, i) => <PlanRow key={s} i={i} label={s} state={i < done ? 'done' : i === done ? 'doing' : 'todo'} p={1} f={f} size={0.74} />)}
            </div>
            <div style={{flex: 1}} />
            <div style={{fontFamily: SANS, fontSize: 23, fontWeight: 500, color: C.grey, lineHeight: 1.35, marginBottom: 16, minHeight: 62, opacity: done >= 7 ? 0 : 1}}>
              <Shimmer text={LIVE[Math.min(LIVE.length - 1, Math.floor(prog * 2))]} size={23} weight={500} period={22} />
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
              <Shimmer text={done >= 7 ? 'Ready to play' : 'Builblox is building…'} size={25} period={26} />
              <span style={{fontFamily: MONO, fontSize: 25, color: C.blue}}>{pct}%</span>
            </div>
            <div style={{height: 14, borderRadius: 8, background: '#E9EDF6', overflow: 'hidden'}}>
              <div style={{width: `${pct}%`, height: '100%', background: `linear-gradient(90deg, #6FD3FF, ${C.blue})`, borderRadius: 8}} />
            </div>
          </div>
          <GlowBorder radius={30} width={4} speed={6} strength={done >= 7 ? 0.3 : 1}>
            <Window w={W} h={H + 72}>
              <AbsoluteFill style={{background: '#BFDDE6'}}>
                {STAGES.map((src, i) => {
                  const start = i === 0 ? -99 : 10 + (i - 1) * per + per * 0.55;
                  if (f < start) return null;
                  const p = ci(f, [start, start + 9], [0, 1], INOUT);
                  return (
                    <div key={src} style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - p * 100}% 0 0)`}}>
                      <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: W, height: H, objectFit: 'cover', transform: `scale(${1.06 - ci(f, [start, start + 40], [0, 0.06], EXPO)})`}} />
                    </div>
                  );
                })}
                {STAGES.map((src, i) => {
                  if (i === 0) return null;
                  const start = 10 + (i - 1) * per + per * 0.55;
                  const p = ci(f, [start, start + 9], [0, 1], INOUT);
                  if (p <= 0 || p >= 1) return null;
                  return <div key={i} style={{position: 'absolute', top: 0, bottom: 0, left: `${p * 100}%`, width: 10, marginLeft: -5, background: '#fff', boxShadow: '0 0 40px 14px rgba(111,211,255,0.9), 0 0 120px 40px rgba(47,85,255,0.5)'}} />;
                })}
              </AbsoluteFill>
              <div style={{position: 'absolute', left: 22, top: 22, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.94)', borderRadius: 999, padding: '11px 22px 11px 12px', boxShadow: '0 10px 30px rgba(0,0,0,0.22)', fontFamily: SANS, fontWeight: 700, fontSize: 25, color: C.blue, opacity: ci(f, [12, 18, 104, 110], [0, 1, 1, 0])}}>
                <Spinner size={30} f={f} />
                Step {Math.min(7, done + 1)} · {STEPS[Math.min(6, done)]}
              </div>
            </Window>
          </GlowBorder>
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 36, opacity: ci(f, [4, 10, 106, 112], [0, 1, 1, 0])}}>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <div style={{background: C.ink, borderRadius: 999, padding: '16px 44px', boxShadow: '0 20px 50px rgba(11,12,16,0.35)'}}>
            <Words text="Then it builds. Live." f={f - 6} size={60} weight={700} color="#fff" accent={{Live: '#8FB0FF'}} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- S7 No install 540-600 ---------- */
const NoInstall: React.FC = () => {
  const f = useCurrentFrame();
  const out = ci(f, [52, 60], [0, 1], IN);
  const land = ci(f, [0, 9], [0, 1], EXPO);
  return (
    <AbsoluteFill style={{...center, opacity: 1 - out, transform: `scale(${(2.6 - 1.6 * land) * (1 + out * 0.3)})`, filter: land < 1 ? `blur(${(1 - land) * 14}px)` : undefined}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px', borderRadius: 999, ...glass(0.8), fontFamily: MONO, fontSize: 34, color: C.grey, marginBottom: 36}}>
        <div style={{width: 18, height: 18, borderRadius: 9, background: C.green, boxShadow: `0 0 0 ${4 + 4 * Math.sin(f * 0.4)}px rgba(31,191,99,0.2)`}} /> builblox.com
      </div>
      <Words text="No install." f={f - 2} size={190} weight={800} />
      <Words text="No code." f={f - 24} size={190} weight={800} color={C.blue} />
    </AbsoluteFill>
  );
};

/* ---------- S8-S10 Everything 600-840 (240 f) : one camera over a bento board (Aceternity "bento-grid") ---------- */
const STARTS = [75, 99, 114, 134, 150, 165, 181]; // local frames, synced to the voice
const BOARD: [number, number, number, number, string][] = [
  [0, 0, 780, 620, '#EAF0FF'], [820, 0, 780, 290, '#E9FBF4'], [820, 330, 780, 290, '#FFF3E2'], [1640, 0, 760, 620, '#FFE9F2'],
  [0, 660, 980, 560, '#ECEEF6'], [1020, 660, 660, 560, '#FFF6DA'], [1720, 660, 680, 560, '#EAF0FF'],
];
const camFor = (i: number): [number, number, number] => {
  const [x, y, w, h] = BOARD[i];
  return [x + w / 2, y + h / 2, Math.min(1560 / w, 860 / h)];
};
const camAt = (f: number): [number, number, number] => {
  const all: [number, number, number] = [1200, 610, 0.72];
  if (f >= 205) {
    const t = ci(f, [205, 222], [0, 1], EXPO);
    const a = camFor(6);
    return [a[0] + (all[0] - a[0]) * t, a[1] + (all[1] - a[1]) * t, a[2] + (all[2] - a[2]) * t];
  }
  let idx = 0;
  for (let i = 0; i < STARTS.length; i++) if (f >= STARTS[i]) idx = i;
  const b = camFor(idx);
  if (idx === 0) return b;
  const a = camFor(idx - 1);
  const t = ci(f, [STARTS[idx], STARTS[idx] + 9], [0, 1], EXPO);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
};
const Everything: React.FC = () => {
  const f = useCurrentFrame();
  const idx = STARTS.filter((s) => f >= s).length - 1;
  const more = f >= 205;
  const g = f - 205;
  const [cx, cy, s] = camAt(f);
  const [px, py] = camAt(f - 1);
  const speed = Math.hypot(cx - px, cy - py) * s;
  const enter = ci(f, [70, 82], [0, 1], EXPO);
  return (
    <AbsoluteFill>
      {f < 74 ? (
        <Drift seed="every" dur={70}>
          <AbsoluteFill style={{...center, padding: '0 240px'}}>
            <Words text="Everything a real game needs." f={f - 3} size={150} weight={800} accent={{Everything: C.blue}} out={62} />
          </AbsoluteFill>
        </Drift>
      ) : null}
      {f >= 70 ? (
        <AbsoluteFill style={{opacity: enter, filter: speed > 6 ? `blur(${Math.min(16, speed * 0.05)}px)` : undefined}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 2400, height: 1220, transformOrigin: '0 0', transform: `translate(${960 - cx * s * (1.25 - 0.25 * enter)}px, ${540 - cy * s * (1.25 - 0.25 * enter)}px) scale(${s * (1.25 - 0.25 * enter)})`}}>
            {FEATURES.map((ft, i) => {
              const [x, y, w, h, tint] = BOARD[i];
              const l = f - STARTS[i];
              const active = more ? 1 : i === idx ? ci(l, [0, 6], [0, 1]) : 0;
              const seen = more || i <= idx;
              const Viz = ft.viz;
              const vs = Math.min((w - 90) / 600, (h - 150) / 340);
              const card = (
                <div style={{width: w, height: h, borderRadius: 44, background: `linear-gradient(160deg, #FFFFFF 10%, ${tint} 100%)`, border: '2px solid rgba(255,255,255,0.95)', boxShadow: '0 40px 90px rgba(40,70,200,0.18), inset 0 2px 0 #fff', position: 'relative', overflow: 'hidden', opacity: seen ? 0.45 + 0.55 * Math.max(active, more ? 1 : 0) : 0.25}}>
                  <div style={{position: 'absolute', left: 40, top: 30, fontFamily: SANS, fontWeight: 800, fontSize: 58, letterSpacing: '-0.035em', color: C.ink}}>{ft.label}</div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 110, bottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{transform: `scale(${vs})`}}><Viz f={Math.max(0, l)} /></div>
                  </div>
                </div>
              );
              return (
                <div key={i} style={{position: 'absolute', left: x, top: y}}>
                  {active > 0 && !more ? <GlowBorder radius={44} width={5} strength={active} speed={8}>{card}</GlowBorder> : card}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      ) : null}
      {more ? (
        <AbsoluteFill style={center}>
          <AbsoluteFill style={{background: 'rgba(245,247,252,0.35)', opacity: ci(g, [0, 8], [0, 1])}} />
          <div style={{background: C.ink, borderRadius: 44, padding: '22px 76px', transform: `scale(${ci(g, [1, 10], [0.4, 1], EXPO)})`, opacity: ci(g, [1, 5, 30, 35], [0, 1, 1, 0]), boxShadow: '0 40px 100px rgba(11,12,16,0.45)'}}>
            <Words text="And more." f={g - 2} size={176} weight={800} color="#fff" />
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- S11 Test 840-965 (125 f) ---------- */
const PLAY = ['cap/gta_p1.png', 'cap/gta_p2.png', 'cap/gta_p3.png', 'cap/gta_p4.png'];
const Test: React.FC = () => {
  const f = useCurrentFrame();
  const land = ci(f, [0, 10], [0, 1], EXPO);
  const shot = PLAY[Math.min(3, Math.floor(f / 13))];
  const con = ci(f, [50, 60], [0, 1], EXPO);
  const fixed = f >= 86;
  const out = ci(f, [116, 125], [0, 1], IN);
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `scale(${1 + out * 0.2})`}}>
      <Drift seed="test" dur={125}>
        <AbsoluteFill style={{...center, transform: `scale(${1.5 - 0.5 * land})`, opacity: land}}>
          <div style={{position: 'relative', transform: 'translateX(250px)'}}>
            <Window w={1080} h={830} bar={false} radius={36}>
              <Shot src={shot} />
              <div style={{position: 'absolute', left: 24, top: 24, display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(11,12,16,0.82)', color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 26, padding: '12px 22px', borderRadius: 999}}>
                <div style={{width: 14, height: 14, borderRadius: 7, background: C.red, opacity: f % 14 < 8 ? 1 : 0.3}} /> Auto-test · playing your game
              </div>
            </Window>
            {/* console */}
            <div style={{position: 'absolute', left: -120, right: 60, bottom: -40, borderRadius: 28, background: C.dark, boxShadow: '0 30px 70px rgba(0,0,0,0.35)', padding: '26px 32px', fontFamily: MONO, fontSize: 28, lineHeight: 1.7, opacity: con, transform: `translateY(${(1 - con) * 120}px)`}}>
              <div style={{color: '#7B8496'}}>› running play test…</div>
              <div style={{color: fixed ? '#5B6475' : '#FF6B5E', textDecoration: fixed ? 'line-through' : 'none', opacity: ci(f, [60, 64], [0, 1])}}>✕ Shop.lua:42 — attempt to index nil with 'Coins'</div>
              <div style={{color: '#57E389', opacity: ci(f, [86, 90], [0, 1]), transform: `translateX(${(1 - ci(f, [86, 94], [0, 1], EXPO)) * 40}px)`}}>✓ fixed · re-tested · 0 errors</div>
            </div>
          </div>
        </AbsoluteFill>
        <div style={{position: 'absolute', left: 110, top: 300, width: 520}}>
          {f < 58 ? <Words text="It plays your game." f={f - 6} size={104} weight={800} align="left" accent={{plays: C.blue}} out={50} /> : f < 86 ? <Words text="Finds the bugs." f={f - 58} size={104} weight={800} align="left" accent={{bugs: C.red}} out={24} /> : <Words text="And fixes them." f={f - 86} size={104} weight={800} align="left" accent={{fixes: C.green}} />}
        </div>
      </Drift>
    </AbsoluteFill>
  );
};

/* ---------- S12 Change 965-1075 (110 f) ---------- */
const NeonBox: React.FC<{x: number; y: number; w: number; h: number; p: number; label?: string; lock?: boolean}> = ({x, y, w, h, p, label, lock}) => (
  <div style={{position: 'absolute', left: x - (1 - p) * 20, top: y - (1 - p) * 20, width: w + (1 - p) * 40, height: h + (1 - p) * 40, border: `${lock ? 5 : 3}px solid #35E0FF`, borderRadius: 10, boxShadow: `0 0 ${lock ? 34 : 18}px #35E0FF, inset 0 0 ${lock ? 24 : 12}px rgba(53,224,255,0.5)`, opacity: p}}>
    {label ? <div style={{position: 'absolute', left: -4, top: -46, background: C.ink, color: '#fff', fontFamily: SANS, fontWeight: 700, fontSize: 24, padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>{label}</div> : null}
  </div>
);
const Change: React.FC = () => {
  const f = useCurrentFrame();
  const W = 1500;
  const H = 870;
  const k = W / 1231; // game_win scale (cover, top aligned approx)
  const land = ci(f, [0, 9], [0, 1], EXPO);
  // cursor path (window coords)
  const pts: [number, number, number][] = [[1500, 30, 4], [1262, 34, 14], [1262, 34, 20], [420, 520, 30], [760, 300, 38], [400, 505, 46], [400, 505, 110]];
  let cx = pts[0][0];
  let cy = pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    if (f >= pts[i][2]) {
      const t = ci(f, [pts[i][2], pts[i + 1][2]], [0, 1], INOUT);
      cx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t;
      cy = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t - Math.sin(t * Math.PI) * 40;
    }
  }
  const press = ci(f, [14, 16], [0, 1]) - ci(f, [17, 20], [0, 1]) + ci(f, [47, 49], [0, 1]) - ci(f, [50, 53], [0, 1]);
  const lock = ci(f, [48, 54], [0, 1], EXPO);
  const bubble = ci(f, [58, 65], [0, 1], EXPO);
  const typed = ci(f, [64, 76], [0, 14]);
  const grow = ci(f, [80, 88], [0, 1], EXPO);
  const out = ci(f, [102, 110], [0, 1], IN);
  const dice = {x: 345, y: 350, s: 140};
  return (
    <AbsoluteFill style={{opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined}}>
      <AbsoluteFill style={{...center, transform: `scale(${(1.35 - 0.35 * land) * (1 + ci(f, [40, 100], [0, 0.07]))})`, transformOrigin: '72% 45%'}}>
        <div style={{position: 'relative', marginTop: 90}}>
          <Window w={W} h={H + 72} pencil={f >= 15 ? 0.5 + 0.5 * Math.sin(f * 0.4) : 0}>
            <Shot src={FINAL} style={{objectPosition: 'top'}} />
            <NeonBox x={330} y={420} w={150} h={170} p={ci(f, [26, 29, 33, 36], [0, 1, 1, 0])} />
            <NeonBox x={640} y={150} w={240} h={230} p={ci(f, [34, 37, 41, 44], [0, 1, 1, 0])} />
            <NeonBox x={dice.x - 16} y={dice.y - 16} w={dice.s + 32} h={dice.s + 32} p={Math.max(ci(f, [43, 46], [0, 0.8]), lock) * (1 - grow)} label={lock > 0 ? 'Tower · Model' : undefined} lock={lock > 0} />
            {/* grown dice */}
            {grow > 0 ? (
              <div style={{position: 'absolute', left: dice.x, top: dice.y, width: dice.s, height: dice.s, overflow: 'hidden', borderRadius: 14, transformOrigin: '50% 100%', transform: `scale(${1 + grow * 0.25}, ${1 + grow * 0.9})`, boxShadow: `0 0 ${60 * (1 - grow) + 10}px rgba(80,255,150,0.9)`}}>
                <Img src={staticFile(FINAL)} style={{position: 'absolute', left: -dice.x, top: -dice.y - 0, width: W, height: 826 * k, objectFit: 'cover', objectPosition: 'top'}} />
              </div>
            ) : null}
            <Ripple x={dice.x + dice.s / 2} y={dice.y + dice.s / 2} f={f - 80} color="#4DFF9A" max={520} />
          </Window>
          {/* bubble prompt */}
          <div style={{position: 'absolute', left: 560, top: 470, transformOrigin: '100% 0%', transform: `scale(${bubble})`, opacity: bubble}}>
            <PromptBox w={780} h={250} text="Make it taller" chars={typed} placeholder="What do you want to change at this spot?" chip="Tower" fontSize={40} caret={f % 14 < 9} glow={0.8} sendPress={ci(f, [77, 79], [0, 1]) - ci(f, [80, 83], [0, 1])} />
          </div>
          {f >= 84 ? (
            <div style={{position: 'absolute', left: 60, top: 150, display: 'flex', alignItems: 'center', gap: 14, background: C.green, color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 44, padding: '16px 34px', borderRadius: 999, transform: `scale(${ci(f, [84, 91], [0.4, 1], EXPO)})`, boxShadow: '0 16px 40px rgba(31,191,99,0.4)'}}>
              <Icon name="check" size={44} color="#fff" stroke={3.4} /> Done
            </div>
          ) : null}
          <Ripple x={1262 + 14} y={34 + 14} f={f - 15} max={120} />
          <Ripple x={400 + 10} y={505 + 10} f={f - 48} color="#35E0FF" max={200} />
          <Cursor x={cx} y={cy} press={Math.max(0, press)} size={58} />
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 44}}>
        {f < 44 ? <Words text="Want to change something?" f={f - 3} size={84} weight={800} accent={{change: C.blue}} out={36} /> : <Words text={f < 60 ? 'Pick it.' : f < 80 ? 'Pick it. Say it.' : 'Pick it. Say it. Done.'} f={f < 60 ? f - 46 : 99} size={84} weight={800} accent={{Done: C.green}} />}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- S13 Play 1075-1170 (95 f) ---------- */
const Play: React.FC = () => {
  const f = useCurrentFrame();
  const land = ci(f, [0, 8], [0, 1], EXPO);
  const m = ci(f, [58, 72], [0, 1], INOUT); // desktop -> phone
  const w = 1380 - m * 560;
  const h = 800 - m * 420;
  const shot = PLAY[Math.floor(f / 9) % 4];
  const out = ci(f, [87, 95], [0, 1], IN);
  return (
    <AbsoluteFill style={{...center, opacity: 1 - out, transform: `scale(${1 + out * 0.25})`}}>
      <div style={{position: 'absolute', top: 46, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26, alignItems: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, background: C.blue, color: '#fff', padding: '14px 36px', borderRadius: 999, fontFamily: SANS, fontWeight: 800, fontSize: 52, transform: `scale(${(2 - land) * (1 - (ci(f, [10, 12], [0, 1]) - ci(f, [13, 17], [0, 1])) * 0.1)})`, opacity: land, boxShadow: '0 16px 40px rgba(47,85,255,0.4)'}}>
          <Icon name="play" size={44} color="#fff" /> Play it
        </div>
        {['Desktop', 'Phone'].map((t, i) => {
          const on = i === 0 ? f >= 36 && f < 62 : f >= 62;
          return (
            <div key={t} style={{fontFamily: SANS, fontWeight: 800, fontSize: 52, color: on ? C.ink : C.soft, padding: '12px 30px', borderRadius: 999, background: on ? C.white : 'transparent', boxShadow: on ? shadow : undefined, opacity: ci(f, [14 + i * 4, 22 + i * 4], [0, 1])}}>
              {t}
            </div>
          );
        })}
      </div>
      <Drift seed="play" dur={95}>
        <AbsoluteFill style={{...center, paddingTop: 110}}>
          <div style={{width: w, height: h, borderRadius: 30 + m * 40, border: `${4 + m * 14}px solid ${m > 0.5 ? C.ink : C.line}`, overflow: 'hidden', position: 'relative', boxShadow: shadow, transform: `scale(${1.25 - 0.25 * ci(f, [4, 16], [0, 1], EXPO)}) rotate(${Math.sin(m * Math.PI) * -4}deg)`, opacity: ci(f, [4, 10], [0, 1]), background: '#000'}}>
            <Shot src={shot} style={{objectPosition: '50% 40%', transform: `scale(${1.04 + ((f % 9) / 9) * 0.03})`}} />
            {m > 0.6 ? (
              <>
                <div style={{position: 'absolute', left: 44, bottom: 40, width: 130, height: 130, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', border: '4px solid rgba(255,255,255,0.7)', opacity: (m - 0.6) * 2.5}}>
                  <div style={{position: 'absolute', left: 38 + Math.sin(f * 0.4) * 16, top: 30 + Math.cos(f * 0.3) * 10, width: 54, height: 54, borderRadius: '50%', background: 'rgba(255,255,255,0.9)'}} />
                </div>
                <div style={{position: 'absolute', right: 50, bottom: 52, width: 104, height: 104, borderRadius: '50%', background: 'rgba(255,255,255,0.3)', border: '4px solid rgba(255,255,255,0.8)', color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: (m - 0.6) * 2.5}}>JUMP</div>
              </>
            ) : null}
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};

/* ---------- S14 Publish 1170-1270 (100 f) ---------- */
const Publish: React.FC = () => {
  const f = useCurrentFrame();
  const land = ci(f, [0, 9], [0, 1], EXPO);
  const press = ci(f, [16, 18], [0, 1]) - ci(f, [19, 23], [0, 1]);
  const fly = ci(f, [24, 44], [0, 1], INOUT);
  const fx = 420 + fly * 760;
  const fy = 560 - Math.sin(fly * Math.PI) * 260 + fly * -10;
  const bar = ci(f, [46, 66], [0, 1], INOUT);
  const ok = ci(f, [66, 74], [0, 1], EXPO);
  const out = ci(f, [92, 100], [0, 1], IN);
  return (
    <AbsoluteFill style={{opacity: 1 - out, transform: `translateY(${-out * 80}px)`}}>
      <Drift seed="pub" dur={100}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 120}}>
          <Words text={f < 46 ? 'Download it.' : 'Publish it on Roblox.'} f={f < 46 ? f - 3 : f - 46} size={110} weight={800} accent={{Roblox: C.blue}} />
        </div>
        <div style={{position: 'absolute', left: 200, top: 470, display: 'flex', alignItems: 'center', gap: 18, background: 'linear-gradient(135deg, #4F7BFF, #2F55FF 55%, #1B34C9)', color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 50, padding: '34px 50px', borderRadius: 34, boxShadow: '0 30px 70px rgba(47,85,255,0.5), inset 0 2px 0 rgba(255,255,255,0.35)', transform: `scale(${(1.6 - 0.6 * land) * (1 - press * 0.08)})`, opacity: land}}>
          <Icon name="download" size={56} color="#fff" stroke={2.4} /> Download .rbxlx
        </div>
        <Ripple x={470} y={545} f={f - 18} max={360} />
        <Cursor x={520 + (1 - ci(f, [6, 15], [0, 1], EXPO)) * 300} y={570 + (1 - ci(f, [6, 15], [0, 1], EXPO)) * 200} press={press} />
        {/* destination */}
        <div style={{position: 'absolute', left: 1060, top: 400, width: 660, height: 420, borderRadius: 40, ...glass(0.8), border: `3px ${ok > 0 ? 'solid' : 'dashed'} ${ok > 0 ? C.green : C.soft}`, fontFamily: SANS, padding: 40, boxSizing: 'border-box', opacity: ci(f, [10, 18], [0, 1]), transform: `scale(${1 + ci(f, [44, 47, 52], [0, 0.05, 0])})`}}>
          <div style={{fontSize: 30, fontWeight: 700, color: C.grey}}>Roblox Studio</div>
          <div style={{fontSize: 52, fontWeight: 800, color: C.ink, letterSpacing: '-0.03em', marginTop: 8}}>{ok > 0 ? 'Published' : 'Publish to Roblox'}</div>
          <div style={{marginTop: 40, height: 20, borderRadius: 10, background: C.bg, overflow: 'hidden'}}>
            <div style={{width: `${bar * 100}%`, height: '100%', background: ok > 0 ? C.green : C.blue, borderRadius: 10}} />
          </div>
          <div style={{position: 'absolute', right: 40, bottom: 40, width: 110, height: 110, borderRadius: '50%', background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ok})`}}>
            <Icon name="check" size={70} color="#fff" stroke={3.2} />
          </div>
        </div>
        {/* file chip */}
        {f >= 22 && f < 48 ? (
          <div style={{position: 'absolute', left: fx, top: fy, display: 'flex', alignItems: 'center', gap: 14, background: C.ink, color: '#fff', fontFamily: MONO, fontSize: 32, padding: '18px 28px', borderRadius: 22, transform: `scale(${ci(f, [22, 28, 42, 48], [0.3, 1, 1, 0.4], EXPO)}) rotate(${Math.sin(fly * Math.PI) * 8}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,0.3)'}}>
            <Icon name="cube" size={36} color="#8FB0FF" /> NeonShores.rbxlx
          </div>
        ) : null}
      </Drift>
    </AbsoluteFill>
  );
};

/* ---------- S15 CTA 1270-1410 (140 f) ---------- */
const WALL = [...STAGES.slice(1), ...PLAY, 'cap/game_fs2.png', 'cap/game_fs5.png', 'cap/game_win.png', 'cap/game_fs4.png'];
const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const z = ci(f, [0, 62], [0, 1], EXPO);
  const end = f >= 62;
  const g = f - 62;
  const logo = ci(g, [2, 12], [0, 1], EXPO);
  const url = 'builblox.com';
  return (
    <AbsoluteFill>
      {!end ? (
        <AbsoluteFill>
          <AbsoluteFill style={{transform: `scale(${3.2 - 2.1 * z}) rotate(${-6 + z * 2}deg) translateY(${-f * 3}px)`, transformOrigin: '50% 45%'}}>
            {new Array(42).fill(0).map((_, i) => {
              const col = i % 7;
              const row = Math.floor(i / 7);
              return (
                <div key={i} style={{position: 'absolute', left: -160 + col * 330 + (row % 2) * 60, top: -120 + row * 240, width: 300, height: 210, borderRadius: 24, overflow: 'hidden', boxShadow: '0 14px 30px rgba(16,18,23,0.18)', border: `3px solid ${C.white}`}}>
                  <Shot src={WALL[(i * 5 + row) % WALL.length]} />
                </div>
              );
            })}
          </AbsoluteFill>
          <AbsoluteFill style={{background: 'rgba(243,244,247,0.55)'}} />
          <AbsoluteFill style={center}>
            <div style={{...glass(0.82), borderRadius: 50, padding: '36px 70px'}}>
              <Words text="Say your idea." f={f - 5} size={120} weight={800} />
              <Words text="Leave with your game." f={f - 34} size={120} weight={800} color={C.blue} />
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={center}>
          <div style={{position: 'absolute', width: 1700, height: 900, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,255,255,0.96), transparent)'}} />
          <Sparkles n={50} />
          <div style={{position: 'absolute', inset: 0, background: C.blue, opacity: ci(g, [0, 5], [0.9, 0])}} />
          <Img src={staticFile('builblox-logo-light.png')} style={{width: 980, opacity: logo, transform: `scale(${1.6 - 0.6 * logo + ci(g, [14, 78], [0, 0.03])})`, filter: logo < 1 ? `blur(${(1 - logo) * 16}px)` : undefined}} />
          <div style={{marginTop: 46, opacity: ci(g, [16, 24], [0, 1]), position: 'relative'}}><Shimmer text="Say your idea. Leave with your game." size={48} period={36} /></div>
          <div style={{marginTop: 40, opacity: ci(g, [28, 34], [0, 1]), transform: `scale(${ci(g, [28, 36], [0.7, 1], EXPO)})`, position: 'relative'}}><GlowBorder radius={999} width={4} speed={8}><div style={{padding: '18px 44px', borderRadius: 999, background: C.ink, color: '#fff', fontFamily: MONO, fontSize: 44}}>
            {url.slice(0, Math.floor(ci(g, [34, 46], [0, url.length])))}
            <span style={{opacity: g % 14 < 8 ? 1 : 0, color: C.blueSoft}}>▍</span>
          </div></GlowBorder></div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ---------- Timeline ---------- */
export const DURATION = 1410; // source timeline; render frames 0..warp.dur-1 (Freeze cannot go past the composition length)
const XS = warp.map.map((p) => p[0]);
const YS = warp.map.map((p) => p[1]);
/* The picture is time-warped onto the voice: each phrase start pulls its scene. */
const Warped: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  return <Freeze frame={interpolate(f, XS, YS, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}>{children}</Freeze>;
};
export const BuilbloxLaunch: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <Warped>
    <Background />
    <Sequence from={0} durationInFrames={90}><Hook /></Sequence>
    <Sequence from={90} durationInFrames={60}><Brand /></Sequence>
    <Sequence from={150} durationInFrames={195}><Prompt /></Sequence>
    <Sequence from={345} durationInFrames={75}><Plan /></Sequence>
    <Sequence from={420} durationInFrames={120}><Build /></Sequence>
    <Sequence from={540} durationInFrames={60}><NoInstall /></Sequence>
    <Sequence from={600} durationInFrames={240}><Everything /></Sequence>
    <Sequence from={840} durationInFrames={125}><Test /></Sequence>
    <Sequence from={965} durationInFrames={110}><Change /></Sequence>
    <Sequence from={1075} durationInFrames={95}><Play /></Sequence>
    <Sequence from={1170} durationInFrames={100}><Publish /></Sequence>
    <Sequence from={1270} durationInFrames={140}><Cta /></Sequence>
    </Warped>
    <Audio src={staticFile('vo/full.mp3')} />
    <Audio src={staticFile('soundtrack.wav')} />
  </AbsoluteFill>
);
