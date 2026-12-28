import React from 'react';
import type {Part} from '../Film';
import {Count, Label, Place} from '../parts/kit';
import {List, Mark, Page, Ring, Well} from '../parts/made';
import {C} from '../theme';
import {s0, w0} from '../timing';
import {ft, hero, lab, mk, photo, rel, shot, view} from './common';

// The film from the last place in the queue. Ids are the 1-based sentences of word_map.md; every start is a word.
const KH = 'PHOTO: WIKIMEDIA COMMONS · CC0';
const KU = 'PHOTO: SWAROOP · WIKIMEDIA COMMONS · CC BY-SA 4.0';
const KG = 'PHOTO: MEEMOPRASAD · COMMONS · CC BY-SA 3.0';
const TEN = 'GOVERNMENT TENDER, 20 MAR 2026';

/** a word on the picture: from its word until `to` */
// 28 DEC (cut audit r01): labels low in the frame sit higher, clear of YouTube's own subtitles
const up = (y: number, sub?: string) => (y < 740 ? y : y - (sub ? 100 : 70));
const L = (at: number, to: number, text: string, x: number, y: number, o: {size?: number; sub?: string; color?: string; align?: 'left' | 'center' | 'right'} = {}) =>
	lab(at, to, `${text}@${at}`, <Label at={at} text={text} x={x} y={up(y, o.sub)} {...o} />);

const A: Part = {
	shots: [
		hero(0, 'pull', 0, {hard: true}),
		ft(s0(3), 'cn_bldg', {to: [1.08, -10, 0]}),
		ft(w0(3, 'plant'), 'cn_hall'),
		ft(s0(4), 'dd_hall', {to: [1.12, -30, 0]}),
		view(s0(5), 17, [1.06, 0, 10], [1.14, -40, 10]),
		ft(s0(6), 'cn_tower'),
		view(s0(7), 16, [1.02, 0, 0], [1.12, 0, -20]),
		view(s0(9), 15, [1.0, 0, 0], [1.07, 0, 0]),
		hero(s0(10), 'line'),
		view(s0(14), 14, [1.02, 0, 0], [1.16, 40, -30]),
		view(s0(15), 18, [1.0, 0, 0], [1.1, 0, -20]),
		ft(s0(16), 'st_fan'),
		ft(w0(17, 'new'), 'ff_hand', {startAt: 0.2}),
		ft(w0(17, 'turning'), 'ff_rotor'),
		ft(s0(18), 'ff_stator', {rate: 0.8}),
		ft(w0(18, 'expects'), 'st_fan2'),
		ft(s0(19), 'ck_side'),
		ft(w0(19, 'more'), 'ck_motors'),
	],
	overlays: [
		L(w0(3, 'plant'), s0(4) - 8, 'NEAR HYDERABAD', 190, 850),
		L(w0(4, 'Sixty'), s0(5) - 8, '60 PEOPLE', 190, 760, {size: 84}),
		L(w0(4, 'trial'), s0(5) - 8, 'TRIAL RUNS', 190, 900),
		...[0, 1, 2, 3, 4].map((k) => L(w0(5, 'five') + k * 9, s0(6) - 8, String(k + 1), [1360, 1015, 778, 648, 518][k], [760, 490, 345, 258, 176][k], {size: [100, 76, 58, 48, 44][k], align: 'center'})),
		L(w0(7, 'fifth'), s0(9) - 8, '5TH', 960, 760, {size: 110, align: 'center', color: C.amber}),
		L(w0(11, 'first three'), s0(12), 'KEPT ASIDE FOR THEM', 1180, 80, {size: 50}),
		L(w0(18, 'nearly'), s0(19) - 8, 'NEARLY 1,000 TONNES A YEAR', 190, 110, {size: 58, sub: 'FANS, BY 2030 · GOVERNMENT ESTIMATE'}),
		L(w0(19, 'more'), s0(20) - 8, 'OVER 3 TIMES THAT', 190, 850, {size: 72, sub: 'ELECTRIC VEHICLES'}),
	],
};

