import React from 'react';
import {AbsoluteFill, Img, Loop, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {WORDS as WA} from './words_astra_a';
import {WORDS as WB} from './words_astra_b';
import {WORDS as WX, MAP as MX} from './words_astra_x';
import {WORDS as WY, MAP as MY} from './words_astra_y';
import {WORDS as WT} from './words_trio';
import {WORDS as WD} from './words_danger';
import {WORDS as W4_1, MAP as M4_1, GP as G4_1} from './words_c4_1';
import {WORDS as W4_3, MAP as M4_3, GP as G4_3} from './words_c4_3';
import {WORDS as W4_4, MAP as M4_4, GP as G4_4} from './words_c4_4';
import {WORDS as W4_5, MAP as M4_5, GP as G4_5} from './words_c4_5';
import {WORDS as W4_6, MAP as M4_6, GP as G4_6} from './words_c4_6';
import {WORDS as W4_2} from './words_c4_2';
import {BLUE, ci, INK, lines, Logo, Plain, SANS, singles, sp, W} from './Kit';
import {Devices} from './Devices';

/* two face-camera videos, kept plain: b-roll across the top, the speaker just below, captions, no panel, no sounds.
   Silences between words are cut; every time below is a frame of the ORIGINAL take. */
const LINK = 'vm.tiktok.com/ZGd4gQP3g';
type Item = {a: number; b: number; pair?: [string, number, string, number]; clip?: string; rec?: string; img?: string; node?: (f: number) => React.ReactNode; from?: number; rate?: number; fit?: 'contain'; bg?: string; pos?: string; dy?: number; full?: [number, number]; h?: number};
type Cfg = {src: string; len: number; words: W[]; mode: 'word' | 'line'; shift: number; seam: number; subs: [number, number] | null; items: Item[]; own?: Item[]; classic?: boolean; caps?: boolean; over?: (f: number) => React.ReactNode; map?: [number, number][]; nudge?: number};

/* the kept ranges of the take: a gap longer than 7 frames keeps 2 frames on each side */
const segs = (c: Cfg): [number, number][] => {
  const out: [number, number][] = []; let s = Math.max(0, c.words[0][1] - 3);
  c.words.forEach((w, i) => { const n = c.words[i + 1]; if (n && n[1] - w[2] > 7) { out.push([s, w[2] + 2]); s = n[1] - 2; } });
  out.push([s, Math.min(c.len, c.words[c.words.length - 1][2] + 14)]);
  return out;
};
const durOf = (c: Cfg) => segs(c).reduce((n, [s, e]) => n + e - s, 0);
const toNew = (sg: [number, number][], of: number) => { let n = 0; for (const [s, e] of sg) { if (of < s) return n; if (of < e) return n + of - s; n += e - s; } return n; };
/* another take of the same script: its frames are read against the reference take's, word by word */
const lerp = (m: [number, number][], v: number, i: 0 | 1) => { const j = (1 - i) as 0 | 1; if (v <= m[0][i]) return m[0][j] + v - m[0][i]; for (let k = 1; k < m.length; k++) if (v <= m[k][i]) return m[k - 1][j] + (m[k][j] - m[k - 1][j]) * (v - m[k - 1][i]) / Math.max(1, m[k][i] - m[k - 1][i]); return m[m.length - 1][j] + v - m[m.length - 1][i]; };
const toOrig = (sg: [number, number][], f: number) => { let n = 0; for (const [s, e] of sg) { if (f < n + e - s) return s + f - n; n += e - s; } return sg[sg.length - 1][1]; };

/* clip lengths in frames, so a clip is slowed down instead of running past its end */
const LEN: Record<string, number> = {en_astra: 114, en_tweet: 109, en_tennis: 62, en_frames: 72, en_game: 113, en_fish: 82, en_3d: 85, g_city: 88, g_run: 88, rb_a: 148, rb_b: 148, gp_gta: 124, gp_anime: 124, gp_templerun: 124, goblin: 208, ny_c: 514, as_studio: 100, as_lock: 90, sp_city: 180, sp_dive: 150, sp_park: 159, sp_times: 120, sp_bill: 102, sp_sky: 171, as_menu: 100, ln_scan: 129, vd_scan: 70, nm_a: 150, nm_b: 150, nm_c: 150, nm_d: 150, nm_e: 150, rb_c: 150, rb_d: 150, fr_own: 111};
const fitRate = (it: Item, avail: number) => { const base = it.rate ?? 1, L = it.clip ? LEN[it.clip] : undefined; if (!L || avail <= 0) return base; return Math.min(base, Math.max(0.2, (L - (it.from ?? 0) - 3) / avail)); };
const Media: React.FC<{it: Item; W: number; H: number}> = ({it, W, H}) => {
  if (it.pair) {
    const half = (W - 8) / 2;
    const side = (clip: string, from: number, x: number, b: 'claude' | 'chatgpt', name: string) => (
      <div style={{position: 'absolute', left: x, top: 0, width: half, height: H, overflow: 'hidden', background: '#000'}}>
        <OffthreadVideo muted src={staticFile(`clips/${clip}.mp4`)} startFrom={from} style={{width: half, height: H, objectFit: 'cover'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, display: 'flex', justifyContent: 'center'}}><div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '8px 22px 8px 8px', borderRadius: 40, background: 'rgba(0,0,0,0.72)', color: '#fff', fontFamily: SANS, fontSize: 36, fontWeight: 800}}><Logo b={b} size={52} />{name}</div></div>
      </div>
    );
    return <div style={{position: 'absolute', inset: 0, background: '#fff'}}>{side(it.pair[0], it.pair[1], 0, 'claude', 'Claude')}{side(it.pair[2], it.pair[3], half + 8, 'chatgpt', 'ChatGPT')}</div>;
  }
  if (it.img) return <Img src={staticFile(it.img)} style={{width: W, height: H, objectFit: 'cover', objectPosition: it.pos ?? '50% 0%', display: 'block'}} />;
  if (it.rec) { const k = W / 1484; return <div style={{position: 'absolute', left: -58 * k, top: -58 * k - (it.dy ?? 0), width: 1600 * k, height: 1264 * k}}><OffthreadVideo muted src={staticFile(`br/${it.rec}.mp4`)} startFrom={it.from ?? 0} playbackRate={it.rate ?? 1} style={{width: 1600 * k, height: 1264 * k}} /></div>; }
  return <OffthreadVideo muted src={staticFile(`clips/${it.clip}.mp4`)} startFrom={it.from ?? 0} playbackRate={it.rate ?? 1} style={{width: W, height: H, objectFit: it.fit ?? 'cover', objectPosition: it.pos ?? '50% 50%', display: 'block'}} />;
};

