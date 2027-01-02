import React from 'react';
import type {Part} from '../Film';
import {Page256, PageList, PageYears} from '../parts/notebook';
import {s0, w0} from '../timing';
import {hero, mk, rel} from './common';

// railway-wheel, 2 JAN 2027. Ids are the 1-based sentences of vo/timing_film.json; every start is a word.
// IN PROGRESS: only our own made shots are placed; the real footage follows once the scout's answer is in.
const at256 = s0(75) - 130;
const made: Part = {
	shots: [
		hero(s0(18) - 80, 'coin'),
		hero(s0(20), 'spin'),
		hero(w0(37, 'ran') - 180, 'crack'),
		mk(at256, 'page256', () => <Page256 dur={s0(78) - at256} write={rel(w0(74, 'two hundred'), at256)} keep={rel(s0(75), at256)} again={rel(s0(76), at256)} />, {tag: ''}),
		mk(s0(137), 'years', () => <PageYears dur={s0(144) - s0(137)} back={0} promise={rel(s0(141), s0(137))} eighty={rel(s0(142), s0(137))} twenty={rel(w0(142, 'for'), s0(137))} />, {tag: ''}),
		mk(s0(155), 'list', () => <PageList dur={s0(158) - s0(155)} head={12} not={rel(s0(156), s0(155))} pick={rel(w0(157, 'picked'), s0(155))} />, {tag: ''}),
	],
	overlays: [],
};
export const PARTS: Part[] = [made];
