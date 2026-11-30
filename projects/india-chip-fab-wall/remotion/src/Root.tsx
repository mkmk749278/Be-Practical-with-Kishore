import React from 'react';
import {Composition} from 'remotion';
import {Film, type Part} from './Film';
import {p1} from './scenes/p1_open_ch1';
import {p2} from './scenes/p2_ch2';
import {p3} from './scenes/p3_ch3';
import {DURATION, FPS, s0} from './timing';

// The film in parts for the GitHub render shards; each part starts on a chapter's first sentence (vo/chapters.tsv).
const parts: Part[] = [p1, p2, p3];
const P1_END = s0(33); // chapter 2
const P2_END = s0(62); // chapter 3
const P3_END = s0(117); // chapter 4

const Whole: React.FC = () => <Film parts={parts} />;
const Part1: React.FC = () => <Film parts={parts} from={0} to={P1_END} />;
const Part2: React.FC = () => <Film parts={parts} from={P1_END} to={P2_END} />;
const Part3: React.FC = () => <Film parts={parts} from={P2_END} to={P3_END} />;

export const Root: React.FC = () => (
	<>
		<Composition id="chip" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />
		<Composition id="p1" component={Part1} durationInFrames={P1_END} fps={FPS} width={1920} height={1080} />
		<Composition id="p2" component={Part2} durationInFrames={P2_END - P1_END} fps={FPS} width={1920} height={1080} />
		<Composition id="p3" component={Part3} durationInFrames={P3_END - P2_END} fps={FPS} width={1920} height={1080} />
	</>
);
