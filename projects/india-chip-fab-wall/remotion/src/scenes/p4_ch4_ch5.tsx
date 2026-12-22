import React from 'react';
import type {Part} from '../Film';
import {Block, MAPS, MapPins, Nodes, Page, PL} from '../parts/drawings';
import {Brush} from '../parts/drawings2';
import {Bill, NavyRadar, OneInFive, Road, ThreeChips, Wafer} from '../parts/drawings3';
import {ChapterCard, Photo} from '../parts/kit';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {clip, CR, draw, hero, lab, photo, pre, shot, SubscribePill, tag} from './common';

// Chapter 4 "Then buy one" (S117–S141) and chapter 5 "Where thick light rules" (S142–S166), word_map.md.
const S = s0;
const at = (word: number, start: number, l: number) => word - start + l;
const MAPTAG = 'MAP: INDIA’S OFFICIAL BOUNDARY';

const ch4: Part = {
	shots: [
		// S117–S119: real EUV tool photo into the bill (no repeated Brush)
		photo(S(117), 'doe_euv_tool.jpg', CR.llnl, 'cover'),
		// S120–S123: the bill, line by line; blocks: the 2 nm fab, Dholera, two and a half Dholeras
		draw(S(120), 'bill', (d, l) => (
			<Bill unroll={at(S(120), S(120), l)} l1={at(w0(121, 'two nanometre'), S(120), l)} l2={at(w0(122, 'dholera'), S(120), l)} l3={at(w0(123, 'two and a half'), S(120), l)} />
		), 'OUR CALCULATION · ESTIMATE: IBS'),
		// S124–S126: what each wafer costs; would you learn your trade on it?
		hero(S(124), 'H1_wafer', 0), // r05: the photoreal wafer carries the price, not cartoon squares
		// S127–S131: the road China took; stroke after stroke; the road you take when you have no other
		clip(S(127), 'highway_night', CR.pxb, 0, 'ILLUSTRATIVE FOOTAGE'), // r05: a real road, not a drawn fork
		clip(pre(w0(129, 'apart')), 'phone_solder', CR.px, 2, 'ILLUSTRATIVE FOOTAGE'),
		hero(S(130), 'H1_wafer', 1.6),
		// S131–S132: the road closes, and "some say … not take any road at all" lands on the closed road
		clip(S(131), 'highway_night', CR.pxb, 6, 'ILLUSTRATIVE FOOTAGE'),
		// S133–S137: Raghuram Rajan's warning, verbatim (C36); "not labour intensive": a whole bay, two people; a fair warning
		draw(S(133), 'page-rajan', (d, l) => (
			<Page
				source="BUSINESS TODAY · RAGHURAM RAJAN · MARCH 2024"
				head="“A ruinous race”"
				lines={['“…with every nation trying to pursue the same,', 'it would be a ruinous race to get into now …', 'Chip manufacturing is certainly not a labor', 'intensive industry, when jobs are our most', 'important challenge.”']}
				hi={[
					[1, at(w0(134, 'ruinous'), S(133), l)],
					[3, at(w0(135, 'labour'), S(133), l)],
				]}
			/>
		)),
		clip(pre(w0(135, 'labour')), 'SCL_tool', CR.ndtv),
		draw(S(136), 'page-rajan2', (d, l) => (
			<Page
				source="BUSINESS TODAY · RAGHURAM RAJAN · MARCH 2024"
				head="“A ruinous race”"
				lines={['“…with every nation trying to pursue the same,', 'it would be a ruinous race to get into now …', 'Chip manufacturing is certainly not a labor', 'intensive industry, when jobs are our most', 'important challenge.”']}
				hi={[
					[1, at(w0(134, 'ruinous'), S(136), l)],
					[3, at(w0(135, 'labour'), S(136), l)],
				]}
			/>
		)),
		// S138–S141: PSMC: begin with the older nodes, step by step; where every mistake costs you less
		draw(pre(w0(139, 'older')), 'nodes-psmc', (d, l) => <Nodes at={[at(w0(139, 'older'), pre(w0(139, 'older')), l), at(w0(140, 'step'), pre(w0(139, 'older')), l), at(w0(140, 'step'), pre(w0(139, 'older')), l) + 20]} />),
		clip(S(141), 'DHO_site', CR.tata),
	],
	overlays: [
		tag(w0(128, 'smic'), s1(130), 'SMIC · 7 nm · THE OLD LIGHT', 140, 180, 64, C.accent, true),
		tag(w0(131, 'no other'), s1(131) + 20, 'WHEN YOU HAVE NO OTHER ROAD', 140, 860, 56),
		lab(w0(118, 'buy'), s1(119) + 30, 'chapter 4', <ChapterCard text="THEN BUY ONE" n={4} />),
		// the silent subscribe pill: 3.5 s over the opening of ch.4, no voice (owner, 30 NOV), bottom-left (r02), on the
		// EUV tool photo under the chapter card, so it never covers the bill
		lab(S(117) + 10, S(117) + 220, 'pill', <SubscribePill press={70} />),
		tag(w0(125, 'thirty'), s1(126), 'ONE 2 nm WAFER · ~US$30,000', 140, 180, 64, C.accent, true),
		tag(w0(130, 'longer'), s1(130), 'LONGER · FEWER GOOD CHIPS (ESTIMATES)', 140, 860, 48),
		tag(w0(136, 'fair'), s1(137), 'A FAIR WARNING', 140, 150, 64, C.accent),
		tag(w0(141, 'less'), s1(141) + 20, 'WHERE MISTAKES COST LESS', 140, 860, 60, C.accent),
	],
};

