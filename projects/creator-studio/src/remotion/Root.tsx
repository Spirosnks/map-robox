import React from 'react';
import {Composition} from 'remotion';
import {Auto, AutoProps, Clip, CLIP_SECONDS} from './Auto';

const EMPTY: AutoProps = {video: 'sample.mp4', durationInFrames: 300, words: [], scenes: [], music: null};
export const Root: React.FC = () => (
  <>
  <Composition id="Clip" component={Clip as any} fps={30} width={1000} height={790} durationInFrames={150} defaultProps={{clip: 'players', durationInFrames: 150} as any}
    calculateMetadata={({props}: any) => { const d = Math.round(30 * (CLIP_SECONDS[props.clip] ?? 5)); return {durationInFrames: d, props: {...props, durationInFrames: d}}; }} />
  <Composition id="Auto" component={Auto as any} fps={30} width={1080} height={1920} durationInFrames={300} defaultProps={EMPTY as any}
    calculateMetadata={({props}: any) => ({durationInFrames: Math.max(30, props.durationInFrames ?? 300)})} />
  </>
);
