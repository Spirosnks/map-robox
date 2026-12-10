import React from 'react';
import {WORDS} from './words_site';
import {Cfg, Corner, Emo, Mark, Rec, Shell, Spot} from './Kit';
import {Billion, Home, Landing, Paid, Site} from './Common';

/* « Tu savais que sur ce site tu peux voir combien gagne n'importe quel jeu Roblox ? » */
export const SITE_DUR = 1212;
const cfg: Cfg = {
  src: 'src/site.mp4', dur: SITE_DUR, words: WORDS as any,
  hot: /^(site|gagne|Roblox|TrackBlox|builblox\.com|jours|explosent|joueurs|actifs|10K|pire|côté|prompt|IA|entier|minutes|excuse|l'argent|rémunère|Pass|dinguerie|1,7|milliard|interdit|Abonne-toi|2)[.,?!»]*$/i,
  splits: [[110, 436], [508, 690], [852, 946], [985, 1110]],
  sfx: [['s_alert', 0, 0.5], ['s_chime', 67, 0.2], ['s_swish2', 110, 0.2], ['s_swish3', 140, 0.16], ['s_tap', 218, 0.3], ['s_swish1', 279, 0.18], ['s_pop', 329, 0.22], ['s_pop', 361, 0.22], ['s_ding', 410, 0.18], ['s_swish2', 436, 0.18], ['s_thump', 448, 0.26],
    ['s_swish3', 508, 0.2], ['s_tap', 606, 0.26], ['s_chime', 640, 0.22], ['s_swish1', 690, 0.18], ['s_thump', 693, 0.26], ['s_chime', 815, 0.2], ['s_swish2', 852, 0.2], ['s_pop', 899, 0.22], ['s_pop', 926, 0.22], ['s_swish3', 946, 0.18], ['s_pop', 966, 0.24],
    ['s_swish1', 985, 0.2], ['s_chime', 1062, 0.22], ['s_swish2', 1110, 0.18], ['s_thump', 1152, 0.3], ['s_ding', 1191, 0.18]],
};
const panel = (f: number) => {
  if (f < 279) return (
    <>
      <Site f={f} at={116} out={279} />
      <Landing f={f} at={112} out={144} />
      <Rec f={f} at={140} out={279} name="00-filtre-30-jours" from={0.15} />
      <Corner f={f} at={127} out={186}><Emo c="📈" size={28} /> TrackBlox</Corner>
      <Corner f={f} at={191} out={236}><Emo c="🗓" size={28} /> filtre : 30 derniers jours</Corner>
      <Corner f={f} at={240} out={279}><Emo c="🔥" size={28} /> les jeux qui explosent</Corner>
    </>
  );
  if (f < 436) return <Spot f={f} at={281} out={436} thumb="cap/gm_train.png" name="Realistic Train Crashing" rows={[[329, '🗓', 'Sorti il y a', '22 jours'], [361, '👥', 'Joueurs actifs', '7 000'], [410, '💰', 'Il génère', '10 K / mois']]} />;
  if (f < 690) return (
    <>
      <Site f={f} at={510} out={690} />
      <Rec f={f} at={512} out={600} name="09-creategame" from={0.2} rate={1.1} />
      <Rec f={f} at={600} out={690} name="09-creategame" from={5.5} rate={1.6} />
      <Corner f={f} at={520} out={598}>tape ton prompt</Corner>
      <Corner f={f} at={602} out={646}>l'IA crée ton jeu entier</Corner>
      <Corner f={f} at={650} out={690} green>✓ en quelques minutes</Corner>
    </>
  );
  if (f < 946) return <Paid f={f} at={856} out={945} a={897} b={924} verb="te rémunère" />;
  return <Billion f={f} at={988} out={1109} c0={1028} c1={1060} tag={1084} />;
};
const full = (f: number) => (
  <>
    <Mark f={f} a={0} b={108} now icon="eye" small="Ce site montre combien gagne" big="chaque jeu Roblox" emo="💰" />
    <Mark f={f} a={440} b={508} icon="bolt" small="Et le pire, c'est ce qu'il y a" big="juste à côté" hot />
    <Mark f={f} a={692} b={740} icon="check" small="Plus aucune" big="excuse" hot />
    <Mark f={f} a={806} b={852} icon="coin" small="Tu peux gagner" big="de l'argent" emo="💰" />
    <Mark f={f} a={950} b={985} icon="bolt" small="Franchement, c'est une" big="dinguerie" emo="🤯" />
    <Mark f={f} a={1113} b={1168} icon="ban" small="Ce site devrait être" big="interdit" hot emo="🚫" />
    <Mark f={f} a={1170} b={1212} icon="bell" small="Abonne-toi pour la" big="partie 2" />
  </>
);
export const SiteVid: React.FC = () => <Shell cfg={cfg} full={full} panel={panel} />;
