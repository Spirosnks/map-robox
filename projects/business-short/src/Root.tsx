import React from 'react';
import {Composition} from 'remotion';
import {Short, DURATION} from './Video';
export const Root: React.FC = () => <Composition id="Short" component={Short} durationInFrames={DURATION} fps={30} width={1080} height={1920} />;
