import React from 'react';
import {Composition} from 'remotion';
import {TrackBlox} from './Video';
import {DURATION} from './t';
export const Root: React.FC = () => <Composition id="TrackBlox" component={TrackBlox} durationInFrames={DURATION} fps={30} width={1920} height={1080} />;
