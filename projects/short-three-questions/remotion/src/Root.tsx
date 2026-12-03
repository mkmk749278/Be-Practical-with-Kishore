import React from 'react';
import {Composition} from 'remotion';
import {Short, FPS, DURATION} from './Short';

export const Root: React.FC = () => (
	<Composition id="Short" component={Short} width={1080} height={1920} fps={FPS} durationInFrames={DURATION} />
);
