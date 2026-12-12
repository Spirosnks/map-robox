import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {WORDS} from './words_elle';
import {BLUE, Big, Box, Cap, Emo, GREEN, INK, In, Logo, Roblox, Roll, SANS, SKY, Tag, ci, sp} from './Kit';

/* Creator video, kept full frame: plain subtitles at the bottom, overlays where she points and over her screen shots. */
export const ELLE_DUR = 1893;

/* plain subtitles: one short line, white with a dark outline */
type Line = {a: number; b: number; t: string};
const LINES: Line[] = (() => {
  const out: Line[] = []; let cur: typeof WORDS = [];
  const flush = () => { if (cur.length) { out.push({a: cur[0][1], b: cur[cur.length - 1][2], t: cur.map((w) => w[0]).join(' ')}); cur = []; } };
  WORDS.forEach((w, i) => {
    const len = cur.map((x) => x[0]).join(' ').length;
    if (cur.length && (len + w[0].length > 26 || w[1] - cur[cur.length - 1][2] > 14)) flush();
    cur.push(w);
    if (/[.?!]$/.test(w[0]) || (/,$/.test(w[0]) && len > 12) || i === WORDS.length - 1) flush();
  });
  return out.map((l, i) => ({...l, b: Math.min(l.b + 8, out[i + 1] ? out[i + 1].a : l.b + 8)}));
})();
const Subs: React.FC<{f: number}> = ({f}) => {
  const l = LINES.find((x) => f >= x.a - 1 && f < x.b);
  if (!l) return null;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1430, textAlign: 'center', fontFamily: SANS, fontSize: 62, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15, color: '#fff', WebkitTextStroke: '9px rgba(0,0,0,0.85)', paintOrder: 'stroke fill', textShadow: '0 4px 18px rgba(0,0,0,0.7)', opacity: ci(f, [l.a - 1, l.a + 2], [0, 1])}}>{l.t.replace(/,$/, '')}</div>
  );
};

