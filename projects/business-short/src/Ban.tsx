import React from 'react';
import {WORDS} from './words_ban';
import {Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {BLUE, Beam, Big, Box, Cap, Cfg, Chat, Corner, EXPO, Emo, GREEN, In, Logo, Mark, RED, Rec, Roblox, Roll, Row, SANS, SKY, Shell, Spot, Stage, Tag, ci, nb, punch, sp} from './Kit';
import {Billion, Home, Landing, Paid, Site} from './Common';

/* « Je vais me faire bannir de Roblox si je vous partage cette méthode » */
export const BAN_DUR = 1740;
const cfg: Cfg = {
  src: 'src/ban.mp4', dur: BAN_DUR, words: WORDS as any,
  hot: /^(bannir|bannissent|Roblox|d'argent|populaire|euros|pass|longtemps|gratuitement|facile|builblox\.com|TrackBlox|jours|explosent|joueurs|9K|screen|ChatGPT|similaire|prompt|Builblox|prêt|publies|créateurs|TikTok|perce|milliers|paie|1,7|milliard|vite)[.,?!»]*$/i,
  splits: [[200, 460], [583, 1250], [1296, 1690]],
  sfx: [['s_alert', 0, 0.5], ['s_alarm', 5, 0.45], ['s_slam', 21, 0.6], ['s_alarm', 1694, 0.42], ['s_slam', 1722, 0.6], ['s_swish1', 80, 0.18], ['s_swish2', 200, 0.2], ['s_pop', 206, 0.22], ['s_pop', 226, 0.22], ['s_chime', 303, 0.2], ['s_thump', 350, 0.28], ['s_pop', 409, 0.22], ['s_pop', 433, 0.22], ['s_swish3', 460, 0.18], ['s_chime', 502, 0.2], ['s_pop', 556, 0.22],
    ['s_swish1', 583, 0.2], ['s_swish2', 648, 0.16], ['s_tap', 729, 0.3], ['s_swish3', 799, 0.18], ['s_pop', 851, 0.22], ['s_pop', 883, 0.22], ['s_ding', 931, 0.18], ['s_thump', 969, 0.26], ['s_swish1', 985, 0.18], ['s_tap', 1052, 0.3], ['s_swish2', 1076, 0.18], ['s_pop', 1086, 0.24], ['s_swish3', 1135, 0.18], ['s_chime', 1160, 0.22],
    ['s_pop', 1196, 0.22], ['s_pop', 1204, 0.22], ['s_pop', 1212, 0.22], ['s_tap', 1238, 0.3], ['s_swish1', 1250, 0.18], ['s_swish2', 1296, 0.2], ['s_pop', 1313, 0.22], ['s_pop', 1321, 0.22], ['s_pop', 1329, 0.22], ['s_chime', 1362, 0.2], ['s_swish3', 1378, 0.18], ['s_ding', 1410, 0.18], ['s_chime', 1440, 0.2],
    ['s_swish1', 1460, 0.18], ['s_pop', 1505, 0.22], ['s_pop', 1538, 0.22], ['s_swish2', 1556, 0.18], ['s_chime', 1640, 0.22]],
};
/* the hook: the real Roblox logo over Roblox games, struck by a big red cross, between two flashing sirens */
const Alert: React.FC<{f: number; a: number; b: number; hit: number; small: string; big: string; now?: boolean}> = ({f, a, b, hit, small, big, now}) => {
  if (f < a || f >= b) return null;
  const o = (now ? 1 : ci(f, [a, a + 4], [0, 1])) * (1 - ci(f, [b - 5, b], [0, 1])), p = now ? 1 : sp(f, a, 12, 180);
  const k = f - hit, shake = k >= 0 && k < 14 ? Math.sin(k * 2.6) * 16 * (1 - k / 14) : 0, pulse = 0.5 + 0.5 * Math.sin((f - a) / 2.6);
  const siren = (left: boolean) => {
    const q = now ? 1 : sp(f, a + 6 + (left ? 0 : 3), 9, 220);
    return (
      <div style={{position: 'absolute', top: 100, [left ? 'left' : 'right']: 36, width: 150, height: 150, transform: `scale(${q}) rotate(${Math.sin((f - a) / 4 + (left ? 0 : 2)) * 9}deg)`} as React.CSSProperties}>
        <div style={{position: 'absolute', inset: -90, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,60,50,0.8), rgba(255,60,50,0))', opacity: left ? pulse : 1 - pulse}} />
        <Emo c="🚨" size={150} style={{position: 'relative', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.7))'}} />
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: SANS, ...(now ? punch(f, a) : {}), opacity: o * (now ? (punch(f, a).opacity as number) : 1)}}>
      {siren(true)}{siren(false)}
      <div style={{position: 'absolute', left: 210, top: 62, width: 660, height: 226, transform: `translate(${shake}px, ${-shake * 0.4}px) scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 2)}}>
        {[0, 1, 2, 3, 4].map((i) => <Img key={i} src={staticFile(`thumbs/g0${[0, 3, 1, 5, 2][i]}.jpg`)} style={{position: 'absolute', left: i * 124, top: [18, 0, 26, 4, 20][i] + Math.sin(f / 22 + i) * 5, width: 164, height: 164, objectFit: 'cover', borderRadius: 30, border: '3px solid rgba(255,255,255,0.9)', boxShadow: '0 16px 36px -10px rgba(0,0,0,0.85)', transform: `rotate(${[-7, 5, -3, 6, -6][i]}deg)`, filter: k >= 0 ? 'grayscale(1) brightness(0.5)' : 'brightness(0.92)'}} />)}
        <div style={{position: 'absolute', left: 100, top: 58, width: 460, height: 112, transform: `rotate(${k >= 0 ? -2 : 0}deg)`}}>
          <Box beam={RED} style={{width: 460, height: 112, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg, rgba(30,31,40,0.96), rgba(13,14,20,0.96))'}}>
            <Img src={staticFile('cap/roblox-logo.svg')} style={{width: 370, filter: k >= 0 ? 'grayscale(1) brightness(0.6)' : undefined}} />
          </Box>
        </div>
        <svg width={660} height={226} viewBox="0 0 660 226" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 0 26px rgba(255,50,40,0.9))'}}>
          {[['M170 -20 L490 246', 0], ['M490 -20 L170 246', 4]].map(([d, w]) => <path key={d as string} d={d as string} fill="none" stroke="#FF3B30" strokeWidth={36} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={ci(f, [hit + (w as number), hit + (w as number) + 6], [1, 0], EXPO)} />)}
        </svg>
        {k >= 6 ? <div style={{position: 'absolute', right: 20, bottom: -10, display: 'inline-flex', alignItems: 'center', height: 62, padding: '0 22px', borderRadius: 14, background: '#FF3B30', color: '#fff', fontSize: 34, fontWeight: 700, letterSpacing: '0.1em', transform: `rotate(-7deg) scale(${2.2 - 1.2 * sp(f, hit + 6, 9, 260)})`, boxShadow: '0 14px 30px -8px rgba(0,0,0,0.8)'}}>BANNI</div> : null}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 304, textAlign: 'center', textShadow: '0 4px 24px rgba(0,0,0,0.9)'}}>
        <div style={{fontSize: 56, fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase', color: '#fff', transform: 'scaleX(0.74)', opacity: now ? 1 : sp(f, a + 4), whiteSpace: 'nowrap'}}>{small}</div>
        <div style={{fontSize: 118, fontWeight: 700, textTransform: 'uppercase', color: '#FF4A3D', transform: `scaleX(0.74) scale(${1 + 0.1 * (k >= 0 && k < 10 ? 1 - k / 10 : 0)})`, lineHeight: 1, whiteSpace: 'nowrap', filter: 'drop-shadow(0 0 30px rgba(255,60,50,0.7))'}}>
          {Array.from(big).map((ch, i) => { const q = now ? 1 : sp(f, hit - 4 + i * 1.2, 11, 240); return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, q * 2), transform: `translateY(${(1 - q) * 40}px) scale(${1.6 - 0.6 * q})`}}>{ch}</span>; })}
        </div>
      </div>
    </div>
  );
};
const IDEA = 'Un jeu où tu élèves des animaux, tu les vends et tu agrandis ta ferme. Map colorée, boutique et classement.';
const Pass: React.FC<{f: number; at: number; img: string; name: string; price: string}> = ({f, at, img, name, price}) => (
  <In f={f} at={at} hold><Box style={{width: 216, padding: 12, textAlign: 'center'}}>
    <div style={{width: 192, height: 192, borderRadius: 18, overflow: 'hidden', background: '#F2F4F8'}}><Img src={staticFile(`cap/gp_${img}.jpg`)} style={{width: '100%', height: '100%', transform: `scale(${1 + 0.05 * sp(f, at + 4, 14, 120)})`}} /></div>
    <div style={{fontSize: 27, fontWeight: 700, marginTop: 10, whiteSpace: 'nowrap'}}>{name}</div>
    <div style={{display: 'inline-flex', alignItems: 'center', height: 36, padding: '0 14px', borderRadius: 18, background: '#FFF4D6', color: '#B86E00', fontSize: 23, fontWeight: 700, marginTop: 6}}>{price} R$</div>
  </Box></In>
);
/* plain creator videos, no cards */
const Clip: React.FC<{f: number; at: number; out: number; src: string; from: number; rot: number; big?: boolean}> = ({f, at, out, src, from, rot, big}) => {
  if (f < at || f >= out) return <div style={{width: big ? 262 : 232, height: big ? 466 : 412, visibility: 'hidden'}} />;
  const p = sp(f, at, 13, 190), w = big ? 262 : 232, h = big ? 466 : 412;
  return (
    <div style={{width: w, height: h, borderRadius: 28, overflow: 'hidden', border: '3px solid rgba(255,255,255,0.9)', boxShadow: '0 30px 70px -24px #000', opacity: Math.min(1, p * 2) * (1 - ci(f, [out - 5, out], [0, 1])), transform: `translateY(${(1 - p) * 60}px) rotate(${rot * p}deg) scale(${0.9 + 0.1 * p})`}}>
      <Sequence from={at} layout="none"><OffthreadVideo src={staticFile(`src/${src}.mp4`)} muted startFrom={Math.round(from * 30)} style={{width: w, height: h, objectFit: 'cover'}} /></Sequence>
    </div>
  );
};

const panel = (f: number) => {
  if (f < 286) return (
    <Stage>
      <In f={f} at={202} out={285}><Box style={{width: 640, padding: '28px 34px', textAlign: 'center'}}>
        <Cap style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10}}><Roblox size={22} color="#8D91A6" /> Sur Roblox</Cap>
        <div style={{fontSize: 60, fontWeight: 700, letterSpacing: '-0.035em', marginTop: 8}}>Tu crées un jeu <Emo c="🎮" size={58} /></div>
        <In f={f} at={224} hold style={{fontSize: 44, fontWeight: 700, color: SKY, marginTop: 6}}>il devient populaire</In>
      </Box></In>
      <In f={f} at={228} out={285}><Tag><Emo c="👥" size={28} /> {nb(ci(f, [228, 280], [12, 48300], EXPO))} joueurs</Tag></In>
    </Stage>
  );
  if (f < 383) return (
    <Stage>
      <In f={f} at={287} out={382}><Big cap={<><Roblox size={22} color="#8D91A6" /> Roblox peut te verser</>} w={640} size={108}>+<Roll text="10 000" f={f} at={286} gap={1.5} dur={18} /> €<span style={{fontSize: 40, color: '#fff'}}> / mois</span></Big></In>
      <In f={f} at={346} out={382}><Box light style={{width: 640, padding: '16px 30px 20px', textAlign: 'center'}}>
        <Cap style={{color: '#6B7385'}}>Et parfois même</Cap>
        <div style={{fontSize: 96, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1.1, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}><Roll text="200 000" f={f} at={346} gap={1.5} dur={16} /> €<span style={{fontSize: 38}}> / mois</span></div>
      </Box></In>
    </Stage>
  );
  if (f < 460) return (
    <Stage>
      <In f={f} at={385} out={459}><Cap>Tout dépend si</Cap></In>
      <Row f={f} at={405} emo="🎟" label="les gens achètent tes Game Pass" val="+ €" w={600} />
      <Row f={f} at={431} emo="⏳" label="ils jouent longtemps à ton jeu" val="+ €" w={600} />
    </Stage>
  );
  if (f < 799) return (
    <>
      <Site f={f} at={600} out={799} />
      <Landing f={f} at={588} out={652} />
      <Rec f={f} at={648} out={799} name="00-filtre-30-jours" />
      <Corner f={f} at={665} out={712}><Emo c="📈" size={28} /> TrackBlox</Corner>
      <Corner f={f} at={716} out={760}><Emo c="🗓" size={28} /> filtre : 30 derniers jours</Corner>
      <Corner f={f} at={764} out={799}><Emo c="🔥" size={28} /> les jeux qui explosent</Corner>
    </>
  );
  if (f < 985) return (
    <>
      <Spot f={f} at={801} out={985} thumb="cap/gm_hammer.png" name="Hammer Million Nails" flash={969} rows={[[851, '🗓', 'Sorti il y a', '25 jours'], [883, '👥', 'Joueurs actifs', '6 000'], [931, '💰', 'Il génère', '9 K / mois']]} />
      <Corner f={f} at={969} out={985}><Emo c="📸" size={28} /> screen du jeu</Corner>
    </>
  );
  if (f < 1076) return <Chat f={f} a={985} b={1076} shot="cap/gm_1.jpg" ask="Fais-moi une idée de jeu similaire" idea={IDEA} typeAt={1012} sendAt={1054} />;
  if (f < 1192) return (
    <>
      <Site f={f} at={1076} out={1192} />
      <Rec f={f} at={1076} out={1135} name="09-creategame" from={0.3} rate={1.5} />
      <Rec f={f} at={1135} out={1192} name="09-creategame" from={8.4} rate={1} />
      <Corner f={f} at={1084} out={1135}>⌘V · prompt collé dans Builblox</Corner>
      <Corner f={f} at={1158} out={1192} green>✓ ton jeu est prêt de A à Z</Corner>
    </>
  );
  if (f < 1250) {
    const pub = f >= 1240;
    return (
      <Stage>
        <In f={f} at={1193} out={1249}><Cap>Tu rajoutes des Game Pass</Cap></In>
        <div style={{display: 'flex', gap: 18}}>
          <Pass f={f} at={1196} img="vip" name="VIP" price="749" />
          <Pass f={f} at={1204} img="pets" name="House Pets" price="599" />
          <Pass f={f} at={1212} img="vehicle" name="Vehicle Pack" price="599" />
        </div>
        <In f={f} at={1226} out={1249} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '16px 28px', borderRadius: 20, background: pub ? '#12B76A' : BLUE, color: '#fff', fontFamily: SANS, fontSize: 32, fontWeight: 700}}><Roblox size={34} />{pub ? 'Publié sur Roblox ✓' : 'Publier sur Roblox'}</In>
      </Stage>
    );
  }
  if (f < 1378) return (
    <Stage scale={1} top={140}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <Clip f={f} at={1311} out={1378} src="talk" from={6} rot={-5} />
        <Clip f={f} at={1317} out={1378} src="tier" from={3} rot={0} big />
        <Clip f={f} at={1323} out={1378} src="site" from={20} rot={5} />
      </div>
    </Stage>
  );
  if (f < 1460) return (
    <Stage>
      <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
        <In f={f} at={1380} out={1459}><Box style={{width: 230, height: 330, padding: 0, position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg,#2A2F52,#15161D)'}}>
          <div style={{position: 'absolute', left: 14, top: 14}}><Logo b="tiktok" size={44} flat /></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><Emo c="🔥" size={90} style={{transform: `scale(${1 + 0.08 * Math.sin(f / 4)})`}} /></div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontSize: 40, fontWeight: 700, fontVariantNumeric: 'tabular-nums'}}>{(ci(f, [1386, 1412], [0, 1.2], EXPO)).toFixed(1).replace('.', ',')} M<div style={{fontSize: 20, color: '#8D91A6', fontWeight: 600}}>vues · exemple</div></div>
        </Box></In>
        <In f={f} at={1412} out={1459} style={{fontSize: 70, fontWeight: 700, color: SKY, fontFamily: SANS}}>→</In>
        <In f={f} at={1416} out={1459}><Big cap="Sur ton jeu" color={GREEN} w={380} size={92}>+{nb(ci(f, [1418, 1444], [0, 8400], EXPO))}<div style={{fontSize: 30, color: '#fff', fontWeight: 700, letterSpacing: '-0.02em'}}>joueurs</div></Big></In>
      </div>
      <In f={f} at={1384} out={1459}><Tag light={false}>1 seule vidéo qui perce</Tag></In>
    </Stage>
  );
  if (f < 1556) return <Paid f={f} at={1463} out={1555} a={1503} b={1536} />;
  return <Billion f={f} at={1560} out={1689} c0={1612} c1={1642} tag={1660} />;
};
const full = (f: number) => (
  <>
    <Alert f={f} a={0} b={80} hit={21} now small="Je vais me faire" big="bannir" />
    <Mark f={f} a={82} b={168} icon="coin" small="Sinon Roblox va perdre" big="trop d'argent" emo="💸" />
    <Mark f={f} a={466} b={536} icon="gift" small="Ma méthode, je la donne" big="gratuitement" />
    <Mark f={f} a={538} b={583} icon="bolt" small="C'est devenu" big="tellement facile" />
    <Mark f={f} a={1254} b={1296} icon="trend" small="Et pour le" big="promouvoir" />
    <Alert f={f} a={1692} b={1740} hit={1722} small="Fais-le vite avant qu'ils me" big="bannissent" />
  </>
);
export const Ban: React.FC = () => <Shell cfg={cfg} full={full} panel={panel} />;

