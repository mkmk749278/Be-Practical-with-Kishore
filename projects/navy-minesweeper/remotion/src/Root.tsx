import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {PARTS} from './scenes/film';
import {DURATION, FPS, s0} from './timing';

// The film in pieces for the render shards, each cut on a sentence start.
const CUTS = [0, s0(12), s0(21), s0(31), s0(41), s0(50), s0(63), s0(74), s0(86), s0(98), s0(108), s0(119), DURATION];
const Whole: React.FC = () => <Film parts={PARTS} />;
const PIECES = CUTS.slice(0, -1).map((a, i): React.FC => () => <Film parts={PARTS} from={a} to={CUTS[i + 1]} />);

export const Root: React.FC = () => (
	<>
		<Composition id="minesweeper" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
	</>
);