const B: Part = {
	shots: [
		ft(s0(20), 'ck_robot'),
		ft(s0(21), 'ck_hall', {startAt: 0.9}),
		ft(s0(22), 'ck_line'),
		ft(w0(22, 'one month'), 'ck_woman'),
		ft(w0(22, 'half'), 'ck_seat'),
		ft(s0(23), 'ck_front'),
		ft(s0(24), 'ck_frame', {rate: 0.8}),
		view(s0(25), 13, [1.05, 0, 0], [1.16, -60, -30]),
		ft(s0(26), 'ck_out', {rate: 0.5}),
		ft(w0(26, 'but'), 'ck_front', {startAt: 1.0, from: [1.25, 0, 0], to: [1.32, 0, 0]}),
		ft(s0(27), 'cn_tower', {startAt: 1.6, from: [1.12, 0, 0], to: [1.04, 0, 0]}),
		photo(s0(28), 'quarry_kh.jpg', [1.02, 0, 0], [1.1, -30, 0], {credit: KH, tag: 'A QUARRY IN HYDERABAD'}),
		photo(s0(29), 'quarry_ku.jpg', [1.0, 0, 0], [1.06, 0, 0], {credit: KU, tag: 'A QUARRY NEAR HYDERABAD', pos: '50% 88%'}),
		ft(s0(30), 'st_saw'),
		ft(s0(31), 'cn_soumya', {from: [1, 0, 0], to: [1.05, 0, 0]}),
		view(s0(32), 12, [1.02, 0, 0], [1.08, 0, 0]),
		ft(s0(33), 'dd_furn'),
		ft(s0(34), 'cn_mach'),
		view(s0(35), 7, [1.02, 0, 0], [1.12, 0, -10]),
	],
	overlays: [
		L(w0(21, 'July'), s0(22) - 8, 'JULY 2025', 190, 840, {size: 84}),
		lab(w0(22, 'only about'), s0(23) - 8, 'chetak', <Count a={w0(22, 'only about')} b={w0(22, 'many') + 6} from={20384} to={10824} x={190} y={640} size={130} sub="CHETAKS MADE IN JULY · 20,384 THE JULY BEFORE" />),
		L(w0(26, 'August'), w0(26, 'but') - 8, 'AUGUST 2025', 190, 840),
		lab(w0(29, 'nineteen'), s0(30) - 8, '1981', <Place at={w0(29, 'nineteen')} text="1981" sub="HYDERABAD" y={700} scrim />),
		L(w0(31, 'Soumya'), s0(32) - 8, 'SOUMYA KOLLAREDDY', 190, 850, {size: 60, sub: 'RUNS THE MAGNET COMPANY'}),
		L(w0(33, 'December'), s0(34) - 8, 'PROMISED: DEC 2025', 190, 850, {size: 60}),
		L(w0(34, 'still in'), s0(35) - 8, 'STILL IN TRIALS', 190, 750, {size: 60}),
		L(w0(34, 'January'), s0(35) - 8, 'FIRST SALES: JAN 2027', 190, 880, {size: 60}),
		L(w0(36, 'twenty-five'), s0(37) - 8, '25 TO 30% MORE', 1240, 180, {size: 84, align: 'center', color: C.amber}),
	],
};

