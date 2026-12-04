import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {Part} from '../Film';
import {Fan3D} from '../parts/Fan3D';
import {DayGraph, Tide} from '../parts/graph';
import {Clip, ez, tw} from '../parts/kit';
import {Clock} from '../parts/motifs';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {clip, cnt, crOf, draw, lab, pre, shot, tag} from './common';

// Chapter 1 "The cliff" (S19–S48), word_map.md rows 18–36.
const at = (word: number, start: number, l: number) => word - start + l;
const GRAPH_TAG = 'ILLUSTRATION · EAC-PM FIGURES, 21 MAY 2026';

const g22 = pre(w0(22, 'chair')) + 40; // the graph comes up after the over-the-shoulder beat
const g32 = pre(s0(32));
const tide = pre(s0(34));
const twin = pre(s0(38));

/** S45: a four-slice ring over the plant at night; three slices fill amber (≈ 3/4 of the night's load, G37) */
const Ring: React.FC<{at: number}> = ({at: a}) => {
	const f = useCurrentFrame();
	const R = 150;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{[0, 1, 2, 3].map((i) => {
				const p = tw(f, a + i * 10, a + i * 10 + 18, 0, 1, ez.arrive);
				const a0 = (i * Math.PI) / 2 - Math.PI / 2 + 0.04;
				const a1 = a0 + Math.PI / 2 - 0.08;
				const fill = i < 3 ? C.amber : 'rgba(255,255,255,0.12)';
				const d = `M1560 330 L${1560 + Math.cos(a0) * R} ${330 + Math.sin(a0) * R} A${R} ${R} 0 0 1 ${1560 + Math.cos(a1) * R} ${330 + Math.sin(a1) * R} Z`;
				return <path key={i} d={d} fill={fill} opacity={p * (i < 3 ? 0.92 : 1)} stroke="rgba(3,7,13,0.8)" strokeWidth={4} transform={`rotate(${(1 - p) * -20} 1560 330)`} />;
			})}
		</svg>
	);
};

