import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {PARTS} from './scenes/film';
import {DURATION, FPS} from './timing';

const Whole: React.FC = () => <Film parts={PARTS} />;

export const Root: React.FC = () => <Composition id="wheel" component={Whole} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} />;
