import React from 'react';
import {Composition} from 'remotion';
import {Film, type Part} from './Film';
import {p1} from './scenes/p1_open_ch1';
import {p2} from './scenes/p2_ch2';
import {p3} from './scenes/p3_ch3';
import {p4} from './scenes/p4_ch4_ch5';
import {p5} from './scenes/p5_end';
import {DURATION, FPS, s0} from './timing';

// The film in parts for the GitHub render shards; each part starts on a chapter's first sentence (vo/chapters.tsv).
const parts: Part[] = [p1, p2, p3, p4, p5];
const CUTS = [0, s0(33), s0(62), s0(117), s0(167), DURATION]; // ch.2, ch.3, ch.4, the landing

const Whole: React.FC = () => <Film parts={parts} />;
const piece = (i: number): React.FC => {
	const C: React.FC = () => <Film parts={parts} from={CUTS[i]} to={CUTS[i + 1]} />;
	return C;
};
const PIECES = [0, 1, 2, 3, 4].map(piece);

export const Root: React.FC = () => (
	<>
		<Composition id="chip" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
	</>
);