const P3: Part = {
	shots: [
		view(s0(37), 8, [1.12, 0, 0], [1.04, 0, 0]),
		ft(s0(38), 'ck_motors', {startAt: 1.4, from: [1.16, 0, 0], to: [1.1, 0, 0]}),
		view(s0(39), 7, [1.14, 0, -20], [1.24, 0, -40]),
		ft(s0(42), 'ck_side', {from: [1.12, 0, 0], to: [1.18, 0, 0]}),
		view(s0(43), 8, [1.02, 0, 0], [1.1, 0, 0]),
		ft(s0(44), 'qi_blocks'),
		hero(s0(45), 'hundred'),
		ft(s0(46), 'bm_grind'),
		ft(s0(47), 'cn_hall', {from: [1.16, 0, 0], to: [1.08, 0, 0]}),
		view(s0(48), 12, [1.1, 0, 0], [1.22, -20, -20]),
		ft(s0(49), 'dd_furn', {from: [1.14, 0, 0], to: [1.06, 0, 0]}),
		view(s0(50), 8, [1.16, 60, 0], [1.24, 60, 0]),
		view(s0(51), 18, [1.12, 0, 0], [1.02, 0, 0]),
		ft(s0(52), 'ol_work'),
		view(s0(53), 9, [1.02, 0, 0], [1.1, 30, 0]),
		ft(s0(54), 'ol_motor', {grade: 'lift'}),
		view(s0(55), 9, [1.2, 120, -20], [1.28, 130, -20]),
		ft(s0(59), 'ck_motors'),
		view(w0(59, 'you'), 13, [1.2, -80, -60], [1.1, -40, -30]),
		view(s0(60), 17, [1.2, -40, 30], [1.08, 0, 0]),
		ft(w0(60, 'the'), 'cn_hall'),
		view(w0(60, 'standing'), 4, [1.16, 60, 30], [1.05, 20, 10]),
	],
	overlays: [
		L(w0(40, 'hundred'), s0(42) - 8, '₹100', 500, 250, {size: 110, align: 'center'}),
		L(w0(40, 'thirty'), s0(42) - 8, 'UP TO ₹130', 1420, 250, {size: 110, align: 'center', color: C.amber}),
		L(w0(45, 'ninety'), s0(46) - 8, '94 OF EVERY 100', 600, 62, {size: 76, sub: 'MADE IN CHINA, 2024 · IEA'}),
		L(w0(53, 'ferrite'), s0(54) - 8, 'FERRITE', 560, 180, {size: 72, align: 'center'}),
		L(w0(54, 'matched'), s0(55) - 8, 'OLA SAYS: MATCHED ON POWER', 190, 860, {size: 60}),
		L(w0(57, 'weaker'), s0(59) - 8, 'WEAKER FOR ITS SIZE', 190, 860, {size: 64}),
	],
};

const pay = '#ffe9c4';
const P4: Part = {
	shots: [
		view(s0(61), 16, [1.0, 0, 0], [1.1, 0, -10]),
		shot(s0(62), 'rule1', (dur) => (
			<Page src="doc_rule.png" dur={dur} go={40} to={[1.03, 960, 520]}>
				<Mark at={rel(w0(62, 'one'), s0(62))} x={182} y={426} w={1700} h={132} d={40} />
			</Page>
		), {credit: TEN, tag: 'THE REAL PAGE 51'}),
		view(s0(63), 12, [1.06, 0, 0], [1.14, -10, -10]),
		view(w0(63, 'the government'), 13, [1.0, 0, 0], [1.08, -20, -10]),
		view(s0(64), 17, [1.02, 0, 0], [1.14, -60, -60]),
		view(s0(65), 25, [1.02, 0, 0], [1.1, 0, -10]),
		view(s0(67), 26, [1.02, 0, 0], [1.08, 0, 0]),
		view(s0(68), 27, [1.02, 0, 0], [1.08, 0, 0]),
		view(s0(69), 4, [1.0, 0, 0], [1.05, 14, -4]),
		view(w0(70, 'Five'), 28, [1.05, 14, -4], [1.12, 34, -12]),
		view(s0(71), 1, [1.04, 0, 0], [1.08, 0, 0]),
		hero(s0(72), 'pour', 0.36),
		hero(s0(75), 'empty', 0.05),
		shot(s0(80), 'table', (dur) => (
			<Page src="doc_table.png" dur={dur} go={rel(w0(80, 'box'), s0(80))} to={[2.5, 1180, 640]}>
				<Mark at={rel(w0(80, 'tonnes'), s0(80))} x={260} y={655} w={1560} h={104} />
				<Ring at={rel(w0(80, 'small dash') - 14, s0(80))} x={1341} y={708} rx={92} ry={70} />
			</Page>
		), {credit: TEN, tag: 'THE REAL PAGE 36'}),
		ft(s0(81), 'cn_bldg', {from: [1.16, 0, 0], to: [1.08, 0, 0]}),
		ft(s0(82), 'cn_mach', {from: [1.14, 0, 0], to: [1.06, 0, 0]}),
		view(s0(83), 23, [1.1, 60, 0], [1.18, 70, -20]),
	],
	overlays: [
		L(w0(63, 'extra'), s0(64) - 8, 'EXTRA FOR EVERY KILO SOLD', 190, 850, {size: 60}),
		L(w0(64, 'least'), s0(65) - 8, 'ASKS LEAST = STANDS FIRST', 190, 880, {size: 60}),
		L(w0(65, 'first two'), s0(67) - 8, '1ST', 1440, 60, {size: 72, align: 'center', color: pay}),
		L(w0(65, 'first two') + 20, s0(67) - 8, '2ND', 760, 160, {size: 72, align: 'center', color: pay}),
		L(w0(65, 'reported'), s0(67) - 8, 'REPORTED BIDS, PER KILO', 1330, 850, {size: 56, align: 'center'}),
		L(w0(67, 'two hundred'), s0(68) - 8, '3RD: ₹243 A KILO', 1330, 850, {size: 76, align: 'center', color: pay}),
		L(w0(68, 'four'), s0(69) - 8, '4TH: ABOUT ₹450', 1330, 850, {size: 76, align: 'center', color: pay}),
		L(w0(70, 'Five'), s0(71) - 8, '5TH: ₹505 A KILO', 960, 110, {size: 92, align: 'center', color: C.amber}),
		L(w0(72, 'two hundred'), s0(73) - 6, '200 TONNES', 960, 860, {size: 92, align: 'center'}),
		L(w0(73, 'one hundred'), s0(74) - 6, '167', 960, 860, {size: 92, align: 'center'}),
		L(w0(74, 'one hundred'), s0(75) - 6, '133', 960, 860, {size: 92, align: 'center'}),
		L(w0(81, 'already'), s0(82) - 8, "TODAY'S PLANT", 190, 860, {size: 64}),
		L(w0(82, 'secured'), s0(83) - 8, 'POWDER SECURED UNTIL 2028', 190, 860, {size: 64}),
		L(w0(83, 'next'), s0(84) - 8, 'NEXT PLANT: 1,200 TONNES', 960, 140, {size: 72, align: 'center'}),
		L(w0(83, 'nothing'), s0(84) - 8, 'KEPT ASIDE: 0', 960, 850, {size: 84, align: 'center', color: C.amber}),
	],
};

