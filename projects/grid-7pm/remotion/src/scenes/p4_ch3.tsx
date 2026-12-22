import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {camFit} from '../../../../../lib/remotion/map';
import type {Part} from '../Film';
import {DocPage} from '../parts/doc';
import {Cam, Clip} from '../parts/kit';
import {LL, MapScene} from '../parts/map';
import {CauseRing, Curtail, DailyLoop, QuarterDark, TwoPages} from '../parts/witness';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {clip, cnt, CR, crOf, draw, lab, pre, shot, tag} from './common';

// Chapter 3 "Two witnesses" (S94–S128), word_map.md rows 59–71.
const at = (word: number, start: number, l: number) => word - start + l;
const CEA = 'CEA COMMITTEE · DRAFT REPORT';

const loop = pre(s0(94));
const w1 = pre(w0(101, 'told'));
const wmap = pre(w0(108, 'farakka'));
const find = pre(s0(111));
const exempt = pre(w0(104, 'asked'));
const worst = pre(w0(123, 'worst'));
const wipe = pre(w0(122, 'switch'));
const delhi = pre(s0(125));

export const p4: Part = {
	shots: [
		// S94–S98: a small private plant that already bends every day
		draw(loop, 'shree loop', (d, l) => (
			<DailyLoop drawAt={at(w0(95, 'about'), loop, l)} lowAt={at(w0(96, 'thirty'), loop, l)} fullAt={at(w0(97, 'full'), loop, l)} everyAt={at(w0(98, 'every'), loop, l)} />
		), 'ILLUSTRATION · CEA COMMITTEE FIGURES', [1.0, 0, 0], [1.05, -20, 0], 'sheet'),
		// S99: why can't the big ones? → a big coal plant from the air
		clip(pre(s0(99)), 'f02_6', {from: [1.02, 0, 0], to: [1.1, 0, 0]}),
		// S100–S104: witness 1, NTPC, in the committee's own report
		clip(pre(w0(100, 'n-t-p-c')), 'f02_11', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		shot(w1, 'cea 692', (d, l) => (
			<DocPage id="cea_692" dur={d} sweeps={[at(w0(102, 'fatigue'), w1, l), at(w0(101, 'six'), w1, l), at(w0(104, 'excused'), w1, l)]} focus={1} label={CEA} />
		)),
		clip(pre(w0(103, 'coal')), 'f02_23', {from: [1.04, 0, 0], to: [1.1, 0, 0]}),
		// S104: the regulator's day-off, night-on trials over the plant; the page at "asked to be excused"
		clip(pre(s0(104)), 'f02_31', {from: [1.02, 0, 0], to: [1.08, -20, 0]}),
		shot(exempt, 'cea exempt', (d, l) => <DocPage id="cea_692" dur={d} sweeps={[-1, -1, at(w0(104, 'excused'), exempt, l)]} focus={2} label={CEA} />),
		// S105–S107: so what would you do? The government's technical body checks
		clip(pre(s0(105)), 'f03_67', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		shot(pre(w0(106, 'central')), 'cea cover', (d) => <DocPage id="cea_cover" dur={d} sweeps={[]} label={CEA} />),
		// S108–S109: Farakka and Jhajjar on the map; push into the Jhajjar towers at dusk
		shot(wmap, 'witness map', (d, l) => (
			<Cam dur={d} from={[1.0, 0, 0]} to={[1.1, -40, 0]} ease={(t) => t}>
			<MapScene
				keys={[{...camFit([LL.farakka, LL.jhajjar], 340, 0)}]}
				pins={[
					{ll: LL.farakka, at: at(w0(108, 'farakka'), wmap, l), label: 'FARAKKA', sub: 'WEST BENGAL · 39 YEARS', side: 'left'},
					{ll: LL.jhajjar, at: at(w0(109, 'jhajjar'), wmap, l), label: 'JHAJJAR', sub: 'HARYANA · 13 YEARS', side: 'right'},
				]}
			/>
			</Cam>
		)),
		shot(pre(w0(109, 'thirteen')), 'jhajjar photo', (d) => (
			<Cam dur={d} from={[1.02, 0, 0]} to={[1.12, 30, 0]} ease={(t) => t}>
				<Img src={staticFile('assets/media/photos/c01_jhajjar.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</Cam>
		), {credit: CR.jhajjar}),
		// S110–S115: what it found, read from its pages
		clip(pre(s0(110)), 'f03_33', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		shot(find, 'cea units', (d, l) => <DocPage id="cea_units" dur={d} sweeps={[at(w0(111, 'neither'), find, l)]} focus={0} label={CEA} />),
		shot(pre(w0(113, 'seventy')), 'cause ring', (d) => (
			<AbsoluteFill>
				<Clip name="f03_67" dur={d} startAt={0.6} from={[1.1, 0, 0]} to={[1.14, 0, 0]} style={{filter: 'blur(6px) brightness(0.45)'}} />
			</AbsoluteFill>
		), {credit: crOf('f03_67')}),
		shot(pre(s0(114)), 'cea estab', (d, l) => <DocPage id="cea_estab" dur={d} sweeps={[at(w0(115, 'could'), pre(s0(114)), l)]} focus={0} label={CEA} />),
		// S116–S119: so who's right? Nobody can prove it yet; the trials are meant to settle it
		shot(pre(s0(116)), 'two pages', (d, l) => <TwoPages flicker={at(w0(118, 'nobody'), pre(s0(116)), l)} />),
		// S120–S121: the sun keeps shining
		clip(pre(s0(120)), 'f01_53', {from: [1.02, 0, 0], to: [1.1, 20, 0]}),
		// S122–S124: Grid-India: solar switched off at noon, over 23 GW at once; gas at about ₹12
		clip(pre(s0(122)), 'f01_69', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		shot(wipe, 'curtail', (d, l) => <Curtail name="f01_53" dur={d} at={at(w0(122, 'switch'), wipe, l)} />, {credit: CR.grid, tag: 'ILLUSTRATION'}),
		shot(worst, 'cea 23', (d, l) => <DocPage id="cea_23" dur={d} sweeps={[at(w0(123, 'twenty'), worst, l)]} focus={0} label={CEA} />),
		// S124: when demand surges later: the evening city
		clip(pre(s0(124)), 'f03_274', {grade: 'night', from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		// S125–S128: set piece: the unused sun (S125), a quarter of Delhi's lights at India Gate (S126–S127); thrown away at noon
		clip(delhi, 'f05_85', {from: [1.02, 0, 0], to: [1.1, -20, 0]}),
		clip(pre(s0(126)), 'f05_15', {grade: 'night', from: [1.04, 0, 0], to: [1.1, 0, 0]}),
		clip(pre(w0(128, 'thrown')), 'f02_40', {from: [1.0, 0, 0], to: [1.04, 0, 0], hard: true}),
	],
	overlays: [
		tag(w0(94, 'shree'), s1(98), 'SHREE CEMENT · ≈ 150 MW', 140, 120, 48, C.ink),
		cnt(w0(101, 'six'), w0(101, 'six') + 70, s1(101), 692, 'TUBE LEAKS', 140, 820, 96, C.accent),
		tag(w0(103, 'fifty'), s1(103), "BELOW 55%: 'NOT POSSIBLE', SAYS NTPC", 140, 760, 44, C.ink),
		tag(w0(106, 'central'), s1(106), 'CENTRAL ELECTRICITY AUTHORITY', 140, 860, 48, C.accent),
		lab(w0(113, 'seventy'), s1(113) + 10, 'cause ring', <CauseRing at={0} />),
		tag(w0(119, 'trials'), s1(119) + 10, 'CERC TRIALS: PENDING', 140, 860, 56, C.accent),
		// below the page's own header (cut audit r03: it sat on CEA COMMITTEE · DRAFT REPORT); 'more than' as the voice says it
		cnt(w0(123, 'twenty'), w0(123, 'twenty') + 60, s1(123) + 10, 23, 'GW SWITCHED OFF', 140, 840, 110, C.fail, 23, undefined, 'MORE THAN'), // no roll-up: it would read 'more than 22' (r04)
		tag(w0(124, 'gas'), s1(124), 'GAS ≈ ₹12 / UNIT · CSE', 140, 860, 56, C.ink),
		cnt(w0(125, 'twenty'), w0(125, 'twenty') + 60, s1(126), 24, 'GWh A DAY · MAY 2026', 140, 120, 96, C.cyan),
		lab(w0(126, 'quarter'), s1(126) + 20, 'quarter dark', <QuarterDark at={0} />),
		tag(w0(126, 'delhi'), s1(126) + 20, 'MORE THAN ¼ OF DELHI', 1100, 860, 48, C.ink),
	],
};