const ch5: Part = {
	shots: [
		// S142–S143: so is the old light useless? (real lithography bay, keeping H3_duv capped at 2)
		photo(S(142), 'amber_litho_cleanroom.jpg', CR.ucl, 'cover'),
		// S144–S146: the US Commerce survey, verbatim (C32), each sector underlined as it is said
		draw(S(144), 'page-bis', (d, l) => (
			<Page
				source="US DEPARTMENT OF COMMERCE · BIS · 2023"
				head="Mature chips"
				lines={['“…most chips in the defense, aerospace, medical,', 'industrial, and automotive sectors relying on', 'chips with feature sizes larger than 90 nanometers.”']}
				hi={[
					[0, at(w0(145, 'defence'), S(144), l)],
					[1, at(w0(145, 'automotive'), S(144), l)],
					[2, at(w0(146, 'ninety'), S(144), l)],
				]}
			/>
		)),
		// S147–S148: and where does Dholera open? At ninety.
		draw(S(147), 'nodes-90', (d, l) => <Nodes at={[-200, -200, -200]} only90={at(w0(148, 'ninety'), S(147), l)} />),
		// S149–S153: the car, the hospital, the radar
		clip(S(149), 'car_dashboard', CR.px, 3),
		clip(pre(S(150)), 'hospital', CR.px),
		// S151 the radar on a navy ship (owner r04: the land radar tower is out; no clean licensed warship clip, so drawn)
		draw(pre(S(151)), 'navy-radar', (d, l) => <NavyRadar at={l} />, 'ILLUSTRATION'),
		clip(S(152), 'server_board', CR.px),
		// S154–S156: India has been printing chips like these all along: SCL Mohali's own bay (strip cropped)
		clip(S(154), 'SCL_bay', CR.ndtv),
		shot(pre(S(155)), 'map-scl2', (d, l) => (
			<MapPins cam={[MAPS.wide, MAPS.punjab]} camA={0} camB={70} pins={[{at: PL.mohali, from: at(w0(155, 'scl'), pre(S(155)), l), label: 'SCL MOHALI', sub: 'THE PLANT THAT BURNED', color: C.accent}]} />
		), {tag: MAPTAG}),
		photo(pre(w0(156, 'vikram')), 'isro_lvm3_launch.jpg', CR.isro, 'cover'),
		// S157–S158: there is more: ISRO's room at touchdown, 23 AUG 2023 (clean span), then the lander on the Moon
		clip(S(157), 'ISRO_room', CR.ht),
		photo(pre(w0(158, 'moon')), 'nasa_lroc_chandrayaan3.png', CR.nasa, 'contain'),
		// S159: Aditya-L1 (ESA graphic, background only)
		shot(pre(w0(159, 'aditya')), 'aditya', (d) => <Photo src="aditya_l1_esa_diagram.jpg" dur={d} fit="cover" from={[1.0, 0, 0]} to={[1.06, 0, 0]} />, {credit: CR.esa}), // owner r04: the Sun-L1-Earth diagram only, one slow push
		// S160: one in five of the world's chip design engineers (real Indian Tata Electronics engineers)
		clip(S(160), 'MIC_desks', CR.micron, 1.6), // r05: the real engineers from the first word, no icon people
		// S161: Semicon 2.0: ₹1,27,500 crore, design first
		draw(pre(w0(161, 'one lakh')), 'block-2', (d, l) => <Block text="₹1,27,500 CR" at={at(w0(161, 'one lakh'), pre(w0(161, 'one lakh')), l)} sub="SEMICON INDIA, PHASE TWO" slice="DESIGN FIRST" sliceAt={at(w0(161, 'design'), pre(w0(161, 'one lakh')), l)} />),
		// S162–S163: the honest part; what Dholera will make
		clip(S(162), 'DHO_flat', CR.tata),
		clip(pre(w0(163, 'power')), 'cpu_board', CR.pxb, 0, 'ILLUSTRATIVE FOOTAGE'), // r05: real chips on a board, the three names on their words
		// S164–S166: who has signed to buy them? MoUs: promises, not wafers (C54)
		draw(S(164), 'page-mou', (d, l) => (
			<Page
				source="AUTOCAR PROFESSIONAL · SEMICON INDIA 2026"
				head="Tata Electronics: seven MoUs"
				lines={['“…has announced seven Memorandums of', 'Understanding (MoUs) at Semicon India 2026 …', 'laying the groundwork to manufacture', 'Nexperia’s MOSFET portfolio”']}
				hi={[[1, at(w0(165, 'memoranda'), S(164), l)]]}
			/>
		)),
	],
	overlays: [
		tag(w0(160, 'one in five'), s1(160) + 10, 'NEARLY 1 IN 5 OF THE WORLD’S CHIP DESIGNERS · IN INDIA', 140, 180, 52, C.ink, false, 'INDUSTRY ESTIMATES'),
		tag(w0(163, 'power'), s1(163) + 20, 'POWER MANAGEMENT', 140, 180, 64, C.accent, true),
		tag(w0(163, 'microcontrollers'), s1(163) + 20, 'MICROCONTROLLERS', 140, 270, 64, C.accent, true),
		tag(w0(163, 'display'), s1(163) + 20, 'DISPLAY DRIVERS', 140, 360, 64, C.accent, true),
		lab(S(142), s1(143) + 20, 'chapter 5', <ChapterCard text="WHERE THICK LIGHT RULES" n={5} />),
		tag(w0(146, 'larger'), s1(146) + 20, 'LARGER THAN 90 nm', 140, 180, 84, C.accent, true),
		tag(w0(148, 'ninety'), s1(148) + 20, 'DHOLERA OPENS AT 90 nm', 140, 180, 72, C.accent, true),
		tag(w0(149, 'car'), s1(149), 'THE CAR YOU DRIVE', 140, 860, 56),
		tag(w0(150, 'hospital'), s1(150), 'YOUR HOSPITAL', 140, 860, 56),
		tag(w0(151, 'radar'), s1(151), 'A NAVY RADAR', 140, 150, 64),
		tag(w0(152, 'thinnest'), s1(153) + 10, 'THE THINNEST BRUSH? NO.', 140, 180, 64, C.accent),
		tag(w0(156, 'vikram'), s1(156) + 10, 'VIKRAM PROCESSOR · SCL MOHALI, PUNJAB', 140, 860, 50, C.accent),
		tag(S(157), w0(158, 'moon'), 'ISRO MISSION CONTROL · 23 AUG 2023', 140, 860, 50),
		tag(w0(154, 'printing'), s1(154), 'SCL MOHALI · TODAY', 140, 860, 56, C.accent),
		tag(w0(141, 'dholera'), s1(141) + 20, 'DHOLERA · THE SITE', 140, 180, 56, C.dim),
		tag(w0(158, 'camera'), s1(158), 'INDIAN-MADE CAMERA CHIP', 140, 860, 56, C.accent),
		tag(w0(159, 'radiation'), s1(159), 'RADIATION-HARDENED CHIPS · DEVELOPED AT MOHALI', 140, 860, 46),
		tag(w0(162, 'honest'), s1(162) + 10, 'THE HONEST PART', 140, 180, 72, C.ink),
		tag(w0(166, 'promises'), s1(166) + 20, 'PROMISES, NOT WAFERS', 140, 860, 72, C.accent),
	],
};

export const p4: Part = {shots: [...ch4.shots, ...ch5.shots], overlays: [...ch4.overlays, ...ch5.overlays]};
