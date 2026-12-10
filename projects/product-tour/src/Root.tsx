import React from 'react';
import {Composition} from 'remotion';
import {Tour} from './Tour';
import data from './data.json';
export const Root: React.FC = () => <Composition id="tour" component={Tour} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(data.total * 30)} />;