const Lite: React.FC<{c: Cfg}> = ({c}) => {
  const f = useCurrentFrame();
  const sg = React.useMemo(() => segs(c), [c]);
  const list = React.useMemo(() => (c.mode === 'word' ? singles(c.words) : lines(c.words, c.caps ? 17 : 30, c.caps ? 3 : 6)), [c]);
  const of = toOrig(sg, f);
  const rf = Math.max(0, c.map ? lerp(c.map, of, 0) : of), inv = (v: number) => (c.map ? Math.round(lerp(c.map, v, 1)) : v);
  const mine = c.own?.find((x) => of >= x.a && of < x.b);
  const it0 = mine ?? c.items.find((x) => rf >= x.a && rf < x.b);
  const it = it0 && it0.clip ? (() => { const x = c.nudge && it0.clip!.startsWith('sp_') ? {...it0, from: (it0.from ?? 0) + c.nudge} : it0; return {...x, rate: fitRate(x, mine ? toNew(sg, it0.b) - toNew(sg, it0.a) : toNew(sg, inv(it0.b)) - toNew(sg, inv(it0.a)))}; })() : it0;
  /* the speaker moves down while something is on top */
  const groups = React.useMemo(() => { const g: [number, number][] = []; c.items.forEach((x) => { const l = g[g.length - 1]; if (l && x.a - l[1] <= 3) l[1] = x.b; else g.push([x.a, x.b]); }); return g.map(([a, b]) => [toNew(sg, c.map ? Math.round(lerp(c.map, a, 1)) : a), toNew(sg, c.map ? Math.round(lerp(c.map, b, 1)) : b)]); }, [c, sg]);
  const split = Math.max(0, ...groups.map(([a, b]) => ci(f, [a - 1, a + 5], [0, 1]) * (b >= durOf(c) - 2 ? 1 : ci(f, [b - 5, b + 1], [1, 0]))));
  let n = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `translateY(${split * c.shift}px)`}}>
        {sg.map(([s, e], i) => { const from = n; n += e - s; return <Sequence key={i} from={from} durationInFrames={e - s} layout="none"><OffthreadVideo src={staticFile(c.src)} startFrom={s} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}} /></Sequence>; })}
      </AbsoluteFill>
      {it && it.full ? (
        <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
          <Sequence from={toNew(sg, mine ? it.a : inv(it.a))} layout="none">
            <OffthreadVideo muted src={staticFile(`clips/${it.clip}.mp4`)} startFrom={it.from ?? 0} playbackRate={it.rate ?? 1} style={{position: 'absolute', left: -60, top: -60, width: 1200, height: 2040, objectFit: 'cover', filter: 'blur(40px) brightness(0.55)'}} />
            <OffthreadVideo muted src={staticFile(`clips/${it.clip}.mp4`)} startFrom={it.from ?? 0} playbackRate={it.rate ?? 1} style={{position: 'absolute', left: 0, top: (1920 - it.full[1] * 1080 / it.full[0]) / 2, width: 1080, height: it.full[1] * 1080 / it.full[0]}} />
          </Sequence>
        </AbsoluteFill>
      ) : it ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: it.h ?? c.seam, overflow: 'hidden', background: it.bg ?? '#000'}}>
          {it.node ? it.node(mine ? of : rf) : <Sequence from={toNew(sg, mine ? it.a : inv(it.a))} layout="none"><Media it={it} W={1080} H={it.h ?? c.seam} /></Sequence>}
        </div>
      ) : null}
      {c.over ? c.over(rf) : null}
      {c.subs && c.classic ? <Classic f={of} y={c.subs[0]} list={list} caps={c.caps} /> : c.subs ? <Plain f={of} y={split > 0.5 ? c.subs[1] : c.subs[0]} list={list} word={c.mode === 'word'} /> : null}
    </AbsoluteFill>
  );
};

