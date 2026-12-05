import type {HKey, Win} from '../parts/air';
import {DURATION, s0, s1, w0, w1} from '../timing';

// The altitude tape: it moves only when the voice speaks a height (treatment.md; claims P01, P05, P06, P07/P26).
// Heights no one speaks (Bengaluru, Jodhpur, Leh airport) are never shown: the tape leaves the screen instead.
export const HEIGHTS: HKey[] = [
	{f: 0, h: 0, d: 1},
	{f: w0(2, 'five'), h: 4800, d: w1(2, 'up') - w0(2, 'five') + 30}, // "Nearly five kilometres up, on Siachen" (P06: helipads to 15,800 ft)
	{f: s0(15), h: 5140, d: s1(15) - s0(15)}, // "Five thousand one hundred and forty metres"
	{f: s0(46), h: 0, d: 40}, // "Zero metres": the fall to the sea
	{f: w0(52, 'five'), h: 5000, d: s1(53) - w0(52, 'five')}, // "carry your breath to five thousand metres"
	{f: s0(106), h: 4100, d: s1(106) - s0(106)}, // Leh, 4.1 km (P05)
	{f: s0(113), h: 4800, d: s1(113) - s0(113)}, // Siachen (P06)
	{f: w0(118, 'six'), h: 6000, d: w1(118, 'minutes') - w0(118, 'six')}, // Pillai's figure, about 6,000 m (P07/P26)
	{f: s0(119), h: 4800, d: 50},
	{f: s0(148), h: 5140, d: s1(148) - s0(148)}, // "once more"
];

export const TAPE_ON: Win[] = [
	[w0(2, 'nearly') - 10, s1(14) + 40],
	[s0(15) - 20, s1(45) + 20],
	[s0(46) - 10, s1(62) + 30],
	[s0(106) - 20, s1(122) + 30],
	[s0(148) - 20, s1(162) + 40],
];

/** the motes over real footage: the high film only (not the factory, the maps or the money) */
export const MOTES_ON: Win[] = [
	[0, s1(14) + 30],
	[s0(15), s1(21) + 20],
	[s0(46), s1(49) + 20],
	[s0(63), s1(67) + 40],
	[s0(106), s1(122)],
	[s0(148), DURATION],
];
