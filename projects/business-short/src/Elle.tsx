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

const over = (f: number) => (
  <>
    {/* hook */}
    {f >= 39 && f < 112 ? <div style={{position: 'absolute', left: 760, top: 470, transform: `scale(${sp(f, 39, 9, 240) * (1 - ci(f, [104, 112], [0, 1]))}) rotate(${Math.sin(f / 6) * 9}deg)`}}><Emo c="💰" size={190} style={{filter: 'drop-shadow(0 14px 30px rgba(0,0,0,0.7))'}} /></div> : null}
    {f >= 132 && f < 232 ? <Top y={372}><In f={f} at={132} out={232}><Tag light={false} style={{height: 72, fontSize: 38, padding: '0 28px'}}><Emo c="⏳" size={38} style={{transform: `rotate(${Math.sin(f / 5) * 12}deg)`}} /> <span style={{fontVariantNumeric: 'tabular-nums'}}>23 : 59 : {String(59 - Math.floor((f - 132) / 30) % 60).padStart(2, '0')}</span></Tag></In></Top> : null}

    {/* "ce jeu Roblox là": a game card where her finger points */}
    {f >= 243 && f < 334 ? (
      <In f={f} at={243} out={334} style={{position: 'absolute', left: 34, top: 600, fontFamily: SANS, color: '#fff'}}>
        <div style={{width: 400, borderRadius: 30, overflow: 'hidden', border: '3px solid rgba(255,255,255,0.9)', boxShadow: '0 0 70px rgba(79,116,255,0.7), 0 30px 70px -20px #000', transform: `rotate(-4deg) scale(${1 + 0.03 * Math.sin(f / 9)})`, background: '#15161D'}}>
          <Img src={staticFile('cap/elle_game.jpg')} style={{width: 400, height: 252, objectFit: 'cover', display: 'block'}} />
          <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', fontSize: 30, fontWeight: 700}}><Roblox size={32} />Mon jeu Roblox</div>
        </div>
      </In>
    ) : null}
    {/* finger up: what it earns each month, above the finger */}
    {f >= 338 && f < 394 ? (
      <In f={f} at={338} out={394} style={{position: 'absolute', left: 470, top: 170, fontFamily: SANS}}>
        <Box style={{width: 560, padding: '24px 28px 26px'}}>
          <Cap>Ce qu'il me rapporte</Cap>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 12, height: 150, marginTop: 14}}>
            {[0.22, 0.3, 0.42, 0.5, 0.66, 0.8, 1].map((h, i) => <div key={i} style={{flex: 1, height: 150 * h * sp(f, 342 + i * 3, 12, 170), borderRadius: 10, background: i === 6 ? 'linear-gradient(180deg,#1FD487,#0E9E5C)' : 'linear-gradient(180deg,#7C9DFF,#3B5BE6)'}} />)}
          </div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16}}>
            <span style={{fontSize: 40, fontWeight: 700, color: '#fff'}}>chaque mois</span>
            <span style={{fontSize: 44, fontWeight: 700, color: GREEN, display: 'flex', alignItems: 'center', gap: 10}}><Emo c="💵" size={46} style={{transform: `rotate(${Math.sin(f / 6) * 10}deg)`}} />+ € € €</span>
          </div>
        </Box>
      </In>
    ) : null}

    {/* her own screen: builblox.com, TrackBlox, the filter, the game's numbers */}
    {f >= 420 && f < 527 ? <Top><In f={f} at={420} out={527}><Pill f={f} at={420} text="builblox.com" type /></In><In f={f} at={481} out={527}><Tag><Emo c="📈" size={30} /> TrackBlox</Tag></In></Top> : null}
    {f >= 549 && f < 662 ? <Top><In f={f} at={549} out={662}><Box style={{padding: '18px 30px', borderRadius: 28, display: 'flex', alignItems: 'center', gap: 16, fontSize: 44, fontWeight: 700}}><Emo c="📅" size={48} />Date · <span style={{color: SKY}}>30 derniers jours</span></Box></In></Top> : null}
    {f >= 696 && f < 751 ? <Top><In f={f} at={696} out={751}><Big cap="Sorti il y a seulement" w={560} size={104}>24 h</Big></In></Top> : null}
    {f >= 756 && f < 839 ? <Top><In f={f} at={762} out={839}><Big cap={<><Emo c="👥" size={26} /> Visites</>} w={620} size={112}><Roll text="17" f={f} at={763} gap={2} dur={12} /> M</Big></In></Top> : null}
    {f >= 845 && f < 924 ? <Top><In f={f} at={845} out={886}><Tag><Emo c="💰" size={30} /> Ses revenus</Tag></In><In f={f} at={886} out={924}><Big cap={<><Emo c="💰" size={26} /> Ses revenus</>} w={720} size={104} color={GREEN}>≈ <Roll text="40 000" f={f} at={887} gap={1} dur={12} /> €<span style={{fontSize: 40, color: '#fff'}}> / mois</span></Big></In></Top> : null}

    {/* finger up again: the three steps, above her */}
    {f >= 1025 && f < 1176 ? (
      <Top y={120}>
        <div style={{opacity: 1 - ci(f, [1168, 1176], [0, 1]), display: 'flex', flexDirection: 'column', gap: 16}}>
          <Step f={f} at={1027} n={1}><Emo c="📸" size={50} />Tu screen le jeu</Step>
          <Step f={f} at={1056} n={2}><Logo b="chatgpt" size={56} flat />Tu l'envoies à ChatGPT</Step>
          <Step f={f} at={1126} n={3}><Emo c="✍️" size={50} />Un prompt de jeu similaire</Step>
        </div>
      </Top>
    ) : null}

    {/* back on her screen: paste, then Builblox builds */}
    {f >= 1185 && f < 1306 ? <Top><In f={f} at={1185} out={1306}><Tag><Emo c="📋" size={30} /> Copie ton prompt</Tag></In><In f={f} at={1217} out={1306}><Box style={{padding: '16px 28px', borderRadius: 26, fontSize: 42, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 16}}><span style={{padding: '4px 16px', borderRadius: 12, background: '#fff', color: INK, fontSize: 34}}>⌘ V</span>Colle-le ici</Box></In><In f={f} at={1260} out={1306}><Pill f={f} at={1260} text="builblox.com" /></In></Top> : null}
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
    {f >= 1846 ? <Top y={170}><In f={f} at={1846}><Logo b="builblox" size={150} style={{boxShadow: '0 0 90px rgba(79,116,255,0.9)', borderRadius: 36}} /></In><In f={f} at={1852}><Pill f={f} at={1852} text="builblox.com" /></In></Top> : null}
  </>
);

const SFX: [string, number, number][] = [['s_pop', 39, 0.24], ['s_tap', 132, 0.2], ['s_swish2', 243, 0.2], ['s_pop', 247, 0.22], ['s_chime', 340, 0.24], ['s_swish1', 420, 0.18], ['s_pop', 481, 0.2], ['s_tap', 549, 0.24],
  ['s_pop', 696, 0.22], ['s_ding', 766, 0.18], ['s_chime', 890, 0.22], ['s_pop', 1027, 0.24], ['s_pop', 1056, 0.24], ['s_pop', 1126, 0.24], ['s_swish3', 1185, 0.16], ['s_tap', 1217, 0.24], ['s_swish2', 1310, 0.18],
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