/* classic captions: sentence case, white with a black outline, one or two lines */
const Classic: React.FC<{f: number; y: number; list: {w: any[]; a: number; b: number}[]; caps?: boolean}> = ({f, y, list, caps}) => {
  const c = list.find((k) => f >= k.a - 1 && f < k.b);
  if (!c) return null;
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}><div style={{maxWidth: 880, textAlign: 'center', fontFamily: SANS, fontWeight: caps ? 900 : 800, fontSize: caps ? 62 : 54, lineHeight: 1.2, color: '#fff', WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textTransform: caps ? 'uppercase' : 'none'}}>{c.w.map((x) => x[0]).join(' ').replace(/[,.]$/, caps ? '' : '$&').replace(/,$/, '')}</div></div>;
};
const Head: React.FC<{top: number; k: number; ik?: number}> = ({top, k, ik = 1}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: SANS}}>
    <div style={{display: 'flex', gap: 14 * k}}><Logo b="roblox" size={104 * k * ik} /><Logo b="chatgpt" size={104 * k * ik} /><Img src={staticFile('cap/astra_tile.jpg')} style={{width: 104 * k * ik, height: 104 * k * ik, borderRadius: 24 * k * ik}} /></div>
    <div style={{marginTop: 16 * k, fontSize: 86 * k, fontWeight: 900, color: '#fff', WebkitTextStroke: `${14 * k}px #000`, paintOrder: 'stroke fill', lineHeight: 1}}>GPT-6.3 Astra</div>
    <div style={{marginTop: 8 * k, fontSize: 46 * k, fontWeight: 800, color: '#FFD23F', WebkitTextStroke: `${10 * k}px #000`, paintOrder: 'stroke fill', lineHeight: 1}}>(pour les devs Roblox)</div>
  </div>
);
/* plain pieces for the Builblox steps, on white */
const Phone: React.FC<{f: number; w: number; scan?: boolean}> = ({f, w, scan}) => {
  const h = w * 1.78;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.14, overflow: 'hidden', border: `5px solid ${INK}`, background: '#000', flexShrink: 0}}>
      <Loop durationInFrames={86}><OffthreadVideo muted src={staticFile('clips/g_run.mp4')} style={{width: w, height: h, objectFit: 'cover', display: 'block'}} /></Loop>
      <div style={{position: 'absolute', left: 10, top: 10}}><Logo b="tiktok" size={w * 0.2} flat /></div>
      {scan ? <div style={{position: 'absolute', left: 0, right: 0, top: `${(f * 2.6) % 100}%`, height: 6, background: BLUE}} /> : null}
    </div>
  );
};
const Paste = (f: number) => (
  <div style={{position: 'absolute', inset: 0, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50, fontFamily: SANS, color: INK}}>
    <Phone f={f} w={250} />
    <div>
      <div style={{fontSize: 34, fontWeight: 700, color: '#6B7080'}}>Le lien TikTok du jeu</div>
      <div style={{marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 12, height: 76, padding: '0 28px 0 14px', borderRadius: 38, border: '2.5px solid #D9DEEC', fontSize: 34, fontWeight: 700, whiteSpace: 'nowrap'}}><Logo b="tiktok" size={50} flat />{LINK}</div>
      <div style={{marginTop: 20}}><span style={{display: 'inline-block', height: 60, lineHeight: '60px', padding: '0 26px', borderRadius: 30, fontSize: 30, fontWeight: 700, color: '#fff', background: f >= 836 ? '#12B76A' : BLUE}}>{f >= 836 ? 'Lien collé ✓' : 'Coller le lien'}</span></div>
    </div>
  </div>
);
const Scan = (f: number, astra?: boolean) => (
  <div style={{position: 'absolute', inset: 0, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, fontFamily: SANS, color: INK}}>
    <Phone f={f} w={250} scan />
    <div style={{width: 520}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 38, fontWeight: 700, whiteSpace: 'nowrap'}}><Logo b={astra ? 'chatgpt' : 'builblox'} size={56} />{astra ? 'Astra analyse toute la vidéo' : "L'IA analyse la vidéo"}</div>
      <div style={{marginTop: 22, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12}}>
        {[1, 2, 3, 4].map((i) => <Img key={i} src={staticFile(`cap/sc_${i}.jpg`)} style={{width: '100%', height: 150, objectFit: 'cover', borderRadius: 14, border: `4px solid ${f >= 900 + i * 6 ? '#12B76A' : '#E0E4EF'}`, boxSizing: 'border-box'}} />)}
      </div>
      <div style={{marginTop: 22, height: 14, borderRadius: 7, background: '#E0E4EF', overflow: 'hidden'}}><div style={{height: '100%', width: `${ci(f, [894, 932], [4, 100])}%`, background: BLUE}} /></div>
    </div>
  </div>
);
/* a line of plain text over the take */
const Say: React.FC<{f: number; a: number; b: number; children: React.ReactNode; y?: number}> = ({f, a, b, children, y = 190}) => (f >= a && f < b
  ? <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: SANS, fontSize: 96, fontWeight: 900, color: '#fff', WebkitTextStroke: '16px #000', paintOrder: 'stroke fill', lineHeight: 1}}>{children}</div> : null);

