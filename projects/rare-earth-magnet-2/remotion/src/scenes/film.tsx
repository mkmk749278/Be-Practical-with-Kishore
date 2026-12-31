import React from 'react';
import type {Part} from '../Film';
import {Count, Label} from '../parts/kit';
import {List, Mark, Page, Ring, Well} from '../parts/made';
import {C} from '../theme';
import {s0, w0} from '../timing';
import {ft, hero, lab, mk, photo, rel, shot, view} from './common';

// v6, 28 DEC: told in plain order for a first-time listener. Ids are the 1-based sentences of word_map.md; every start is a word.
const KH = 'PHOTO: WIKIMEDIA COMMONS · CC0';
const KU = 'PHOTO: SWAROOP · WIKIMEDIA COMMONS · CC BY-SA 4.0';
const KG = 'PHOTO: MEEMOPRASAD · COMMONS · CC BY-SA 3.0';
const KS = 'PHOTO: GÜNTHER NUBERT · WIKIMEDIA COMMONS';
const TEN = 'GOVERNMENT TENDER, 20 MAR 2026';

/** a word on the picture: from its word until `to` */
// 28 DEC (cut audit r01): labels low in the frame sit higher, clear of YouTube's own subtitles
// 31 DEC: labels at the top sit clear of the honesty badge above them
const up = (y: number, sub?: string) => (y >= 100 && y < 145 ? 145 : y < 740 ? y : y - (sub ? 100 : 70));
const L = (at: number, to: number, text: string, x: number, y: number, o: {size?: number; sub?: string; color?: string; align?: 'left' | 'center' | 'right'} = {}) =>
	lab(at, to, `${text}@${at}`, <Label at={at} text={text} x={x} y={up(y, o.sub)} {...o} />);

/** a table film placed so that second `t` of the clip falls on film frame `on` */
const heroOn = (at: number, name: string, t: number, on: number, o = {}) => hero(at, name, Math.max(0, t - (on - at) / 60), o);
const pay = '#ffe9c4';

// what it is, who came last, what they lost
const A: Part = {
	shots: [
		ft(0, 'tg_remote', {hard: true, from: [1.0, 0, 0], to: [1.06, 0, 0]}),
		ft(s0(2), 'ff_hand', {startAt: 0.2}),
		view(s0(3), 18, [1.0, 0, 0], [1.1, 0, -20]),
		ft(s0(4), 'tc_press', {from: [1.0, 0, 0], to: [1.04, 0, 0]}),
		ft(s0(5), 'qi_blocks'),
		ft(s0(6), 'cn_bldg', {to: [1.08, -10, 0]}),
		ft(w0(6, 'and built'), 'cn_hall'),
		view(s0(7), 17, [1.06, 0, 10], [1.14, -40, 10]),
		view(s0(8), 16, [1.02, 0, 0], [1.12, 0, -20]),
		ft(s0(10), 'cn_soumya', {startAt: 1.4, from: [1.0, 0, 0], to: [1.05, 0, 0]}),
		view(s0(11), 22, [1.02, 0, 0], [1.1, -20, 0]),
		view(s0(12), 24, [1.02, 0, 0], [1.14, 40, -30]),
		ft(s0(13), 'cn_tower'),
		ft(s0(14), 'si_fan', {from: [1.0, 0, 0], to: [1.06, 0, 0]}),
		ft(w0(14, 'scooter') - 6, 'ck_front'),
	],
	overlays: [
		L(w0(3, 'rare'), s0(4) - 8, 'RARE EARTH MAGNET', 190, 850, {size: 80}),
		L(w0(5, 'China'), s0(6) - 8, 'MADE IN CHINA: ALMOST ALL', 190, 850, {size: 64}),
		L(w0(6, 'two hundred'), w0(6, 'and built') - 12, '₹250 CRORE', 190, 850, {size: 84}),
		L(w0(6, 'first big'), s0(7) - 8, "INDIA'S FIRST BIG PLANT", 190, 850, {size: 64}),
		...[0, 1, 2, 3, 4].map((k) => L(w0(7, 'five') + k * 9, s0(8) - 8, String(k + 1), [1360, 1015, 778, 648, 518][k], [760, 490, 345, 258, 176][k], {size: [100, 76, 58, 48, 44][k], align: 'center'})),
		L(w0(8, 'fifth'), s0(10) - 8, '5TH', 960, 760, {size: 110, align: 'center', color: C.amber}),
		L(s0(10) + 14, s0(11) - 8, 'SOUMYA KOLLAREDDY', 190, 850, {size: 60, sub: 'RUNS THE MAGNET COMPANY'}),
		L(w0(11, 'raw'), s0(12) - 8, 'RAW MATERIAL FOR THE FIRST THREE', 960, 110, {size: 60, align: 'center'}),
		L(w0(12, 'none'), s0(13) - 8, 'FOR THE FIFTH: NONE', 960, 110, {size: 76, align: 'center', color: C.amber}),
	],
};

