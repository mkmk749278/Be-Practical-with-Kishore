import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {PARTS} from './scenes/film';
import {DURATION, FPS, s0} from './timing';

// The film in pieces for the render shards, each cut on a sentence start.
const CUTS = [0, s0(11), s0(23), s0(33), s0(42), s0(52), s0(62), s0(70), s0(79), s0(89), s0(96), s0(106), DURATION];
const Whole: React.FC = () => <Film parts={PARTS} />;
const PIECES = CUTS.slice(0, -1).map((a, i): React.FC => () => <Film parts={PARTS} from={a} to={CUTS[i + 1]} />);

export const Root: React.FC = () => (
	<>
		<Composition id="tejas" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		{PIECES.map((P, i) => (
			<Composition key={i} id={`p${i + 1}`} component={P} durationInFrames={CUTS[i + 1] - CUTS[i]} fps={FPS} width={1920} height={1080} />
		))}
	</>
);