/* ---------- A · « Les devs Roblox, OpenAI vient de sortir GPT 6.3 Astra » ---------- */
const A: Cfg = {
  src: 'src/astra_a.mp4', len: 1454, words: WA as any, mode: 'word', shift: 290, seam: 600, subs: null,
  items: [
    {a: 69, b: 176, clip: 'en_astra'},
    {a: 176, b: 350, clip: 'en_tweet', rate: 0.62, fit: 'contain', bg: '#101418'},
    {a: 350, b: 388, clip: 'en_tennis'},
    {a: 388, b: 452, clip: 'en_frames', fit: 'contain', bg: '#111214'},
    {a: 527, b: 640, clip: 'en_game', full: [1080, 1410]},
    {a: 640, b: 690, clip: 'en_fish', full: [1080, 606]},
    {a: 690, b: 753, img: 'cap/lp.jpg'},
    {a: 753, b: 811, clip: 'as_menu', from: 24, rate: 1.25},
    {a: 811, b: 892, node: Paste},
    {a: 892, b: 940, node: Scan},
    {a: 940, b: 1014, rec: '09-creategame', from: 96, rate: 1.4},
    {a: 1014, b: 1063, clip: 'sp_city', from: 40},
    {a: 1063, b: 1082, clip: 'sp_dive', from: 40},
    {a: 1082, b: 1110, clip: 'sp_park', from: 20},
    {a: 1110, b: 1141, clip: 'sp_times', from: 10},
    {a: 1141, b: 1177, rec: '07-thumbnail', from: 225, dy: 30},
    {a: 1177, b: 1250, clip: 'sp_sky', from: 30},
    {a: 1250, b: 1335, clip: 'en_3d'},
    {a: 1335, b: 1385, clip: 'sp_bill', from: 10},
  ],
  over: (f) => (
    <>
      {f < 69 ? <Head top={130} k={1} /> : null}
      <Say f={f} a={1388} b={9999}>Commente « GO »</Say>
    </>
  ),
};
export const ASTRA_A_DUR = durOf(A);
export const AstraA: React.FC = () => <Lite c={A} />;

/* ---------- B · « Ça y est, les devs Roblox sont finis » ---------- */
const mkB = (img: string, label: number): Cfg => ({
  src: 'src/astra_b.mp4', len: 1473, words: WB as any, mode: 'line', shift: 330, seam: 570, subs: null,
  items: [
    {a: 0, b: 204, h: 498, bg: '#F4F2EE', node: () => <Img src={staticFile(img)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 498, objectFit: 'cover', objectPosition: '50% 45%'}} />},
    {a: 204, b: 247, clip: 'sp_city', from: 30},
    {a: 247, b: 293, clip: 'sp_dive', from: 20},
    {a: 293, b: 338, clip: 'sp_times', from: 10},
    {a: 338, b: 400, clip: 'sp_bill', from: 8},
    {a: 620, b: 677, img: 'cap/lp.jpg'},
    {a: 677, b: 773, clip: 'as_menu', from: 16, rate: 0.9},
    {a: 773, b: 836, rec: '09-creategame', from: 9, rate: 1.2},
    {a: 836, b: 916, rec: '09-creategame', from: 96, rate: 1.25},
    {a: 916, b: 975, clip: 'sp_sky', from: 20},
    {a: 975, b: 1090, bg: '#E9ECF5', node: (f) => <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 860, transform: 'translate(218px, -190px) scale(1.2)', transformOrigin: '322px 464px'}}><Devices f={f} t={[978, 1027, 99999]} /></div>},
    {a: 1090, b: 1302, bg: '#fff', node: (f) => (
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, fontFamily: SANS, color: INK}}>
        <div style={{display: 'flex', gap: 26}}>{['gp_vip', 'gp_pets', 'gp_vehicle'].map((g, i) => <Img key={g} src={staticFile(`cap/${g}.jpg`)} style={{width: 230, height: 230, borderRadius: 34, transform: `scale(${sp(f, 1094 + i * 5, 12, 200)})`}} />)}</div>
        <div style={{fontSize: 44, fontWeight: 800}}>{f >= 1233 ? "Un joueur achète → t'es payé" : f >= 1146 ? 'Publié sur Roblox' : 'Game Pass'}</div>
      </div>
    )},
    {a: 1302, b: 1425, bg: '#fff', node: () => (
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, color: INK}}>
        <div style={{fontSize: 190, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1}}>1,7 Md $</div>
        <div style={{marginTop: 18, fontSize: 40, fontWeight: 700, color: '#6B7080'}}>reversés par Roblox aux créateurs en 1 an</div>
      </div>
    )},
  ],
  over: (f) => (
    <>
      {f < 204 ? <div style={{position: 'absolute', left: 0, right: 0, top: 510, textAlign: 'center'}}><span style={{display: 'inline-block', padding: '6px 24px', background: '#E5202E', color: '#fff', fontFamily: SANS, fontSize: label, fontWeight: 800, lineHeight: 1.2}}>ChatGPT Astra 6.3 vient de sortir</span></div> : null}
      <Say f={f} a={1427} b={9999}>Commente « JEU »</Say>
    </>
  ),
});
const B = mkB('cap/astra_podium.jpg', 40);
export const ASTRA_B_DUR = durOf(B);
export const AstraB: React.FC = () => <Lite c={B} />;