// the magnet in your fan, and the month it stopped coming
const B: Part = {
	shots: [
		photo(s0(15), 'speaker.jpg', [1.0, 0, 0], [1.08, 0, 30], {credit: KS}),
		view(s0(16), 9, [1.02, 0, 0], [1.1, 30, 0]),
		heroOn(w0(16, 'stronger'), 'pull', 4.0, w0(17, 'pull') + 6),
		ft(s0(18), 'ff_stator', {rate: 0.6}),
		ft(w0(18, 'still'), 'ck_motors'),
		ft(s0(19), 'ff_rotor'),
		ft(w0(19, 'electric') - 12, 'ck_side'),
		view(s0(20), 13, [1.0, 0, 0], [1.1, -20, -10]),
		ft(s0(21), 'rk_fan', {from: [1.0, 0, 0], to: [1.05, 0, 0]}),
		ft(w0(21, 'nearly'), 'tg_fan', {from: [1.0, 0, 0], to: [1.05, 0, 0]}),
		ft(s0(22), 'ck_out', {rate: 0.5}),
		ft(s0(24), 'ck_hall', {startAt: 0.9}),
		ft(s0(26), 'qi_blocks', {startAt: 0.8, from: [1.08, 0, 0], to: [1.14, 0, 0]}),
		ft(s0(27), 'ck_line'),
		ft(w0(27, 'half'), 'ck_seat'),
		ft(s0(28), 'ck_front', {startAt: 0.6, from: [1.12, 0, 0], to: [1.2, 0, 0]}),
		ft(s0(29), 'ck_frame', {rate: 0.8}),
		view(w0(29, 'something') - 6, 13, [1.2, -80, -60], [1.1, -40, -30]),
		ft(s0(30), 'ck_robot'),
		ft(s0(31), 'ck_woman'),
		ft(s0(32), 'cn_tower', {startAt: 1.6, from: [1.12, 0, 0], to: [1.04, 0, 0]}),
	],
	overlays: [
		L(w0(15, 'ordinary'), s0(16) - 8, 'ORDINARY MAGNET', 190, 860, {size: 64}),
		L(w0(16, 'silver'), w0(16, 'stronger') - 14, 'RARE EARTH', 1250, 200, {size: 64, align: 'center'}),
		L(w0(21, 'nearly'), s0(22) - 8, 'NEARLY 1,000 TONNES A YEAR', 190, 110, {size: 58, sub: 'FANS, BY 2030 · GOVERNMENT ESTIMATE'}),
		L(w0(23, 'more'), s0(24) - 8, 'OVER 3 TIMES THAT', 190, 850, {size: 72, sub: 'ELECTRIC VEHICLES'}),
		L(w0(25, 'July'), s0(26) - 8, 'JULY 2025', 190, 840, {size: 84}),
		lab(w0(27, 'only about'), s0(28) - 8, 'chetak', <Count a={w0(27, 'only about')} b={w0(27, 'many') + 6} from={20384} to={10824} x={190} y={640} size={130} sub="CHETAKS MADE IN JULY · 20,384 THE JULY BEFORE" />),
		L(w0(30, 'August'), s0(31) - 8, 'AUGUST 2025', 190, 840),
	],
};

