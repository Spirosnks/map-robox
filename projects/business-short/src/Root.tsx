import React from 'react';
import {Composition} from 'remotion';
import {Short, DURATION} from './Video';
import {Tier, TIER_DUR} from './Tier';
import {Ban, BAN_DUR} from './Ban';
import {SiteVid, SITE_DUR} from './SiteVid';
import {Elle, ELLE_DUR} from './Elle';
import {Dev, DEV_DUR} from './Dev';
import {Xeur, XEUR_DUR} from './Xeur';
export const Root: React.FC = () => (
  <>
    <Composition id="Short" component={Short} durationInFrames={DURATION} fps={30} width={1080} height={1920} />
    <Composition id="Tier" component={Tier} durationInFrames={TIER_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Ban" component={Ban} durationInFrames={BAN_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Site" component={SiteVid} durationInFrames={SITE_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Elle" component={Elle} durationInFrames={ELLE_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Dev" component={Dev} durationInFrames={DEV_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Xeur" component={Xeur} durationInFrames={XEUR_DUR} fps={30} width={1080} height={1920} />
  </>
);