/* ---------- the same two scripts, her takes: she sits lower in the frame, so nothing moves down ---------- */
const X: Cfg = {...mkB('cap/astra_podium2.jpg', 42), src: 'src/astra_x.mp4', len: 1685, words: WX as any, map: MX, shift: 0, seam: 556, nudge: 14, mode: 'line', subs: [1370, 1370], classic: true};
const Y: Cfg = {
  ...A, src: 'src/astra_y.mp4', len: 1643, words: WY as any, map: MY, shift: 0, seam: 584, nudge: 12, mode: 'line', subs: [1370, 1370], classic: true,
  /* the title stays through "GPT 6.3 Astra"; the banner comes after */
  items: A.items.map((x) => (x.clip === 'en_astra' ? {...x, a: 122} : x)),
  /* her own line about Game Pass, timed on her take */
  own: [{a: 1336, b: 1418, bg: '#fff', node: (f) => (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, fontFamily: SANS, color: INK}}>
      <div style={{display: 'flex', gap: 28}}>{['gp_vip', 'gp_pets', 'gp_vehicle'].map((g, i) => <Img key={g} src={staticFile(`cap/${g}.jpg`)} style={{width: 250, height: 250, borderRadius: 36, transform: `scale(${sp(f, 1338 + i * 5, 12, 200)})`}} />)}</div>
      <div style={{fontSize: 46, fontWeight: 800}}>{f >= 1386 ? 'Publié sur Roblox' : 'Game Pass'}</div>
    </div>
  )}],
  over: (f) => (<>{f < 122 ? <Head top={215} k={1.24} /> : null}<Say f={f} a={1388} b={9999}>Commente « GO »</Say></>),
};
export const ASTRA_X_DUR = durOf(X), ASTRA_Y_DUR = durOf(Y);
export const AstraX: React.FC = () => <Lite c={X} />;
export const AstraY: React.FC = () => <Lite c={Y} />;

/* ---------- two more takes by the first creator: plain blocks on white, recordings, captions ---------- */
const Emo: React.FC<{c: string; size: number}> = ({c, size}) => <Img src={staticFile(`cap/emo/${c}.png`)} style={{width: size, height: size}} />;
const White: React.FC<{children: React.ReactNode; gap?: number; row?: boolean}> = ({children, gap = 22, row}) => (
  <div style={{position: 'absolute', inset: 0, background: '#fff', display: 'flex', flexDirection: row ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap, fontFamily: SANS, color: INK}}>{children}</div>
);
const Title: React.FC<{top: number; icons: React.ReactNode; big: string; small: string; k?: number}> = ({top, icons, big, small, k = 1}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: SANS}}>
    <div style={{display: 'flex', gap: 14 * k, alignItems: 'center'}}>{icons}</div>
    <div style={{marginTop: 16 * k, fontSize: 82 * k, fontWeight: 900, color: '#fff', WebkitTextStroke: `${14 * k}px #000`, paintOrder: 'stroke fill', lineHeight: 1.05, textAlign: 'center', whiteSpace: 'pre-line'}}>{big}</div>
    <div style={{marginTop: 8 * k, fontSize: 46 * k, fontWeight: 800, color: '#FFD23F', WebkitTextStroke: `${10 * k}px #000`, paintOrder: 'stroke fill', lineHeight: 1}}>{small}</div>
  </div>
);
const Rank: React.FC<{n: number; children: React.ReactNode; name: string}> = ({n, children, name}) => (
  <White row gap={30}><div style={{fontSize: 150, fontWeight: 900, color: BLUE, lineHeight: 1}}>{n}</div>{children}<div style={{fontSize: 84, fontWeight: 900, letterSpacing: '-0.03em'}}>{name}</div></White>
);
const Arrow = () => <div style={{fontSize: 70, fontWeight: 800, color: '#9AA1B5'}}>→</div>;
const Money: React.FC<{big: string; small: string}> = ({big, small}) => (
  <White gap={10}><div style={{fontSize: 150, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1, color: '#12B76A'}}>{big}</div><div style={{fontSize: 40, fontWeight: 700, color: '#6B7080'}}>{small}</div></White>
);
const Passes: React.FC<{f: number; at: number; text: string}> = ({f, at, text}) => (
  <White gap={24}>
    <div style={{display: 'flex', gap: 28}}>{['gp_vip', 'gp_pets', 'gp_vehicle'].map((g, i) => <Img key={g} src={staticFile(`cap/${g}.jpg`)} style={{width: 250, height: 250, borderRadius: 36, transform: `scale(${sp(f, at + i * 5, 12, 200)})`}} />)}</div>
    <div style={{fontSize: 46, fontWeight: 800}}>{text}</div>
  </White>
);

