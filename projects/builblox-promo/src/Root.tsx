import React from 'react';
import {Composition} from 'remotion';
import {BuilbloxPromo} from './Video';
export const Root: React.FC = () => (
  <Composition id="BuilbloxPromo" component={BuilbloxPromo} durationInFrames={630} fps={30} width={1920} height={1080} />
);
