import React from 'react';
import {Img, random, staticFile} from 'remotion';
import {C, EXPO, Icon, MONO, SANS, ci} from './lib';
import {GlowBorder} from './fx';

export const shadow = '0 30px 80px rgba(47,85,255,0.16), 0 6px 20px rgba(16,18,23,0.06)';

/* ---------- Prompt box (rebuilt from the site's prompt frame, light theme) ---------- */
export const PromptBox: React.FC<{
  w?: number;
  h?: number;
  text: string;
  chars: number; // how many characters are typed
  caret?: boolean;
  placeholder?: string;
  sendPress?: number;
  sendActive?: boolean;
  micPulse?: number; // 0..1
  wave?: number; // frame for waveform, <0 hidden
  chip?: string;
  glow?: number;
  fontSize?: number;
}> = ({w = 1180, h = 300, text, chars, caret = true, placeholder = 'Describe your game…', sendPress = 0, sendActive = true, micPulse = 0, wave = -1, chip, glow = 1, fontSize = 46}) => {
  const typed = text.slice(0, Math.max(0, Math.floor(chars)));
  return (
    <GlowBorder radius={44} width={4} strength={glow}>
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 44,
        background: 'linear-gradient(180deg, #FFFFFF, #F8FAFF)',
        boxShadow: `0 60px 140px rgba(47,85,255,${0.28 * glow}), 0 12px 30px rgba(16,18,40,0.10), inset 0 2px 0 #fff`,
        position: 'relative',
        fontFamily: SANS,
      }}
    >
      {chip ? (
        <div style={{position: 'absolute', left: 40, top: 30, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 18px', borderRadius: 999, border: `2px solid ${C.blue}`, color: C.blue, fontSize: 26, fontWeight: 600, background: 'rgba(47,85,255,0.06)'}}>
          <Icon name="pencil" size={24} color={C.blue} />
          {chip}
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 44, right: 44, top: chip ? 96 : 40, fontSize, fontWeight: 500, color: typed ? C.ink : C.soft, letterSpacing: '-0.02em', lineHeight: 1.25}}>
        {typed || (wave >= 0 ? '' : placeholder)}
        {caret && wave < 0 ? <span style={{display: 'inline-block', width: 4, height: fontSize * 1.05, background: C.blue, marginLeft: 4, transform: 'translateY(8px)', borderRadius: 2}} /> : null}
        {wave >= 0 ? (
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 7, height: fontSize * 1.2}}>
            {new Array(34).fill(0).map((_, i) => {
              const on = ci(wave, [i * 0.6, i * 0.6 + 4], [0, 1]);
              const hgt = 8 + on * (10 + 46 * Math.abs(Math.sin(i * 0.9 + wave * 0.45)) * (0.5 + random(`w${i}`) * 0.5));
              return <span key={i} style={{width: 7, height: hgt, borderRadius: 4, background: C.blue, opacity: 0.35 + on * 0.65}} />;
            })}
          </span>
        ) : null}
      </div>
      <div style={{position: 'absolute', left: 36, right: 36, bottom: 30, display: 'flex', alignItems: 'center', gap: 22}}>
        <Icon name="clip" size={36} color={C.grey} />
        <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', borderRadius: 999, background: '#EEF2FF', border: '2px solid #DCE4FF', fontSize: 28, fontWeight: 600, color: C.ink}}>
          <Img src={staticFile('builblox-icon.png')} style={{width: 26, height: 26, objectFit: 'contain'}} />
          Builblox AI
          <Icon name="chevron" size={24} color={C.grey} />
        </div>
        <div style={{flex: 1}} />
        <div style={{width: 72, height: 72, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: micPulse > 0 ? `rgba(47,85,255,${0.1 + micPulse * 0.14})` : C.bg, boxShadow: micPulse > 0 ? `0 0 0 ${micPulse * 16}px rgba(47,85,255,${0.16 * (1 - micPulse * 0.5)})` : undefined}}>
          <Icon name="mic" size={34} color={micPulse > 0 ? C.blue : C.grey} />
        </div>
        <div style={{width: 80, height: 80, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: sendActive ? 'linear-gradient(135deg, #4F7BFF, #2F55FF 55%, #1B34C9)' : C.blueSoft, transform: `scale(${1 - sendPress * 0.22})`, boxShadow: '0 10px 26px rgba(47,85,255,0.4)'}}>
          <Icon name="send" size={36} color="#fff" stroke={2.2} />
        </div>
      </div>
    </div>
    </GlowBorder>
  );
};

