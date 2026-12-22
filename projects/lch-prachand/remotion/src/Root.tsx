import React from 'react';
import {Composition} from 'remotion';
import {Film, type Part} from './Film';
import {p1} from './scenes/p1_open';
import {p2} from './scenes/p2_kargil';
import {p3} from './scenes/p3_sea';
import {p4} from './scenes/p4_rhyme';
import {p5} from './scenes/p5_climb';
import {p6} from './scenes/p6_order';
import {p7} from './scenes/p7_end';
import {DURATION, FPS, s0} from './timing';

// The film in pieces for the GitHub render shards (the parallel-render skill); cuts on chapter-opening sentences.
const parts: Part[] = [p1, p2, p3, p4, p5, p6, p7];
const CUTS = [0, s0(15), s0(27), s0(46), s0(60), s0(72), s0(86), s0(94), s0(106), s0(117), s0(129), s0(141), s0(148), DURATION];

const Whole: React.FC = () => <Film parts={parts} />;
const piece = (i: number): React.FC => {
	const P: React.FC = () => <Film parts={parts} from={CUTS[i]} to={CUTS[i + 1]} />;
	return P;
};
const PIECES = CUTS.slice(0, -1).map((_, i) => piece(i));

export const Root: React.FC = () => (
	<>
		<Composition id="lch" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
	</>
);