// the family, and the contest
const P3: Part = {
	shots: [
		ft(s0(33), 'dd_hall', {to: [1.12, -30, 0]}),
		photo(s0(34), 'quarry_kh.jpg', [1.02, 0, 0], [1.1, -30, 0], {credit: KH, tag: 'A QUARRY IN HYDERABAD'}),
		photo(s0(35), 'quarry_ku.jpg', [1.0, 0, 0], [1.06, 0, 0], {credit: KU, tag: 'A QUARRY NEAR HYDERABAD', pos: '50% 88%'}),
		ft(s0(36), 'st_saw'),
		ft(s0(37), 'cn_soumya', {from: [1, 0, 0], to: [1.05, 0, 0]}),
		ft(s0(38), 'cn_bldg', {from: [1.16, 0, 0], to: [1.08, 0, 0]}),
		ft(s0(39), 'cn_mach'),
		view(s0(41), 12, [1.02, 0, 0], [1.08, 0, 0]),
		ft(s0(42), 'dd_furn'),
		ft(s0(43), 'cn_hall', {from: [1.16, 0, 0], to: [1.08, 0, 0]}),
		ft(w0(43, 'nobody') - 8, 'cn_floor', {from: [1.0, 0, 0], to: [1.06, 0, 0]}),
		view(s0(44), 0, [1.02, 0, 0], [1.1, 30, 0]),
		hero(s0(45), 'line'),
		ft(s0(47), 'dd_furn', {startAt: 0.6, from: [1.14, 0, 0], to: [1.06, 0, 0]}),
		ft(w0(48, 'up to'), 'cn_tower', {startAt: 0.4, from: [1.04, 0, 0], to: [1.12, 0, 0]}),
		view(s0(49), 13, [1.0, 0, 0], [1.08, -20, -10]),
		view(s0(50), 17, [1.02, 0, 0], [1.14, -60, -60]),
		shot(s0(51), 'rule1', (dur) => (
			<Page src="doc_rule.png" dur={dur} go={40} to={[1.03, 960, 520]}>
				<Mark at={rel(w0(52, 'ranking'), s0(51))} x={182} y={426} w={1700} h={132} d={40} />
			</Page>
		), {credit: TEN, tag: 'THE REAL PAGE 51'}),
		view(s0(53), 18, [1.12, 0, 0], [1.02, 0, 0]),
		view(s0(54), 21, [1.12, 0, 0], [1.02, 0, 0]),
		view(s0(55), 11, [1.04, 0, 0], [1.12, 0, -20]),
	],
	overlays: [
		L(w0(35, 'nineteen'), s0(36) - 8, '1981', 190, 760, {size: 110, sub: 'HYDERABAD'}),
		L(w0(37, 'Soumya'), s0(38) - 8, 'SOUMYA KOLLAREDDY', 190, 850, {size: 60, sub: 'RUNS THE MAGNET COMPANY'}),
		L(w0(38, 'sixty'), s0(39) - 8, '60 PEOPLE', 190, 850, {size: 84}),
		L(w0(40, 'year'), s0(41) - 8, 'A YEAR LATE', 190, 750, {size: 64}),
		L(w0(40, 'trial'), s0(41) - 8, 'STILL IN TRIAL RUNS', 190, 880, {size: 64}),
		L(w0(41, 'January'), s0(42) - 8, 'FIRST SALES: JAN 2027', 960, 850, {size: 64, align: 'center'}),
		L(w0(46, 'five new'), s0(47) - 8, '5 COMPANIES, 5 NEW PLANTS', 190, 110, {size: 64}),
		L(w0(48, 'hundred and'), s0(49) - 8, 'UP TO ₹150 CRORE A PLANT', 190, 850, {size: 68, sub: 'CENTRAL HELP TO BUILD IT'}),
		L(w0(49, 'little'), s0(50) - 8, 'EXTRA FOR EVERY KILO SOLD', 190, 850, {size: 60}),
		L(w0(53, 'every kilo'), s0(54) - 8, '₹ EXTRA PER KILO?', 960, 110, {size: 84, align: 'center'}),
		L(w0(54, 'least'), s0(55) - 8, 'ASKS LEAST = STANDS FIRST', 190, 880, {size: 60}),
		L(w0(55, 'lowest'), s0(56) - 8, 'LOWEST QUOTATION', 190, 880, {size: 64}),
	],
};

