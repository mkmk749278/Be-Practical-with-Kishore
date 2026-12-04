import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {camFit} from '../../../../../lib/remotion/map';
import type {Part} from '../Film';
import {DocPage} from '../parts/doc';
import {Clip, ez, Hero, tw} from '../parts/kit';
import {LL, MapScene} from '../parts/map';
import {FatigueDial, FlameBars, Lag, LoadLine, LowLoadSigns, OldJob, Switch, Ticks} from '../parts/sheet';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {big, clip, crOf, draw, lab, pre, shot, tag} from './common';

// Chapter 2 "The machine built to stand still" (S49–S93), word_map.md rows 37–58.
// Heroes (Blender on Modal, prepared to 60 fps in assets/media/clips/): H1_header (0–599: dolly, heat 90→480),
// H1_weld (0–479: cracks glow in turn from 120), each tagged ILLUSTRATION.
const at = (word: number, start: number, l: number) => word - start + l;
const CEA = 'CEA COMMITTEE · DRAFT REPORT';

/** S63–S65: the cold header breathes: steel grows warm and larger, shrinks back cool, then both, faster */
const Breathe: React.FC<{dur: number; grow: number; shrink: number; both: number}> = ({dur, grow, shrink, both}) => {
	const f = useCurrentFrame();
	const pulse = (a: number, len: number) => tw(f, a, a + len * 0.45, 0, 1, ez.sweep) * tw(f, a + len * 0.55, a + len, 1, 0, ez.sweep);
	const g = Math.max(tw(f, grow, grow + 40, 0, 1, ez.sweep) * (f < shrink ? 1 : tw(f, shrink, shrink + 40, 1, 0, ez.sweep)), pulse(both, 50), pulse(both + 50, 40));
	return (
		<AbsoluteFill style={{transform: `scale(${1 + 0.02 * g})`}}>
			<Hero name="H1_header" dur={dur} startAt={0.2} />
			<AbsoluteFill style={{background: `rgba(255,120,40,${0.32 * g})`, mixBlendMode: 'overlay'}} />
			<AbsoluteFill style={{background: `rgba(79,150,230,${0.18 * (1 - g)})`, mixBlendMode: 'soft-light'}} />
		</AbsoluteFill>
	);
};

