import React from 'react';
import {WORDS} from './words_xeur';
import {Big, Cfg, Corner, Emo, GREEN, In, Mark, Rec, Roll, Shell, Spot, Stage, Tag} from './Kit';
import {Landing, Paid, Site} from './Common';

/* « Voilà comment te faire 6 à 7 000 € en plus par mois en bossant 2 à 3 h par jour » */
export const XEUR_DUR = 1112;
const cfg: Cfg = {
  src: 'src/xeur.mp4', dur: XEUR_DUR, words: WORDS as any,
  hot: /^(7|000|euros|mois|heures|jour|rien|enregistre|builblox\.com|TrackBlox|jours|explose|joueurs|actifs|10K|coder|l'IA|Builblox|idée|construit|Studio|testes|publies|paie|Pass|jouent|top|million|monde)[.,?!»]*$/i,
  splits: [[264, 526], [659, 870], [876, 970], [974, 1060]],
  sfx: [['s_alert', 0, 0.5], ['s_swish2', 104, 0.18], ['s_thump', 167, 0.24], ['s_swish3', 264, 0.2], ['s_swish1', 316, 0.16], ['s_tap', 355, 0.26], ['s_swish2', 420, 0.18], ['s_pop', 454, 0.22], ['s_chime', 506, 0.22], ['s_thump', 529, 0.26], ['s_thump', 629, 0.24],
    ['s_swish3', 659, 0.2], ['s_tap', 722, 0.26], ['s_swish1', 764, 0.16], ['s_chime', 845, 0.22], ['s_swish2', 876, 0.2], ['s_pop', 922, 0.22], ['s_pop', 953, 0.22], ['s_swish3', 974, 0.18], ['s_chime', 1033, 0.24], ['s_thump', 1064, 0.28]],
};
const panel = (f: number) => {
  if (f < 420) return (
    <>
      <Site f={f} at={270} out={420} />
      <Landing f={f} at={266} out={318} />
      <Rec f={f} at={314} out={420} name="00-filtre-30-jours" from={0.15} />
      <Corner f={f} at={270} out={312}>Étape 1</Corner>
      <Corner f={f} at={322} out={352}><Emo c="📈" size={28} /> TrackBlox</Corner>
      <Corner f={f} at={356} out={392}><Emo c="🗓" size={28} /> filtre : 30 derniers jours</Corner>
      <Corner f={f} at={396} out={420}><Emo c="🔥" size={28} /> un jeu qui explose</Corner>
    </>
  );
  if (f < 526) return <Spot f={f} at={422} out={526} thumb="cap/gm_train.png" name="Realistic Train Crashing" rows={[[454, '👥', 'Joueurs actifs', '7 000'], [506, '💰', 'Il génère déjà', '+10 K / mois']]} />;
  if (f < 870) return (
    <>
      <Site f={f} at={690} out={870} />
      <Landing f={f} at={661} out={716} />
      <Rec f={f} at={712} out={764} name="09-creategame" from={0.2} rate={1.3} />
      <Rec f={f} at={764} out={817} name="09-creategame" from={5.5} rate={1.6} />
      <Rec f={f} at={817} out={870} name="09-creategame" from={8.4} rate={1} />
      <Corner f={f} at={722} out={762}>tu décris ton idée de jeu</Corner>
      <Corner f={f} at={768} out={815}>l'IA construit tout</Corner>
      <Corner f={f} at={821} out={843}>tu le testes</Corner>
      <Corner f={f} at={845} out={870} green>✓ publié sur Roblox</Corner>
    </>
  );
  if (f < 970) return <Paid f={f} at={878} out={969} a={920} b={951} />;
  return (
    <Stage>
      <In f={f} at={976} out={1029}><Tag><Emo c="🏆" size={30} /> Top 1 000 des jeux Roblox</Tag></In>
      <In f={f} at={1030} out={1060}><Big cap={<><Emo c="🏆" size={26} /> Top 1 000 des jeux Roblox</>} color={GREEN} w={760} size={150}>≈ <Roll text="1" f={f} at={1031} gap={1} dur={10} /> M<span style={{fontSize: 54, color: '#fff'}}> / an</span></Big></In>
    </Stage>
  );
};
const full = (f: number) => (
  <>
    <Mark f={f} a={0} b={102} now icon="coin" small="Comment te faire" big="6 à 7 000 € / mois" emo="💰" />
    <Mark f={f} a={104} b={165} icon="bolt" small="En bossant seulement" big="2 à 3 h par jour" />
    <Mark f={f} a={167} b={262} icon="gift" small="Tu peux commencer sans rien" big="enregistre la vidéo" />
    <Mark f={f} a={529} b={627} icon="code" small="Pas des mois à le" big="coder" hot />
    <Mark f={f} a={629} b={659} icon="bolt" small="Tu vas utiliser" big="l'IA" emo="🤖" />
    <Mark f={f} a={1064} b={1112} icon="check" small="Il y a de la place pour" big="tout le monde" />
  </>
);
export const Xeur: React.FC = () => <Shell cfg={cfg} full={full} panel={panel} />;
