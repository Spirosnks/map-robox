import React from 'react';
import {Composition} from 'remotion';
import {BuilbloxClassic, BuilbloxGlass} from './Video';
import {DURATION} from './t';
export const Root: React.FC = () => (
  <>
  <Composition id="BuilbloxClassic" component={BuilbloxClassic} durationInFrames={DURATION} fps={30} width={1920} height={1080} />
  <Composition id="BuilbloxGlass" component={BuilbloxGlass} durationInFrames={DURATION} fps={30} width={1920} height={1080} />
  </>
);
