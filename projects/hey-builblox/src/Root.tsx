import React from 'react';
import {Composition} from 'remotion';
import {HeyBuilblox} from './Video';
import {DURATION} from './t';
import {Cover, CoverSimple} from './Cover';
export const Root: React.FC = () => (
  <>
    <Composition id="HeyBuilblox" component={HeyBuilblox} durationInFrames={DURATION} fps={30} width={1920} height={1080} />
    <Composition id="Cover" component={Cover} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CoverSimple" component={CoverSimple} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CoverFr" component={Cover} defaultProps={{fr: true}} durationInFrames={1} fps={30} width={1080} height={1920} />
  </>
);
