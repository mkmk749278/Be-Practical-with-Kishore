import React from 'react';
import {Composition} from 'remotion';
import {Short, FPS, durationOf} from './Short';

export const Root: React.FC = () => (
	<>
		<Composition id="Short" component={Short} width={1080} height={1920} fps={FPS} durationInFrames={durationOf('a')} defaultProps={{variant: 'a' as const}} />
		<Composition id="ShortB" component={Short} width={1080} height={1920} fps={FPS} durationInFrames={durationOf('b')} defaultProps={{variant: 'b' as const}} />
	</>
);
