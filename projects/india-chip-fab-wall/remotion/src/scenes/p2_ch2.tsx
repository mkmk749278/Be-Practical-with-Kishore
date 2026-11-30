import React from 'react';
import type {Part} from '../Film';
import {Block, Calendar, Fire, MAPS, MapPins, Nodes, Page, PL, Steps} from '../parts/drawings';
import {ChapterCard} from '../parts/kit';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {clip, cnt, CR, draw, lab, pre, shot, tag} from './common';

// Chapter 2 "One step behind, once" (S33–S61), word_map.md. The tick is silent from S38 to S59.
const S = s0;
const at = (word: number, start: number, l: number) => word - start + l;
const MAPTAG = 'MAP: INDIA’S OFFICIAL BOUNDARY';

export const p2: Part = {
	shots: [
		// S33–S34: we have been here before: the two stairs start to climb
		draw(S(33), 'steps-climb', (d, l) => <Steps climbA={at(S(33), S(33), l)} climbB={at(s1(34), S(33), l) + 40} />, 'ILLUSTRATION'),
		// S35: Mohali, in Punjab
		shot(pre(w0(35, 'mohali')), 'map-mohali', (d, l) => (
			<MapPins cam={[MAPS.wide, MAPS.punjab]} camA={0} camB={80} pins={[{at: PL.mohali, from: at(w0(35, 'mohali'), pre(w0(35, 'mohali')), l) + 6, label: 'MOHALI', sub: 'PUNJAB · SCL'}]} />
		), {tag: MAPTAG}),
		// S36–S38: one generation behind; TSMC barely begun; then the night: the light goes out
		draw(S(36), 'steps-gap', (d, l) => (
			<Steps climbA={-200} climbB={-150} gapAt={at(w0(36, 'one generation'), S(36), l)} tsmcAt={at(w0(37, 'tsmc'), S(36), l)} darkAt={at(w0(38, 'night'), S(36), l)} />
		), 'ILLUSTRATION'),
		// S39–S42: the sky over Mohali turns red; fifteen engines; burnt out by morning (drawn: ILLUSTRATION)
		draw(S(39), 'fire-1989', (d, l) => (
			<Fire redAt={at(w0(39, 'turned red'), S(39), l)} engA={at(w0(40, 'fifteen'), S(39), l)} engB={at(s1(40), S(39), l)} dawnAt={at(w0(41, 'morning'), S(39), l)} />
		), 'ILLUSTRATION', [1.0, 0, 0], [1.08, 0, -20]),
		// S43–S44: the calendar from 1989 to 1998
		draw(S(43), 'calendar-98', (d, l) => (
			<Calendar years={['1989', '1990', '1991', '1992', '1993', '1994', '1995', '1996', '1997', '1998']} at={at(w0(44, 'nineteen'), S(43), l)} per={Math.max(4, Math.round((w0(44, 'eight') - w0(44, 'nineteen')) / 9))} />
		)),
		// S45: by then the world had moved on: its stair rises out of frame
		draw(S(45), 'steps-away', (d, l) => <Steps climbA={-200} climbB={-150} awayAt={at(w0(45, 'moved'), S(45), l)} />, 'ILLUSTRATION'),
		// S46–S48: SCL Mohali still works today; hold on to that
		shot(S(46), 'map-scl', (d, l) => (
			<MapPins cam={MAPS.punjab} pins={[{at: PL.mohali, from: at(w0(46, 'scl'), S(46), l), label: 'SCL MOHALI', sub: 'STILL WORKS TODAY', color: C.green}]} />
		), {tag: MAPTAG}),
		// S49: Dholera, on the flat salt land of Gujarat
		shot(S(49), 'map-dholera2', (d, l) => (
			<MapPins cam={[MAPS.wide, MAPS.gujarat]} camA={0} camB={Math.max(30, at(w0(49, 'gujarat'), S(49), l))} pins={[{at: PL.dholera, from: at(w0(49, 'dholera'), S(49), l), label: 'DHOLERA', sub: 'FLAT SALT LAND · GUJARAT', side: 'left'}]} />
		), {tag: MAPTAG}),
		// S50–S51: ₹91,526 crore; fifty thousand wafers a month
		draw(S(50), 'block-dholera', (d, l) => <Block text="₹91,526 CR" at={at(S(50), S(50), l)} sub="TATA–PSMC FAB · DHOLERA" />),
		// S52: 90, then 55, then 28
		draw(S(52), 'nodes', (d, l) => <Nodes at={[at(w0(52, 'ninety'), S(52), l), at(w0(52, 'fifty five'), S(52), l), at(w0(52, 'twenty eight'), S(52), l)]} />),
		// S53–S54: PSMC's words, verbatim (C08)
		draw(S(53), 'page-psmc', (d, l) => (
			<Page
				source="LIVEMINT · PSMC SPOKESPERSON ERIC TANG"
				head="“Starting with more mature nodes”"
				lines={['“It is common that the introduction of the', 'technology platform will be gradual, starting', 'with more mature nodes.”']}
				hi={[[2, at(w0(54, 'older nodes'), S(53), l)]]}
			/>
		)),
		// S55: mid-2028
		draw(S(55), 'calendar-28', (d, l) => <Calendar years={['2026', '2027', 'MID-2028']} at={at(w0(55, 'middle'), S(55), l)} per={14} sub="COMMERCIAL PRODUCTION (MINISTER)" />),
		// S56: two hundred Tata staff to Taiwan (a fab floor, labelled)
		clip(S(56), 'cleanroom', CR.px, 4, 'ILLUSTRATIVE FOOTAGE'),
		// S57–S59: what a fab needs every second, for years: steady power
		clip(pre(w0(58, 'steady')), 'pylon_below', CR.px),
		// S60–S61: then the gap was a step; now a different kind of light
		draw(S(60), 'steps-light', (d, l) => <Steps climbA={-200} climbB={-150} gapAt={at(w0(60, 'one step'), S(60), l)} lightAt={at(w0(61, 'different'), S(60), l)} />, 'ILLUSTRATION'),
	],
	overlays: [
		lab(S(33), s1(34) + 20, 'chapter 2', <ChapterCard text="ONE STEP BEHIND, ONCE" n={2} />),
		tag(w0(38, 'seventh'), s1(38), '7 FEB 1989', 140, 180, 84, C.ink, true),
		tag(w0(39, 'eleven'), w0(39, 'turned red'), '11:40 PM', 140, 180, 84, C.ink, true),
		cnt(w0(42, 'seventy'), w0(42, 'crore'), s1(42) + 20, 75, 'CRORE DAMAGE', 140, 180, 100, C.fire),
		cnt(w0(51, 'fifty'), w0(51, 'month'), s1(51), 50000, 'WAFERS / MONTH', 140, 180, 100),
		cnt(w0(56, 'two hundred'), w0(56, 'staff'), s1(56), 200, '+ TATA STAFF TRAINING IN TAIWAN', 140, 180, 84),
		tag(w0(57, 'every second'), s1(57), 'EVERY SECOND, FOR YEARS', 140, 860, 56),
		tag(w0(58, 'steady'), s1(59) + 10, 'STEADY POWER', 140, 860, 72, C.accent),
	],
};
