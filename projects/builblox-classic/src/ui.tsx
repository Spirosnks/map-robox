import React from 'react';
import {Img, staticFile} from 'remotion';
import {BLUE_BTN, C, EXPO, Ico, SANS, TH, ci, shadow, surf} from './lib';


export const MODELS = [
  {name: 'Claude Opus 5.5', by: 'Anthropic', logo: 'logos/claude-ai-icon.svg'},
  {name: 'ChatGPT 6 Astra', by: 'OpenAI', logo: 'logos/openai.svg'},
  {name: 'Builblox AI', by: 'Builblox', logo: 'builblox-cube.png'},
  {name: 'Gemini', by: 'Google', logo: 'logos/gemini.svg'},
  {name: 'ChatGPT', by: 'OpenAI', logo: 'logos/openai.svg'},
];

/* Prompt box: one line of text, model chip and a large Generate button. `busy` 0..1 = generation progress. */
export const PromptBox: React.FC<{text: string; placeholder?: string; width?: number; caret?: boolean; press?: number; scale?: number; busy?: number; f?: number}> = ({
  text, placeholder = 'Describe your game…', width = 1240, caret = true, press = 0, scale: k = 1, busy = 0, f = 0,
}) => (
  <div
    style={{
      width, borderRadius: 40 * k, ...surf(2 * k),
      ...(busy > 0 ? {border: `${3 * k}px solid ${TH.glass ? '#fff' : C.blue}`, boxShadow: `0 0 0 ${10 * k}px ${TH.glass ? 'rgba(255,255,255,0.22)' : 'rgba(51,95,255,0.12)'}, ${shadow()}`} : {}),
      padding: `${40 * k}px ${44 * k}px ${32 * k}px`, fontFamily: SANS, boxSizing: 'border-box', position: 'relative', overflow: 'hidden',
    }}
  >
    <div style={{fontSize: 52 * k, fontWeight: 400, letterSpacing: '-0.03em', color: text ? C.ink : C.soft, height: 72 * k, display: 'flex', alignItems: 'center', whiteSpace: 'pre'}}>
      {caret && !text ? <span style={{display: 'inline-block', width: 4 * k, height: 56 * k, background: C.blue, marginRight: 6 * k, borderRadius: 2, opacity: Math.floor(f / 8) % 2 ? 1 : 0.15}} /> : null}
      {text || placeholder}
      {caret && text ? <span style={{display: 'inline-block', width: 4 * k, height: 56 * k, background: C.blue, marginLeft: 4 * k, borderRadius: 2}} /> : null}
    </div>
    <div style={{display: 'flex', alignItems: 'center', marginTop: 44 * k}}>
      <div style={{height: 64 * k, padding: `0 ${22 * k}px 0 ${10 * k}px`, borderRadius: 20 * k, background: C.wash, display: 'flex', alignItems: 'center', gap: 12 * k, fontSize: 26 * k, fontWeight: 500, color: C.ink, letterSpacing: '-0.02em'}}>
        <Img src={staticFile('builblox-cube.png')} style={{height: 44 * k, borderRadius: 12 * k}} />
        Builblox AI
        <Ico name="chevron" size={22 * k} color={C.grey} />
      </div>
      <div style={{flex: 1}} />
      <div
        style={{
          height: 84 * k, padding: `0 ${40 * k}px 0 ${32 * k}px`, borderRadius: 26 * k, color: '#fff',
          background: text ? BLUE_BTN : TH.glass ? 'rgba(255,255,255,0.3)' : '#D5D7DD',
          display: 'flex', alignItems: 'center', gap: 12 * k, fontSize: 32 * k, fontWeight: 600, letterSpacing: '-0.02em', transform: `scale(${1 - press * 0.12})`,
          boxShadow: text ? `0 ${14 * k}px ${30 * k}px -${10 * k}px rgba(51,95,255,0.65), inset 0 1px 0 rgba(255,255,255,0.35)` : undefined,
        }}
      >
        <span style={{display: 'flex', transform: `rotate(${busy > 0 ? f * 10 : 0}deg)`}}><Ico name="spark" size={32 * k} color="#fff" /></span>
        {busy > 0 ? 'Generating' : 'Generate'}
      </div>
    </div>
    {busy > 0 ? <div style={{position: 'absolute', left: 0, bottom: 0, height: 8 * k, width: `${busy * 100}%`, background: C.blue}} /> : null}
  </div>
);

export const STAGES = ['cap/gta_2.png', 'cap/gta_4.png', 'cap/gta_7.png'];
const STEPS = ['Roads and beach', 'Downtown towers', 'Cars and traffic', 'Missions'];

