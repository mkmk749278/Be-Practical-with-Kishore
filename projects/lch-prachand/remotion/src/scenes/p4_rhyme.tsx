import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Part} from '../Film';
import {Clip, Count, Label, Place} from '../parts/kit';
import {Frost, Glass} from '../parts/air';
import {Dates, TwentyFour} from '../parts/made';
import {LL, MapScene} from '../parts/map';
import {camFit} from '../../../../../lib/remotion/map';
import {s0, s1, w0} from '../timing';
import {CALC, CR, dd, FILE, ILL, lab, ph, rel, shot} from './common';
import {HAWK, have} from './stills';

// S72-S93: the same spring, half a world away (P22), the rhyme, the Himalaya, your summer of 1999, the minister's line
// (P17, his words reported), the dates laid side by side. The tape is off: no height is spoken here.

export const p4: Part = {
	shots: [
		// the real Task Force Hawk photo for "half a world away" when it is in hand, then the twenty-four drawn
		...(have(HAWK) ? [ph(s0(72), HAWK, {hard: true, from: [1.0, 0, 0], to: [1.12, -40, 0]})] : []),
		shot(have(HAWK) ? w0(72, 'america') : s0(72), 'twenty four', () => {
			const at = have(HAWK) ? w0(72, 'america') : s0(72);
			const hard = !have(HAWK);
			return <TwentyFour count={rel(w0(72, 'america'), at, hard)} train={rel(w0(73, 'trained'), at, hard)} never={rel(w0(74, 'never'), at, hard)} />;
		}, {tag: ILL, hard: !have(HAWK)}),
		ph(s0(75), 'drass_17_kargilwarmemorialdarss-jpg.jpg', {grade: 'past', from: [1.1, 0, 0], to: [1.0, 0, 0]}),
		dd(s0(76), 'd184', {tag: FILE}),
		shot(s0(78), 'map himalaya', () => (
			<MapScene
				keys={[{...camFit([LL.north, LL.south], 120), f: 0}, {...camFit([[73.4, 32.2], [80.2, 36.0]], 140), f: 90}]}
				pins={[
					{ll: LL.siachen, at: rel(w0(80, 'siachen'), s0(78)), label: 'Siachen'},
					{ll: LL.kargil, at: rel(w0(80, 'kargil'), s0(78)), label: 'Kargil', side: 'left'},
					{ll: LL.leh, at: rel(w0(80, 'ladakh'), s0(78)), label: 'Ladakh', sub: 'THE RIDGES'},
				]}
			/>
		)),
		ph(s0(81), 'kargilmem_04_kargil-war-memorial2-jpg.jpg', {grade: 'past', from: [1.0, 0, 0], to: [1.12, 0, 0]}),
		shot(s0(82), 'minister', (dur) => <Clip name="o08a" dur={dur} grade="none" from={[1.0, 0, 0]} to={[1.06, 0, 0]} />, {credit: CR.otv, tag: 'JODHPUR · 3 OCT 2022'}),
		shot(s0(83), 'since kargil', (dur) => (
			<AbsoluteFill>
				<Clip name="d147b" dur={dur} from={[1.2, 0, 0]} to={[1.3, 0, 0]} rate={0.5} />
				<Frost amount={0.55} />
				<Glass
					y={300}
					who="RAJNATH SINGH, DEFENCE MINISTER · 2022"
					whoAt={rel(s0(83), s0(83)) + 20}
					lines={[
						{at: rel(s0(83), s0(83)), text: 'Since Kargil, the need was felt more.'},
						{at: rel(w0(84, 'two'), s0(83)), text: 'Two decades of work.', size: 70},
					]}
				/>
			</AbsoluteFill>
		), {tag: 'HIS WORDS, REPORTED'}),
		shot(s0(86), 'dates', (dur) => (
			<AbsoluteFill>
				<Clip name="d111a" dur={dur} from={[1.25, 0, 0]} to={[1.35, -60, 0]} rate={0.5} />
				<Frost amount={0.6} />
				<Dates
					gapAt={rel(s0(91), s0(86))}
					items={[
						{at: rel(s0(87), s0(86)), year: 2010, text: 'FIRST FLIGHT'},
						{at: rel(s0(88), s0(86)), year: 2015, text: 'SIACHEN'},
						{at: rel(s0(89), s0(86)), year: 2022, text: 'AIR FORCE'},
						{at: rel(s0(90), s0(86)), year: 2025, text: 'THE BIG ORDER'},
					]}
				/>
			</AbsoluteFill>
		), {tag: CALC + ' · THE GAP'}),
	],
	overlays: [
		lab(s0(72), s1(74) + 20, 'albania', <Place at={w0(72, 'albania')} text="Albania" sub="SPRING 1999 · 24 US APACHES" />),
		lab(w0(74, 'never'), s1(74) + 30, 'never', <Label at={w0(74, 'never')} text="NEVER ORDERED INTO COMBAT" x={190} y={150} size={50} />),
		lab(w0(77, 'gunship'), s1(77) + 30, 'counts', <Label at={w0(77, 'counts')} text="ONLY WHERE IT CAN FIGHT" x={960} y={820} align="center" />),
		lab(w0(81, 'sixty'), s1(81) + 20, 'age', <Count a={w0(81, 'sixty')} b={w0(81, 'thirties')} from={65} to={38} x={190} y={760} size={120} sub="YOUR AGE IN THE SUMMER OF 1999" raw />),
	],
};