const P5: Part = {
	shots: [
		view(s0(84), 24, [1.2, 60, -20], [1.28, 70, -30]),
		ft(s0(86), 'dd_hall', {from: [1.16, 0, 0], to: [1.06, 0, 0]}),
		ft(s0(87), 'dd_furn', {from: [1.12, 0, 0], to: [1.04, 0, 0]}),
		ft(s0(88), 'cn_soumya2', {from: [1.05, 0, 0], to: [1.0, 0, 0]}),
		ft(s0(89), 'bm_furn'),
		hero(s0(90), 'grain'),
		ft(s0(93), 'hq_press'),
		hero(w0(93, 'bake') + 12, 'furnace'),
		ft(s0(96), 'bm_cut'),
		ft(s0(97), 'st_saw2', {hard: true}),
		photo(s0(98), 'quarry_ku.jpg', [1.0, 0, 0], [1.08, 0, 30], {credit: KU, tag: 'A QUARRY NEAR HYDERABAD', pos: '50% 62%'}),
		view(s0(99), 11, [1.04, 0, 0], [1.12, 0, -20]),
		ft(s0(100), 'bm_blocks'),
		view(s0(101), 23, [1.16, 60, -20], [1.06, 20, 0]),
		hero(s0(102), 'furnace', 7.5, {from: [1.06, 0, 0], to: [1.12, 0, 0]}),
		hero(s0(103), 'front'),
		view(w0(106, 'plus'), 19, [1.1, 40, 0], [1.02, 0, 0]),
		view(s0(107), 20, [1.02, 0, 0], [1.1, 30, 0]),
		photo(w0(107, 'Coal') - 14, 'gevra.jpg', [1.02, 0, 0], [1.08, -30, 0], {credit: KG, tag: 'COAL INDIA · GEVRA MINE, CHHATTISGARH'}),
		ft(w0(107, 'same'), 'cn_bldg', {from: [1.12, 0, 0], to: [1.02, 0, 0]}),
	],
	overlays: [
		L(w0(85, 'most'), s0(86) - 8, '₹505 A KILO', 960, 130, {size: 88, align: 'center', color: C.amber}),
		L(w0(87, 'two hundred'), s0(88) - 8, '₹250 CRORE ALREADY SPENT', 190, 850, {size: 68}),
		L(w0(90, 'ten'), s0(91) - 8, '10 GRAINS = 1 HAIR', 190, 130, {size: 72, sub: 'GENERAL PROCESS'}),
		L(w0(93, 'thousand'), s0(94) - 8, 'OVER 1,000 °C, NO AIR', 190, 130, {size: 68, sub: 'GENERAL PROCESS'}),
		L(w0(95, 'quarter'), s0(96) - 8, 'UP TO 25% SHORTER', 190, 130, {size: 72, color: C.amber}),
		L(w0(98, 'nineteen'), s0(99) - 8, 'SINCE 1981', 190, 850, {size: 84}),
		L(w0(101, 'five'), s0(102) - 8, '₹505 = THE PRICE OF KNOWING', 960, 130, {size: 68, align: 'center', color: C.amber, sub: 'OUR READING'}),
		L(w0(105, 'tax'), s0(106) - 8, 'YOUR TAX MONEY, SAVED', 190, 850, {size: 64}),
		L(w0(106, 'hundred and'), s0(107) - 8, 'UP TO ₹150 CRORE A PLANT', 190, 850, {size: 68, sub: 'CENTRAL HELP TO BUILD IT'}),
		L(w0(107, 'Coal'), w0(107, 'same') - 14, '2ND: COAL INDIA', 190, 850, {size: 76}),
		L(w0(107, 'laboratory'), s0(108) - 8, 'SAME LAB AS THIS FIRST PLANT', 190, 860, {size: 60, sub: 'SAYS THE GOVERNMENT'}),
	],
};