const Bubble: React.FC<{children: React.ReactNode; me?: boolean; p: number; size?: number}> = ({children, me, p, size = 21}) => (
  <div style={{display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
    <div
      style={{
        maxWidth: '86%', padding: `${size * 0.6}px ${size * 0.85}px`, borderRadius: size, fontSize: size, lineHeight: 1.3, fontWeight: 500,
        background: me ? C.blue : C.wash, color: me ? '#fff' : C.ink,
      }}
    >
      {children}
    </div>
  </div>
);

const Viewport: React.FC<{p: number; tag?: boolean; live?: boolean}> = ({p, tag = true, live = true}) => {
  const s1 = ci(p, [32, 44], [0, 1]);
  const s2 = ci(p, [58, 70], [0, 1]);
  const pulse = 0.55 + 0.45 * Math.sin(p / 4);
  return (
    <div style={{position: 'relative', flex: 1, overflow: 'hidden', background: '#DDE3EA'}}>
      {STAGES.map((s, i) => (
        <Img key={s} src={staticFile(s)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: i === 0 ? 1 : i === 1 ? s1 : s2, transform: `scale(${1.02 + Math.min(p, 200) * 0.0004})`}} />
      ))}
      {tag ? (
        <div style={{position: 'absolute', left: 20, top: 18, height: 44, padding: '0 16px 0 12px', borderRadius: 12, background: 'rgba(255,255,255,0.94)', display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, fontWeight: 600, color: C.dark}}>
          <Img src={staticFile('logos/roblox_light.svg')} style={{height: 17}} />
          Studio
        </div>
      ) : null}
      {live ? (
        <div style={{position: 'absolute', right: 20, top: 18, height: 44, padding: '0 16px', borderRadius: 12, background: 'rgba(255,255,255,0.94)', display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, fontWeight: 600, color: C.dark, opacity: ci(p, [60, 70], [0, 1])}}>
          <span style={{width: 10, height: 10, borderRadius: '50%', background: C.green, opacity: pulse}} />
          Building live
        </div>
      ) : null}
    </div>
  );
};

/* Builblox studio, desktop layout: chat on the left, game on the right. Designed at 1560 x 734. `p` = frames since the chat started. */
export const App: React.FC<{p: number}> = ({p}) => (
  <div style={{width: 1560, height: 734, display: 'flex', fontFamily: SANS, background: TH.glass ? 'rgba(255,255,255,0.06)' : C.white, color: C.ink}}>
    <div style={{width: 440, borderRight: `1.5px solid ${C.line}`, display: 'flex', flexDirection: 'column', padding: '20px 22px 22px', boxSizing: 'border-box'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, fontWeight: 700, color: C.ink, paddingBottom: 18, borderBottom: `1.5px solid ${C.line}`}}>
        <Img src={staticFile('builblox-cube.png')} style={{height: 30, borderRadius: 8}} />
        Neon Shores
        <Ico name="chevron" size={18} color={C.soft} />
      </div>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 20}}>
        <Bubble me p={ci(p, [0, 10], [0, 1], EXPO)}>Create a GTA 6 game in Roblox</Bubble>
        <Bubble p={ci(p, [14, 24], [0, 1], EXPO)}>On it. Building your city now.</Bubble>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, paddingLeft: 6, marginTop: 4}}>
          {STEPS.map((s, i) => {
            const a = 26 + i * 13;
            const show = ci(p, [a, a + 8], [0, 1], EXPO);
            const done = ci(p, [a + 10, a + 14], [0, 1]);
            return (
              <div key={s} style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 20, fontWeight: 500, color: done > 0.5 ? C.ink : C.grey, opacity: show, transform: `translateY(${(1 - show) * 10}px)`}}>
                <div style={{width: 26, height: 26, borderRadius: '50%', background: done > 0.5 ? C.blue : 'transparent', border: `2px solid ${done > 0.5 ? C.blue : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
                  {done > 0.5 ? <Ico name="check" size={15} color="#fff" stroke={3} /> : null}
                </div>
                {s}
              </div>
            );
          })}
        </div>
      </div>
      <PromptBox text="" placeholder="Ask for a change…" width={396} caret={false} scale={0.32} />
    </div>
    <Viewport p={p} />
  </div>
);

/* Same product, portrait layout for tablet and phone. */
export const TallApp: React.FC<{w: number; h: number; p: number; k?: number}> = ({w, h, p, k = 1}) => (
  <div style={{width: w, height: h, display: 'flex', flexDirection: 'column', fontFamily: SANS, background: TH.glass ? 'rgba(20,40,90,0.55)' : C.white, color: C.ink}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 8 * k, fontSize: 17 * k, fontWeight: 700, padding: `${14 * k}px ${16 * k}px`, borderBottom: `1.5px solid ${C.line}`}}>
      <Img src={staticFile('builblox-cube.png')} style={{height: 24 * k, borderRadius: 6 * k}} />
      Neon Shores
    </div>
    <div style={{height: h * 0.46, display: 'flex'}}>
      <Viewport p={p} tag={false} live={false} />
    </div>
    <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 10 * k, padding: `${14 * k}px ${14 * k}px ${14 * k}px`}}>
      <Bubble me p={1} size={15 * k}>Create a GTA 6 game in Roblox</Bubble>
      <Bubble p={1} size={15 * k}>Your city is ready to play.</Bubble>
      <div style={{flex: 1}} />
      <PromptBox text="" placeholder="Ask for a change…" width={w - 28 * k} caret={false} scale={0.24 * k} />
    </div>
  </div>
);

export const Window: React.FC<{w: number; h: number; children: React.ReactNode; right?: React.ReactNode; bar?: number}> = ({w, h, children, right, bar = 46}) => (
  <div style={{width: w, height: h, borderRadius: 26, ...surf(1.5), overflow: 'hidden', display: 'flex', flexDirection: 'column', fontFamily: SANS}}>
    <div style={{height: bar, flexShrink: 0, borderBottom: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 8, position: 'relative'}}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{width: 12, height: 12, borderRadius: '50%', background: TH.glass ? 'rgba(255,255,255,0.55)' : '#DADCE2'}} />
      ))}
      <div style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', height: 28, padding: '0 22px', borderRadius: 999, background: C.wash, fontSize: 15, fontWeight: 600, color: C.grey, display: 'flex', alignItems: 'center'}}>
        builblox.com
      </div>
      <div style={{flex: 1}} />
      {right}
    </div>
    <div style={{flex: 1, position: 'relative', overflow: 'hidden'}}>{children}</div>
  </div>
);