/* ---------- App window (studio) ---------- */
export const Window: React.FC<{w: number; h: number; children: React.ReactNode; radius?: number; bar?: boolean; tab?: 'Scene' | 'Code'; pencil?: number}> = ({w, h, children, radius = 30, bar = true, tab = 'Scene', pencil = 0}) => (
  <div style={{width: w, height: h, borderRadius: radius, background: C.white, boxShadow: shadow, overflow: 'hidden', border: `2px solid ${C.line}`, position: 'relative', fontFamily: SANS}}>
    {bar ? (
      <div style={{height: 70, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', borderBottom: `2px solid ${C.line}`, background: C.white}}>
        <div style={{display: 'flex', background: C.bg, borderRadius: 14, padding: 5, fontSize: 24, fontWeight: 600}}>
          {(['Scene', 'Code'] as const).map((t) => (
            <div key={t} style={{padding: '8px 20px', borderRadius: 10, background: t === tab ? C.white : 'transparent', color: t === tab ? C.ink : C.grey, boxShadow: t === tab ? '0 2px 6px rgba(0,0,0,0.08)' : undefined}}>
              {t}
            </div>
          ))}
        </div>
        <div style={{flex: 1}} />
        <div style={{width: 50, height: 50, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: pencil > 0 ? C.blue : 'transparent', boxShadow: pencil > 0 ? `0 0 0 ${pencil * 8}px rgba(47,85,255,0.18)` : undefined}}>
          <Icon name="pencil" size={28} color={pencil > 0 ? '#fff' : C.ink} />
        </div>
        <Icon name="play" size={26} color={C.ink} />
        <div style={{display: 'flex', alignItems: 'center', gap: 10, background: C.blue, color: '#fff', fontSize: 22, fontWeight: 700, padding: '12px 20px', borderRadius: 14}}>
          <Icon name="download" size={24} color="#fff" />
          Download .rbxlx
        </div>
      </div>
    ) : null}
    <div style={{position: 'absolute', left: 0, right: 0, top: bar ? 72 : 0, bottom: 0}}>{children}</div>
  </div>
);

export const Shot: React.FC<{src: string; style?: React.CSSProperties}> = ({src, style}) => (
  <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style}} />
);

/* ---------- Step row ---------- */
export const StepRow: React.FC<{label: string; state: 'todo' | 'doing' | 'done'; p: number; w?: number; spin?: number}> = ({label, state, p, w = 620, spin = 0}) => (
  <div
    style={{
      width: w,
      height: 76,
      borderRadius: 20,
      background: state === 'doing' ? 'rgba(47,85,255,0.07)' : C.bg,
      border: `2px solid ${state === 'doing' ? C.blue : 'transparent'}`,
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      padding: '0 22px',
      fontFamily: SANS,
      fontSize: 30,
      fontWeight: 600,
      color: state === 'todo' ? C.grey : C.ink,
      opacity: p,
      transform: `translateY(${(1 - p) * 30}px)`,
      boxSizing: 'border-box',
    }}
  >
    <div
      style={{
        width: 38,
        height: 38,
        borderRadius: 999,
        background: state === 'done' ? C.green : 'transparent',
        border: state === 'done' ? 'none' : `3px ${state === 'doing' ? 'dashed' : 'solid'} ${state === 'doing' ? C.blue : C.soft}`,
        transform: state === 'doing' ? `rotate(${spin * 9}deg)` : undefined,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
      }}
    >
      {state === 'done' ? <Icon name="check" size={24} color="#fff" stroke={3} /> : null}
    </div>
    {label}
  </div>
);

