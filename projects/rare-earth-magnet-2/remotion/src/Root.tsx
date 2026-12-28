import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {PARTS} from './scenes/film';
import {DURATION, FPS, s0} from './timing';

// The film in pieces for the render shards, each cut on a sentence start.
const CUTS = [0, s0(15), s0(27), s0(37), s0(51), s0(62), s0(75), s0(84), s0(97), s0(108), s0(118), s0(129), DURATION];
const Whole: React.FC = () => <Film parts={PARTS} />;
const PIECES = CUTS.slice(0, -1).map((a, i): React.FC => () => <Film parts={PARTS} from={a} to={CUTS[i + 1]} />);

export const Root: React.FC = () => (
	<>
		<Composition id="magnet2" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
	</>
);
