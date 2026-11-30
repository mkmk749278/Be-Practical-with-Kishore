import React from 'react';
import type {Part} from '../Film';
import {Dies, Page} from '../parts/drawings';
import {Beams, Brush, LightPath, MirrorMap, NamePlate, Studio, Sun} from '../parts/drawings2';
import {ChapterCard, Hero} from '../parts/kit';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {ask, clip, cnt, CR, draw, hero, lab, photo, pre, shot, tag} from './common';

// Chapter 3 "The colour of light" (S62–S116), word_map.md. H3_duv: the 193 nm lens, its water film, the stage
// stepping at render frames 40/90/140/190. H2_euv: the tin drop falls (0–110), pre-pulse at 110, main pulse at 150.
const S = s0;
const at = (word: number, start: number, l: number) => word - start + l;
const ILL = 'ILLUSTRATION · UV DRAWN VIOLET';

/** a hero clip played at `rate`, timed so its second `T` falls on frame `word` */
const heroOn = (start: number, name: string, T: number, word: number, rate: number, tg: string, hard = false) =>
	shot(start, name, (d, l) => <Hero name={name} dur={d} startAt={Math.max(0, T - (rate * (word - start + (hard ? 0 : l))) / 60)} rate={rate} />, {tag: tg, hard});

const PRE = 110 / 60;
const MAIN = 150 / 60;