// the five answers, and the powder
const P4: Part = {
	shots: [
		view(s0(56), 15, [1.0, 0, 0], [1.07, 0, 0]),
		view(s0(57), 25, [1.02, 0, 0], [1.1, 0, -10]),
		view(s0(59), 25, [1.1, 0, -10], [1.24, -30, -20]),
		view(s0(61), 26, [1.02, 0, 0], [1.08, 0, 0]),
		view(s0(62), 27, [1.02, 0, 0], [1.08, 0, 0]),
		view(s0(63), 4, [1.0, 0, 0], [1.05, 14, -4]),
		view(s0(64), 28, [1.05, 14, -4], [1.14, 34, -12]),
		view(s0(66), 16, [1.12, 0, -20], [1.02, 0, 0]),
		view(s0(67), 17, [1.14, -40, 10], [1.04, 0, 10]),
		ft(s0(68), 'nm_heap', {rate: 0.5}),
		ft(s0(69), 'bm_grind'),
		view(w0(69, 'plus'), 18, [1.04, 0, 0], [1.1, 0, -10]),
		view(w0(69, 'powder') - 30, 19, [1.1, 0, 0], [1.16, -10, -10]),
		view(s0(70), 19, [1.16, -10, -10], [1.26, -20, -20]),
		view(s0(71), 1, [1.04, 0, 0], [1.08, 0, 0]),
		ft(s0(72), 'si_slow', {from: [1.0, 0, 0], to: [1.05, 0, 0]}),
		ft(w0(72, 'electric'), 'ck_side', {from: [1.12, 0, 0], to: [1.18, 0, 0]}),
		ft(s0(73), 'nm_sea'),
		ft(s0(74), 'ir_gate'),
		ft(s0(75), 'ir_panel'),
		view(s0(76), 2, [1.02, 0, 0], [1.1, 20, 0]),
		view(s0(77), 15, [1.0, 0, 0], [1.05, 0, 0]),
		hero(s0(78), 'pour', 0.36),
		hero(s0(81), 'empty', 0.05),
		shot(s0(87), 'table', (dur) => (
			<Page src="doc_table.png" dur={dur} go={rel(w0(88, 'box'), s0(87))} to={[2.5, 1180, 640]}>
				<Mark at={rel(w0(88, 'number four'), s0(87))} x={260} y={655} w={1560} h={104} />
				<Ring at={rel(w0(88, 'small dash') - 14, s0(87))} x={1341} y={708} rx={92} ry={70} />
			</Page>
		), {credit: TEN, tag: 'THE REAL PAGE 36'}),
		ft(s0(89), 'cn_bldg', {from: [1.12, 0, 0], to: [1.04, 0, 0]}),
		ft(s0(91), 'cn_mach', {from: [1.14, 0, 0], to: [1.06, 0, 0]}),
		view(s0(92), 23, [1.06, 30, 0], [1.18, 70, -20]),
	],
	overlays: [
		L(w0(57, 'first two'), s0(59) - 8, '1ST', 1440, 60, {size: 72, align: 'center', color: pay}),
		L(w0(57, 'first two') + 20, s0(59) - 8, '2ND', 760, 160, {size: 72, align: 'center', color: pay}),
		L(w0(57, 'reported'), s0(59) - 8, 'REPORTED BIDS, PER KILO', 1330, 850, {size: 56, align: 'center'}),
		L(w0(59, 'zero'), s0(61) - 8, 'WHY ZERO?', 1330, 850, {size: 84, align: 'center', color: C.amber}),
		L(w0(61, 'two hundred'), s0(62) - 8, '3RD: ₹243 A KILO', 1330, 850, {size: 76, align: 'center', color: pay}),
		L(w0(62, 'four'), s0(63) - 8, '4TH: ABOUT ₹450', 1330, 850, {size: 76, align: 'center', color: pay}),
		L(w0(64, 'Five'), s0(66) - 8, '5TH: ₹505 A KILO', 960, 110, {size: 92, align: 'center', color: C.amber}),
		L(w0(66, 'fifth'), s0(67) - 8, 'HIGHEST ASK = 5TH', 960, 860, {size: 72, align: 'center', color: C.amber}),
		L(w0(69, 'iron'), w0(69, 'plus') - 12, 'MOSTLY IRON', 190, 850, {size: 80}),
		L(w0(69, 'rare'), w0(69, 'powder') - 42, '+ A RARE METAL', 960, 110, {size: 80, align: 'center'}),
		L(w0(71, 'No powder'), s0(72) - 8, 'NO POWDER = NO MAGNET', 960, 860, {size: 76, align: 'center', color: C.amber}),
		L(w0(74, 'I-R-E-L'), s0(75) - 8, 'IREL', 190, 850, {size: 92, sub: 'GOVERNMENT COMPANY'}),
		L(w0(78, 'two hundred'), s0(79) - 6, '200 TONNES', 960, 860, {size: 92, align: 'center'}),
		L(w0(79, 'one hundred'), s0(80) - 6, '167', 960, 860, {size: 92, align: 'center'}),
		L(w0(80, 'one hundred'), s0(81) - 6, '133', 960, 860, {size: 92, align: 'center'}),
		L(w0(90, 'already'), s0(91) - 8, "TODAY'S PLANT", 190, 860, {size: 64}),
		L(w0(91, 'secured'), s0(92) - 8, 'POWDER SECURED UNTIL 2028', 190, 860, {size: 64}),
		L(w0(92, 'next'), s0(93) - 8, 'NEXT PLANT: 1,200 TONNES', 960, 140, {size: 72, align: 'center'}),
		L(w0(92, 'nothing'), s0(93) - 8, 'KEPT ASIDE: 0', 960, 850, {size: 84, align: 'center', color: C.amber}),
	],
};

