import React from 'react';
import {Composition} from 'remotion';
import {Short, FPS, SHORTS, durationOf} from './Short';

// One composition per Short, named by its folder (s1-carrier-1961 …).
export const Root: React.FC = () => (
	<>
		{SHORTS.map((d) => (
			<Composition key={d.id} id={d.id} component={Short} width={1080} height={1920} fps={FPS} durationInFrames={durationOf(d)} defaultProps={{id: d.id}} />
		))}
	</>
);
