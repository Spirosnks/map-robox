import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, random, staticFile, useCurrentFrame} from 'remotion';
import {Beam, C, EXPO, IN, INOUT, Line, Mouse, RobloxMark, SANS, ci, spring, typed, Ico} from './lib';
import {T, W1, W2, W3, W4, WA, LANG} from './t';

/* "Hey Builblox": a voice prompt, five references, the build, then the finished game being tested.
   The film exists in English and in French: X picks the wording. */
const FR = (LANG as string) === 'fr';
function X<V>(en: V, fr: V): V { return FR ? fr : en; }
const RED = '#FF3B4E';
const MONO = 'ui-monospace, "DejaVu Sans Mono", Menlo, monospace';
const ref = (i: number) => staticFile(`thumbs/tg/ref${i}.png`);
const still = (n: number) => staticFile(`thumbs/tg/s${n}.jpg`);
const Cube: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => <Img src={staticFile('builblox-cube.png')} style={{width: size, height: size, objectFit: 'contain', ...style}} />;

/* ───────── backdrop: black sky, slow blue clouds (they swell with `k`) ───────── */
const Backdrop: React.FC<{f: number; k: number}> = ({f, k}) => {
  const blob = (x: number, y: number, w: number, h: number, c: string, rot: number, sp: number, ph: number): React.CSSProperties => ({
    position: 'absolute', left: x - w / 2 + Math.sin(f / sp + ph) * 90, top: y - h / 2 + Math.cos(f / (sp * 1.3) + ph) * 60, width: w, height: h,
    background: `radial-gradient(closest-side, ${c}, transparent)`, transform: `rotate(${rot + Math.sin(f / (sp * 2) + ph) * 8}deg) scale(${0.9 + 0.25 * k})`, mixBlendMode: 'screen',
  });
  return (
    <AbsoluteFill style={{background: '#020308', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.35 + 0.65 * k}}>
        <div style={blob(140, 1010, 1500, 760, 'rgba(38,78,255,0.95)', -28, 46, 0)} />
        <div style={blob(1830, 60, 1500, 700, 'rgba(46,92,255,0.9)', -30, 52, 2)} />
        <div style={blob(1700, 1060, 1100, 520, 'rgba(22,34,150,0.9)', 24, 60, 4)} />
        <div style={blob(60, 40, 1000, 460, 'rgba(18,28,130,0.85)', 22, 64, 1)} />
        <div style={blob(330, 1120, 760, 300, 'rgba(96,190,255,0.75)', -30, 38, 3)} />
        <div style={blob(1660, -40, 720, 280, 'rgba(110,170,255,0.7)', -32, 42, 5)} />
        <div style={blob(960, 620, 1500, 760, 'rgba(20,40,160,0.28)', 0, 70, 6)} />
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 62% 58% at 50% 50%, rgba(2,3,8,0.92) 30%, rgba(2,3,8,0) 100%)'}} />
      <AbsoluteFill style={{opacity: 0.5, backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1.4px)', backgroundSize: '34px 34px'}} />
    </AbsoluteFill>
  );
};

