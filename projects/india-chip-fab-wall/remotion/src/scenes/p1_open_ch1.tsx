import React from 'react';
import type {Part} from '../Film';
import {Block, Dies, Hair, MAPS, MapPins, Notes, Phone, Plants, PL} from '../parts/drawings';
import {ChapterCard, Photo} from '../parts/kit';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {ask, clip, cnt, CR, draw, hero, lab, photo, pre, shot, tag} from './common';

// Cold open "The wall" (S0–S15) and chapter 1 "The floor plan" (S16–S32), word_map.md. Every frame comes from the
// locked audio. Heroes (Drive renders/, prepared at 60 fps into assets/media/clips/): H1_wafer, H3_duv.
const S = s0;
/** a word's frame inside a shot that starts at `start` with lead `l` */
const at = (word: number, start: number, l: number) => word - start + l;

const open: Part = {
	shots: [
		// S0: the first frame is the thumbnail's subject: the patterned wafer in the amber bay, the crane down begins
		hero(S(0), 'H1_wafer', 0),
		// "a wall": the thumbnail plate, the violet wall of light behind the upright wafer
		shot(pre(w0(0, 'a wall')), 'H1_thumb', (d) => <Photo src="h1_thumb.png" dur={d} fit="cover" from={[1.0, 0, 0]} to={[1.08, -30, 0]} />, {tag: 'ILLUSTRATION · UV DRAWN VIOLET'}),
		// S1–S2: the phone on the bench, its back lifting; the processor that thinks, printed far finer; not in India
		draw(S(1), 'phone-open', (d, l) => (
			<Phone open={at(S(1), S(1), l)} procAt={at(w0(1, 'thinks'), S(1), l)} procTag={at(w0(1, 'printed'), S(1), l)} coolAt={at(w0(2, 'not'), S(1), l)} memTag="" />
		), 'ILLUSTRATION'),
		// S3: the money, one block
		draw(S(3), 'block-164', (d, l) => <Block text="₹1,64,000+ CR" at={at(w0(3, 'one lakh'), S(3), l)} sub="APPROVED FOR CHIP PLANTS" />, undefined, [1.0, 0, 0], [1.06, 0, 0]),
		// S4–S5: twelve plants light one by one; the 3 nm processor slides in, none reaches it
		draw(pre(S(4)), 'plants-12', (d, l) => (
			<Plants countA={at(w0(4, 'twelve'), pre(S(4)), l)} countB={at(s1(4), pre(S(4)), l) + 20} chipAt={at(w0(5, 'that chip'), pre(S(4)), l)} />
		)),
		// S6–S8: one hair across the die grid; the camera dives along it to lines thousands of times thinner
		draw(S(6), 'hair', (d, l) => <Hair hairAt={at(w0(6, 'hair'), S(6), l)} numAt={at(w0(7, 'eighty'), S(6), l)} diveAt={at(w0(8, 'thousands'), S(6), l)} />, 'ILLUSTRATION · OUR CALCULATION'),
		// S9: money (a stack of notes) → S10 talent (a researcher at a microscope under amber light)
		draw(S(9), 'notes', (d, l) => <Notes at={at(w0(9, 'money'), S(9), l)} />, undefined, [1.0, 60, 40], [1.08, 20, 40]),
		photo(pre(S(10)), 'amber_litho_cleanroom.jpg', CR.ucl, 'cover'),
		// S12–S13: under both, one fact of physics: the lens from below, the violet beam on
		hero(pre(w0(12, 'under')), 'H3_duv', 0),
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
		// S17: the set piece starts: the phone, its back lifting away
		draw(pre(w0(17, 'open')), 'phone-17', (d, l) => <Phone open={at(w0(17, 'open'), pre(w0(17, 'open')), l)} memTag="" />, 'ILLUSTRATION'),
		// S18–S20: the twelve sort into rows of 1 / 2 / 9
		draw(S(18), 'plants-sort', (d, l) => (
			<Plants sortAt={at(S(18), S(18), l)} rowAt={[at(w0(18, 'one prints'), S(18), l), at(w0(19, 'two'), S(18), l), at(w0(20, 'nine'), S(18), l)]} />
		)),
		// S21: wafers made elsewhere, cut, tested, sealed into black chips on a circuit board
		draw(S(21), 'dies-cut', (d, l) => <Dies cutAt={at(w0(21, 'cut'), S(21), l)} probeAt={at(w0(21, 'test'), S(21), l)} />, 'ILLUSTRATION', [1.0, 0, 0], [1.1, 0, 0]),
		clip(pre(w0(21, 'seal')), 'pcb_macro', CR.px),
		// S22–S24: how many run today: five, all packaging
		draw(S(22), 'plants-run', (d, l) => (
			<Plants sortAt={-200} rowAt={[-200, -200, -200]} runAt={at(w0(23, 'five'), S(22), l)} packAt={at(w0(24, 'packaging'), S(22), l)} />
		)),
		// S25–S26: is that nothing? No. (a working chip floor; a foreign plant, labelled)
		clip(S(25), 'cleanroom', CR.px, 0, 'ILLUSTRATIVE FOOTAGE'),
		// S27: Sanand, Gujarat → data centres → mobile phones
		shot(S(27), 'map-sanand', (d, l) => (
			<MapPins cam={[MAPS.wide, MAPS.gujarat]} camA={0} camB={Math.max(30, at(w0(27, 'gujarat'), S(27), l))} reveal={0} pins={[{at: PL.sanand, from: at(w0(27, 'sanand'), S(27), l), label: 'SANAND', sub: 'GUJARAT · MICRON'}]} />
		), {tag: 'MAP: INDIA’S OFFICIAL BOUNDARY'}),
		clip(pre(w0(27, 'data centres')), 'dc_racks', CR.px),
		draw(pre(w0(27, 'mobile')), 'phone-mem', (d, l) => <Phone open={-200} memAt={at(w0(27, 'mobile'), pre(w0(27, 'mobile')), l)} memTag="" />, 'ILLUSTRATION'),
		// S28: the memory chip lifts out with its tag
		draw(S(28), 'phone-sanand', (d, l) => <Phone open={-200} memAt={at(w0(28, 'chips'), S(28), l)} />, 'ILLUSTRATION'),
		// S29–S30: the brain is different: the processor lifts out, its name, TSMC 3 nm Taiwan
		draw(S(29), 'phone-proc', (d, l) => (
			<Phone open={-200} procAt={at(w0(29, 'brain'), S(29), l)} procLift={at(w0(30, 'mediateks'), S(29), l)} procName={at(w0(30, 'dimensity'), S(29), l)} procTag={at(w0(30, 'three'), S(29), l)} memTag="" />
		), 'ILLUSTRATION'),
		// S31–S32: the one plant that prints silicon, at Dholera: 28 beside 3
		shot(S(31), 'map-dholera', (d, l) => (
			<MapPins cam={[MAPS.wide, MAPS.gujarat]} camA={0} camB={Math.max(30, at(w0(31, 'dholera'), S(31), l))} pins={[{at: PL.dholera, from: at(w0(31, 'dholera'), S(31), l), label: 'DHOLERA', sub: 'GUJARAT · TATA–PSMC', side: 'left'}]} />
		), {tag: 'MAP: INDIA’S OFFICIAL BOUNDARY'}),
	],
	overlays: [
		lab(S(16), s1(17), 'chapter 1', <ChapterCard text="THE FLOOR PLAN" n={1} />),
		tag(w0(21, 'elsewhere'), w0(21, 'cut'), 'WAFERS MADE ELSEWHERE', 140, 860, 50),
		tag(w0(21, 'cut'), w0(21, 'test'), 'CUT', 140, 180, 72, C.accent, true),
		tag(w0(21, 'test'), w0(21, 'seal'), 'TEST', 140, 180, 72, C.accent, true),
		tag(w0(21, 'seal'), s1(21), 'SEAL', 140, 180, 72, C.accent, true),
		cnt(w0(23, 'five'), w0(23, 'five') + 12, s1(24), 5, 'RUNNING TODAY', 1180, 150, 110),
		ask(S(25), s1(26), 'IS THAT NOTHING?'),
		tag(w0(26, 'no'), s1(26), 'NO', 140, 860, 72, C.accent),
		tag(w0(27, 'data centres'), w0(27, 'mobile'), 'FOR DATA CENTRES', 140, 860, 56),
		tag(w0(32, 'twenty eight'), s1(32) + 30, 'TOPS OUT AT 28 nm', 140, 180, 84, C.accent, true),
	],
};

export const p1: Part = {shots: [...open.shots, ...ch1.shots], overlays: [...open.overlays, ...ch1.overlays]};
