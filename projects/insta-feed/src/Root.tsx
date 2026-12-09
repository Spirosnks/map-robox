import React from 'react';
import {Composition} from 'remotion';
import {POSTS, Post, Reel} from './posts';

export const Root: React.FC = () => (
  <>
    {Object.keys(POSTS).map((id) => <Composition key={id} id={id} component={Post as any} defaultProps={{id}} width={1080} height={1350} fps={30} durationInFrames={180} />)}
    <Composition id="reel-1" component={Reel} width={1080} height={1920} fps={30} durationInFrames={320} />
  </>
);