export const p2: Part = {
	shots: [
		// S19: the Grid Controller's signboard → the national control room on "control"
		clip(pre(s0(19)), 'f01_11', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(19, 'control')), 'f01_13', {from: [1.04, 0, 0], to: [1.12, -30, 0]}),
		// S20–S21: eleven in the morning, solar doing the heavy lifting
		clip(pre(s0(20)), 'f01_53', {from: [1.02, 0, 0], to: [1.1, 30, 0]}),
		clip(pre(w0(21, 'heavy')), 'f01_59', {from: [1.04, 0, 0], to: [1.12, 0, 0]}),
		// S22: from that chair → the graph on the desk screen
		clip(pre(w0(22, 'chair')), 'f01_27', {from: [1.04, 0, 0], to: [1.1, -20, 0]}),
		draw(g22, 'graph build', (d, l) => (
			<DayGraph demandFrom={at(w0(23, 'uses'), g22, l)} wedgeFrom={at(w0(24, 'left'), g22, l)} netFrom={at(w0(24, 'left'), g22, l) + 30} />
		), GRAPH_TAG, [1.0, 0, 0], [1.05, 0, -10]),
		// S26: the cursor runs to 11:15 AM, the wall clock, the low point
		shot(pre(w0(26, 'quarter')), 'wall clock', (d) => <Clip name="f01_26" dur={d} from={[1.5, -260, 160]} to={[1.6, -280, 170]} />, {credit: crOf('f01_26')}),
		draw(pre(w0(26, 'lowest')) - 30, 'graph low', (d, l) => (
			<DayGraph demandFrom={-200} wedgeFrom={-200} netFrom={-200} cursor={[0, 50, 675]} lowDot={at(w0(26, 'lowest'), pre(w0(26, 'lowest')) - 30, l)} />
		), GRAPH_TAG, [1.05, 0, -10], [1.1, -60, -20]),
		// S27: the sun began to fall
		clip(pre(s0(27)), 'f03_1', {from: [1.02, 0, 0], to: [1.06, 0, 0]}),
		clip(pre(w0(27, 'fall')), 'f05_149', {startAt: 1.0, from: [1.04, 0, 0], to: [1.12, 0, 20]}),
		// S28–S29: did the heat leave with it? No.
		clip(pre(s0(28)), 'f03_45', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		// S30–S31: your fan, your neighbour's air conditioner
		shot(pre(w0(30, 'fan')), 'fan', (d) => <Fan3D push={[0, d]} />),
		clip(pre(w0(31, 'neighbour')), 'f01_3', {from: [1.04, 0, 0], to: [1.12, 0, 0]}),
		// S32–S33: the load stays up, the sun doesn't
		draw(g32, 'graph drain', (d, l) => (
			<DayGraph demandFrom={-200} wedgeFrom={-200} netFrom={-200} drainFrom={at(w0(33, 'doesn'), g32, l)} drainTo={at(w0(33, 'doesn'), g32, l) + 70} />
		), GRAPH_TAG, [1.04, 0, 0], [1.08, 40, 0]),
		// S34–S37: the tide set piece
		shot(tide, 'tide', (d, l) => (
			<AbsoluteFill>
				<Tide name="f03_28" dur={d} from={at(w0(35, 'climbs'), tide, l)} to={at(w0(37, 'tide'), tide, l) + 20} />
				<div style={{position: 'absolute', left: 1560, top: 70}}>
					<Clock
						x={0}
						y={150}
						r={120}
						readout
						keys={[
							[0, 11 * 60 + 15],
							[at(w0(35, 'climbs'), tide, l), 11 * 60 + 15],
							[at(w0(36, 'quarter'), tide, l) + 40, 22 * 60 + 45],
						]}
					/>
				</div>
			</AbsoluteFill>
		), {credit: crOf('f03_28'), tag: 'ILLUSTRATION'}),
		// S38–S41: two tides on the same skyline, three summers apart
		shot(twin, 'two tides', (d, l) => (
			<AbsoluteFill>
				<Tide name="f03_28" dur={d} x={0} w={956} from={at(w0(39, 'thirty'), twin, l)} to={at(w0(39, 'thirty'), twin, l) + 60} top={0.31} tint="20,28,40" />
				<Tide name="f03_28" dur={d} x={964} w={956} from={at(w0(40, 'seventy'), twin, l)} to={at(w0(41, 'doubled'), twin, l) + 20} top={0.62} />
				<div style={{position: 'absolute', left: 956, top: 0, width: 8, height: 1080, background: C.night}} />
			</AbsoluteFill>
		), {credit: crOf('f03_28'), tag: 'ILLUSTRATION · EAC-PM FIGURES'}),
		// S42: who catches it → linemen under a tower at sunset
		clip(pre(s0(42)), 'f01_52', {from: [1.0, 0, 0], to: [1.1, 0, -20]}),
		// S43–S44: hydro helps; the dams
		clip(pre(w0(43, 'hydro')), 'f01_54', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(44, 'dams')), 'f01_55', {from: [1.04, 0, 0], to: [1.1, -20, 0]}),
		// S45–S48: at night, thermal, mostly coal; that's our machine
		clip(pre(s0(45)), 'f02_68', {grade: 'night', from: [1.12, 0, -60], to: [1.18, 0, -70]}),
		clip(pre(w0(47, 'coal')), 'f02_23', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(48, 'machine')), 'f03_31', {grade: 'none', from: [1.06, 0, 0], to: [1.14, -40, 0]}),
	],
	overlays: [
		tag(w0(20, 'eleven'), s1(21), '11:00 AM', 140, 120, 56, C.accent, true),
		tag(w0(25, 'cover'), s1(25) + 20, "WHAT THE SUN CAN'T COVER", 260, 780, 44, C.cyan),
		tag(w0(26, 'lowest'), s1(26) + 10, '169 GW · 11:15 AM', 260, 120, 56, C.cyan, true),
		// the tide: the number climbs with the water
		cnt(w0(36, 'eighty'), w0(36, 'eighty') + 60, s1(37), 83, 'GW MORE', 140, 120, 110, C.cyan),
		tag(w0(37, 'half'), s1(37) + 10, '11.5 HOURS', 140, 290, 56, C.ink),
		// the two tides
		tag(w0(39, 'three'), s1(41) + 10, 'MAY 2023 · 36 GW', 80, 100, 48, C.dim),
		tag(w0(40, 'seventy'), s1(41) + 10, 'MAY 2026 · 74 GW', 1044, 100, 48, C.cyan),
		tag(w0(41, 'doubled'), s1(41) + 10, 'DOUBLED', 1044, 200, 64, C.accent),
		tag(w0(44, 'ten'), s1(44), '+10 GW HYDRO', 140, 760, 56, C.cyan),
		lab(w0(45, 'three'), s1(45), 'ring', <Ring at={0} />),
		tag(w0(45, 'three'), s1(45), '≈ 3/4 OF THE NIGHT', 1360, 520, 48, C.accent),
		tag(w0(46, 'thermal'), s1(47) + 10, 'THERMAL', 140, 760, 64, C.accent),
	],
};

