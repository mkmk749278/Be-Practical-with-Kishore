import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {DURATION, FPS, S} from './timing';

// The whole film, and pieces cut on chapter-opening sentences for checks (the parallel-render skill renders the whole
// composition in 30 s shards).
const CUTS = [0, S(12), S(29), S(46), S(59), S(62), S(72), S(82), DURATION];
const piece = (i: number): React.FC => {
	const P: React.FC = () => <Film from={CUTS[i]} to={CUTS[i + 1]} />;
	return P;
};
const PIECES = CUTS.slice(0, -1).map((_, i) => piece(i));
const Whole: React.FC = () => <Film />;

export const Root: React.FC = () => (
	<>
		<Composition id="brahmos" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
	</>
);
