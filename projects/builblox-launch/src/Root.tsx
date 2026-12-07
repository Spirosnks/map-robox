import React from 'react';
import {Composition} from 'remotion';
import {BuilbloxLaunch, DURATION} from './Video';
export const Root: React.FC = () => (
  <Composition id="BuilbloxLaunch" component={BuilbloxLaunch} durationInFrames={DURATION} fps={30} width={1920} height={1080} />
);
