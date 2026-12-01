import React from 'react';
import type {Part} from '../Film';
import {Block, Dies, Hair, MAPS, MapPins, Notes, Phone, Plants, PL} from '../parts/drawings';
import {ChapterCard, Photo} from '../parts/kit';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {ask, clip, cnt, CR, draw, hero, lab, photo, pre, print, shot, tag} from './common';

// Cold open "The wall" (S0–S15) and chapter 1 "The floor plan" (S16–S32), word_map.md. Every frame comes from the
// locked audio. Heroes (Drive renders/, prepared at 60 fps into assets/media/clips/): H1_wafer, H3_duv.
const S = s0;
/** a word's frame inside a shot that starts at `start` with lead `l` */
const at = (word: number, start: number, l: number) => word - start + l;

const open: Part = {
	shots: [
		// S0: the first frame is the thumbnail's subject (§5): the patterned wafer in the amber bay (photoreal Cycles),
		// then "a wall": the thumbnail plate itself, the violet wall of light behind the upright wafer, 28 nm on the word
		hero(S(0), 'H1_wafer', 0),
		shot(pre(w0(0, 'a wall')), 'H1_thumb', (d) => <Photo src="h1_thumb.png" dur={d} fit="cover" from={[1.0, 0, 0]} to={[1.08, -30, 0]} />, {tag: 'ILLUSTRATION · UV DRAWN VIOLET'}),
		// S1–S2: real smartphone hardware B-roll instead of cartoon phone
		clip(S(1), 'phone_solder', CR.px, 2, 'ILLUSTRATIVE FOOTAGE'),
		// S3: ₹1,64,000+ CR callout over real DOE cleanroom photography
		draw(S(3), 'block-164', (d, l) => <Block text="₹1,64,000+ CR" at={at(S(3), S(3), l) + 6} sub="APPROVED FOR CHIP PLANTS" />, undefined, [1.0, 0, 0], [1.06, 0, 0]),
		// S4–S5: real Indian fab engineers instead of flat house icons
		clip(pre(S(4)), 'TATA_staff', CR.tata),
		// S5 "built to print that chip": SCL Mohali's real wafer bay (owner r04: no CGI chip stock anywhere)
		clip(pre(w0(5, 'print')), 'SCL_bay', CR.ndtv),
		// S6–S8: 1 tight graphic beat (hair vs 28 nm) over real silicon-wafer macro photography
		draw(S(6), 'hair', (d, l) => <Hair hairAt={at(w0(6, 'hair'), S(6), l)} numAt={at(w0(7, 'eighty'), S(6), l)} diveAt={at(w0(8, 'thousands'), S(6), l)} />, 'ILLUSTRATION · OUR CALCULATION', undefined, undefined, 'wafer_macro_real.jpg'),
		// S9: real PCB hardware macro instead of fake note rectangle → S10 researcher under amber light
		clip(S(9), 'pcb_macro', CR.px),
		photo(pre(S(10)), 'amber_litho_cleanroom.jpg', CR.ucl, 'cover'),
		// S12–S13: real silicon wafer macro (keeping H3_duv capped at 2 appearances later in film)
		photo(pre(w0(12, 'under')), 'wafer_macro_real.jpg', CR.wikiWafer, 'cover'),
		// S14: the one machine in the world that makes the finer colour (the real tool) → S15 the old light lifts off
		photo(pre(S(14)), 'doe_euv_tool.jpg', CR.llnl, 'cover'),
		photo(pre(w0(15, 'old light')), 'isro_lvm3_launch.jpg', CR.isro, 'cover'),
	],
	overlays: [
		tag(w0(0, 'twenty eight'), s1(0) + 20, '28 nm', 140, 180, 110, C.accent, true),
		tag(w0(1, 'far finer'), s1(1), 'FAR FINER THAN 28 nm', 140, 860, 50),
		tag(w0(2, 'not'), s1(2), 'NOT IN INDIA', 140, 180, 72, C.ink),
		tag(w0(4, 'twelve'), s1(5), '12 PLANTS', 140, 180, 72, C.accent, true),
		ask(w0(9, 'money'), s1(9) + 10, 'IS IT MONEY?'),
		ask(w0(10, 'talent'), s1(10) + 10, 'IS IT TALENT?'),
		tag(w0(11, 'both'), s1(11), 'BOTH MATTER', 140, 860, 56),
		tag(w0(13, 'colour'), s1(13) + 20, 'THE COLOUR OF LIGHT', 140, 860, 64, C.accent),
		tag(w0(14, 'one machine'), s1(14), 'THE ONE MACHINE THAT MAKES THE FINER COLOUR', 140, 860, 46),
	],
};

