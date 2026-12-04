import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Part} from '../Film';
import {Cam, Clip} from '../parts/kit';
import {Backdrop, Bend, Bulb, Clock, DeskTop, Evenings, SplitHorizon} from '../parts/motifs';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {clip, cnt, crOf, pre, shot, tag} from './common';

// Cold open "One summer day" (S1–S18), word_map.md rows 1–17. Sentence numbers are 1-based as in the word map.
/** a word's frame inside a shot that starts at `start` with lead `l` */
const at = (word: number, start: number, l: number) => word - start + l;

// the clock's times, minutes since midnight
const T6AM = 6 * 60;
const T345 = 15 * 60 + 45;

const s7 = pre(s0(7));
const s12 = pre(s0(12));

export const p1: Part = {
	shots: [
		// S1–S2: the first frame is the thumbnail's subject: noon solar | the coal plant at dusk, one horizon (H3)
		shot(0, 'H3 split', (d) => <SplitHorizon dur={d} noon={w0(1, 'noon')} curtail={w0(1, 'switch')} dark={w0(2, 'dark')} />, {credit: 'VIDEO: GRID-INDIA · NTPC'}),
		// S3–S4: one frame holds both: floating solar with a coal plant behind it
		clip(pre(s0(3)), 'f02_46', {from: [1.02, 0, 0], to: [1.1, -30, 0]}),
		// S5 "Same wires." → S6 the towers from below
		clip(pre(w0(5, 'wires')), 'f01_61', {from: [1.0, 0, 0], to: [1.08, 0, -20]}),
		clip(pre(s0(6)), 'f01_62', {from: [1.04, 0, 20], to: [1.1, 0, -10]}),
		// S7–S11: the clock motif on the control-room desk, the national control room out of focus behind it
		shot(s7, 'clock desk', (d, l) => (
			<AbsoluteFill>
				<Backdrop name="f01_13" dur={d} />
				<DeskTop y={760} />
				<Clock
					x={620}
					y={470}
					r={230}
					keys={[
						[0, T6AM],
						[at(w0(8, 'at'), s7, l), T6AM],
						[at(w0(8, 'quarter'), s7, l) + 30, T345],
					]}
					date={{at: at(w0(7, 'twenty'), s7, l), text: '21 MAY 2026'}}
					needle={at(w0(11, 'price'), s7, l)}
				/>
			</AbsoluteFill>
		), {credit: crOf('f01_13')}),
		// S12–S14: two bulbs over the desk, the same unit at two hours of the same day
		shot(s12, 'two bulbs', (d, l) => (
			<AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 50% 30%, #141a24, ${C.night})`}}>
				<Cam dur={d} from={[1.0, 0, 0]} to={[1.1, 0, 30]} ease={(t) => t}>
				<DeskTop y={800} />
				<Bulb x={640} on={0} lit={1e9} dimLevel={0.22} tag="₹1.56" tagAt={at(w0(12, 'one'), s12, l)} sub="1 PM" />
				<Bulb x={1280} on={0} lit={at(w0(13, 'half'), s12, l)} dimLevel={0.05} tag="₹10" tagAt={at(w0(13, 'ten'), s12, l)} sub="6:30 PM" />
				</Cam>
			</AbsoluteFill>
		)),
		// S15: the city at night; 61 evenings, 36 of them short
		clip(pre(s0(15)), 'f03_28', {grade: 'night', from: [1.02, 0, 0], to: [1.08, -20, 0]}),
		// S16: sunset over a solar park → the town's lights at midnight
		clip(pre(s0(16)), 'f05_149', {from: [1.04, 0, 0], to: [1.1, 20, 0]}),
		clip(pre(w0(16, 'midnight')), 'f03_20', {grade: 'night', from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		// S17–S18: the machine that was built to stand still; on "bend" the picture gives very slightly (the promise)
		shot(pre(s0(17)), 'kanti blue hour', (d, l) => (
			<Bend at={at(w0(18, 'bend'), pre(s0(17)), l)}>
				<Clip name="f03_31" dur={d} grade="none" from={[1.0, 0, 0]} to={[1.12, -40, -10]} ease={(t) => t} />
			</Bend>
		), {credit: crOf('f03_31')}),
	],
	overlays: [
		tag(w0(3, 'country'), s1(4) + 16, 'SAME COUNTRY', 140, 760, 56),
		tag(w0(4, 'day'), s1(4) + 16, 'SAME DAY', 140, 860, 56, C.accent),
		// S8: the record, S9: the number, S10: the grid held (a calm, flat trace; no number for the frequency)
		tag(w0(8, 'ever'), s1(9), 'ALL-TIME HIGH', 1180, 260, 56, C.accent),
		cnt(w0(9, 'two'), w1End(9), s1(10), 271, 'GW', 1180, 360, 110, C.accent, 200),
		// S12: what the exchange price is
		tag(w0(12, 'exchange'), s1(13), 'EXCHANGE PRICE, PER UNIT', 140, 120, 48, C.ink),
		// S14: the price ceiling drops onto the ₹10 tag
		tag(w0(14, 'ceiling'), s1(14) + 30, 'PRICE CAP', 1400, 380, 64, C.fail),
		// S15
		{from: s0(15) - 12, to: s1(15) + 20, name: 'evenings', el: <Evenings start={0} land={w0(15, 'thirty') - s0(15) + 12 + 70} />},
		tag(w0(15, 'april'), s1(15) + 20, 'APR–MAY 2026', 1180, 100, 44, C.dim),
	],
};

/** the end frame of sentence `id`'s number (the counter lands on the last word of the sentence) */
function w1End(id: number): number {
	return s1(id) - 6;
}