const Top: React.FC<{children: React.ReactNode; y?: number}> = ({children, y = 150}) => <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, fontFamily: SANS, color: '#fff'}}>{children}</div>;
const Pill: React.FC<{f: number; at: number; text: string; type?: boolean}> = ({f, at, text, type}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 78, padding: '0 34px', borderRadius: 39, background: '#fff', color: INK, fontSize: 42, fontWeight: 700, boxShadow: '0 0 0 7px rgba(79,116,255,0.3), 0 24px 60px -16px #000', minWidth: type ? 430 : undefined, boxSizing: 'border-box'}}>
    <Emo c="🔒" size={34} />{type ? text.slice(0, Math.max(0, Math.round((f - at - 3) / 1.4))) : text}
  </div>
);
const Step: React.FC<{f: number; at: number; n: number; children: React.ReactNode}> = ({f, at, n, children}) => (
  <In f={f} at={at} hold><Box style={{width: 760, height: 104, borderRadius: 30, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', boxSizing: 'border-box', fontSize: 42, fontWeight: 700, whiteSpace: 'nowrap'}}>
    <div style={{width: 60, height: 60, borderRadius: 30, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, flexShrink: 0, boxShadow: '0 0 30px rgba(79,116,255,0.9)'}}>{n}</div>{children}
  </Box></In>
);

/* screenshot in TrackBlox -> dropped into ChatGPT -> copy the prompt it writes (1025-1176) */
const ASK = 'Fais-moi un prompt pour un jeu similaire';
const ANS = 'Crée un jeu Roblox où le joueur fonce à vélo sur des rampes géantes, se crashe au ralenti, gagne des pièces à chaque chute et débloque de nouveaux vélos.';
const Flow: React.FC<{f: number}> = ({f}) => {
  const A = 1025, B = 1058, C = 1126, Z = 1176;
  if (f < A || f >= Z) return null;
  const inn = sp(f, A, 14, 200), out = 1 - ci(f, [Z - 6, Z], [0, 1]);
  const W = 960, H = 400;
  const sel = ci(f, [A + 8, A + 20], [0, 1]), flash = ci(f, [A + 21, A + 23, A + 29], [0, 0.9, 0]);
  const shot = (w: number) => <Img src={staticFile('cap/gm_13.jpg')} style={{width: w, height: w * 0.5625, objectFit: 'cover', borderRadius: w * 0.07, display: 'block'}} />;
  const typed = ASK.slice(0, Math.max(0, Math.round((f - B - 14) * 1.0))), sent = f >= C - 8, n = Math.max(0, Math.round((f - C) * 5)), copied = f >= C + 37;
  return (
    <div style={{position: 'absolute', left: (1080 - W) / 2, top: 70, width: W, height: H, borderRadius: 36, background: '#fff', overflow: 'hidden', fontFamily: SANS, color: INK, opacity: inn * out, transform: `translateY(${(1 - inn) * -40}px) scale(${0.94 + 0.06 * inn})`, boxShadow: '0 0 0 6px rgba(79,116,255,0.28), 0 40px 90px -24px #000'}}>
      {f < B ? (
        <div style={{position: 'absolute', inset: 0, background: '#F4F6FB', opacity: 1 - ci(f, [B - 5, B], [0, 1])}}>
          <div style={{position: 'absolute', left: 30, top: 22, display: 'flex', alignItems: 'center', gap: 12, fontSize: 30, fontWeight: 700}}><Logo b="builblox" size={44} />TrackBlox</div>
          <div style={{position: 'absolute', right: 30, top: 24, height: 40, padding: '0 18px', borderRadius: 20, background: '#fff', border: '1.5px solid #DDE1EC', fontSize: 22, fontWeight: 600, display: 'flex', alignItems: 'center'}}>30 derniers jours</div>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{position: 'absolute', left: 30 + i * 306, top: 92, width: 288, height: 284, borderRadius: 22, background: '#fff', border: '1.5px solid #E3E6EF', padding: 12, boxSizing: 'border-box'}}>
              <Img src={staticFile(['cap/gm_13.jpg', 'cap/gm_5.jpg', 'cap/gm_9.jpg'][i])} style={{width: 264, height: 148, objectFit: 'cover', borderRadius: 14, display: 'block'}} />
              <div style={{fontSize: 23, fontWeight: 700, marginTop: 10, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{['Realistic Bike Crashes', 'untitled monkey game', 'Survive the Liminal Train'][i]}</div>
              <div style={{height: 12, width: 150, borderRadius: 6, background: '#E6E9F2', marginTop: 12}} /><div style={{height: 12, width: 96, borderRadius: 6, background: '#CDEFDD', marginTop: 10}} />
            </div>
          ))}
          {/* capture frame drawn around the first game */}
          <div style={{position: 'absolute', left: 22, top: 84, width: 304 * sel, height: 300 * sel, border: '4px dashed #4F74FF', borderRadius: 24, background: 'rgba(79,116,255,0.12)', boxSizing: 'border-box', opacity: sel > 0 ? 1 : 0}} />
          <div style={{position: 'absolute', left: 22 + 304 * sel - 8, top: 84 + 300 * sel - 6, opacity: ci(f, [A + 5, A + 8, A + 22, A + 25], [0, 1, 1, 0])}}><svg width={44} height={44} viewBox="0 0 24 24"><path d="M4 2l6.5 17 2.4-6.6L19.5 10z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" /></svg></div>
          <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />
        </div>
      ) : (
        <div style={{position: 'absolute', inset: 0, opacity: ci(f, [B, B + 5], [0, 1])}}>
          <div style={{position: 'absolute', left: 30, top: 22, display: 'flex', alignItems: 'center', gap: 12, fontSize: 30, fontWeight: 700}}><Img src={staticFile('cap/openai.svg')} style={{width: 40, height: 40}} />ChatGPT</div>
          {!sent ? (
            <>
              <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em'}}>Comment puis-je t'aider ?</div>
              <div style={{position: 'absolute', left: 40, right: 40, bottom: 28, height: 190, borderRadius: 34, border: '2px solid #E1E3EA', boxShadow: '0 14px 40px -18px rgba(11,13,18,0.35)', background: '#fff'}}>
                <div style={{position: 'absolute', left: 22, top: 18, transform: `scale(${sp(f, B + 4, 12, 220)})`, transformOrigin: '0 0'}}>{shot(150)}</div>
                <div style={{position: 'absolute', left: 26, bottom: 26, fontSize: 30, fontWeight: 500, color: typed ? INK : '#9A9DAB'}}>{typed || 'Pose une question'}{typed && f % 16 < 9 ? <span style={{color: BLUE}}>|</span> : null}</div>
                <div style={{position: 'absolute', right: 20, bottom: 18, width: 60, height: 60, borderRadius: 30, background: typed.length > 3 ? INK : '#D5D7E0', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.14 * ci(f, [C - 14, C - 11, C - 8], [0, 1, 0])})`}}><svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg></div>
              </div>
            </>
          ) : (
            <>
              <div style={{position: 'absolute', right: 30, top: 22, display: 'flex', alignItems: 'center', gap: 12, transform: `translateY(${(1 - sp(f, C - 8, 12, 200)) * 60}px)`}}>
                <div style={{padding: '10px 20px', borderRadius: 24, background: '#F1F1F4', fontSize: 23, fontWeight: 500}}>{ASK}</div>{shot(96)}
              </div>
              <div style={{position: 'absolute', left: 30, right: 30, top: 100, bottom: 26, borderRadius: 24, background: '#F6F7FA', border: '1.5px solid #E3E6EF', padding: '56px 26px 20px', boxSizing: 'border-box', opacity: ci(f, [C - 2, C + 3], [0, 1])}}>
                <div style={{position: 'absolute', left: 26, top: 16, fontSize: 21, fontWeight: 600, color: '#7B7F8E', letterSpacing: '0.08em', textTransform: 'uppercase'}}>Prompt</div>
                <div style={{position: 'absolute', right: 16, top: 10, height: 44, padding: '0 18px', borderRadius: 22, display: 'flex', alignItems: 'center', gap: 8, fontSize: 23, fontWeight: 700, background: copied ? '#12B76A' : '#fff', color: copied ? '#fff' : INK, border: `1.5px solid ${copied ? '#12B76A' : '#DDE1EC'}`, transform: `scale(${1 - 0.1 * ci(f, [C + 34, C + 37, C + 41], [0, 1, 0])})`}}>{copied ? 'Copié ✓' : 'Copier'}</div>
                <div style={{fontSize: 30, fontWeight: 500, lineHeight: 1.32, letterSpacing: '-0.01em'}}>{ANS.slice(0, n)}</div>
                <div style={{position: 'absolute', right: 60, top: 40, opacity: ci(f, [C + 24, C + 30, C + 44, C + 48], [0, 1, 1, 0]), transform: `translate(${(1 - ci(f, [C + 24, C + 34], [0, 1])) * -160}px, ${(1 - ci(f, [C + 24, C + 34], [0, 1])) * 120}px)`}}><svg width={44} height={44} viewBox="0 0 24 24"><path d="M4 2l6.5 17 2.4-6.6L19.5 10z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" /></svg></div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

const over = (f: number) => (
  <>
    {/* hook */}
    {f >= 132 && f < 232 ? <Top y={372}><In f={f} at={132} out={232}><Tag light={false} style={{height: 72, fontSize: 38, padding: '0 28px'}}><Emo c="⏳" size={38} style={{transform: `rotate(${Math.sin(f / 5) * 12}deg)`}} /> <span style={{fontVariantNumeric: 'tabular-nums'}}>23 : 59 : {String(59 - Math.floor((f - 132) / 30) % 60).padStart(2, '0')}</span></Tag></In></Top> : null}

    {/* "ce jeu Roblox là": the game being played, where her finger points */}
    {f >= 243 && f < 332 ? (
      <In f={f} at={243} out={345} style={{position: 'absolute', left: 30, top: 560}}>
        <div style={{width: 500, height: 281, borderRadius: 30, overflow: 'hidden', border: '4px solid #fff', boxShadow: '0 0 70px rgba(79,116,255,0.7), 0 30px 70px -20px #000', transform: 'rotate(-4deg)', background: '#000'}}>
          <Sequence from={243} durationInFrames={95} layout="none"><OffthreadVideo muted src={staticFile('clips/elle_play.mp4')} style={{width: 500, height: 281, objectFit: 'cover', display: 'block'}} /></Sequence>
        </div>
      </In>
    ) : null}
    {/* finger up: the monthly amount, like a plain screenshot */}
    {f >= 338 && f < 394 ? (
      <In f={f} at={338} out={394} style={{position: 'absolute', left: 440, top: 190, fontFamily: SANS}}>
        <div style={{width: 600, height: 230, borderRadius: 22, background: '#fff', backgroundImage: 'linear-gradient(#E9EBF0 1.5px, transparent 1.5px), linear-gradient(90deg, #E9EBF0 1.5px, transparent 1.5px)', backgroundSize: '38px 38px', boxShadow: '0 30px 70px -20px rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(2deg)'}}>
          <div style={{fontSize: 84, fontWeight: 700, letterSpacing: '-0.04em', color: '#12A150', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>+ 11 500 €<span style={{fontSize: 40, letterSpacing: '-0.02em'}}> / mois</span></div>
        </div>
      </In>
    ) : null}

    <Flow f={f} />

    {/* back on her screen: paste, then Builblox builds */}
    {f >= 1217 && f < 1306 ? <Top><In f={f} at={1217} out={1306}><Box style={{padding: '16px 28px', borderRadius: 26, fontSize: 42, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 16}}><span style={{padding: '4px 16px', borderRadius: 12, background: '#fff', color: INK, fontSize: 34}}>⌘ V</span>Colle-le ici</Box></In></Top> : null}
    {f >= 1310 && f < 1392 ? (
      <Top><In f={f} at={1310} out={1392}><Box style={{width: 700, padding: '22px 28px 26px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 700}}><Logo b="builblox" size={58} />Builblox génère ton jeu…</div>
        <div style={{height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.12)', marginTop: 18, overflow: 'hidden'}}><div style={{height: '100%', width: `${ci(f, [1314, 1390], [4, 96])}%`, borderRadius: 8, background: 'linear-gradient(90deg,#4F74FF,#9DB4FF)', boxShadow: '0 0 20px rgba(79,116,255,0.9)'}} /></div>
      </Box></In></Top>
    ) : null}

    {/* game ready, no excuse, Game Pass + publish (her own strip is on screen 1493-1582) */}
    {f >= 1394 && f < 1451 ? <Top y={170}><In f={f} at={1394} out={1451}><Box style={{padding: '22px 36px', borderRadius: 30, display: 'flex', alignItems: 'center', gap: 20, fontSize: 60, fontWeight: 700, border: '2px solid rgba(31,212,135,0.8)', boxShadow: '0 0 70px rgba(18,183,106,0.6), 0 30px 70px -24px #000'}} beam={GREEN}><div style={{width: 76, height: 76, borderRadius: 38, background: 'linear-gradient(180deg,#1FD487,#0E9E5C)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(f, 1398, 9, 240)})`}}><svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} strokeDasharray={1} strokeDashoffset={ci(f, [1400, 1410], [1, 0])} /></svg></div>Le jeu est prêt</Box></In><In f={f} at={1407} out={1451}><Tag light={false}>aussi simple que ça</Tag></In></Top> : null}
    {f >= 1453 && f < 1493 ? <Top y={190}><div style={{textAlign: 'center', textShadow: '0 6px 30px rgba(0,0,0,0.9)', opacity: 1 - ci(f, [1487, 1493], [0, 1])}}><div style={{fontSize: 60, fontWeight: 700, opacity: sp(f, 1453)}}>Plus aucune</div><div style={{fontSize: 150, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1, color: SKY, transform: `scale(${0.7 + 0.3 * sp(f, 1476, 9, 230)})`, opacity: sp(f, 1476)}}>excuse</div></div></Top> : null}
    {f >= 1500 && f < 1582 ? <Top y={96}><In f={f} at={1500} out={1582}>{f < 1550 ? <Tag><Emo c="🎟" size={30} /> Ajoute des Game Pass</Tag> : <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 64, padding: '0 26px', borderRadius: 32, background: '#12B76A', fontSize: 32, fontWeight: 700, transform: `scale(${0.85 + 0.15 * sp(f, 1550, 9, 240)})`, boxShadow: '0 0 40px rgba(18,183,106,0.8)'}}><Roblox size={32} />Publie sur Roblox ✓</div>}</In></Top> : null}

    {/* the two figures, then the address */}
    {f >= 1590 && f < 1722 ? <Top y={140}><In f={f} at={1590} out={1636}><Tag><Emo c="📅" size={30} /> En seulement 1 an</Tag></In><In f={f} at={1636} out={1722}><Big cap={<><Roblox size={22} color="#8D91A6" /> Roblox a versé · en 1 an</>} w={760} size={150}><Roll text="1,7" f={f} at={1637} gap={2} dur={12} /> Md $</Big></In><In f={f} at={1692} out={1722}><Tag><Emo c="🎮" size={30} /> aux créateurs de jeux</Tag></In></Top> : null}
    {f >= 1726 && f < 1843 ? <Top y={140}><In f={f} at={1726} out={1806}><Tag><Emo c="🏆" size={30} /> Top 1 000 des jeux Roblox</Tag></In><In f={f} at={1806} out={1843}><Big cap={<><Emo c="🏆" size={26} /> Top 1 000 des jeux Roblox</>} w={760} size={132} color={GREEN}>≈ <Roll text="1" f={f} at={1807} gap={1} dur={10} /> M €<span style={{fontSize: 44, color: '#fff'}}> / an</span></Big></In></Top> : null}
    {f >= 1846 ? <Top y={170}><In f={f} at={1846}><Logo b="builblox" size={150} style={{boxShadow: '0 0 90px rgba(79,116,255,0.9)', borderRadius: 36}} /></In></Top> : null}
  </>
);