const T: Cfg = {
  src: 'src/trio.mp4', len: 1014, words: WT as any, mode: 'line', shift: 300, seam: 590, subs: [1330, 1330], classic: true,
  /* only footage and screen recordings on top: nothing drawn */
  items: [
    {a: 209, b: 279, rec: '01-players', from: 20, rate: 1.3},
    {a: 443, b: 523, clip: 'g_city', full: [720, 1280]},
    {a: 523, b: 566, clip: 'g_run', full: [720, 1280]},
    {a: 585, b: 621, img: 'cap/lp.jpg'},
    {a: 621, b: 698, rec: '09-creategame', from: 9, rate: 1.2},
    {a: 698, b: 757, rec: '09-creategame', from: 110, rate: 1.4},
    {a: 757, b: 783, clip: 'ny_c', from: 230, rate: 2},
    {a: 783, b: 822, clip: 'goblin', fit: 'contain', bg: '#fff'},
    {a: 822, b: 848, rec: '07-thumbnail', from: 225, dy: 30},
    {a: 848, b: 911, rec: '16-download', from: 10},
    {a: 925, b: 1016, rec: '03-revenue', from: 50},
  ],
  over: (f) => (f < 168 ? <Title top={90} k={1} icons={<><Logo b="chatgpt" size={146} /><div style={{width: 146, height: 146, borderRadius: 34, background: '#FBFBF7', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}><Img src={staticFile('cap/higgsfield.png')} style={{width: 118, height: 118}} /></div><Logo b="builblox" size={146} /></>} big="3 outils IA" small="(pour créer ton jeu Roblox)" /> : null),
};
const D: Cfg = {
  src: 'src/danger.mp4', len: 1080, words: WD as any, mode: 'line', shift: 310, seam: 580, subs: [1340, 1340], classic: true,
  items: [
    {a: 172, b: 265, rec: '00-filtre-30-jours', from: 20, rate: 2.2},
    {a: 265, b: 294, rec: '03-revenue', from: 60},
    {a: 294, b: 350, rec: '02-gamepage', from: 30, rate: 1.5},
    {a: 373, b: 419, rec: '17-ideas', from: 8},
    {a: 419, b: 494, rec: '18-analysis', from: 20},
    {a: 518, b: 583, clip: 'as_studio'},
    {a: 583, b: 623, rec: '09-creategame', from: 9, rate: 1.2},
    {a: 623, b: 679, rec: '09-creategame', from: 110, rate: 1.4},
    {a: 679, b: 695, clip: 'ny_c', from: 230, rate: 2},
    {a: 695, b: 739, clip: 'goblin', fit: 'contain', bg: '#fff'},
    {a: 739, b: 763, rec: '07-thumbnail', from: 225, dy: 30},
    {a: 763, b: 835, clip: 'as_studio', from: 34},
    {a: 835, b: 911, rec: '10-results', from: 20, rate: 1.5},
    {a: 911, b: 952, rec: '04-gamepasses', from: 40},
    {a: 952, b: 1021, rec: '16-download', from: 10},
    {a: 1021, b: 1090, img: 'cap/lp.jpg'},
  ],
  over: (f) => (
    <>
      {f < 146 ? <Title top={70} k={1} icons={<><Emo c="1f6a8" size={136} /><Logo b="roblox" size={146} /><Emo c="1f6a8" size={136} /></>} big={'Le site le plus\ndangereux'} small="(pour Roblox)" /> : null}
      <Say f={f} a={1021} b={9999} y={640}>builblox.com</Say>
    </>
  ),
};
export const TRIO_DUR = durOf(T), DANGER_DUR = durOf(D);
export const Trio: React.FC = () => <Lite c={T} />;
export const Danger: React.FC = () => <Lite c={D} />;

/* ---------- six more takes of the same scripts: footage only on top, classic captions, safe zones ---------- */
const Warn = ({s}: {s: number}) => <Img src={staticFile('cap/emo/26a0.png')} style={{width: s, height: s, verticalAlign: 'middle', marginRight: 10, marginTop: -6}} />;
const Red: React.FC<{lines: string[]; size: number; warn?: boolean}> = ({lines, size, warn}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 510, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>{lines.map((t, i) => <span key={t} style={{display: 'inline-block', padding: '6px 24px', background: '#E5202E', color: '#fff', fontFamily: SANS, fontSize: size, fontWeight: 800, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{warn && i === 0 ? <Warn s={size} /> : null}{t}</span>)}</div>
);
type V = {src: string; len: number; words: any; map: [number, number][]; gp: [number, number]; shift: number; seam: number; nudge: number; subs: number; game: string; game2: string; k: number; top: number; set?: string[]; title?: string[]; warn?: boolean; caps?: boolean; scan?: boolean; thumb?: string};
const SP = ['sp_city', 'sp_dive', 'sp_park', 'sp_times', 'sp_sky', 'sp_bill'];
const swap = (x: Item, set?: string[]): Item => { const i = x.clip ? SP.indexOf(x.clip) : -1; return set && i >= 0 ? {...x, clip: set[i % set.length], from: 6} : x; };
const mk1 = (o: V): Cfg => {
  const pass = (o.words as [string, number, number][]).find((w) => w[1] >= o.gp[0] && /Pass/.test(w[0]));
  return {
  ...A, src: o.src, len: o.len, words: o.words, map: o.map, shift: o.shift, seam: o.seam, nudge: o.nudge, mode: 'line', subs: [o.subs, o.subs], classic: true, caps: o.caps,
  items: [...A.items, {a: 284, b: 350, clip: 'vd_scan'} as Item].sort((p, q) => p.a - q.a).filter((x) => x.a !== 1335 && x.clip !== 'en_frames' && !(o.scan && x.a === 892)).map((x): Item => swap(
    x.clip === 'en_astra' ? {...x, a: 122}
    : x.clip === 'en_tweet' ? {...x, b: 284}
    : x.clip === 'en_tennis' ? {a: 350, b: 452, clip: 'fr_own'}
    : x.clip === 'en_game' ? {a: x.a, b: x.b, clip: o.game, full: [720, 1280]}
    : x.a === 811 ? (o.scan ? {a: 811, b: 940, clip: 'ln_scan'} : {a: x.a, b: x.b, rec: '09-creategame', from: 9, rate: 1.2})
    : x.rec === '07-thumbnail' && o.thumb ? {a: x.a, b: x.b, img: o.thumb, pos: '50% 30%'}
    : x.a === 892 ? {a: x.a, b: x.b, clip: o.game2}
    : x.clip === 'sp_dive' ? {...x, b: 1079}
    : x.clip === 'sp_park' ? {a: 1079, b: 1105, clip: 'goblin', fit: 'contain', bg: '#fff'}
    : x.clip === 'sp_times' ? {...x, a: 1105}
    : x.clip === 'en_3d' ? {a: x.a, b: x.b, clip: 'goblin', from: 60, fit: 'contain', bg: '#fff'}
    : x, o.set)),
  own: [{a: o.gp[0], b: pass ? pass[2] + 5 : o.gp[1], rec: '04-gamepasses', from: 40}],
  over: (f) => (<>{f < 122 ? <Head top={o.top} k={o.k} ik={1.38} /> : null}<Say f={f} a={1388} b={9999} y={236}>Commente « GO »</Say></>),
  };
};
const mk2 = (o: V & {img: string; label: number}): Cfg => {
  const b = mkB(o.img, o.label);
  const lines = o.title ?? ['ChatGPT Astra 6.3 vient de sortir'];
  return {
    ...b, src: o.src, len: o.len, words: o.words, map: o.map, shift: o.shift, seam: o.seam, nudge: o.nudge, mode: 'line', subs: [o.subs, o.subs], classic: true, caps: o.caps,
    items: b.items.filter((x) => x.a !== 975).map((x): Item => swap(
      x.a === 204 ? {...x, b: 244}
      : x.a === 247 ? {a: 244, b: 267, clip: 'goblin', fit: 'contain', bg: '#fff'}
      : x.a === 293 ? {...x, a: 267}
      : x.a === 836 ? {...x, b: 907}
      : x.a === 916 ? {a: 907, b: 968, clip: 'ny_c', from: 240}
      : x.a === 1090 ? {a: 1092, b: 1131, rec: '04-gamepasses', from: 40}
      : x.a === 1302 ? {a: x.a, b: x.b, img: 'cap/roblox_stage.jpg', pos: '50% 41%'}
      : x, o.set)),
    over: (f) => (
      <>
        {f < 204 ? <Red lines={lines} size={o.label} warn={o.warn} /> : null}
        <Say f={f} a={1427} b={9999} y={236}>Commente « JEU »</Say>
      </>
    ),
  };
};
const none: [number, number] = [0, 0];
const C1 = mk2({src: 'src/c4_1.mp4', len: 1187, words: W4_1, map: M4_1, gp: none, shift: 0, seam: 566, nudge: 22, subs: 1350, game: '', game2: '', k: 1, top: 0, img: 'cap/astra_podium3.jpg', label: 40, warn: true, title: ['ChatGPT 6.3 Astra vient de sortir', 'Une dinguerie pour les jeux Roblox'], set: ['nm_a', 'nm_b', 'nm_c', 'nm_d', 'nm_e', 'nm_b']});
const C3 = mk1({src: 'src/c4_3.mp4', len: 1125, words: W4_3, map: M4_3, gp: G4_3, shift: 140, seam: 592, nudge: 26, subs: 1380, game: 'gp_gta', game2: 'gp_templerun', k: 1.08, top: 215});
const C4 = mk1({src: 'src/c4_4.mp4', len: 1159, words: W4_4, map: M4_4, gp: G4_4, shift: 150, seam: 578, nudge: 6, subs: 1360, game: 'gp_anime', game2: 'gp_gta', k: 1.02, top: 222, thumb: 'cap/thumb_a.jpg', set: ['nm_a', 'nm_b', 'nm_c', 'nm_d', 'nm_e', 'nm_b']});
const C5 = mk1({src: 'src/c4_5.mp4', len: 2301, words: W4_5, map: M4_5, gp: G4_5, shift: 0, seam: 596, nudge: 18, subs: 1370, game: 'gp_templerun', game2: 'gp_anime', k: 1.2, top: 218, caps: true, scan: true, thumb: 'cap/thumb_b.jpg'});
const C6 = mk2({src: 'src/c4_6.mp4', len: 2773, words: W4_6, map: M4_6, gp: none, shift: 0, seam: 588, nudge: 4, subs: 1365, game: '', game2: '', k: 1, top: 0, img: 'cap/astra_podium4.jpg', label: 43, caps: true, set: ['rb_a', 'rb_c', 'rb_b', 'rb_d', 'rb_c', 'rb_a'], title: ['ChatGPT 6.3 vient de sortir', 'Un banger pour Roblox']});
const C2: Cfg = {
  src: 'src/c4_2.mp4', len: 1308, words: W4_2 as any, mode: 'line', shift: 130, seam: 575, subs: [1355, 1355], classic: true,
  items: [
    {a: 0, b: 59, h: 498, bg: '#0B1020', node: () => <Img src={staticFile('cap/astra_kill.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 498, objectFit: 'cover', objectPosition: '50% 72%'}} />},
    {a: 59, b: 214, pair: ['cl_ny', 150, 'ny_c', 240]},
    {a: 318, b: 383, rec: '00-filtre-30-jours', from: 170, rate: 0.8},
    {a: 383, b: 491, rec: '09-creategame', from: 9, rate: 1.1},
    {a: 640, b: 674, img: 'cap/lp.jpg'},
    {a: 674, b: 751, clip: 'as_menu', from: 24},
    {a: 751, b: 845, rec: '09-creategame', from: 9, rate: 0.9},
    {a: 845, b: 933, clip: 'gp_gta'},
    {a: 933, b: 986, rec: '09-creategame', from: 110, rate: 1.3},
    {a: 986, b: 1030, clip: 'rb_b'},
    {a: 1030, b: 1076, clip: 'goblin', fit: 'contain', bg: '#fff'},
    {a: 1081, b: 1112, rec: '04-gamepasses', from: 40},
  ],
  over: (f) => (
    <>
      {f < 59 ? <Red lines={['ChatGPT vient de tuer Claude', 'sur Roblox']} size={44} warn /> : null}
      <Say f={f} a={1210} b={1246} y={236}>Commente « JEU »</Say>
    </>
  ),
};
export const C4S: [string, Cfg][] = [['C4a', C1], ['C4b', C2], ['C4c', C3], ['C4d', C4], ['C4e', C5], ['C4f', C6]];
export const C4D = C4S.map(([, c]) => durOf(c));
export const C4C = C4S.map(([, c]) => { const X: React.FC = () => <Lite c={c} />; return X; });

/* the link-then-analysis b-roll, rendered once to a video file */
export const LinkScan: React.FC = () => { const f = useCurrentFrame() + 811; return <AbsoluteFill style={{background: '#fff'}}>{f < 892 ? Paste(f) : Scan(f)}</AbsoluteFill>; };
export const VidScan: React.FC = () => { const f = useCurrentFrame() + 888; return <AbsoluteFill style={{background: '#fff'}}>{Scan(f, true)}</AbsoluteFill>; };