const P6: Part = {
	shots: [
		view(s0(108), 21, [1.12, 0, 0], [1.02, 0, 0]),
		shot(s0(109), 'rule', (dur) => (
			<Page src="doc_rule.png" dur={dur} go={rel(w0(109, 'small'), s0(109)) + 20} dimAt={rel(w0(110, 'little'), s0(109))} to={[2.3, 850, 520]}>
				<Mark at={rel(w0(109, 'line'), s0(109))} x={496} y={478} w={676} h={52} d={70} />
			</Page>
		), {credit: TEN, tag: 'THE REAL PAGE 51'}),
		view(s0(112), 5, [1.08, 0, 0], [1.14, 0, 0]),
		view(s0(114), 5, [1.14, 0, 0], [1.02, 0, 0]),
		ft(s0(115), 'ir_gate'),
		ft(w0(115, 'promise'), 'ir_panel'),
		view(s0(116), 6, [1.02, 0, 0], [1.14, 0, 0]),
		ft(s0(118), 'nm_sea'),
		ft(s0(119), 'nm_sand', {tag: 'FROM OUR FIRST MAGNET FILM'}),
		ft(w0(119, 'earlier') - 30, 'nm_load', {tag: 'FROM OUR FIRST MAGNET FILM'}),
		ft(s0(121), 'nm_dig'),
		ft(w0(121, 'tonne'), 'nm_heap', {rate: 0.5}),
		ft(s0(122), 'ck_woman', {from: [1.14, 0, 0], to: [1.06, 0, 0]}),
		ft(w0(122, 'magnets'), 'ck_robot', {from: [1.14, 0, 0], to: [1.2, 0, 0]}),
		view(w0(122, 'dysprosium'), 18, [1.06, 0, 0], [1.14, 0, 0]),
		ft(s0(123), 'ir_press', {tag: 'FILE FOOTAGE · IREL, VISAKHAPATNAM'}),
		ft(s0(124), 'cn_hall', {from: [1.04, 0, 0], to: [1.1, 0, 0]}),
		ft(s0(126), 'cn_tower', {startAt: 0.4}),
		mk(s0(127), 'well', (dur) => <Well dur={dur} well={4} dug={rel(w0(127, 'digs'), s0(127))} last={rel(w0(127, 'last'), s0(127))} ask={rel(s0(128), s0(127))} />, {tag: ''}),
	],
	overlays: [
		L(w0(110, 'little'), s0(112) - 8, 'COUNTS: HOW LITTLE YOU ASK', 190, 790, {size: 60}),
		L(w0(111, 'extra'), s0(112) - 8, 'EXTRA FOR BUILDING FIRST: NONE', 190, 900, {size: 60, color: C.amber}),
		L(w0(114, 'two thousand'), s0(115) - 8, 'NEEDED: 2,000 TONNES A YEAR', 960, 110, {size: 72, align: 'center'}),
		L(w0(115, 'I-R-E-L'), w0(115, 'promise') - 14, 'IREL, VISAKHAPATNAM', 190, 860, {size: 60}),
		L(w0(115, 'five'), s0(116) - 8, 'PROMISED: UP TO 500', 190, 860, {size: 72}),
		L(w0(116, 'quarter'), s0(117) - 4, 'JUST A QUARTER', 960, 110, {size: 80, align: 'center'}),
		L(w0(117, 'half'), s0(118) - 8, 'HALF FULL', 960, 110, {size: 92, align: 'center', color: C.amber}),
		L(w0(118, 'millions'), s0(119) - 8, 'MILLIONS OF TONNES', 190, 850, {size: 72}),
		L(w0(121, 'tonne'), s0(122) - 8, '1 TONNE OF SAND', 190, 740, {size: 68}),
		L(w0(121, 'half'), s0(122) - 8, 'A LITTLE OVER HALF A KILO', 190, 880, {size: 68, color: C.amber}),
		L(w0(122, 'dysprosium'), s0(123) - 8, 'DYSPROSIUM', 960, 110, {size: 84, align: 'center'}),
		L(w0(123, 'first'), s0(124) - 8, "IREL'S FIRST REAL UNIT FOR IT", 190, 860, {size: 60}),
	],
};