/* ───────── small icons of the real prompt bar ───────── */
const Svg: React.FC<{size: number; color?: string; sw?: number; children: React.ReactNode}> = ({size, color = '#94A3B8', sw = 2, children}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const Clip = (s: number) => <Svg size={s}><path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l8.6-8.6a4 4 0 0 1 5.7 5.7l-8.6 8.5a2 2 0 0 1-2.8-2.8l8.5-8.5" /></Svg>;
const Monitor = (s: number) => <Svg size={s} color="#E2E8F0"><rect x="2.5" y="3.5" width="19" height="13" rx="2" /><path d="M8 21h8M12 16.5V21" /></Svg>;
const Plane = (s: number) => <Svg size={s} color="#fff"><path d="M21.5 2.5 11 13M21.5 2.5 15 21l-4-8-8-4 18.5-6.5Z" /></Svg>;
const Mic = (s: number, c: string) => <Svg size={s} color={c}><rect x="9" y="2.5" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></Svg>;

/* ───────── the Builblox prompt box (same anatomy as the one on builblox.com, plus the mic) ───────── */
const BW = 1180;
const BX = (1920 - BW) / 2;
const SLOT = 92;
const boxGeo = (att: number) => {
  const h = 30 + 128 + att * (SLOT + 18) + 14 + 56 + 26;
  const top = 540 - h / 2 - 20;
  return {h, top, rowY: top + h - 26 - 28, micX: BX + BW - 30 - 26 - 68, sendX: BX + BW - 30 - 26, thumbsY: top + 30 + 128 + 4};
};
const Words: React.FC<{items: [string, number][]; f: number; done?: boolean}> = ({items, f, done}) => (
  <>
    {items.map(([w, at], i) => {
      if (f < at) return null;
      const fresh = !done && (i === items.length - 1 || f < items[i + 1][1]);
      return <span key={i} style={{color: fresh ? '#8FB0FF' : '#F8FAFC', opacity: ci(f, [at, at + 3], [0, 1])}}>{w} </span>;
    })}
  </>
);
const PromptBox: React.FC<{f: number}> = ({f}) => {
  const att = ci(f, [T.l2 + 4, T.l2 + 16], [0, 1], EXPO);
  const g = boxGeo(att);
  const listen = f >= T.mic && f < T.send - 8;
  const inP = spring(f, 2, 18);
  const pulse = listen ? 0.5 + 0.5 * Math.sin((f - T.mic) / 3) : 0;
  const flash = ci(f, [T.send, T.send + 4, T.send + 14], [0, 1, 0]);
  const gone = ci(f, [T.send + 8, T.send + 20], [0, 1], INOUT);
  if (gone >= 1) return null;
  const placeholder = typed(X('Describe your game…', 'Décris ton jeu…'), f, 2, 0.7);
  const micOn = ci(f, [T.mic, T.mic + 4], [0, 1]);
  return (
    <div style={{position: 'absolute', left: BX, top: g.top, width: BW, height: g.h, boxSizing: 'border-box', borderRadius: 28, background: '#0A0A0A', border: `2.5px solid rgba(51,95,255,${0.3 + 0.5 * micOn * (0.6 + 0.4 * pulse)})`,
      boxShadow: `0 0 0 1px rgba(51,95,255,0.14), 0 30px 80px -26px rgba(51,95,255,${0.6 + 0.3 * micOn}), 0 0 ${60 + 50 * pulse}px rgba(51,95,255,${0.18 * micOn})`, padding: 30, fontFamily: SANS,
      transform: `translate(${gone * 330}px, ${(1 - inP) * 60 - gone * (g.top - 40)}px) scale(${(0.92 + 0.08 * inP) * (1 - gone * 0.52)})`, transformOrigin: '100% 0', opacity: Math.min(1, inP * 1.4) * (1 - ci(gone, [0.6, 1], [0, 1])), overflow: 'hidden'}}>
      {flash > 0 ? <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(100deg, #335FFF, #63B8FF 45%, #8A5BFF 80%, #335FFF)', opacity: flash * 0.9}} /> : null}
      <div style={{position: 'relative', height: 128, fontSize: 38, lineHeight: '50px', letterSpacing: '-0.015em', color: '#F8FAFC', padding: '0 10px'}}>
        {f < T.l1 ? <span style={{color: '#94A3B8'}}>{placeholder}{f >= T.mic || Math.floor(f / 8) % 2 ? <span style={{color: '#335FFF'}}>|</span> : null}</span> : (
          <>
            <Words items={W1} f={f} done={f >= T.l1End} />
            <Words items={W2} f={f} done={f >= T.l2End} />
            {f < T.send ? <span style={{color: '#5B82FF', opacity: Math.floor(f / 7) % 2 ? 1 : 0.2}}>|</span> : null}
          </>
        )}
      </div>
      {/* attachments */}
      <div style={{position: 'relative', height: att * (SLOT + 18), margin: '4px 10px 0'}}>
        {[1, 2, 3, 4, 5].map((n, i) => {
          const at = LAND + i * 3 + 9;
          const p = spring(f, at, 8);
          if (f < at) return null;
          return (
            <div key={n} style={{position: 'absolute', left: i * (SLOT + 12), top: 0, width: SLOT, height: SLOT, borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.16)', transform: `scale(${p})`, boxShadow: '0 10px 24px -10px #000'}}>
              <Img src={ref(n)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%'}} />
            </div>
          );
        })}
      </div>
      {/* drop zone while the stack hovers */}
      {f > T.l2 + 4 && f < LAND + 8 ? (
        <div style={{position: 'absolute', inset: 10, borderRadius: 16, border: '2.5px dashed rgba(124,157,255,0.95)', background: 'rgba(51,95,255,0.14)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 96, boxSizing: 'border-box', fontSize: 24, fontWeight: 500, color: '#B9CBFF', opacity: ci(f, [T.l2 + 4, T.l2 + 10, LAND + 2, LAND + 8], [0, 1, 1, 0])}}>
          {X('Drop your references', 'Dépose tes références')}
        </div>
      ) : null}
      {/* tool row */}
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 26, height: 56, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.25 * ci(f, [T.l2 + 20, T.l2 + 26, T.l2 + 44], [0, 0, 0])})`}}>{Clip(30)}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 24, fontWeight: 500, color: '#F8FAFC'}}><Cube size={30} />Builblox AI</div>
        <div style={{height: 42, padding: '0 16px', borderRadius: 21, background: 'linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, color: 'rgba(248,250,252,0.9)'}}>
          {Monitor(22)}<span style={{width: 9, height: 9, borderRadius: '50%', background: C.green, boxShadow: `0 0 10px ${C.green}`}} />{X('Roblox Studio connected', 'Roblox Studio connecté')}
        </div>
        <div style={{flex: 1}} />
        {listen ? (
          <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 19, color: '#CBD5E1', opacity: ci(f, [T.mic + 2, T.mic + 8], [0, 1])}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 3, height: 30}}>
              {Array.from({length: 9}, (_, i) => <div key={i} style={{width: 3.5, borderRadius: 2, background: RED, height: 5 + 24 * (f >= T.l1 ? random(`wv${i}-${Math.floor(f / 2)}`) : 0.1)}} />)}
            </div>
            {X('Listening', 'Écoute')}
          </div>
        ) : null}
        <div style={{position: 'relative', width: 52, height: 52, borderRadius: 26, background: listen ? RED : 'rgba(255,255,255,0.08)', border: listen ? 'none' : '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: listen ? `0 0 ${18 + 22 * pulse}px rgba(255,59,78,0.9)` : undefined, transform: `scale(${1 - 0.12 * ci(f, [T.mic - 1, T.mic + 1, T.mic + 6], [0, 1, 0])})`}}>
          {listen ? <div style={{position: 'absolute', inset: -8 - 10 * pulse, borderRadius: '50%', border: `2px solid rgba(255,59,78,${0.55 * (1 - pulse)})`}} /> : null}
          {Mic(26, listen ? '#fff' : '#E2E8F0')}
        </div>
        <div style={{width: 52, height: 52, borderRadius: 16, background: '#335FFF', opacity: f >= T.l1 ? 1 : 0.45, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: f >= T.l2End ? '0 0 26px rgba(51,95,255,0.9)' : undefined, transform: `scale(${1 - 0.14 * ci(f, [T.send - 1, T.send + 1, T.send + 6], [0, 1, 0])})`}}>{Plane(26)}</div>
      </div>
    </div>
  );
};

/* ───────── the five references are dragged in as a stack, dropped on the prompt, then tuck into their slots ───────── */
const DRAG0 = T.l2 - 4, LAND = T.l2 + 24;
const dragAt = (f: number): [number, number] => {
  const g = boxGeo(1);
  const p = ci(f, [DRAG0, LAND - 6], [0, 1], INOUT);
  return [1500 + (960 - 1500) * p + Math.sin(p * Math.PI) * -80, 1180 + (g.top + 120 - 1180) * p];
};
const Drops: React.FC<{f: number}> = ({f}) => {
  if (f < DRAG0 || f > LAND + 30) return null;
  const g = boxGeo(1);
  const [dx, dy] = dragAt(f);
  const [px, py] = dragAt(f - 1);
  const tilt = Math.max(-14, Math.min(14, (dx - px) * 0.5));
  return (
    <>
      {[1, 2, 3, 4, 5].map((n, i) => {
        const q = ci(f, [LAND + i * 3, LAND + i * 3 + 10], [0, 1], INOUT);
        if (q >= 1) return null;
        const s0 = 190;
        const x0 = dx + (i - 2) * 30 + 40, y0 = dy + (i - 2) * -8 + 60 + (py - dy) * i * 0.5;
        const x1 = BX + 30 + 10 + i * (SLOT + 12) + SLOT / 2, y1 = g.thumbsY + SLOT / 2;
        const x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q;
        const s = s0 + (SLOT - s0) * q;
        return (
          <div key={n} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s * 0.16, overflow: 'hidden', border: '2px solid rgba(255,255,255,0.25)', transform: `rotate(${((i - 2) * 7 + tilt) * (1 - q)}deg)`, boxShadow: '0 30px 60px -18px #000, 0 0 40px rgba(51,95,255,0.5)', zIndex: 20 + i}}>
            <Img src={ref(n)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%'}} />
          </div>
        );
      })}
      {f < LAND + 4 ? (
        <div style={{position: 'absolute', left: dx + 118, top: dy - 44, height: 44, minWidth: 44, padding: '0 12px', boxSizing: 'border-box', borderRadius: 22, background: '#335FFF', color: '#fff', fontFamily: SANS, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 40, boxShadow: '0 0 20px rgba(51,95,255,0.9)', transform: `scale(${spring(f, DRAG0 + 2, 10) * (1 - ci(f, [LAND, LAND + 4], [0, 1]))})`}}>5</div>
      ) : null}
    </>
  );
};

/* ───────── chat: the sent message (top right) and Builblox answering ───────── */
const Bubble: React.FC<{f: number}> = ({f}) => {
  const a = T.send + 12;
  if (f < a || f > T.click + 10) return null;
  const p = ci(f, [a, a + 10], [0, 1], EXPO);
  const out = ci(f, [T.click + 2, T.click + 10], [0, 1]);
  return (
    <div style={{position: 'absolute', right: 110, top: 54, maxWidth: 640, padding: '18px 24px', borderRadius: '26px 26px 6px 26px', background: 'rgba(51,95,255,0.16)', border: '1px solid rgba(124,157,255,0.4)', fontFamily: SANS, fontSize: 25, lineHeight: 1.32, color: '#E8EEFF', opacity: p * (1 - out), transform: `translateY(${(1 - p) * 30}px)`}}>
      {W1.map((w) => w[0]).join(' ')} {W2.map((w) => w[0]).join(' ')}
      <div style={{display: 'flex', gap: 8, marginTop: 12}}>
        {[1, 2, 3, 4, 5].map((n) => <Img key={n} src={ref(n)} style={{width: 54, height: 54, borderRadius: 10, objectFit: 'cover', objectPosition: '50% 20%', border: '1px solid rgba(255,255,255,0.18)'}} />)}
      </div>
    </div>
  );
};
const STARTS = [T.r1, T.r2, T.ready];
const Reply: React.FC<{f: number}> = ({f}) => {
  if (f < T.send + 16 || f > T.play + 2) return null;
  const thinking = f < T.r1;
  let cur = 0;
  STARTS.forEach((at, i) => { if (f >= at) cur = i; });
  const at = STARTS[cur];
  const words = WA[cur];
  const talking = !thinking && f >= words[0][1] && f < words[words.length - 1][1] + 14;
  const p = thinking ? ci(f, [T.send + 16, T.send + 24], [0, 1]) : ci(f, [at, at + 6], [0, 1], EXPO);
  const out = ci(f, [T.play - 3, T.play + 2], [0, 1]);
  const done = cur === 2;
  return (
    <div style={{position: 'absolute', left: done ? 0 : 150, right: done ? 0 : undefined, justifyContent: done ? 'center' : undefined, top: done ? 400 : 196, display: 'flex', alignItems: 'center', gap: 20, fontFamily: SANS, fontSize: done ? 60 : 46, fontWeight: 500, letterSpacing: '-0.03em', color: '#F8FAFC', opacity: p * (1 - out), transform: `translateY(${thinking ? 0 : (1 - p) * 24}px)`}}>
      <Cube size={done ? 70 : 58} style={{transform: `rotate(${thinking ? f * 9 : 0}deg) scale(${1 + (talking ? 0.1 : 0.04) * Math.sin(f / 2.5)})`, filter: 'drop-shadow(0 0 16px rgba(51,95,255,0.9))'}} />
      {thinking ? <span style={{color: '#94A3B8'}}>{X('Thinking', 'Réflexion')}{'.'.repeat(1 + (Math.floor((f - T.send) / 6) % 3))}</span> : (
        <>
          <span><Words items={words} f={f} done={!talking} /></span>
          <div style={{display: 'flex', alignItems: 'center', gap: 4, height: 44, opacity: talking ? 1 : 0.25}}>
            {Array.from({length: 6}, (_, i) => <div key={i} style={{width: 5, borderRadius: 3, background: '#7C9DFF', height: 6 + 34 * (talking ? random(`aw${i}-${Math.floor(f / 2)}`) : 0.05)}} />)}
          </div>
        </>
      )}
    </div>
  );
};

/* panel 1: the references laid out and scanned */
const LABELS = X(['Mask', 'Jason', 'Kagune', 'Kaneki', 'Rize'], ['Masque', 'Jason', 'Kagune', 'Kaneki', 'Rize']);
const Refs: React.FC<{f: number}> = ({f}) => {
  const a = T.r1 + 4, b = T.r2 - 4;
  if (f < a || f > b + 8) return null;
  const out = ci(f, [b, b + 8], [0, 1], IN);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', gap: 34, opacity: 1 - out, transform: `translateY(${-out * 80}px)`}}>
      {[1, 2, 3, 4, 5].map((n, i) => {
        const at = a + i * 3;
        const p = spring(f, at, 14);
        const scanAt = a + 14 + i * 7;
        const scan = ci(f, [scanAt, scanAt + 12], [0, 1]);
        const done = f >= scanAt + 12;
        return (
          <div key={n} style={{width: 276, transform: `translateY(${(1 - p) * 300 + Math.sin(f / 16 + i) * 6}px) rotate(${(i - 2) * 2.2}deg) scale(${0.7 + 0.3 * p})`, opacity: Math.min(1, p * 2)}}>
            <div style={{position: 'relative', width: 276, height: 340, borderRadius: 24, overflow: 'hidden', border: `2px solid ${done ? 'rgba(124,157,255,0.9)' : 'rgba(255,255,255,0.16)'}`, boxShadow: done ? '0 0 46px rgba(51,95,255,0.75), 0 30px 60px -26px #000' : '0 30px 60px -26px #000', background: '#fff'}}>
              <Img src={ref(n)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%'}} />
              {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: `${scan * 100}%`, height: 5, background: '#8FB0FF', boxShadow: '0 0 26px 8px rgba(51,95,255,0.95)'}} /> : null}
              {scan > 0 && scan < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${scan * 100}%`, background: 'linear-gradient(180deg, rgba(51,95,255,0.05), rgba(51,95,255,0.35))'}} /> : null}
            </div>
            {done ? (
              <div style={{margin: '16px auto 0', width: 'max-content', height: 46, padding: '0 18px', borderRadius: 23, background: 'rgba(43,213,118,0.14)', border: '1.5px solid rgba(43,213,118,0.7)', color: C.green, fontFamily: SANS, fontSize: 24, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, transform: `scale(${spring(f, scanAt + 12, 10)})`}}>
                <Ico name="check" size={24} color={C.green} stroke={3} />{LABELS[i]}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

/* panel 2: the code being written, and what it covers */
const CODE = [
  X('-- Tokyo Ghoul · written by Builblox AI', '-- Tokyo Ghoul · écrit par Builblox AI'),
  'local Kagune = require(ReplicatedStorage.Kagune)',
  'local player = game.Players.LocalPlayer',
  '',
  'Kagune.new(player, {type = "Rinkaku", tails = 4})',
  'Map.load("Tokyo_20thWard", {time = "Night"})',
  'Boss.spawn("Jason", {hp = 5000, arena = "Checkered"})',
  'Cutscene.play("FlowerField")',
  'Combat.enable({dash = true, combo = 4})',
];
const CHECKS = X(['Map · Tokyo streets', 'Kagune combat', 'Boss fight · Jason', 'Flower field scene'], ['Map · rues de Tokyo', 'Combat au kagune', 'Boss · Jason', 'Scène du champ de fleurs']);
const Code: React.FC<{f: number}> = ({f}) => {
  const a = T.r2 + 4, b = T.r3 - 4;
  if (f < a || f > b + 8) return null;
  const p = spring(f, a, 16);
  const out = ci(f, [b, b + 8], [0, 1], IN);
  let budget = Math.max(0, (f - a - 4) * 7.5);
  return (
    <div style={{position: 'absolute', left: 150, top: 320, width: 1620, display: 'flex', gap: 40, opacity: Math.min(1, p * 2) * (1 - out), transform: `translateY(${(1 - p) * 120 - out * 80}px)`}}>
      <div style={{flex: 1, height: 560, borderRadius: 26, background: 'rgba(8,10,16,0.92)', border: '1.5px solid rgba(124,157,255,0.4)', boxShadow: '0 0 60px rgba(51,95,255,0.35), 0 40px 80px -40px #000', overflow: 'hidden'}}>
        <div style={{height: 54, borderBottom: '1px solid #1C2030', display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px', fontFamily: SANS, fontSize: 21, color: '#94A3B8'}}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} style={{width: 13, height: 13, borderRadius: '50%', background: c}} />)}
          <span style={{marginLeft: 14}}>TokyoGhoul / GameScript.luau</span>
        </div>
        <div style={{padding: '22px 28px', fontFamily: MONO, fontSize: 27, lineHeight: '50px', whiteSpace: 'pre'}}>
          {CODE.map((l, i) => {
            const shown = l.slice(0, Math.floor(Math.min(l.length, budget)));
            budget -= l.length + 4;
            if (budget + l.length + 4 <= 0) return null;
            const parts = shown.split('"');
            return (
              <div key={i} style={{height: 50, color: l.startsWith('--') ? '#64748B' : '#E2E8F0'}}>
                <span style={{color: '#3B4458', marginRight: 22}}>{String(i + 1).padStart(2, ' ')}</span>
                {l.startsWith('--') ? shown : parts.map((s, k) => <span key={k} style={{color: k % 2 ? '#7EE0A1' : undefined}}>{k % 2 ? `"${s}${k < parts.length - 1 ? '"' : ''}` : s.split(/\b(local|require|true)\b/).map((t, m) => <span key={m} style={{color: m % 2 ? '#8FB0FF' : undefined}}>{t}</span>)}</span>)}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{width: 470, display: 'flex', flexDirection: 'column', gap: 18, paddingTop: 30}}>
        {CHECKS.map((c, i) => {
          const at = a + 14 + i * 10;
          if (f < at) return null;
          const q = spring(f, at, 12);
          const ok = f >= at + 8;
          return (
            <div key={c} style={{height: 84, borderRadius: 22, padding: '0 24px', background: 'rgba(13,15,21,0.9)', border: `1.5px solid ${ok ? 'rgba(43,213,118,0.6)' : '#222733'}`, display: 'flex', alignItems: 'center', gap: 16, fontFamily: SANS, fontSize: 28, fontWeight: 500, color: '#F8FAFC', transform: `translateX(${(1 - q) * 120}px)`, opacity: Math.min(1, q * 2)}}>
              <div style={{width: 40, height: 40, borderRadius: '50%', background: ok ? C.green : 'transparent', border: ok ? 'none' : '3px solid #335FFF', borderTopColor: ok ? undefined : 'transparent', transform: ok ? `scale(${spring(f, at + 8, 8)})` : `rotate(${f * 24}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                {ok ? <Ico name="check" size={26} color="#04130A" stroke={3.4} /> : null}
              </div>
              {c}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* panel 3: the game assembles block by block inside Roblox Studio */
const STAGES = [1, 5, 14, 26];
const GX = 16, GY = 9;
const Build: React.FC<{f: number}> = ({f}) => {
  const a = T.r3 + 4, b = T.ready - 6;
  if (f < a || f > T.ready + 10) return null;
  const p = spring(f, a, 16);
  const out = ci(f, [b, b + 10], [0, 1], IN);
  const span = (b - a - 10) / STAGES.length;
  const prog = ci(f, [a + 8, b - 4], [0, 1]);
  const W = 1180, H = W * 0.5625;
  return (
    <div style={{position: 'absolute', left: (1920 - W - 32) / 2, top: 300, width: W + 32, borderRadius: 28, background: 'rgba(8,10,16,0.94)', border: '1.5px solid rgba(124,157,255,0.55)', boxShadow: `0 0 ${70 + 30 * Math.sin(f / 5)}px rgba(51,95,255,0.5), 0 50px 100px -40px #000`, padding: '0 16px 16px', boxSizing: 'border-box', opacity: Math.min(1, p * 2) * (1 - out), transform: `translateY(${(1 - p) * 160}px) scale(${(0.9 + 0.1 * p) * (1 + out * 0.08)})`, transformOrigin: '50% 40%'}}>
      <div style={{height: 60, display: 'flex', alignItems: 'center', gap: 14, fontFamily: SANS, fontSize: 23, color: '#CBD5E1', padding: '0 8px'}}>
        <RobloxMark size={26} color="#fff" /><span style={{color: '#fff', fontWeight: 600}}>Roblox Studio</span><span style={{color: '#64748B'}}>—</span>Tokyo Ghoul
        <div style={{flex: 1}} />
        <span style={{width: 10, height: 10, borderRadius: '50%', background: C.green, boxShadow: `0 0 12px ${C.green}`}} />{X('Builblox AI is building', 'Builblox AI construit')}
      </div>
      <div style={{position: 'relative', width: W, height: H, borderRadius: 16, overflow: 'hidden', background: '#05070C'}}>
        <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(124,157,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(124,157,255,0.12) 1px, transparent 1px)', backgroundSize: `${W / GX}px ${H / GY}px`}} />
        {STAGES.map((s, si) => {
          const s0 = a + 8 + si * span;
          if (f < s0) return null;
          if (si < STAGES.length - 1 && f > s0 + span * 2) return null;
          return Array.from({length: GX * GY}, (_, i) => {
            const at = s0 + random(`t${si}-${i}`) * (span - 8);
            if (f < at) return null;
            const q = ci(f, [at, at + 5], [0, 1], EXPO);
            const cx = i % GX, cy = Math.floor(i / GX);
            return <div key={`${si}-${i}`} style={{position: 'absolute', left: (cx * W) / GX, top: (cy * H) / GY, width: W / GX + 0.6, height: H / GY + 0.6, backgroundImage: `url(${still(s)})`, backgroundSize: `${W}px ${H}px`, backgroundPosition: `${-(cx * W) / GX}px ${-(cy * H) / GY}px`, transform: `translateY(${(1 - q) * -40}px) scale(${0.3 + 0.7 * q})`, opacity: q, boxShadow: q < 1 ? '0 0 18px rgba(124,157,255,0.9)' : undefined}} />;
          });
        })}
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '14px 8px 0', fontFamily: SANS, fontSize: 23, color: '#CBD5E1'}}>
        <div style={{flex: 1, height: 10, borderRadius: 5, background: '#151821', overflow: 'hidden'}}><div style={{width: `${prog * 100}%`, height: '100%', background: 'linear-gradient(90deg,#335FFF,#7CC4FF)', boxShadow: '0 0 16px rgba(51,95,255,0.9)'}} /></div>
        <span style={{fontVariantNumeric: 'tabular-nums', color: '#fff', fontWeight: 600, width: 190, textAlign: 'right'}}>{Math.round(prog * 6214).toLocaleString('en-US').replace(',', ' ')} {X('parts', 'pièces')}</span>
      </div>
    </div>
  );
};

/* her spoken answers while the chat is open: a small listening pill */
const Pill: React.FC<{f: number; a: number; b: number; items: [string, number][]; top: number}> = ({f, a, b, items, top}) => {
  if (f < a - 2 || f > b + 14) return null;
  const out = ci(f, [b + 8, b + 14], [0, 1]);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: 1 - out}}>
      <div style={{height: 96, padding: '0 40px 0 28px', borderRadius: 28, background: '#0A0A0A', border: '2.5px solid rgba(255,59,78,0.65)', display: 'flex', alignItems: 'center', gap: 18, fontFamily: SANS, fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', color: '#fff', transform: `scale(${spring(f, a - 2, 12)})`, boxShadow: '0 0 50px rgba(255,59,78,0.35), 0 30px 60px -30px #000'}}>
        <div style={{width: 52, height: 52, borderRadius: 26, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${14 + 14 * Math.sin(f / 3)}px ${RED}`}}>{Mic(26, '#fff')}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 4, height: 44}}>
          {Array.from({length: 7}, (_, i) => <div key={i} style={{width: 5, borderRadius: 3, background: RED, height: 8 + 34 * (f < b ? random(`rw${i}-${Math.floor(f / 2)}`) : 0.1)}} />)}
        </div>
        <span><Words items={items} f={f} done={f >= b} /></span>
      </div>
    </div>
  );
};

/* ───────── "Your game is ready": the button, her reaction, the click ───────── */
const BTN = {x: 960, y: 600, w: 560, h: 124};
const Ready: React.FC<{f: number}> = ({f}) => {
  if (f < T.ready || f > T.play + 2) return null;
  const btn = spring(f, T.ready + 14, 16);
  const press = ci(f, [T.click - 1, T.click + 1, T.click + 5], [0, 1, 0.4]);
  return (
    <AbsoluteFill style={{opacity: 1 - ci(f, [T.play - 2, T.play + 2], [0, 1])}}>
      <div style={{position: 'absolute', left: BTN.x - BTN.w / 2, top: BTN.y - BTN.h / 2, width: BTN.w, height: BTN.h, borderRadius: 40, background: 'linear-gradient(180deg,#5B82FF,#2B55F5)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, fontFamily: SANS, fontSize: 50, fontWeight: 600, letterSpacing: '-0.03em', color: '#fff', transform: `scale(${btn * (1 - 0.08 * press)})`, boxShadow: `0 0 ${70 + 24 * Math.sin(f / 5)}px rgba(51,95,255,0.95), inset 0 2px 0 rgba(255,255,255,0.4)`}}>
        <Beam f={f} r={40} w={3} speed={9} />
        <Ico name="play" size={46} color="#fff" />{X('Test your game', 'Teste ton jeu')}
      </div>
    </AbsoluteFill>
  );
};

/* ───────── the finished game, tested: the trailer plays with its own music ───────── */
const Play: React.FC<{f: number}> = ({f}) => {
  if (f < T.play - 1) return null;
  const p = ci(f, [T.play - 1, T.play + 15], [0, 1], EXPO);
  const e = ci(f, [T.end, T.end + 22], [0, 1], INOUT);
  const FW = 1920, FH = 1080;
  const w = BTN.w + (FW - BTN.w) * p, h = BTN.h + (FH - BTN.h) * p;
  const cx = 960, cy = BTN.y + (540 - BTN.y) * p + (318 - 540) * e;
  const s = 1 - 0.5 * e;
  const ok = f >= T.play + 170;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: 40 * (1 - p) + 44 * e, overflow: 'hidden', transform: `scale(${s})`, boxSizing: 'border-box', border: `${p < 1 || e > 0 ? 2 : 0}px solid rgba(124,157,255,0.75)`, boxShadow: `0 0 ${80 + 30 * Math.sin(f / 7)}px rgba(51,95,255,0.6), 0 60px 120px -50px #000`, background: '#335FFF'}}>
        <Sequence from={T.play} layout="none">
          <OffthreadVideo src={staticFile('clips/tg.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover', opacity: ci(f, [T.play, T.play + 6], [0, 1])}} />
        </Sequence>
        <AbsoluteFill style={{background: `rgba(160,190,255,${ci(f, [T.play - 1, T.play + 3, T.play + 14], [0.9, 0.7, 0])})`}} />
        {/* chips */}
        <div style={{position: 'absolute', left: 28, top: 26, height: 62, padding: '0 22px 0 14px', borderRadius: 31, background: 'rgba(6,8,14,0.78)', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', gap: 12, fontFamily: SANS, fontSize: 26, fontWeight: 500, color: '#fff', opacity: ci(f, [T.play + 16, T.play + 24], [0, 1]) * (1 - e)}}>
          <Cube size={36} />{X('Built by Builblox AI', 'Créé par Builblox AI')}
        </div>
        <div style={{position: 'absolute', right: 28, top: 26, height: 62, padding: '0 24px', borderRadius: 31, background: ok ? 'rgba(10,40,22,0.85)' : 'rgba(6,8,14,0.78)', border: `1.5px solid ${ok ? 'rgba(43,213,118,0.8)' : 'rgba(255,255,255,0.18)'}`, display: 'flex', alignItems: 'center', gap: 12, fontFamily: SANS, fontSize: 26, fontWeight: 600, color: ok ? C.green : '#fff', opacity: ci(f, [T.play + 20, T.play + 28], [0, 1]) * (1 - e), transform: `scale(${ok ? 0.8 + 0.2 * spring(f, T.play + 170, 12) : 1})`, transformOrigin: '100% 50%'}}>
          {ok ? <Ico name="check" size={30} color={C.green} stroke={3.2} /> : <span style={{width: 14, height: 14, borderRadius: '50%', background: RED, opacity: 0.5 + 0.5 * Math.sin(f / 3)}} />}
          {ok ? X('Tested · it works', 'Testé · ça marche') : X('Testing the game…', 'Test du jeu…')}
        </div>
      </div>
      {/* end card */}
      {e > 0 ? (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', opacity: ci(f, [T.end + 12, T.end + 22], [0, 1]), transform: `translateY(${(1 - ci(f, [T.end + 10, T.end + 24], [0, 1], EXPO)) * 50}px)`}}>
            <Img src={staticFile('builblox-logo-dark.png')} style={{height: 92}} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 772, display: 'flex', justifyContent: 'center'}}>
            <Line text={X('Say it. *We build the whole game.*', 'Dis-le. *On construit tout le jeu.*')} f={f - T.end - 20} size={76} stagger={3} regular={500} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 916, display: 'flex', justifyContent: 'center'}}>
            <div style={{position: 'relative', height: 86, padding: '0 46px', borderRadius: 43, background: 'linear-gradient(180deg,#5B82FF,#2B55F5)', color: '#fff', fontFamily: SANS, fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', transform: `scale(${spring(f, T.end + 40, 14)})`, boxShadow: `0 0 ${50 + 20 * Math.sin(f / 6)}px rgba(51,95,255,0.9), inset 0 2px 0 rgba(255,255,255,0.4)`}}>
              <Beam f={f} r={43} w={2.5} speed={8} />builblox.com
            </div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

export const HeyBuilblox: React.FC = () => {
  const f = useCurrentFrame();
  const g0 = boxGeo(0), g1 = boxGeo(1);
  // clouds: breathe with the mic, flare on send, glow while building, dim behind the gameplay
  const k = Math.min(1.25, 0.5 + 0.25 * ci(f, [T.mic, T.mic + 8], [0, 1]) + 0.6 * ci(f, [T.send, T.send + 5, T.send + 30], [0, 1, 0]) + 0.3 * ci(f, [T.r3, T.r3 + 20, T.ready], [0, 1, 0.6]) + 0.5 * ci(f, [T.click, T.click + 5, T.play + 30], [0, 1, 0]) - 0.15 * ci(f, [T.play + 20, T.play + 50], [0, 1]) + 0.4 * ci(f, [T.end, T.end + 20], [0, 1]));
  // camera on the prompt: push in on the mic for the click, pull back for the references
  const KF = [4, T.mic - 3, T.l1, T.l1 + 14, T.l2 - 10, T.l2 + 2];
  const sc = ci(f, KF, [1, 1.3, 1.34, 1.42, 1.46, 1], INOUT);
  const ox = ci(f, KF, [960, g0.micX - 260, g0.micX - 260, 960, 960, 960], INOUT);
  const oy = ci(f, KF, [540, g0.rowY - 60, g0.rowY - 60, 560, 560, 540], INOUT);
  const hook = ci(f, [T.l1 + 34, T.l1 + 46], [0, 1], IN);
  const boxOn = f < T.send + 22;
  return (
    <AbsoluteFill style={{background: '#020308'}}>
      <Backdrop f={f} k={k} />
      {boxOn ? (
        <AbsoluteFill style={{transform: `translate(${960 - ox}px, ${540 - oy}px) scale(${sc})`, transformOrigin: `${ox}px ${oy}px`}}>
          <PromptBox f={f} />
          <Drops f={f} />
          <Mouse f={f} size={56} ring={130} path={[[1, 1500, 860], [T.mic - 4, g0.micX + 6, g0.rowY + 8], [T.mic + 12, g0.micX + 6, g0.rowY + 8]]} clicks={[T.mic]} b={T.l1 + 6} />
          {f >= DRAG0 && f < LAND + 6 ? <Mouse f={f} size={56} ring={130} path={[[f - 1, dragAt(f)[0], dragAt(f)[1]], [f, dragAt(f)[0], dragAt(f)[1]]]} clicks={[LAND]} a={DRAG0} b={LAND + 10} /> : null}
          <Mouse f={f} size={56} ring={130} path={[[LAND + 6, 960, g1.top + 120], [T.send - 5, g1.sendX + 6, g1.rowY + 8], [T.send + 8, g1.sendX + 6, g1.rowY + 8]]} clicks={[T.send]} />
        </AbsoluteFill>
      ) : null}
      {hook < 1 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center', opacity: 1 - hook, transform: `translateY(${-hook * 80}px) scale(${1 + f * 0.0006})`}}>
          <Line text={X('This AI builds *Tokyo Ghoul* in Roblox.', 'Cette IA crée *Tokyo Ghoul* en entier sur Roblox.')} f={f - 1} size={X(96, 82)} stagger={2} regular={500} accent={RED} />
        </div>
      ) : null}
      <Bubble f={f} />
      <Reply f={f} />
      <Refs f={f} />
      <Code f={f} />
      <Build f={f} />
      <Pill f={f} a={T.l3} b={T.l3End} items={W3} top={850} />
      <Ready f={f} />
      <Pill f={f} a={T.l4} b={T.l4End} items={W4} top={790} />
      <Mouse f={f} size={64} ring={200} path={[[T.ready + 16, 1400, 980], [T.click - 4, BTN.x + 60, BTN.y + 16], [T.click + 4, BTN.x + 60, BTN.y + 16]]} clicks={[T.click]} b={T.play + 4} />
      <Play f={f} />
      <Audio src={staticFile(X('soundtrack.wav', 'soundtrack-fr.wav'))} />
    </AbsoluteFill>
  );
};