/** S93 "fight": two of the committee's pages slide onto a dark desk, one from each side (the ch.3 setup) */
const TwoStacks: React.FC = () => {
	const f = useCurrentFrame();
	const a = tw(f, 0, 30, 1, 0, ez.arrive);
	const b = tw(f, 10, 40, 1, 0, ez.arrive);
	const page = (id: string, x: number, rot: number, off: number) => (
		<Img src={staticFile(`assets/media/photos/docs/${id}.png`)} style={{position: 'absolute', left: x, top: 150, width: 640, transform: `translateX(${off}px) rotate(${rot}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,0.8)'}} />
	);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 40%, #1c1814, #050403)'}}>
			{page('cea_692', 260, -4, -1200 * a)}
			{page('cea_estab', 1020, 3, 1200 * b)}
		</AbsoluteFill>
	);
};

const sheetStart = pre(w0(57, 'job'));
const igef = pre(s0(71));
const ram = pre(w0(80, 'ramagundam'));
const pins = pre(w0(86, 'dadri'));

export const p3: Part = {
	shots: [
		// S49: a coal unit of about 500 MW → S50 the pipe racks → H1 first glimpse on "headers" → the DCS boiler mimic
		clip(pre(s0(49)), 'f03_23', {from: [1.02, 0, 0], to: [1.1, 0, 0]}),
		clip(pre(s0(50)), 'f03_49', {from: [1.04, 0, 0], to: [1.1, 0, -30]}),
		shot(pre(w0(50, 'headers')), 'H1 glimpse', (d) => <Hero name="H1_header" dur={d} startAt={0} />, {tag: 'ILLUSTRATION'}),
		clip(pre(w0(50, 'boiler')), 'f03_271', {from: [1.04, 0, 0], to: [1.1, 0, 0]}),
		// S51–S56: the old job, laid on a still pond in front of the plant
		clip(pre(s0(51)), 'f02_31', {from: [1.02, 0, 0], to: [1.05, 0, 0], rate: 0.6}),
		// S57: solar arrives → S57–S62 the new job on the drawing sheet (one shot: the line draws flat, dips, climbs, floors)
		clip(pre(s0(57)), 'f02_40', {from: [1.02, 0, 0], to: [1.06, 0, 0]}),
		draw(sheetStart, 'load line', (d, l) => (
			<LoadLine drawAt={6} bendAt={at(w0(58, 'drop'), sheetStart, l) - 10} climbAt={at(w0(59, 'climb'), sheetStart, l)} rules={at(w0(61, 'forty'), sheetStart, l)} most={at(w0(62, 'fifty'), sheetStart, l)} />
		), 'ILLUSTRATION', [1.0, 0, 0], [1.07, -40, 0], 'sheet'),
		// S63–S65: why should you care: the steel breathes
		shot(pre(s0(63)), 'H1 breathe', (d, l) => <Breathe dur={d} grow={at(w0(64, 'grows'), pre(s0(63)), l)} shrink={at(w0(64, 'shrinks'), pre(s0(63)), l)} both={at(w0(65, 'both'), pre(s0(63)), l)} />, {tag: 'ILLUSTRATION'}),
		// S66–S68: six in the evening, the order, the fire roars up
		clip(pre(s0(66)), 'f03_244', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(66, 'six')), 'f01_27', {from: [1.04, 0, 0], to: [1.1, -20, 0]}),
		clip(pre(w0(67, 'order')), 'f03_246', {from: [1.04, 0, 0], to: [1.1, 0, 0]}),
		clip(pre(w0(68, 'fire')), 'f03_271', {startAt: 0.2, from: [1.1, 0, 0], to: [1.16, -30, 0]}),
		// S69–S70: the H1 set piece: the header heats ahead of the steam (the render's heat ramp starts at 1.5 s)
		shot(pre(s0(69)), 'H1 hero', (d, l) => <Hero name="H1_header" dur={d} startAt={Math.max(0, 1.5 - (w0(69, 'steam') - pre(s0(69)) - l) / 60)} />, {tag: 'ILLUSTRATION'}),
		// S71–S76: the bottom of the bend: the IGEF test page, then its three signs drawn on the sheet
		shot(igef, 'igef page', (d, l) => <DocPage id="igef_test" dur={d} sweeps={[at(w0(75, 'acid'), igef, l), at(w0(74, 'flame'), igef, l)]} focus={1} label="IGEF · MINISTRY OF POWER GUIDELINES" />),
		draw(pre(w0(74, 'flame')) + 40, 'low-load signs', (d, l) => (
			<LowLoadSigns flame={at(w0(74, 'flickered'), pre(w0(74, 'flame')) + 40, l)} acid={at(w0(75, 'acid'), pre(w0(74, 'flame')) + 40, l)} shake={at(w0(76, 'bearing'), pre(w0(74, 'flame')) + 40, l)} />
		), 'ILLUSTRATION', [1.0, 0, 0], [1.05, 0, 0], 'sheet'),
		// S77–S78: you might ask me, Kishore: the operators at the DCS; the switch
		clip(pre(s0(77)), 'f03_29', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		shot(pre(w0(78, 'switch')), 'switch', (d, l) => (
			<AbsoluteFill>
				<Clip name="f03_29" dur={d} startAt={1.2} from={[1.1, 0, 0]} to={[1.14, 0, 0]} style={{filter: 'blur(8px) brightness(0.5)'}} />
				<Switch off={at(w0(78, 'off'), pre(w0(78, 'switch')), l)} on={at(w0(78, 'six'), pre(w0(78, 'switch')), l)} />
			</AbsoluteFill>
		), {credit: crOf('f03_29')}),
		// S79: starting a boiler is the hardest thing → S80 Ramagundam → S81 the weld, sixteen cycles → S82 the minutes
		shot(pre(s0(79)), 'H1 push', (d) => <Hero name="H1_header" dur={d} startAt={0.6} from={[1.05, 0, 0]} to={[1.25, -120, 40]} />, {tag: 'ILLUSTRATION'}),
		shot(ram, 'ramagundam', (d, l) => (
			<MapScene keys={[{...camFit([LL.ramagundam, LL.delhi], 300, 0)}, {...camFit([LL.ramagundam], 300, 70), zoom: 1.6}]} pins={[{ll: LL.ramagundam, at: at(w0(80, 'ramagundam'), ram, l), label: 'NTPC RAMAGUNDAM', sub: 'TELANGANA · 2017 STUDY'}]} />
		)),
		shot(pre(s0(81)), 'H1 weld', (d, l) => (
			<AbsoluteFill>
				<Hero name="H1_weld" dur={d} startAt={0} />
				<Ticks at={at(w0(81, 'sixteen'), pre(s0(81)), l) - 40} />
			</AbsoluteFill>
		), {tag: 'ILLUSTRATION'}),
		shot(pre(w0(82, 'committee')), 'cea 40', (d, l) => <DocPage id="cea_40" dur={d} sweeps={[at(w0(82, 'running'), pre(w0(82, 'committee')), l)]} focus={0} label={CEA} />),
		// S83–S85: so bending is the gentler choice; the crews; Indian engineers have shown it
		clip(pre(s0(83)), 'f03_32', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(84, 'proud')), 'f03_33', {from: [1.04, 0, 0], to: [1.1, 0, 0]}),
		clip(pre(w0(85, 'engineers')), 'f02_14', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		// S86–S88: Dadri, Maithon, Andal on the map, each with its test-run floor (IGEF, G19)
		shot(pins, 'three pins', (d, l) => (
			<MapScene
				keys={[{...camFit([LL.dadri, LL.andal], 340, 0)}, {...camFit([LL.dadri, LL.andal], 300, d)}]}
				pins={[
					{ll: LL.dadri, at: at(w0(86, 'dadri'), pins, l), label: 'DADRI', sub: 'UTTAR PRADESH · JUNE 2018', gauge: 40, side: 'right'},
					{ll: LL.maithon, at: at(w0(87, 'maithon'), pins, l), label: 'MAITHON', sub: 'JHARKHAND', gauge: 36, side: 'left'},
					{ll: LL.andal, at: at(w0(88, 'andal'), pins, l), label: 'ANDAL', sub: 'WEST BENGAL', gauge: 32, side: 'right'},
				]}
			/>
		)),
		// S89–S90: Dadri's fatigue meter on the header, then focus on the weld
		shot(pre(s0(89)), 'fatigue dial', (d, l) => (
			<AbsoluteFill>
				<Hero name="H1_header" dur={d} startAt={0.4} from={[1.1, -60, 0]} to={[1.16, -90, 10]} />
				<FatigueDial at={at(w0(89, 'meter'), pre(s0(89)), l) - 60} />
			</AbsoluteFill>
		), {tag: 'ILLUSTRATION'}),
		shot(pre(w0(90, 'focus')), 'weld focus', (d) => <Hero name="H1_weld" dur={d} startAt={3.0} from={[1.0, 0, 0]} to={[1.08, 0, 0]} style={{filter: 'blur(0px)'}} />, {tag: 'ILLUSTRATION'}),
		// S93 "fight": hard cut to the two pages
		shot(w0(93, 'fight') - 2, 'two stacks', () => <TwoStacks />, {hard: true}),
	],
	overlays: [
		tag(w0(49, 'five'), s1(49) + 10, '≈ 500 MW UNIT', 140, 760, 56, C.ink),
		tag(w0(50, 'headers'), s1(50), 'HEADERS', 140, 760, 64, C.accent),
		lab(w0(53, 'run') - 4, s1(56) + 30, 'old job', <OldJob beats={[0, w0(54, 'day') - w0(53, 'run') + 4, w0(55, 'full') - w0(53, 'run') + 4, w0(56, 'never') - w0(53, 'run') + 4]} />),
		tag(w0(70, 'reheater'), s1(70) + 10, 'REHEATER STEEL', 140, 760, 56, C.sodium),
		lab(w0(69, 'steam') - 20, s1(70) + 10, 'lag', <Lag steamAt={20} hotAt={w0(70, 'hotter') - w0(69, 'steam') + 20} />),
		lab(w0(68, 'fire'), s1(68) + 20, 'flame bars', <FlameBars at={0} />),
		tag(w0(82, 'forty'), s1(82) + 10, '40% < REPEATED SHUTDOWNS', 140, 860, 48, C.accent),
		big(w0(92, 'fatigue'), s1(92) + 30, 'FATIGUE', C.accent),
	],
};