const P7: Part = {
	shots: [
		view(s0(129), 10, [1.02, 0, 0], [1.1, 0, 0]),
		view(s0(130), 10, [1.3, 190, -40], [1.42, 240, -60]),
		view(s0(131), 11, [1.02, 0, 0], [1.1, -40, 0]),
		view(w0(132, 'box'), 12, [1.04, 0, 0], [1.12, 0, 0]),
		ft(s0(133), 'cn_mach', {startAt: 0.8, from: [1.2, 0, 0], to: [1.12, 0, 0]}),
		view(s0(134), 11, [1.16, -60, -30], [1.26, -90, -50]),
		view(s0(136), 12, [1.14, 0, 0], [1.3, -30, -30]),
		mk(s0(138), 'list', (dur) => <List dur={dur} head={rel(w0(138, 'list'), s0(138))} wipe={rel(w0(139, 'out'), s0(138))} write={rel(w0(139, 'made'), s0(138))} radar={rel(w0(140, 'Tejas'), s0(138))} />, {tag: ''}),
		ft(s0(141), 'st_fan'),
		ft(w0(141, 'sixty'), 'dd_hall', {startAt: 0.1, from: [1.02, 0, 0], to: [1.1, 0, 0]}),
		view(w0(141, 'trying'), 18, [1.02, 0, 0], [1.1, 0, -10]),
		view(s0(142), 24, [1.04, 0, 0], [1.16, 30, -20]),
	],
	overlays: [
		L(w0(130, 'long'), s0(131) - 8, 'POWDER CONTRACT', 190, 780, {size: 68}),
		L(w0(130, 'number'), s0(131) - 8, 'NAME: NO. 4 OR NO. 5', 190, 900, {size: 68, color: C.amber}),
		L(w0(131, 'bill'), w0(132, 'box') - 14, 'A BILL', 190, 860, {size: 84}),
		L(w0(133, 'approved'), s0(134) - 8, 'SAMPLES APPROVED, SAYS THE COMPANY', 190, 860, {size: 56}),
		L(w0(134, 'free'), s0(136) - 8, 'APPROVING: FREE', 190, 760, {size: 68}),
		L(w0(135, "isn't"), s0(136) - 8, "BUYING: ISN'T", 190, 890, {size: 68, color: C.amber}),
		L(w0(137, 'Subscribe'), s0(138) - 8, 'SUBSCRIBE: WHO BUYS THE FIRST BOX?', 960, 880, {size: 60, align: 'center'}),
	],
};

export const PARTS: Part[] = [A, B, P3, P4, P5, P6, P7];
