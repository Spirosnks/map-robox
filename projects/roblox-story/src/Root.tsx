import React from 'react';
import {Composition} from 'remotion';
import {Story} from './Video';
import {DURATION} from './t';
export const Root: React.FC = () => <Composition id="Story" component={Story} durationInFrames={DURATION} fps={30} width={1920} height={1080} />;