const SFX: [string, number, number][] = [['s_tap', 132, 0.2], ['s_swish2', 243, 0.2], ['s_chime', 340, 0.24],
  ['s_swish1', 1027, 0.18], ['s_tap', 1046, 0.22], ['s_pop', 1062, 0.2], ['s_tap', 1118, 0.2], ['s_swish2', 1126, 0.14], ['s_ding', 1163, 0.2], ['s_tap', 1217, 0.24], ['s_swish2', 1310, 0.18],
  ['s_chime', 1398, 0.26], ['s_thump', 1476, 0.26], ['s_pop', 1500, 0.2], ['s_ding', 1550, 0.2], ['s_pop', 1590, 0.18], ['s_chime', 1640, 0.24], ['s_pop', 1726, 0.18], ['s_chime', 1810, 0.22], ['s_pop', 1846, 0.22]];

export const Elle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('src/elle.mp4')} style={{width: 1080, height: 1920}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,0.25) 100%)'}} />
      {over(f)}
      <Subs f={f} />
      {SFX.map(([n, at, v], i) => <Sequence key={i} from={at} durationInFrames={45} layout="none"><Audio src={staticFile(`sfx/${n}.wav`)} volume={v * 0.6} /></Sequence>)}
    </AbsoluteFill>
  );
};