/* ---------- Feature card visuals ---------- */
const CubeViz: React.FC<{f: number}> = ({f}) => {
  const a = f * 0.07 + 0.6;
  const solid = (cx: number, cy: number, sz: number, rot: number, hue: [string, string, string], key: string) => {
    const pts = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z])));
    const tr = pts.map(([x, y, z]) => {
      const X = x * Math.cos(rot) + z * Math.sin(rot);
      const Z = -x * Math.sin(rot) + z * Math.cos(rot);
      return [cx + X * sz, cy + (y * Math.cos(0.55) - Z * Math.sin(0.55)) * sz, y * Math.sin(0.55) + Z * Math.cos(0.55)];
    });
    const faces: [number[], number][] = [[[0, 1, 3, 2], 2], [[4, 5, 7, 6], 2], [[0, 1, 5, 4], 0], [[2, 3, 7, 6], 1], [[0, 2, 6, 4], 2], [[1, 3, 7, 5], 2]];
    return faces
      .map(([idx, c], k) => ({idx, c: k === 2 ? 0 : k < 2 ? 1 : 2, z: idx.reduce((m, i) => m + tr[i][2], 0)}))
      .sort((p, q) => p.z - q.z)
      .slice(3)
      .map((fc, k) => <polygon key={key + k} points={fc.idx.map((i) => `${tr[i][0]},${tr[i][1]}`).join(' ')} fill={hue[fc.c]} stroke={hue[fc.c]} strokeWidth={2} strokeLinejoin="round" />);
  };
  const bob = Math.sin(f * 0.18) * 8;
  return (
    <svg width={600} height={340}>
      <ellipse cx={300} cy={300} rx={170} ry={22} fill="rgba(47,85,255,0.16)" />
      <ellipse cx={110} cy={290} rx={62} ry={10} fill="rgba(47,85,255,0.12)" />
      <ellipse cx={495} cy={292} rx={56} ry={9} fill="rgba(47,85,255,0.12)" />
      {solid(110, 210 - bob * 0.6, 44, -a * 0.8, ['#FFD36B', '#FFB020', '#E08A00'], 'a')}
      {solid(495, 215 + bob * 0.5, 40, a * 1.2, ['#FF9CC0', '#FF4D8D', '#D22B6B'], 'c')}
      {solid(300, 165 + bob, 92, a, ['#8FB0FF', '#2F55FF', '#1B34C9'], 'b')}
    </svg>
  );
};
const WaveViz: React.FC<{f: number}> = ({f}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 340}}>
    {new Array(26).fill(0).map((_, i) => (
      <div key={i} style={{width: 12, borderRadius: 6, background: C.blue, height: 30 + 230 * Math.abs(Math.sin(i * 0.55 + f * 0.5)) * (0.35 + 0.65 * Math.abs(Math.sin(i * 0.23 + 1)))}} />
    ))}
  </div>
);
const AnimViz: React.FC<{f: number}> = ({f}) => {
  const t = (f % 16) / 16;
  const y = 4 * t * (1 - t);
  const sq = y < 0.12 ? 1 - (0.12 - y) * 3 : 1;
  return (
    <div style={{width: 600, height: 340, position: 'relative'}}>
      <div style={{position: 'absolute', left: 60 + ((f * 9) % 420), top: 190 - y * 150, width: 80, height: 80 * sq, borderRadius: 999, background: C.blue, transform: `scaleX(${2 - sq})`}} />
      <div style={{position: 'absolute', left: 40, right: 40, top: 286, height: 6, borderRadius: 3, background: C.line}} />
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{position: 'absolute', left: 60 + i * 115, top: 276, width: 26, height: 26, background: C.ink, transform: 'rotate(45deg)', borderRadius: 4}} />
      ))}
      <div style={{position: 'absolute', left: 60 + ((f * 9) % 460), top: 262, width: 6, height: 54, background: C.red, borderRadius: 3}} />
    </div>
  );
};
const VfxViz: React.FC<{f: number}> = ({f}) => (
  <svg width={600} height={340}>
    {new Array(38).fill(0).map((_, i) => {
      const a = random(`va${i}`) * Math.PI * 2;
      const sp = 60 + random(`vs${i}`) * 200;
      const p = ci(f, [0, 16], [0, 1], EXPO);
      const col = [C.blue, '#FFB020', '#FF4D8D', '#22C55E'][i % 4];
      return <circle key={i} cx={300 + Math.cos(a) * sp * p} cy={170 + Math.sin(a) * sp * p * 0.8} r={(5 + random(`vr${i}`) * 12) * (1.15 - p * 0.5)} fill={col} />;
    })}
    <circle cx={300} cy={170} r={ci(f, [0, 12], [10, 120], EXPO)} fill="none" stroke={C.blue} strokeWidth={ci(f, [0, 12], [14, 1])} opacity={ci(f, [0, 14], [1, 0])} />
  </svg>
);
const CodeViz: React.FC<{f: number}> = ({f}) => {
  const lines = ['local Players = game:GetService("Players")', 'local function onTouch(hit)', '  local player = getPlayer(hit)', '  if player then award(player, 10) end', 'end', 'checkpoint.Touched:Connect(onTouch)'];
  const total = Math.floor(f * 9);
  let used = 0;
  return (
    <div style={{width: 600, height: 340, background: C.dark, borderRadius: 22, padding: '26px 30px', boxSizing: 'border-box', fontFamily: MONO, fontSize: 23, lineHeight: 1.9, color: '#D7DCE8'}}>
      {lines.map((l, i) => {
        const n = Math.max(0, Math.min(l.length, total - used));
        used += l.length;
        return (
          <div key={i} style={{whiteSpace: 'pre'}}>
            <span style={{color: '#5B6475'}}>{i + 1} </span>
            <span style={{color: i % 2 ? '#9CC4FF' : '#D7DCE8'}}>{l.slice(0, n)}</span>
          </div>
        );
      })}
    </div>
  );
};
const ShopViz: React.FC<{f: number}> = ({f}) => (
  <div style={{display: 'flex', gap: 22, height: 340, alignItems: 'center'}}>
    {[['#FFB020', '199'], [C.blue, '499'], ['#FF4D8D', '999']].map(([c, price], i) => {
      const p = ci(f, [i * 3, i * 3 + 7], [0, 1], EXPO);
      return (
        <div key={i} style={{width: 180, height: 260, borderRadius: 26, background: C.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: 22, boxSizing: 'border-box', opacity: p, transform: `translateY(${(1 - p) * 40}px)`}}>
          <div style={{width: 110, height: 110, borderRadius: 28, background: c, transform: `rotate(${-8 + i * 8}deg)`}} />
          <div style={{background: C.green, color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 28, padding: '8px 22px', borderRadius: 999}}>R$ {price}</div>
        </div>
      );
    })}
  </div>
);
const BoardViz: React.FC<{f: number}> = ({f}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 16, height: 340, justifyContent: 'center', width: 600}}>
    {[['1', 'NovaKid', 98420, '#FFB020'], ['2', 'PixelFox', 87115, '#B8C0CC'], ['3', 'Blocky_Sam', 79003, '#D08A4E']].map(([r, n, s, c], i) => {
      const p = ci(f, [i * 3, i * 3 + 7], [0, 1], EXPO);
      return (
        <div key={i} style={{height: 84, borderRadius: 22, background: C.bg, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', fontFamily: SANS, fontSize: 32, fontWeight: 700, opacity: p, transform: `translateX(${(1 - p) * -50}px)`}}>
          <div style={{width: 50, height: 50, borderRadius: 999, background: c as string, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{r}</div>
          {n}
          <div style={{flex: 1}} />
          <span style={{fontFamily: MONO, fontWeight: 500}}>{Math.floor((s as number) * ci(f, [0, 14], [0.6, 1], EXPO)).toLocaleString('en-US')}</span>
        </div>
      );
    })}
  </div>
);
export const FEATURES: {label: string; viz: React.FC<{f: number}>}[] = [
  {label: '3D models', viz: CubeViz},
  {label: 'Sounds', viz: WaveViz},
  {label: 'Animations', viz: AnimViz},
  {label: 'VFX', viz: VfxViz},
  {label: 'Scripts', viz: CodeViz},
  {label: 'Shops', viz: ShopViz},
  {label: 'Leaderboards', viz: BoardViz},
];
