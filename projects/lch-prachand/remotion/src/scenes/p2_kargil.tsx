import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Part} from '../Film';
import {Clip, Drift, Label, Place, Photo} from '../parts/kit';
import {Frost, Glass} from '../parts/air';
import {FourInTrail} from '../parts/made';
import {LL, MapScene} from '../parts/map';
import {camFit} from '../../../../../lib/remotion/map';
import {s0, s1, w0} from '../timing';
import {dd, ILL, lab, ph, rel, shot} from './common';

// S15-S45: 5,140 m, Drass, 28 May 1999 (claims P01, P02, P20, P21, P03). Cold and still: the 'past' grade.
// No footage of that day exists for us: real places, file aircraft (tagged), and one drawn set piece.

const NAMES_AT = [s0(33), s0(34), s0(35), s0(36)];

export const p2: Part = {
	shots: [
		ph(s0(15), 'drass_13_dras-ladakh16-jpg.jpg', {tag: 'DRASS VALLEY', grade: 'past', from: [1.0, 0, 0], to: [1.14, 60, 20], hard: true}),
		shot(s0(16), 'map drass', () => (
			<MapScene
				keys={[{...camFit([LL.north, LL.south], 120), f: 0}, {...camFit([[73.4, 32.2], [80.2, 36.0]], 160), f: 70}]}
				pins={[{ll: LL.drass, at: rel(w0(16, 'drass'), s0(16)) + 30, label: 'Drass', sub: 'LADAKH · 28 MAY 1999'}]}
			/>
		)),
		ph(s0(17), 'drass_13_dras-ladakh16-jpg.jpg', {tag: 'DRASS VALLEY', grade: 'past', from: [1.3, -200, 60], to: [1.45, -260, 80], pos: '50% 30%'}),
		ph(s0(19), 'kargilmem_01_4-kargil-jpg.jpg', {grade: 'past', from: [1.0, 0, 0], to: [1.14, 0, 30]}),
		dd(s0(22), 'd66', {tag: 'MI-35 · FILE', grade: 'past', from: [1.0, 0, 0], to: [1.1, 0, 0]}),
		dd(s0(24), 'd67a', {tag: 'MI-17 · FILE', grade: 'past'}),
		dd(s0(26), 'd56', {tag: 'MI-17 · FILE', grade: 'past'}),
		shot(s0(27), 'four in trail', () => (
			<Drift ox="60% 40%"><FourInTrail start={rel(s0(27), s0(27))} noFlare={rel(s0(28), s0(27))} three={rel(s0(30), s0(27))} hit={rel(s0(31), s0(27))} stinger={rel(w0(32, 'stinger'), s0(27))} gone={rel(w0(32, 'last'), s0(27))} /></Drift>
		), {tag: ILL}),
		shot(s0(33), 'names', (dur) => (
			<AbsoluteFill>
				<Photo src="drass_16_kargil-war-memorial-drass-1-jpg.jpg" dur={dur} grade="past" from={[1.06, 0, 0]} to={[1.16, 0, 0]} />
				<Frost amount={0.6} />
				<Glass
					y={300}
					lines={NAMES_AT.map((at, i) => ({at: rel(at, s0(33)), text: ['Squadron Leader Rajiv Pundir', 'Flight Lieutenant Muhilan', 'Sergeant Prasad', 'Sergeant Raj Kishore Sahu'][i], size: 76, italic: false}))}
				/>
			</AbsoluteFill>
		), {credit: 'PHOTO: KARGIL WAR MEMORIAL, DRASS · CC BY-SA 4.0 · WIKIMEDIA COMMONS'}),
		dd(s0(37), 'd67b', {tag: 'MI-17 · FILE', grade: 'past', rate: 0.6}),
		shot(s0(38), 'pillai quote', (dur) => (
			<AbsoluteFill>
				<Clip name="d172" dur={dur} grade="air" from={[1.2, 0, 0]} to={[1.3, -40, 0]} rate={0.5} />
				<Frost amount={0.55} />
				<Glass
					y={250}
					who="UNNI PILLAI · HAL'S CHIEF TEST PILOT"
					whoAt={rel(w0(38, 'unni'), s0(38))}
					lines={[
						{at: rel(s0(39), s0(38)), text: '“The Mi-35 couldn’t even cross the Banihal pass.', size: 72},
						{at: rel(s0(40), s0(38)), text: 'We were handicapped.”', size: 72},
					]}
				/>
			</AbsoluteFill>
		), {tag: 'HIS WORDS, AS PUBLISHED'}),
		dd(s0(42), 'd147b', {tag: 'LCH IN THE HIMALAYA · FILE', startAt: 3}),
		shot(s0(43), 'map banihal', () => (
			<MapScene
				keys={[{...camFit([[73.4, 32.2], [80.2, 36.0]], 160), f: 0}, {...camFit([LL.jammu, LL.srinagar, LL.drass], 280), f: 140}]}
				routes={[{pts: [LL.jammu, LL.banihal, LL.srinagar], at: 10, dur: 70}]}
				pins={[
					{ll: LL.banihal, at: rel(w0(43, 'banihal'), s0(43)), label: 'Banihal pass', side: 'left'},
					{ll: LL.srinagar, at: rel(w0(43, 'srinagar'), s0(43)), label: 'Srinagar'},
				]}
			/>
		)),
		ph(s0(44), 'banihal_11_jawahar-tunnel-road-by-mutahir-showkat-j.jpg', {from: [1.0, 0, 0], to: [1.12, -40, 0]}),
		dd(s0(45), 'd66', {tag: 'MI-35 · FILE', grade: 'past', startAt: 1.2, from: [1.15, 0, 0], to: [1.05, 0, 0]}),
	],
	overlays: [
		lab(w0(18, 'point'), s1(18) + 40, 'p5140', <Label at={w0(18, 'point')} text="POINT 5140" sub="ONE OF THE HEIGHTS ABOVE DRASS" x={190} y={800} size={60} />),
		lab(s0(19), s1(21) + 10, 'infantry', <Place at={w0(19, 'infantry')} text="In the open" sub="OUR INFANTRY CLIMBED" />),
		lab(w0(23, 'heavy'), s1(25) + 10, 'mi35', <Label at={w0(23, 'heavy')} text="MI-35 GUNSHIP" sub="TOO HEAVY FOR THAT SKY" x={190} y={800} />),
		lab(w0(27, 'four'), s1(27), 'mi17s', <Label at={w0(27, 'four')} text="FOUR MI-17s · ROCKETS" x={190} y={150} size={50} />),
		lab(s0(37) + 10, s1(37) + 10, 'stopped', <Label at={w0(37, 'stopped')} text="ARMED MI-17s: STOPPED" x={190} y={820} />),
	],
};
