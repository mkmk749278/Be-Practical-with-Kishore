import React from 'react';
import type {Part} from '../Film';
import {Count, Label, Place} from '../parts/kit';
import {LL, MapScene} from '../parts/map';
import {camFit} from '../../../../../lib/remotion/map';
import {s0, s1, w0} from '../timing';
import {CALC, CR, dd, FILE, lab, rel, shot} from './common';
import {Clip} from '../parts/kit';

// S129-S147: Jodhpur, 3 Oct 2022 (P10), the Air Chief's words (P19) against a signed order (P11), the money (P25),
// the plan for Indian content (P18), Tumakuru and the bodies (P12), the date to watch.

export const p6: Part = {
	shots: [
		shot(s0(129), 'map jodhpur', () => (
			<MapScene
				keys={[{...camFit([LL.north, LL.south], 120), f: 0}, {...camFit([LL.jodhpur, LL.porbandar], 380), f: 80}]}
				pins={[{ll: LL.jodhpur, at: rel(w0(129, 'jodhpur'), s0(129)) + 20, label: 'Jodhpur', sub: '3 OCTOBER 2022'}]}
			/>
		), {hard: true}),
		shot(s0(130), 'marshaller', (dur) => <Clip name="o08b" dur={dur} grade="none" from={[1.0, 0, 0]} to={[1.05, 0, 0]} />, {credit: CR.otv}),
		dd(w0(130, 'hundred'), 'd17'),
		dd(s0(131), 'd31', {then: ['d32']}),
		shot(w0(132, 'climbs'), 'minister flies', (dur) => <Clip name="o08a" dur={dur} grade="none" startAt={0.5} from={[1.08, 0, 0]} to={[1.14, 0, 0]} />, {credit: CR.otv}),
		dd(w0(132, 'flies'), 'd132'),
		dd(s0(133), 'd118', {credit: CR.ani}),
		dd(s0(134), 'd99', {then: ['d101']}),
		dd(s0(135), 'd101'),
		dd(s0(136), 'd133', {from: [1.0, 0, 0], to: [1.1, 0, 0], then: ['d135']}),
		dd(s0(138), 'd138', {then: ['d140']}),
		dd(s0(141), 'd73', {credit: 'VIDEO: DD INDIA · HAL', then: ['d75']}),
		dd(w0(142, 'two'), 'd74', {credit: 'VIDEO: DD INDIA · HAL', then: ['d122']}),
		dd(s0(143), 'd120', {credit: 'VIDEO: DD INDIA · HAL'}),
		dd(s0(144), 'd121', {credit: 'VIDEO: DD INDIA · HAL', then: ['d122']}),
		dd(s0(145), 'd122', {credit: 'VIDEO: DD INDIA · HAL'}),
		dd(s0(146), 'd124', {tag: FILE, then: ['d127']}),
	],
	overlays: [
		lab(w0(130, 'hundred'), s1(130) + 30, '143', <Label at={w0(130, 'hundred')} text="143 HELICOPTER UNIT" x={190} y={820} size={56} />),
		lab(w0(132, 'prachand'), s1(132) + 30, 'prachand', <Place at={w0(132, 'prachand')} text="Prachand" sub="THE NAME, GIVEN AT JODHPUR" />),
		lab(w0(133, 'matches'), s1(133) + 20, 'chief', <Label at={w0(133, 'matches')} text="“AT PAR OR BETTER”" sub="AIR CHIEF V.R. CHAUDHARI · 2022" x={190} y={800} size={52} />),
		lab(w0(135, 'signed'), s1(135) + 20, 'order', <Label at={w0(135, 'signed')} text="WORDS · OR A SIGNED ORDER?" x={960} y={820} align="center" />),
		lab(w0(137, 'one'), s1(137) + 30, '156', <Count a={w0(137, 'one')} b={w0(137, 'six', 1)} from={0} to={156} x={190} y={160} size={130} sub="ORDERED · 28 MARCH 2025" />),
		lab(w0(137, 'sixty'), s1(137) + 30, 'split', <Label at={w0(137, 'sixty')} text="66 AIR FORCE · 90 ARMY" x={190} y={820} size={56} />),
		lab(w0(138, 'sixty'), s1(138) + 20, 'crore', <Count a={w0(138, 'sixty')} b={w0(138, 'crore')} from={0} to={62700} prefix="₹" unit="CR" x={190} y={160} size={120} sub="BEFORE TAXES · WITH TRAINING, EQUIPMENT" />),
		lab(w0(140, 'four'), s1(140) + 40, 'each', <Count a={w0(140, 'four')} b={w0(140, 'crore')} from={0} to={400} prefix="≈ ₹" unit="CR EACH" x={190} y={760} size={110} />),
		lab(w0(140, 'four'), s1(140) + 40, 'calc', <div style={{position: 'absolute', left: 190, top: 110, fontFamily: "'Inter Tight'", fontWeight: 700, fontSize: 30, letterSpacing: 2, color: '#a8b4c4', background: 'rgba(3,7,13,0.7)', padding: '6px 14px'}}>{CALC}</div>),
		lab(w0(142, 'sixty'), s1(142) + 20, '65', <Count a={w0(142, 'sixty')} b={w0(142, 'percent')} from={0} to={65} unit="% INDIAN" x={190} y={160} size={110} sub="THE PLAN · OVER" />),
		lab(w0(142, 'two'), s1(142) + 20, '250', <Label at={w0(142, 'two')} text="250+ INDIAN COMPANIES" x={190} y={760} size={50} />),
		lab(w0(142, 'eight'), s1(142) + 20, '8500', <Label at={w0(142, 'eight')} text="8,500+ JOBS" x={190} y={850} size={50} />),
		lab(w0(143, 'tumakuru'), s1(143) + 20, 'tumakuru', <Place at={w0(143, 'tumakuru')} text="Tumakuru" sub="KARNATAKA · HAL'S NEW FACTORY" y={150} scrim />),
		lab(w0(144, 'forty'), s1(145) + 20, 'bodies', <Label at={w0(144, 'forty')} text="BEML: 48 BODIES" sub="ADANI DEFENCE: 42" x={190} y={800} size={52} />),
		lab(w0(147, 'twenty'), s1(147) + 40, 'when', <Label at={w0(147, 'twenty')} text="FIRST DUE ~2027–28" sub="FROM THE CONTRACT'S THIRD YEAR" x={190} y={800} size={56} />),
	],
};
