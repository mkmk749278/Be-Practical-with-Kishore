import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Part} from '../Film';
import {Clip, Count, Label, Place} from '../parts/kit';
import {Frost, Glass} from '../parts/air';
import {LL, MapScene} from '../parts/map';
import {camFit} from '../../../../../lib/remotion/map';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {CALC, dd, FILE, lab, ph, rel, shot} from './common';
import {LCHPH, LEH, have} from './stills';

// S94-S128: Bengaluru 2010 (P04), the shared Shakti (P23, P24), Leh at 4,100 m and -18 °C (P05), Siachen at 4,800 m
// (P06), Pillai's figures as his (P07, P08, P26), the Dhruv's grounding told plainly (P15).

export const p5: Part = {
	shots: [
		have(LCHPH) ? ph(s0(94), LCHPH, {hard: true, from: [1.0, 0, 0], to: [1.1, -30, 0]}) : dd(s0(94), 'd17', {tag: 'LCH · FILE', hard: true, from: [1.0, 0, 0], to: [1.1, -30, 0]}),
		dd(s0(95), 'd104', {tag: 'LCH COCKPIT · FILE'}),
		shot(s0(97), 'two pilots', (dur) => (
			<AbsoluteFill>
				{/* r01: d96 ran into pilots' faces under Pillai's name; his face is never shown, so the names sit over the machine they flew */}
				<Clip name="d147b" dur={dur} startAt={4.5} from={[1.12, 0, 0]} to={[1.22, -30, 0]} />
				<Frost amount={0.45} />
				<Glass
					y={330}
					lines={[
						{at: rel(w0(97, 'unni'), s0(97)), text: 'Unni Pillai', size: 96, italic: false},
						{at: rel(w0(98, 'hari'), s0(97)), text: 'Hari Nair', size: 96, italic: false},
					]}
					who="THE TWO TEST PILOTS · MARCH 2010"
					whoAt={rel(w0(98, 'hari'), s0(97)) + 20}
				/>
			</AbsoluteFill>
		), {tag: 'LCH IN THE HIMALAYA · FILE', credit: 'VIDEO: DD INDIA'}),
		dd(s0(99), 'd128', {tag: FILE}),
		dd(w0(99, 'ground'), 'd129', {tag: FILE}),
		dd(s0(100), 'd134', {tag: FILE, then: ['d135']}),
		dd(s0(101), 'd19', {tag: 'ALH DHRUV · FILE'}),
		dd(w0(101, 'similar'), 'd20', {tag: 'ALH DHRUV · FILE', then: ['d21']}),
		dd(s0(102), 'd82', {tag: FILE, startAt: 0.2, from: [1.15, 0, 0], to: [1.25, -40, 0], then: ['d83', 'd86', 'd90']}),
		dd(s0(103), 'd121', {credit: 'VIDEO: DD INDIA · HAL', then: ['d122', 'd73']}),
		ph(s0(106), LEH, {from: [1.12, 0, 0], to: [1.0, 0, 0]}),
		dd(s0(109), 'd14', {tag: FILE}),
		dd(s0(110), 'd23', {tag: FILE}),
		dd(s0(111), 'd107', {tag: FILE, then: ['d112']}),
		dd(s0(112), 'd139', {tag: FILE}),
		dd(s0(114), 'd147a', {tag: 'LCH IN THE HIMALAYA · FILE', startAt: 0.5}),
		// "the landing you watched at the start": the opening's own shot comes back
		dd(s0(115), 'd111a', {tag: 'LCH IN THE HIMALAYA · FILE', startAt: 0.3}),
		dd(s0(117), 'd26', {tag: FILE}),
		dd(s0(119), 'd136', {tag: FILE}),
		dd(s0(120), 'd184', {tag: FILE, startAt: 2}),
		dd(s0(123), 'd21', {tag: 'ALH DHRUV · FILE'}),
		shot(s0(124), 'map porbandar', () => (
			<MapScene
				keys={[{...camFit([LL.north, LL.south], 120), f: 0}, {...camFit([LL.porbandar, LL.jodhpur], 420), f: 80}]}
				pins={[{ll: LL.porbandar, at: rel(w0(124, 'porbandar'), s0(124)), label: 'Porbandar', sub: 'JANUARY 2025 · 3 LIVES LOST', color: C.fail}]}
			/>
		)),
		dd(s0(125), 'd19', {tag: 'ALH DHRUV · FILE', grade: 'past', rate: 0.5}),
		dd(s0(126), 'd20', {tag: 'ALH DHRUV · FILE', grade: 'past', then: ['d21', 'd19']}),
	],
	overlays: [
		lab(s0(94), s1(94) + 50, 'blr', <Place at={s0(94)} text="Bengaluru" sub="MARCH 2010" />),
		lab(w0(96, 'would'), s1(96) + 30, 'would you', <Label at={w0(96, 'would')} text="NOBODY HAD FLOWN IT" x={190} y={820} />),
		lab(w0(101, 'shakti'), s1(101) + 20, 'shared', <Label at={w0(101, 'shakti')} text="SAME SHAKTI ENGINE" sub="SIMILAR ROTORS AND GEARBOXES" x={190} y={780} />),
		lab(w0(102, 'turbomeca'), s1(102) + 20, 'turbomeca', <Label at={w0(102, 'turbomeca')} text="SHAKTI: HAL + TURBOMECA (FRANCE)" x={190} y={820} size={48} />),
		lab(w0(104, 'not'), s1(105) + 20, 'not yet', <Label at={w0(104, 'not')} text="NOT YET" x={960} y={820} align="center" size={64} />),
		lab(s0(107), s1(108) + 30, 'leh', <Place at={s0(107)} text="Leh" sub="2015 · COLD TRIALS" />),
		lab(w0(108, 'minus'), s1(108) + 40, 'minus18', <Count a={w0(108, 'minus')} b={w0(108, 'degrees')} from={0} to={-18} unit="°C" x={1380} y={160} size={110} sub="YOUR HOME FREEZER" />),
		lab(s0(114), s1(114) + 30, 'siachen', <Place at={w0(114, 'siachen')} text="Siachen" sub="SEPTEMBER 2015 · HIGHEST HELIPADS" />),
		lab(w0(115, 'start'), s1(116) + 10, 'the start', <Label at={w0(115, 'landing')} text="THE LANDING FROM THE START" x={190} y={150} size={48} />),
		lab(w0(117, 'figures'), s1(119) + 30, 'his figures', <Label at={w0(117, 'figures')} text="PILLAI'S FIGURES" sub="HIS TO DEFEND" x={1300} y={150} />),
		lab(w0(118, 'six'), s1(118) + 10, 'climb', <Label at={w0(118, 'minutes')} text="ABOUT 6,000 m IN 6½ MINUTES" sub="LEH SUMMER · DEPENDS ON LOAD" x={190} y={800} size={50} />),
		lab(s0(119), s1(119) + 30, 'load', <Label at={w0(119, 'full')} text="FULL WEAPONS TO 4,000+ m" sub="LANDINGS AT ABOUT 4,500 m" x={190} y={800} size={50} />),
		lab(s0(119), s1(119) + 30, 'calc', <div style={{position: 'absolute', left: 190, top: 110, fontFamily: "'Inter Tight'", fontWeight: 700, fontSize: 30, letterSpacing: 2, color: '#a8b4c4', background: 'rgba(3,7,13,0.7)', padding: '6px 14px'}}>{CALC} · FEET TO METRES</div>),
		lab(w0(125, 'three'), s1(125) + 30, '330', <Count a={w0(125, 'three')} b={w0(125, 'dhruvs')} from={0} to={330} x={190} y={760} size={120} sub="DHRUVS GROUNDED" color={C.ink} />),
	],
};
