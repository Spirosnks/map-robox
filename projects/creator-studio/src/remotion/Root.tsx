import React from 'react';
import {Composition} from 'remotion';
import {Auto, AutoProps} from './Auto';

const EMPTY: AutoProps = {video: 'sample.mp4', durationInFrames: 300, words: [], scenes: [], music: null};
export const Root: React.FC = () => (
  <Composition id="Auto" component={Auto as any} fps={30} width={1080} height={1920} durationInFrames={300} defaultProps={EMPTY as any}
    calculateMetadata={({props}: any) => ({durationInFrames: Math.max(30, props.durationInFrames ?? 300)})} />
);
