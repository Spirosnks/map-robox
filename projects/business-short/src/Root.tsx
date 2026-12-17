import {FourGen, FG_DUR} from './FourGen';
import React from 'react';
import {Composition} from 'remotion';
import {Short, DURATION} from './Video';
import {Tier, TIER_DUR} from './Tier';
import {Ban, BAN_DUR} from './Ban';
import {SiteVid, SITE_DUR} from './SiteVid';
import {Elle, ELLE_DUR} from './Elle';
import {Dev, DEV_DUR} from './Dev';
import {Xeur, XEUR_DUR} from './Xeur';
import {AstraA, AstraB, AstraX, AstraY, ASTRA_A_DUR, ASTRA_B_DUR, ASTRA_X_DUR, ASTRA_Y_DUR, C4C, C4D, C4S, Danger, DANGER_DUR, Trio, TRIO_DUR, LinkScan, VidScan} from './AstraTalk';
export const Root: React.FC = () => (
  <>
    <Composition id="FourGen" component={FourGen} durationInFrames={FG_DUR} fps={30} width={1080} height={1920} />
      <Composition id="VidScan" component={VidScan} durationInFrames={70} fps={30} width={1080} height={600} />
      <Composition id="LinkScan" component={LinkScan} durationInFrames={129} fps={30} width={1080} height={600} />
      <Composition id="Short" component={Short} durationInFrames={DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Tier" component={Tier} durationInFrames={TIER_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Ban" component={Ban} durationInFrames={BAN_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Site" component={SiteVid} durationInFrames={SITE_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Elle" component={Elle} durationInFrames={ELLE_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Dev" component={Dev} durationInFrames={DEV_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Xeur" component={Xeur} durationInFrames={XEUR_DUR} fps={30} width={1080} height={1920} />
    <Composition id="AstraA" component={AstraA} durationInFrames={ASTRA_A_DUR} fps={30} width={1080} height={1920} />
    <Composition id="AstraB" component={AstraB} durationInFrames={ASTRA_B_DUR} fps={30} width={1080} height={1920} />
    <Composition id="AstraX" component={AstraX} durationInFrames={ASTRA_X_DUR} fps={30} width={1080} height={1920} />
    <Composition id="AstraY" component={AstraY} durationInFrames={ASTRA_Y_DUR} fps={30} width={1080} height={1920} />
    {C4S.map(([id], i) => <Composition key={id} id={id} component={C4C[i]} durationInFrames={C4D[i]} fps={30} width={1080} height={1920} />)}
    <Composition id="Trio" component={Trio} durationInFrames={TRIO_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Danger" component={Danger} durationInFrames={DANGER_DUR} fps={30} width={1080} height={1920} />
  </>
);
