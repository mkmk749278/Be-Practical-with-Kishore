import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {PARTS} from './scenes/film';
import {DURATION, FPS, s0} from './timing';

// The film in pieces for the GitHub render shards (the parallel-render skill); each cut on a sentence start.
const CUTS = [0, s0(15), s0(29), s0(41), s0(54), s0(70), s0(85), s0(102), s0(116), s0(129), s0(141), DURATION];

const Whole: React.FC = () => <Film parts={PARTS} />;
const piece = (i: number): React.FC => {
	const P: React.FC = () => <Film parts={PARTS} from={CUTS[i]} to={CUTS[i + 1]} />;
	return P;
};
const PIECES = CUTS.slice(0, -1).map((_, i) => piece(i));

export const Root: React.FC = () => (
	<>
		<Composition id="tejas" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
	</>
);
