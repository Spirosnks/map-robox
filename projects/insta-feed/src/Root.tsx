import React from 'react';
import {Composition} from 'remotion';
import {Launch, LAUNCH_DUR} from './Launch';
import {Astra, ASTRA_DUR} from './Astra';
import {POSTS, Post, Profile, Reel, Reel3D, ReelTrack} from './posts';

export const Root: React.FC = () => (
  <>
    {Object.keys(POSTS).map((id) => <Composition key={id} id={id} component={Post as any} defaultProps={{id}} width={1080} height={1350} fps={30} durationInFrames={210} />)}
    <Composition id="reel-1-games" component={Reel} width={1080} height={1920} fps={30} durationInFrames={376} />
    <Composition id="reel-2-3d-model" component={Reel3D} width={1080} height={1920} fps={30} durationInFrames={300} />
    <Composition id="reel-3-trackblox" component={ReelTrack} width={1080} height={1920} fps={30} durationInFrames={340} />
    <Composition id="profile-mockup" component={Profile} width={1080} height={1920} fps={30} durationInFrames={290} />
    <Composition id="launch-model" component={Launch} width={1920} height={1080} fps={30} durationInFrames={LAUNCH_DUR} />
    <Composition id="launch-astra" component={Astra} width={1920} height={1080} fps={30} durationInFrames={ASTRA_DUR} />
  </>
);