export const p3: Part = {
	shots: [
		// S62: why can't Dholera simply print finer? (the lens and its beam, the chapter card)
		hero(S(62), 'H3_duv', 0.5, ILL),
		// S63–S65: the photo studio: a chip is a photograph; the pattern, the lens makes it small
		draw(S(63), 'studio', (d, l) => (
			<Studio lampAt={at(S(63), S(63), l)} printAt={at(w0(64, 'photograph'), S(63), l)} maskAt={at(w0(65, 'pattern'), S(63), l)} shrinkAt={at(w0(65, 'small'), S(63), l)} />
		), 'ILLUSTRATION'),
		photo(pre(w0(65, 'lens')), 'asml_lens.jpg', CR.tnw, 'cover'),
		// S66: it falls on a wafer, coated with a chemical (a real wafer in SCL Mohali's amber bay)
		hero(S(66), 'H3_duv', 0.4, 'ILLUSTRATION · UV DRAWN VIOLET'),
		clip(pre(w0(66, 'wafer')), 'SCL_wafer', CR.ndtv),
		// S67–S69: light is like a paint brush: a line as wide as the brush, no thinner
		draw(S(67), 'brush-line', (d, l) => <Brush mode="line" strokes={[at(w0(68, 'draw'), S(67), l)]} liftAt={at(S(69), S(67), l)} />, 'ILLUSTRATION'),
		// S70–S73: ultraviolet (the lens and its beam), 193 nm (the thick beam), through a film of water (the lens again,
		// close), about 38 nm in one pass (the beam drawing one line). The hero is 3.5 s: never held past its frames.
		hero(S(70), 'H3_duv', 0, ILL),
		draw(pre(w0(71, 'one hundred')), 'beam-193', (d, l) => <Beams thickAt={at(w0(71, 'one hundred'), pre(w0(71, 'one hundred')), l)} />, ILL),
		hero(S(72), 'H3_duv', 1.6, ILL),
		draw(S(73), 'beam-38', (d, l) => <Beams thickAt={at(S(73), S(73), l) - 40} lineAt={at(w0(73, 'thirty eight'), S(73), l)} />, ILL),
		// S74–S76: 28 nm is a name, not a ruler
		draw(S(74), 'nameplate', (d, l) => <NamePlate compareAt={at(S(74), S(74), l)} flipAt={at(w0(76, 'name'), S(74), l)} rulerAt={at(w0(76, 'ruler'), S(74), l)} />),
		// S77: Intel's own words (C47)
		draw(S(77), 'page-intel', (d, l) => (
			<Page
				source="INTEL · SUPPORT ARTICLE"
				head="Process node names"
				lines={['“For decades, the process “node” name corresponded', 'to the actual length of certain physical transistor', 'features. … While the industry departed from that', 'practice many years ago, it has continued to use', 'this historical pattern.”']}
				hi={[[2, at(w0(77, 'stopped'), S(77), l)]]}
			/>
		)),
		// S78: like the model year on your car
		clip(S(78), 'car_dashboard', CR.px),
		// S79–S84: the thick brush writes a small letter in four strokes (each a pass of the scanner)
		draw(S(79), 'brush-ka', (d, l) => (
			<Brush mode="letter" strokes={[at(w0(80, 'again'), S(79), l), at(w0(81, 'two'), S(79), l), at(w0(82, 'three'), S(79), l), at(w0(83, 'four'), S(79), l)]} />
		), 'ILLUSTRATION'),
		// S85–S87: every stroke: more time, more money, one more chance to spoil the wafer
		draw(S(85), 'dies-spoil', (d, l) => <Dies red={[21]} redAt={at(w0(87, 'spoil'), S(85), l)} />, 'ILLUSTRATION', [1.0, 0, 0], [1.12, 0, 0]),
		// S88: or you change the brush
		draw(S(88), 'brush-swap', (d, l) => <Brush mode="letter" strokes={[]} done swapAt={at(w0(88, 'change'), S(88), l)} costLabel={false} />, 'ILLUSTRATION'),
		// S89–S91: extreme ultraviolet, 13.5 nm, about fourteen times finer
		draw(S(89), 'beams', (d, l) => <Beams thickAt={at(S(89), S(89), l)} thinAt={at(w0(89, 'extreme'), S(89), l)} fillAt={at(w0(91, 'fourteen'), S(89), l)} />, ILL),
		// S92–S94: who makes this machine? Only one company: ASML, from the Netherlands
		photo(S(92), 'doe_euv_tool.jpg', CR.llnl, 'cover'),
		photo(pre(w0(94, 'asml')), 'asml_freight_containers.jpg', CR.streetcar, 'cover'),
		// S95–S99: swallowed by air, by glass; no lens; a vacuum, mirrors
		draw(S(95), 'lightpath', (d, l) => (
			<LightPath airAt={at(w0(96, 'air'), S(95), l)} glassAt={at(w0(97, 'glass'), S(95), l)} noLensAt={at(w0(98, 'no lens'), S(95), l)} vacAt={at(w0(99, 'vacuum'), S(95), l)} mirrorAt={at(w0(99, 'mirror'), S(95), l)} />
		), ILL, [1.22, 40, 0], [1.3, 20, 0]),
		// S100–S105: the tin drop falls; the first shot spreads it; the second turns it to plasma
		heroOn(S(100), 'H2_euv', PRE, w0(104, 'first shot'), PRE / ((w0(104, 'first shot') - S(100)) / 60), 'ILLUSTRATION · SIMPLIFIED'),
		heroOn(w0(104, 'first shot'), 'H2_euv', PRE, w0(104, 'first shot'), (MAIN - PRE) / ((w0(105, 'second') - w0(104, 'first shot')) / 60), 'ILLUSTRATION · SIMPLIFIED', true),
		// S106: nearly forty times hotter than the sun's surface
		draw(S(106), 'sun', (d, l) => <Sun at={at(w0(106, 'forty'), S(106), l)} />, 'ILLUSTRATION'),
		// S107: up to fifty thousand times every second (the next drop comes in)
		heroOn(S(107), 'H2_euv', MAIN, S(107), 0.3, 'ILLUSTRATION · SIMPLIFIED'),
		// S108–S110: Zeiss mirrors; one blown up to Germany, about Rajasthan; its tallest bump a tenth of a millimetre
		draw(S(108), 'mirror-raj', (d, l) => <MirrorMap growAt={at(w0(109, 'blow'), S(108), l)} mapAt={at(w0(109, 'rajasthan'), S(108), l)} bumpAt={at(w0(110, 'tallest'), S(108), l)} />, 'ILLUSTRATION · OUR SCALE'),
		// S111–S114: the ASML–Tata agreement (PIB, verbatim, C11); which machines has not been made public
		draw(S(111), 'page-asml', (d, l) => (
			<Page
				source="PIB · 16 MAY 2026"
				head="Tata Electronics and ASML"
				lines={['“…witnessed the signing of an agreement between', 'Tata Electronics and ASML to support the', 'semiconductor Fab in Dholera, Gujarat.”']}
				hi={[[1, at(w0(111, 'agreement'), S(111), l)]]}
			/>
		)),
		// S115–S116: the saying: the four-stroke letter, finished, and its cost
		draw(S(115), 'brush-saying', (d, l) => <Brush mode="letter" strokes={[]} done liftAt={0} saying={[at(w0(115, 'thick brush'), S(115), l), at(w0(116, 'pays'), S(115), l)]} />, 'ILLUSTRATION', [0.94, 0, 0], [0.98, 0, 0]),
	],
	overlays: [
		lab(S(62), s1(62) + 30, 'chapter 3', <ChapterCard text="THE COLOUR OF LIGHT" n={3} />),
		tag(w0(64, 'photograph'), s1(64), 'A CHIP IS A PHOTOGRAPH', 140, 860, 60, C.accent),
		tag(w0(66, 'wafer'), s1(66), 'LIGHT ON A COATED WAFER', 140, 860, 52),
		tag(w0(67, 'paint brush'), s1(67) + 20, 'LIGHT IS LIKE A PAINT BRUSH', 140, 180, 56),
		tag(w0(69, 'cannot'), s1(69), 'YOU CANNOT', 140, 860, 64, C.accent),
		tag(w0(70, 'ultraviolet'), w0(71, 'one hundred'), 'ULTRAVIOLET · INVISIBLE TO THE EYE', 140, 860, 50),
		cnt(w0(71, 'one hundred'), w0(71, 'three'), s1(71), 193, 'nm', 140, 180, 120),
		tag(w0(72, 'water'), s1(72), 'THROUGH A FILM OF WATER', 140, 860, 56),
		tag(w0(73, 'thirty eight'), s1(73) + 20, '~38 nm IN ONE PASS', 140, 180, 90, C.accent, true),
		ask(S(74), s1(74), 'THEN HOW IS 28 POSSIBLE?'),
		tag(w0(78, 'model year'), s1(78), 'A GENERATION, LIKE A MODEL YEAR', 140, 860, 52),
		tag(w0(84, 'seven'), s1(84), '7 nm · WITHOUT THE NEWEST MACHINE', 140, 860, 50),
		tag(w0(85, 'time'), s1(85), 'MORE TIME', 140, 180, 72, C.ink, true),
		tag(w0(86, 'money'), s1(86), 'MORE MONEY', 140, 180, 72, C.ink, true),
		tag(w0(87, 'spoil'), s1(87), 'ONE MORE CHANCE TO SPOIL', 140, 180, 64, C.fail, true),
		tag(w0(93, 'only'), s1(93), 'ONLY ONE COMPANY IN THE WORLD', 140, 860, 56, C.accent),
		tag(w0(94, 'asml'), s1(94), 'ASML · THE NETHERLANDS', 140, 860, 64),
		ask(S(100), s1(100), 'HOW DO YOU MAKE SUCH LIGHT?'),
		tag(w0(102, 'tin'), s1(102), 'A DROP OF MELTED TIN', 140, 860, 56),
		tag(w0(103, 'twice'), s1(103), 'A LASER HITS IT TWICE', 140, 860, 56),
		tag(w0(104, 'spreads'), s1(104), '1 · SPREAD OUT', 140, 180, 72, C.ink, true),
		tag(w0(105, 'plasma'), s1(105), '2 · PLASMA', 140, 180, 72, C.accent, true),
		cnt(w0(105, 'two lakh'), w0(105, 'degrees'), s1(105) + 20, 220000, '°C', 140, 300, 100, C.accent),
		cnt(w0(107, 'fifty'), w0(107, 'second'), s1(107) + 40, 50000, 'TIMES A SECOND', 140, 180, 100, C.accent),
		tag(w0(108, 'zeiss'), s1(108), 'MIRRORS BY ZEISS · GERMANY', 140, 860, 56),
		tag(w0(112, 'which'), s1(114), 'WHICH MACHINES? NOT MADE PUBLIC', 140, 180, 60, C.accent),
	],
};
