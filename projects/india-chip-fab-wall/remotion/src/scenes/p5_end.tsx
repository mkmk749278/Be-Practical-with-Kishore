import React from 'react';
import type {Part} from '../Film';
import {Calendar, MapPins, Phone, PL} from '../parts/drawings';
import {Brush} from '../parts/drawings2';
import {Sag, SignOff, WafersNotCrores, Yardstick} from '../parts/drawings3';
import {ChapterCard, Photo} from '../parts/kit';
import {C} from '../theme';
import {DURATION, s0, s1, w0} from '../timing';
import {CR, clip, draw, hero, lab, pre, print, shot, tag} from './common';

// The landing "What it means" (S167–S177) and the bridge "The next wall" (S178–S192), word_map.md.
const S = s0;
const at = (word: number, start: number, l: number) => word - start + l;

export const p5: Part = {
	shots: [
		// S167–S169: the viewer's own phone, whole; India puts it together; its top export in 2025
		print(S(167), 'print-inside', 'px_3635263.jpg', {tilt: -2, x: 1180, width: 1060}), // r05: a real phone's insides, not a drawn phone
		// S170: India now packs the memory
		print(S(170), 'print-board2', 'px_2079024.jpg', {tilt: 2}),
		// S171: from 2028, if the promise holds
		draw(S(171), 'calendar-2028', (d, l) => <Calendar years={['2026', '2027', '2028']} at={at(w0(171, 'twenty twenty eight'), S(171), l)} per={10} sub="IF THE PROMISE HOLDS" />),
		// S172: most of the letters you and I need are not small (real PCB hardware macro, keeping Brush capped at 2)
		clip(S(172), 'pcb_macro', CR.px),
		// S173–S175: the yardstick: TSMC at 2 nm, Dholera at 90
		draw(S(173), 'yardstick', (d, l) => <Yardstick tsmcAt={at(w0(173, 'tsmc'), S(173), l)} dhoAt={at(w0(174, 'dholera'), S(173), l)} layAt={at(w0(175, 'honest'), S(173), l)} />),
		// S176: the date to watch: mid-2028, the first commercial wafer out of Dholera's door
		draw(S(176), 'calendar-mid', (d, l) => <Calendar years={['2027', 'MID-2028']} at={at(w0(176, 'middle'), S(176), l)} per={12} sub="FIRST COMMERCIAL WAFER · DHOLERA" />),
		shot(pre(w0(176, 'first commercial')), 'H1_thumb-door', (d) => <Photo src="h1_thumb.png" dur={d} fit="cover" from={[1.08, -30, 0]} to={[1.16, -50, 0]} />, {tag: 'ILLUSTRATION · UV DRAWN VIOLET'}),
		// S177: count wafers, not crores
		draw(S(177), 'wafers-crores', (d, l) => <WafersNotCrores at={at(S(177), S(177), l)} />),
		// S178–S179: one last thing: your tube light blinks when the voltage drops
		clip(S(178), 'tube_light', CR.px),
		// S180–S181: a chip tool feels the same drop (the stage stepping; the tick falters)
		hero(S(180), 'H3_duv', 0, 'ILLUSTRATION · UV DRAWN VIOLET'),
		// S182–S183: half voltage for a fifth of a second; beyond that, not protected (SEMI F47, C34)
		draw(S(182), 'sag', (d, l) => <Sag dropAt={at(w0(182, 'half'), S(182), l)} beyondAt={at(w0(183, 'beyond'), S(182), l)} />, 'SOURCE: SEMI F47 · TABLE 1'),
		// S184–S185: India's grid at seven in the evening; the sun goes down; the data centres keep drawing
		clip(S(184), 'dusk_lines', CR.px, 4, 'ILLUSTRATIVE FOOTAGE'),
		clip(pre(w0(185, 'data centres')), 'dc_racks', CR.px, 2),
		// S186–S188: who keeps your lights on then? Our next film.
		clip(S(186), 'pylon_below', CR.px, 3),
		// S189–S190: the question, on the map: beside a power plant, or beside a port?
		shot(S(189), 'map-question', (d, l) => (
			<MapPins cam={{x: PL.dholera[0] + 40, y: PL.dholera[1] + 70, z: 3.2}} pins={[{at: PL.dholera, from: at(S(189), S(189), l), label: 'DHOLERA', sub: 'THE NEXT FAB: WHERE?', side: 'left'}]} />
		), {tag: 'MAP: INDIA’S OFFICIAL BOUNDARY'}),
		// S191–S192: the sign-off, through the end screen
		draw(S(191), 'signoff', (d, l) => <SignOff at={at(S(191), S(191), l)} />, undefined, [1.0, 0, 0], [1.04, 0, 0]),
	],
	overlays: [
		lab(S(167), s1(167) + 20, 'landing', <ChapterCard text="WHAT IT MEANS" n={6} />),
		tag(w0(168, 'together'), s1(168), 'INDIA PUTS THE PHONE TOGETHER', 140, 860, 56),
		tag(w0(169, 'top export'), s1(169) + 10, 'SMARTPHONES · INDIA’S TOP EXPORT · 2025', 140, 180, 56, C.accent),
		tag(w0(170, 'memory'), s1(170) + 10, 'INDIA NOW PACKS THE MEMORY', 140, 860, 64, C.accent),
		tag(w0(172, 'not small'), s1(172) + 10, 'MOST LETTERS WE NEED ARE NOT SMALL', 140, 860, 56, C.accent),
		lab(S(178), s1(178) + 20, 'bridge', <ChapterCard text="THE NEXT WALL" n={7} />),
		tag(w0(179, 'voltage'), s1(179) + 30, 'WHEN THE VOLTAGE DROPS', 140, 860, 60),
		tag(w0(181, 'shrug'), s1(181), 'IT CANNOT SHRUG IT OFF', 140, 860, 60, C.accent),
		tag(w0(184, 'seven'), s1(184), 'THE GRID AT 7 PM', 140, 180, 72, C.ink, true),
		tag(w0(185, 'solar'), w0(185, 'data centres'), 'SOLAR FALLS AWAY', 140, 860, 56),
		tag(w0(185, 'data centres'), s1(185), 'AI DATA CENTRES KEEP DRAWING', 140, 860, 56, C.accent),
		tag(w0(186, 'lights'), s1(187), 'WHO KEEPS YOUR LIGHTS ON?', 140, 180, 72, C.accent),
		tag(w0(188, 'subscribe'), s1(188) + 10, 'SUBSCRIBE TO SEE IT', 140, 860, 64, C.accent),
		tag(w0(190, 'power plant'), s1(190) + 30, 'BESIDE A POWER PLANT…', 140, 760, 56),
		tag(w0(190, 'port'), s1(190) + 30, '…OR BESIDE A PORT?', 140, 860, 64, C.accent),
		tag(w0(192, 'stay'), DURATION, 'STAY PRACTICAL.', 960 - 260, 860, 64, C.accent),
	],
};
