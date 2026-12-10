import React from 'react';
import {WORDS} from './words_ban';
import {BLUE, Big, Box, Cap, Cfg, Chat, Corner, EXPO, Emo, GREEN, In, Logo, Mark, Rec, Roblox, Row, SANS, SKY, Shell, Spot, Stage, Tag, ci, nb, sp} from './Kit';
import {Billion, Home, Paid, Site} from './Common';

/* « Je vais me faire bannir de Roblox si je vous partage cette méthode » */
export const BAN_DUR = 1740;
const cfg: Cfg = {
  src: 'src/ban.mp4', dur: BAN_DUR, words: WORDS as any,
  hot: /^(bannir|bannissent|Roblox|d'argent|populaire|euros|pass|longtemps|gratuitement|facile|buildblocks\.com|Trackblox|jours|explosent|joueurs|9K|screen|ChatGPT|similaire|prompt|Buildblocks|prêt|publies|créateurs|TikTok|perce|milliers|paie|1,7|milliard|vite)[.,?!»]*$/i,
  splits: [[200, 460], [583, 1250], [1296, 1690]],
  sfx: [['s_thump', 21, 0.28], ['s_swish1', 80, 0.18], ['s_swish2', 200, 0.2], ['s_pop', 206, 0.22], ['s_pop', 226, 0.22], ['s_chime', 303, 0.2], ['s_thump', 350, 0.28], ['s_pop', 409, 0.22], ['s_pop', 433, 0.22], ['s_swish3', 460, 0.18], ['s_chime', 502, 0.2], ['s_pop', 556, 0.22],
    ['s_swish1', 583, 0.2], ['s_swish2', 648, 0.16], ['s_tap', 729, 0.3], ['s_swish3', 799, 0.18], ['s_pop', 851, 0.22], ['s_pop', 883, 0.22], ['s_ding', 931, 0.18], ['s_thump', 969, 0.26], ['s_swish1', 985, 0.18], ['s_tap', 1052, 0.3], ['s_swish2', 1076, 0.18], ['s_pop', 1086, 0.24], ['s_swish3', 1135, 0.18], ['s_chime', 1160, 0.22],
    ['s_pop', 1196, 0.22], ['s_pop', 1204, 0.22], ['s_pop', 1212, 0.22], ['s_tap', 1238, 0.3], ['s_swish1', 1250, 0.18], ['s_swish2', 1296, 0.2], ['s_pop', 1313, 0.22], ['s_pop', 1321, 0.22], ['s_pop', 1329, 0.22], ['s_chime', 1362, 0.2], ['s_swish3', 1378, 0.18], ['s_ding', 1410, 0.18], ['s_chime', 1440, 0.2],
    ['s_swish1', 1460, 0.18], ['s_pop', 1505, 0.22], ['s_pop', 1538, 0.22], ['s_swish2', 1556, 0.18], ['s_chime', 1640, 0.22], ['s_swish3', 1690, 0.2], ['s_thump', 1724, 0.28]],
};
const IDEA = 'Un jeu où tu élèves des animaux, tu les vends et tu agrandis ta ferme. Map colorée, boutique et classement.';
const Pass: React.FC<{f: number; at: number; emo: string; name: string; price: string}> = ({f, at, emo, name, price}) => (
  <In f={f} at={at} hold><Box style={{width: 190, padding: '20px 0 18px', textAlign: 'center'}}>
    <Emo c={emo} size={76} />
    <div style={{fontSize: 28, fontWeight: 700, marginTop: 10}}>{name}</div>
    <div style={{fontSize: 26, fontWeight: 700, color: GREEN, marginTop: 4}}>{price} R$</div>
  </Box></In>
);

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
      <In f={f} at={287} out={382}><Big cap={<><Roblox size={22} color="#8D91A6" /> Roblox peut te verser</>} w={640} size={108}>+{nb(ci(f, [288, 306], [0, 10000], EXPO))} €<span style={{fontSize: 40, color: '#fff'}}> / mois</span></Big></In>
      <In f={f} at={346} out={382}><Box light style={{width: 640, padding: '16px 30px 20px', textAlign: 'center'}}>
        <Cap style={{color: '#6B7385'}}>Et parfois même</Cap>
        <div style={{fontSize: 96, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1.1, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>{nb(ci(f, [348, 364], [10000, 200000], EXPO))} €<span style={{fontSize: 38}}> / mois</span></div>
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
      <Home f={f} at={588} out={652} />
      <Rec f={f} at={648} out={799} name="00-filtre-30-jours" />
      <Corner f={f} at={665} out={712}><Emo c="📈" size={28} /> TrackBlox</Corner>
      <Corner f={f} at={716} out={760}><Emo c="🗓" size={28} /> filtre : 30 derniers jours</Corner>
      <Corner f={f} at={764} out={799}><Emo c="🔥" size={28} /> les jeux qui explosent</Corner>
    </>
  );
  if (f < 985) return (
    <>
      <Spot f={f} at={801} out={985} thumb="cap/gm_1.jpg" flash={969} rows={[[851, '🗓', 'Sorti il y a', '25 jours'], [883, '👥', 'Joueurs actifs', '6 000'], [931, '💰', 'Il génère', '9 K / mois']]} />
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
          <Pass f={f} at={1196} emo="👑" name="VIP" price="399" />
          <Pass f={f} at={1204} emo="💰" name="x2 Cash" price="199" />
          <Pass f={f} at={1212} emo="🚀" name="Turbo" price="99" />
        </div>
        <In f={f} at={1226} out={1249} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '16px 28px', borderRadius: 20, background: pub ? '#12B76A' : BLUE, color: '#fff', fontFamily: SANS, fontSize: 32, fontWeight: 700}}><Roblox size={34} />{pub ? 'Publié sur Roblox ✓' : 'Publier sur Roblox'}</In>
      </Stage>
    );
  }
  if (f < 1378) return (
    <Stage>
      <In f={f} at={1298} out={1377}><Cap>Fais tester ton jeu à des créateurs</Cap></In>
      <div style={{display: 'flex', gap: 18}}>
        {['😎', '🧑‍💻', '🎬'].map((e, i) => <In key={i} f={f} at={1311 + i * 8} hold><Box style={{width: 190, padding: '20px 0 18px', textAlign: 'center'}}>
          <div style={{width: 96, height: 96, borderRadius: 48, background: ['#3B4BC8', '#7A3FC8', '#C83F6B'][i], margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Emo c={e} size={62} /></div>
          <div style={{fontSize: 25, fontWeight: 700, marginTop: 12}}>Créateur</div>
          <div style={{fontSize: 21, fontWeight: 600, color: GREEN, marginTop: 2, opacity: sp(f, 1334 + i * 6)}}>teste ton jeu ✓</div>
        </Box></In>)}
      </div>
      <In f={f} at={1358} out={1377}><Tag><Logo b="tiktok" size={34} flat /> ils en parlent sur TikTok</Tag></In>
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
    <Mark f={f} a={3} b={80} icon="ban" small="Je vais me faire" big="bannir" hot sub="de Roblox" />
    <Mark f={f} a={82} b={168} icon="coin" small="Sinon Roblox va perdre" big="trop d'argent" emo="💸" />
    <Mark f={f} a={466} b={536} icon="gift" small="Ma méthode, je la donne" big="gratuitement" />
    <Mark f={f} a={538} b={583} icon="bolt" small="C'est devenu" big="tellement facile" />
    <Mark f={f} a={1254} b={1296} icon="trend" small="Et pour le" big="promouvoir" />
    <Mark f={f} a={1692} b={1740} icon="ban" small="Fais-le vite avant qu'ils me" big="bannissent" hot />
  </>
);
export const Ban: React.FC = () => <Shell cfg={cfg} full={full} panel={panel} />;

