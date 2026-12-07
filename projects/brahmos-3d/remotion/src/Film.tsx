import React from 'react';
import {AbsoluteFill, Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {continueRender, delayRender} from 'remotion';
import {CLIPS, Honesty, driftAt, ez, tw} from './kit';
import {OVERLAYS} from './overlays';
import {DURATION} from './timing';

// The film: the edit list's clips (rendered on Modal, 30 fps, in assets/media/clips/) on their words, the overlays on
// theirs, the honesty tag all film long. A cut between two kinds of world (studio and sky) dissolves over DIS frames,
// the outgoing clip held on its last frame; inside one world the cuts are hard.
const DIS = 10;

let fontsStarted = false;
const loadFonts = () => {
	if (fontsStarted) return;
	fontsStarted = true;
	const h = delayRender('fonts');
	Promise.all([
		...['600', '700', '800'].map((w) => loadFont({family: 'Inter Tight', url: staticFile(`fonts/inter-tight-latin-${w}-normal.woff2`), weight: w})),
		loadFont({family: 'EB Garamond', url: staticFile('fonts/eb-garamond-latin-600-normal.woff2'), weight: '600'}),
		loadFont({family: 'JetBrains Mono', url: staticFile('fonts/jetbrains-mono-latin-700-normal.woff2'), weight: '700'}),
	]).then(() => continueRender(h));
};

const DISSOLVE = new Set(['c05_rooms', 'c08_scooter', 'c09_fast', 'c12_ranvir', 'c18_air', 'c20_tube', 'c21_philippines', 'c26_close']);

const ClipVideo: React.FC<{name: string; dur: number; fadeIn: number}> = ({name, dur, fadeIn}) => {
	const f = useCurrentFrame();
	const src = staticFile(`assets/media/clips/${name}.mp4`);
	const op = fadeIn ? tw(f, 0, fadeIn, 0, 1, ez.sweep) : 1;
	const s = driftAt(name, Math.min(f, dur - 1));
	return (
		<AbsoluteFill style={{opacity: op, transform: s === 1 ? undefined : `scale(${s})`}}>
			{f < dur ? <OffthreadVideo src={src} muted /> : <Freeze frame={dur - 2}><OffthreadVideo src={src} muted /></Freeze>}
		</AbsoluteFill>
	);
};

const Win: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
	const f = useCurrentFrame();
	if (f < a || f >= b) return null;
	return <AbsoluteFill style={{opacity: tw(f, b - 10, b, 1, 0, ez.leave)}}>{children}</AbsoluteFill>;
};

export const Film: React.FC<{from?: number; to?: number}> = ({from = 0, to = DURATION}) => {
	loadFonts();
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{CLIPS.map((c, i) => {
				const next = CLIPS[i + 1];
				const tail = next && DISSOLVE.has(next.name) ? DIS : 0;
				const dur = c.end - c.start;
				if (c.end + tail <= from || c.start >= to) return null;
				return (
					<Sequence key={c.name} from={c.start - from} durationInFrames={dur + tail} name={c.name}>
						<ClipVideo name={c.name} dur={dur} fadeIn={i > 0 && DISSOLVE.has(c.name) ? DIS : 0} />
					</Sequence>
				);
			})}
			{OVERLAYS.map((ov, i) =>
				ov.to <= from || ov.from >= to ? null : (
					<Sequence key={ov.name + i} from={-from} durationInFrames={DURATION} name={ov.name} layout="none">
						<Win a={ov.from} b={ov.to}>{ov.el}</Win>
					</Sequence>
				),
			)}
			<Honesty text="3D ILLUSTRATION" />
		</AbsoluteFill>
	);
};
