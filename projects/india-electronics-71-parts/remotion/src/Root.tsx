import React from 'react';
import {Composition} from 'remotion';
import {Film, type Part} from './Film';
import {c1, c2} from './scenes/c1_open';
import {c3} from './scenes/c3_board';
import {c4} from './scenes/c4_bare';
import {c6} from './scenes/c6_end';
import {DURATION, FPS, s0} from './timing';

// The film in pieces for the GitHub render shards (the parallel-render skill); each cut on a sentence start.
const parts: Part[] = [c1, c2, c3, c4, c6];
const CUTS = [0, s0(13), s0(21), s0(32), s0(39), s0(50), s0(61), s0(72), s0(82), s0(90), s0(100), s0(105), s0(116), s0(124), s0(134), s0(144), s0(154), s0(163), s0(176), s0(187), DURATION];

const Whole: React.FC = () => <Film parts={parts} />;
const piece = (i: number): React.FC => {
	const P: React.FC = () => <Film parts={parts} from={CUTS[i]} to={CUTS[i + 1]} />;
	return P;
};
const PIECES = CUTS.slice(0, -1).map((_, i) => piece(i));

export const Root: React.FC = () => (
	<>
		<Composition id="electronics" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
	</>
);