const ch1: Part = {
	shots: [
		// S16: the chapter; the ₹1,64,000 Cr block from the open is lowered in
		draw(S(16), 'block-ch1', (d, l) => <Block text="₹1,64,000+ CR" at={at(S(16), S(16), l)} sub="WHERE DID IT GO?" />, undefined, [1.04, 0, 0], [1.0, 0, 0]),
		// r05 (owner, 1 DEC: "that phone looks generic"): the drawn phone and the house-icon plants become real things
		// S17: let's open your phone: a real phone with its back off, laid on the bench as a print
		print(pre(w0(17, 'open')), 'print-open', 'px_2510527.jpg', {x: 1180, width: 1060}), // clear of the chapter card
		// S18–S20: of the twelve, one prints silicon (Dholera's site), two special chips (a cleanroom), nine packaging (a
		// packaged chip's pins); the count lands on its word
		clip(S(18), 'DHO_site', CR.tata),
		clip(pre(S(19)), 'cleanroom', CR.px, 7, 'ILLUSTRATIVE FOOTAGE'),
		clip(pre(S(20)), 'chip_pins', CR.pxb, 0, 'ILLUSTRATIVE FOOTAGE'),
		// S21: wafers made elsewhere, cut, tested (our photoreal wafer), sealed into black chips on a circuit board
		hero(S(21), 'H1_wafer', 1.2),
		clip(pre(w0(21, 'seal')), 'pcb_macro', CR.px),
		// S22–S24: how many run today: five, all packaging (real packaged chips on a board)
		clip(S(22), 'cpu_board', CR.pxb, 0, 'ILLUSTRATIVE FOOTAGE'),
		// S25–S26: is that nothing? No. (Micron India's own people at Sanand: the plant this chapter is about)
		clip(S(25), 'MIC_staff', CR.micron),
		// S27: Sanand, Gujarat → data centres → mobile phones
		shot(S(27), 'map-sanand', (d, l) => (
			<MapPins cam={[MAPS.wide, MAPS.gujarat]} camA={0} camB={Math.max(30, at(w0(27, 'gujarat'), S(27), l))} reveal={0} pins={[{at: PL.sanand, from: at(w0(27, 'sanand'), S(27), l), label: 'SANAND', sub: 'GUJARAT · MICRON'}]} />
		), {tag: 'MAP: INDIA’S OFFICIAL BOUNDARY'}),
		clip(pre(w0(27, 'data centres')), 'dc_racks', CR.px),
		print(pre(w0(27, 'mobile')), 'print-board', 'px_2079024.jpg', {tilt: 2}),
		// S28: some of the chips in your phone can now be packed in India (a phone taken apart)
		print(S(28), 'print-parts', 'px_2510529.jpg', {tilt: -1.5}),
		// S29–S30: the brain is different: tweezers on a phone's main processor; its name, TSMC 3 nm Taiwan
		print(S(29), 'print-brain', 'px_4197001.jpg', {tilt: 1.5, width: 1240}),
		// S31–S32: the one plant that prints silicon, at Dholera: 28 beside 3
		shot(S(31), 'map-dholera', (d, l) => (
			<MapPins cam={[MAPS.wide, MAPS.gujarat]} camA={0} camB={Math.max(30, at(w0(31, 'dholera'), S(31), l))} pins={[{at: PL.dholera, from: at(w0(31, 'dholera'), S(31), l), label: 'DHOLERA', sub: 'GUJARAT · TATA–PSMC', side: 'left'}]} />
		), {tag: 'MAP: INDIA’S OFFICIAL BOUNDARY'}),
	],
	overlays: [
		lab(S(16), s1(17), 'chapter 1', <ChapterCard text="THE FLOOR PLAN" n={1} />),
		tag(w0(18, 'one prints'), s1(18) + 10, '1 · PRINTS SILICON · DHOLERA', 140, 180, 72, C.accent, true),
		tag(w0(19, 'two'), s1(19) + 10, '2 · POWER & DISPLAY CHIPS', 140, 180, 72, C.accent, true),
		tag(w0(20, 'nine'), s1(20) + 10, '9 · PACKAGING', 140, 180, 84, C.accent, true),
		tag(w0(21, 'elsewhere'), w0(21, 'cut'), 'WAFERS MADE ELSEWHERE', 140, 860, 50),
		tag(w0(21, 'cut'), w0(21, 'test'), 'CUT', 140, 180, 72, C.accent, true),
		tag(w0(21, 'test'), w0(21, 'seal'), 'TEST', 140, 180, 72, C.accent, true),
		tag(w0(21, 'seal'), s1(21), 'SEAL', 140, 180, 72, C.accent, true),
		cnt(w0(23, 'five'), w0(23, 'five') + 12, s1(24), 5, 'RUNNING TODAY', 1180, 150, 110),
		tag(w0(24, 'packaging'), s1(24) + 10, 'ALL FIVE: PACKAGING', 140, 860, 64, C.accent),
		ask(S(25), s1(26), 'IS THAT NOTHING?'),
		tag(w0(26, 'no'), s1(26), 'NO', 140, 860, 72, C.accent),
		tag(w0(27, 'data centres'), w0(27, 'mobile'), 'FOR DATA CENTRES', 140, 860, 56),
		tag(w0(27, 'mobile'), s1(27), 'AND MOBILE PHONES', 140, 860, 56),
		tag(w0(28, 'packed'), s1(28) + 10, 'PACKED IN SANAND, GUJARAT', 140, 860, 64, C.accent),
		tag(w0(29, 'brain'), w0(30, 'three'), 'THE BRAIN: THE PROCESSOR', 140, 860, 64),
		tag(w0(30, 'three'), s1(30) + 10, 'TSMC · 3 nm · TAIWAN', 140, 180, 84, C.accent, true),
		tag(w0(32, 'twenty eight'), s1(32) + 30, 'TOPS OUT AT 28 nm', 140, 180, 84, C.accent, true),
	],
};

export const p1: Part = {shots: [...open.shots, ...ch1.shots], overlays: [...open.overlays, ...ch1.overlays]};
