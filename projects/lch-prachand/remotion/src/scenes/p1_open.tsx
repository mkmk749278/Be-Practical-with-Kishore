import React from 'react';
import type {Part} from '../Film';
import {Count, Label, Place} from '../parts/kit';
import {TenBreaths} from '../parts/air';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {dd, FILE, lab, ph} from './common';

// S1-S14, the cold open at nearly five kilometres (narration.md: the landing, Kargil's gunships, the loop).
// The first frame is the thumbnail's subject: the real LCH over snow (DD India; not the 2015 landing itself, so tagged).
const HIM = 'LCH IN THE HIMALAYA · FILE';

export const p1: Part = {
	shots: [
		dd(0, 'd111a', {tag: HIM, hard: true, from: [1.0, 0, 0], to: [1.12, -30, 10]}),
		dd(s0(3), 'd147a', {tag: HIM, from: [1.12, 40, 0], to: [1.02, -20, 0]}),
		dd(w0(4, 'blades'), 'd25', {tag: FILE}),
		dd(w0(4, 'engines'), 'd82', {tag: FILE, from: [1.05, 0, 0], to: [1.16, -40, 0]}),
		dd(s0(5), 'd172', {tag: HIM, from: [1.0, 0, 0], to: [1.1, 0, 20], rate: 0.6}),
		dd(s0(6), 'd147b', {tag: HIM}),
		ph(s0(7), 'drass_17_kargilwarmemorialdarss-jpg.jpg', {grade: 'past', from: [1.0, 0, 0], to: [1.1, 0, 0]}),
		dd(s0(8), 'd66', {tag: 'MI-35 · FILE', grade: 'past'}),
		dd(s0(10), 'd69', {tag: 'MI-17 · FILE', grade: 'past'}),
		ph(s0(11), 'kargilmem_01_4-kargil-jpg.jpg', {grade: 'past', from: [1.12, 0, -30], to: [1.0, 0, 0]}),
		dd(s0(12), 'd111b', {tag: HIM, from: [1.04, 0, 0], to: [1.14, 30, 0]}),
		dd(w0(13, 'sixteen'), 'd29', {tag: FILE}),
		dd(s0(14), 'd104', {tag: FILE, from: [1.05, 0, 0], to: [1.14, 0, -10]}),
	],
	overlays: [
		lab(w0(2, 'four'), s1(2) + 50, 'ten breaths', <TenBreaths at={w0(2, 'four')} gone={4} goneAt={w0(2, 'ten')} caption="4 IN 10 BREATHS · GONE" />),
		lab(s0(3), s1(3) + 70, 'sept 2015', <Place at={s0(3)} text="Siachen" sub="SEPTEMBER 2015" />),
		lab(s0(6) + 10, s1(6) + 20, 'makers', <Label at={w0(6, 'makers')} text="HAL'S OWN CLAIM" x={190} y={820} size={46} />),
		lab(s0(7), s1(7) + 30, 'kargil', <Place at={w0(7, 'kargil')} text="Kargil" sub="1999" />),
		lab(w0(9, 'single'), s1(9) + 10, 'zero', <Count a={w0(9, 'single')} b={w0(9, 'single') + 1} from={0} to={0} x={1500} y={790} size={100} sub="MISSIONS" color={C.ink} />),
		lab(w0(11, 'four'), s1(11) + 40, 'four', <Label at={w0(11, 'four')} text="FOUR MEN" x={960} y={830} align="center" size={56} />),
		lab(w0(13, 'sixteen'), s1(13) + 20, 'years', <Count a={w0(13, 'sixteen')} b={w0(13, 'sixteen') + 40} from={1999} to={2015} x={190} y={780} size={110} sub="16 YEARS" raw />),
	],
};
