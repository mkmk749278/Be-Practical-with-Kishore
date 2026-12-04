import React from 'react';
import {Composition} from 'remotion';
import {Film, type Part} from './Film';
import {p1} from './scenes/p1_open';
import {p2} from './scenes/p2_ch1';
import {p3} from './scenes/p3_ch2';
import {p4} from './scenes/p4_ch3';
import {p5} from './scenes/p5_ch4_end';
import {Fan3D} from './parts/Fan3D';
import {DURATION, FPS, s0} from './timing';

// The film in parts for the GitHub render shards; each part starts on a chapter's first sentence (word_map.md).
const parts: Part[] = [p1, p2, p3, p4, p5];
const CUTS = [0, s0(19), s0(49), s0(94), s0(129), s0(165), s0(181), DURATION]; // ch.1 … ch.5, the landing

const Whole: React.FC = () => <Film parts={parts} />;
const piece = (i: number): React.FC => {
	const P: React.FC = () => <Film parts={parts} from={CUTS[i]} to={CUTS[i + 1]} />;
	return P;
};
const PIECES = CUTS.slice(0, -1).map((_, i) => piece(i));

export const Root: React.FC = () => (
	<>
		<Composition id="grid" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
		{/* dev: single builds checked as stills */}
		<Composition id="dev-fan" component={DevFan} durationInFrames={600} fps={FPS} width={1920} height={1080} />
	</>
);

const DevFan: React.FC = () => <Fan3D start={0} push={[0, 600]} />;