// why so much: the furnace. Then the front of the line
const P5: Part = {
	shots: [
		view(s0(93), 24, [1.16, 40, -30], [1.06, 10, -10]),
		ft(s0(94), 'dd_hall', {from: [1.16, 0, 0], to: [1.06, 0, 0]}),
		view(s0(95), 22, [1.12, 0, 0], [1.04, 0, 0]),
		view(s0(96), 24, [1.2, 60, -20], [1.28, 70, -30]),
		ft(s0(97), 'dd_furn', {from: [1.12, 0, 0], to: [1.04, 0, 0]}),
		ft(s0(98), 'cn_soumya2', {from: [1.05, 0, 0], to: [1.0, 0, 0]}),
		view(w0(98, 'estimate') - 10, 18, [1.0, 0, 0], [1.08, 0, -10]),
		ft(s0(99), 'bm_furn'),
		ft(s0(100), 'bm_grind', {from: [1.12, 0, 0], to: [1.2, 0, 0]}),
		heroOn(w0(100, 'fine') - 20, 'grain', 10.57, w0(102, 'snaps')),
		ft(s0(103), 'hq_press'),
		heroOn(w0(103, 'baked') - 10, 'furnace', 4.83, s0(104)),
		ft(s0(106), 'bm_cut'),
		ft(s0(107), 'st_saw2', {hard: true}),
		photo(s0(108), 'quarry_ku.jpg', [1.0, 0, 0], [1.08, 0, 30], {credit: KU, tag: 'A QUARRY NEAR HYDERABAD', pos: '50% 62%'}),
		view(s0(109), 11, [1.12, 0, -20], [1.04, 0, 0]),
		ft(s0(110), 'bm_blocks'),
		view(s0(111), 28, [1.14, 34, -12], [1.02, 0, 0]),
		hero(s0(112), 'furnace', 7.5, {from: [1.06, 0, 0], to: [1.12, 0, 0]}),
		hero(s0(113), 'front'),
		view(s0(117), 25, [1.04, 0, 0], [1.16, -20, -20]),
		view(s0(118), 20, [1.02, 0, 0], [1.1, 30, 0]),
		view(w0(118, 'made'), 25, [1.34, 120, 60], [1.24, 90, 40]),
		photo(s0(119), 'gevra.jpg', [1.02, 0, 0], [1.08, -30, 0], {credit: KG, tag: 'COAL INDIA · GEVRA MINE, CHHATTISGARH'}),
		ft(w0(119, 'same') - 10, 'cn_bldg', {from: [1.12, 0, 0], to: [1.02, 0, 0]}),
		ft(w0(119, 'behind') - 8, 'cn_hall', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		view(s0(120), 20, [1.1, 30, 0], [1.02, 0, 0]),
		shot(s0(121), 'rule', (dur) => (
			<Page src="doc_rule.png" dur={dur} go={30} dimAt={rel(w0(121, 'little'), s0(121))} to={[2.3, 850, 520]}>
				<Mark at={rel(w0(121, 'counted'), s0(121))} x={496} y={478} w={676} h={52} d={60} />
			</Page>
		), {credit: TEN, tag: 'THE REAL PAGE 51'}),
	],
	overlays: [
		L(w0(94, 'first'), s0(95) - 8, 'YOU BUILT THE FIRST', 190, 850, {size: 68}),
		L(w0(95, 'least'), s0(96) - 8, 'ASK LEAST, GET POWDER', 190, 850, {size: 68}),
		L(w0(96, 'five'), s0(97) - 8, '₹505 A KILO?', 960, 130, {size: 88, align: 'center', color: C.amber}),
		L(w0(98, 'Soumya'), w0(98, 'estimate') - 22, 'SOUMYA KOLLAREDDY', 190, 850, {size: 60, sub: '₹250 CRORE ALREADY SPENT'}),
		L(w0(100, 'ten'), s0(101) - 8, '10 GRAINS < 1 HAIR', 190, 130, {size: 72, sub: 'GENERAL PROCESS'}),
		L(w0(103, 'thousand'), s0(104) - 8, 'OVER 1,000 °C, NO AIR', 190, 130, {size: 68, sub: 'GENERAL PROCESS'}),
		L(w0(105, 'quarter'), s0(106) - 8, 'UP TO 25% SHORTER', 190, 130, {size: 72, color: C.amber}),
		L(w0(108, 'nineteen'), s0(109) - 8, 'SINCE 1981', 190, 850, {size: 84}),
		L(w0(112, 'price'), s0(113) - 8, '₹505 = THE PRICE OF KNOWING', 960, 130, {size: 68, align: 'center', color: C.amber, sub: 'OUR READING'}),
		L(w0(117, 'tax'), s0(118) - 8, 'YOUR TAX MONEY, SAVED', 190, 850, {size: 64}),
		L(w0(118, 'state'), w0(118, 'made') - 12, 'STATE HELP + UP TO ₹150 CRORE', 960, 850, {size: 64, align: 'center'}),
		L(w0(118, 'low bids') - 10, s0(119) - 8, 'SO THEY COULD ASK ₹0', 1330, 850, {size: 64, align: 'center', color: pay}),
		L(w0(119, 'Coal'), w0(119, 'same') - 22, '2ND: COAL INDIA', 190, 850, {size: 76}),
		L(w0(119, 'laboratory'), s0(120) - 8, 'SAME LAB AS THIS FIRST PLANT', 190, 860, {size: 60, sub: 'SAYS THE GOVERNMENT'}),
		L(w0(121, 'little'), s0(123) - 8, 'COUNTS: HOW LITTLE YOU ASK', 190, 790, {size: 60}),
		L(w0(122, 'extra'), s0(123) - 8, 'EXTRA FOR BUILDING FIRST: NONE', 190, 900, {size: 60, color: C.amber}),
	],
};

// the real problem: a quarter of the powder
const P6: Part = {
	shots: [
		view(s0(123), 10, [1.02, 0, 0], [1.1, 0, 0]),
		ft(s0(125), 'cn_tower', {startAt: 0.4, from: [1.12, 0, 0], to: [1.04, 0, 0]}),
		view(s0(126), 21, [1.02, 0, 0], [1.14, 0, -10]),
		view(s0(127), 5, [1.14, 0, 0], [1.06, 0, 0]),
		view(s0(128), 5, [1.06, 0, 0], [1.02, 0, 0]),
		ft(s0(129), 'ir_press', {tag: 'FILE FOOTAGE · IREL, VISAKHAPATNAM'}),
		view(s0(131), 19, [1.3, 30, 0], [1.16, 10, 0]),
		view(s0(132), 22, [1.02, 0, 0], [1.12, -40, -20]),
		ft(s0(133), 'nm_sea', {from: [1.06, 0, 0], to: [1.12, 0, 0]}),
		ft(w0(133, 'millions'), 'nm_sand', {tag: 'FROM OUR FIRST MAGNET FILM'}),
		ft(s0(134), 'nm_load', {tag: 'FROM OUR FIRST MAGNET FILM'}),
		ft(s0(136), 'nm_dig'),
		ft(w0(136, 'tonne'), 'nm_heap', {rate: 0.5}),
		ft(s0(137), 'ir_panel', {from: [1.12, 0, 0], to: [1.04, 0, 0]}),
		view(s0(138), 5, [1.0, 0, 0], [1.08, 0, 0]),
	],
	overlays: [
		L(w0(125, 'first'), s0(126) - 8, 'IF THEY HAD COME 1ST', 960, 850, {size: 72, align: 'center'}),
		L(w0(126, 'empty'), s0(127) - 8, 'STILL ONE EMPTY PAN', 960, 850, {size: 72, align: 'center', color: C.amber}),
		L(w0(128, 'two thousand'), s0(129) - 8, 'NEEDED: 2,000 TONNES A YEAR', 960, 110, {size: 72, align: 'center'}),
		L(w0(129, 'five'), s0(130) - 4, 'IREL CAN PROMISE: UP TO 500', 190, 860, {size: 68}),
		L(w0(130, 'quarter') - 14, s0(131) - 8, 'JUST ONE QUARTER', 190, 860, {size: 84, color: C.amber}),
		L(w0(131, 'half'), s0(132) - 8, 'HALF FULL', 1420, 880, {size: 92, align: 'center', color: C.amber, sub: 'FULL = UP TO THE RIM'}),
		L(w0(133, 'millions'), s0(134) - 8, 'MILLIONS OF TONNES', 190, 850, {size: 72}),
		L(w0(136, 'tonne'), s0(137) - 8, '1 TONNE OF SAND', 190, 740, {size: 68}),
		L(w0(136, 'half'), s0(137) - 8, 'A LITTLE OVER HALF A KILO', 190, 880, {size: 68, color: C.amber}),
		L(w0(139, 'faster'), s0(140) - 8, '5 PLANTS, 1/4 OF THE POWDER', 960, 110, {size: 72, align: 'center'}),
	],
};

// price, two papers, the well, the list, the fan
const P7: Part = {
	shots: [
		view(s0(140), 12, [1.02, 0, 0], [1.1, 0, -10]),
		view(s0(142), 7, [1.02, 0, 0], [1.1, 0, -10]),
		view(s0(143), 8, [1.12, 0, 0], [1.04, 0, 0]),
		ft(s0(144), 'ck_line', {from: [1.12, 0, 0], to: [1.04, 0, 0]}),
		view(s0(145), 7, [1.1, 0, -10], [1.2, 0, -30]),
		ft(s0(147), 'ck_robot', {from: [1.14, 0, 0], to: [1.2, 0, 0]}),
		ft(s0(148), 'ck_out', {rate: 0.5, from: [1.1, 0, 0], to: [1.16, 0, 0]}),
		view(s0(149), 8, [1.02, 0, 0], [1.1, 0, 0]),
		heroOn(s0(151), 'hundred', 1.6, w0(151, 'ninety')),
		ft(s0(152), 'qi_blocks', {from: [1.12, 0, 0], to: [1.04, 0, 0]}),
		ft(s0(153), 'cn_floor', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		view(s0(154), 7, [1.14, 0, -20], [1.02, 0, 0]),
		ft(w0(154, 'never') - 8, 'dd_furn', {from: [1.04, 0, 0], to: [1.12, 0, 0]}),
		view(s0(155), 10, [1.02, 0, 0], [1.1, 0, 0]),
		view(s0(156), 10, [1.3, 190, -40], [1.42, 240, -60]),
		view(s0(157), 11, [1.02, 0, 0], [1.1, -40, 0]),
		view(w0(157, 'first box'), 12, [1.04, 0, 0], [1.12, 0, 0]),
		ft(s0(158), 'cn_mach', {startAt: 0.8, from: [1.2, 0, 0], to: [1.12, 0, 0]}),
		view(s0(159), 11, [1.16, -60, -30], [1.26, -90, -50]),
		mk(s0(161), 'well', (dur) => <Well dur={dur} well={4} dug={rel(w0(161, 'digs'), s0(161))} last={rel(w0(161, 'last'), s0(161))} ask={999999} />, {tag: ''}),
		view(s0(162), 12, [1.14, 0, 0], [1.3, -30, -30]),
		mk(s0(163), 'list', (dur) => <List dur={dur} head={rel(w0(163, 'list'), s0(163))} wipe={rel(w0(165, "can't"), s0(163))} write={rel(w0(165, 'beginning'), s0(163))} />, {tag: ''}),
		ft(s0(166), 'tc_night', {from: [1.0, 0, 0], to: [1.06, 0, 0]}),
		ft(w0(166, 'sixty'), 'dd_hall', {startAt: 0.1, from: [1.1, 0, 0], to: [1.02, 0, 0]}),
		view(w0(166, 'trying'), 18, [1.02, 0, 0], [1.1, 0, -10]),
		view(s0(167), 24, [1.04, 0, 0], [1.16, 30, -20]),
	],
	overlays: [
		L(w0(142, 'twenty-five'), s0(143) - 8, '25 TO 30% MORE', 1240, 180, {size: 84, align: 'center', color: C.amber}),
		L(w0(146, 'hundred'), s0(147) - 8, '₹100', 500, 200, {size: 110, align: 'center', sub: 'THE CHINESE BOX'}),
		L(w0(146, 'thirty'), s0(147) - 8, 'UP TO ₹130', 1420, 200, {size: 110, align: 'center', color: C.amber, sub: 'THE HYDERABAD BOX'}),
		L(w0(151, 'ninety'), s0(152) - 8, '94 OF EVERY 100', 600, 62, {size: 76, sub: 'MADE IN CHINA, 2024 · IEA'}),
		L(w0(156, 'long'), s0(157) - 8, 'POWDER CONTRACT', 190, 780, {size: 68}),
		L(w0(156, 'number'), s0(157) - 8, 'NAME: NO. 4 OR NO. 5', 190, 900, {size: 68, color: C.amber}),
		L(w0(157, 'pay'), w0(157, 'first box') - 14, 'A PAID BILL', 190, 860, {size: 84}),
		L(w0(158, 'approved'), s0(159) - 8, 'SAMPLES APPROVED, SAYS THE COMPANY', 190, 860, {size: 56}),
		L(w0(159, 'free'), s0(161) - 8, 'APPROVING: FREE', 190, 760, {size: 68}),
		L(w0(160, "isn't"), s0(161) - 8, "BUYING: ISN'T", 190, 890, {size: 68, color: C.amber}),
		L(w0(162, 'Subscribe'), s0(163) - 8, 'SUBSCRIBE: WHO BUYS THE FIRST BOX?', 960, 880, {size: 60, align: 'center'}),
	],
};

export const PARTS: Part[] = [A, B, P3, P4, P5, P6, P7];
