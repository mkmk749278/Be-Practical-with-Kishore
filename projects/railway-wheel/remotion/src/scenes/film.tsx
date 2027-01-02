import React from 'react';
import type {Part} from '../Film';
import {Label} from '../parts/kit';
import {Page256, PageJourney, PageList, PageYears} from '../parts/notebook';
import {C} from '../theme';
import {s0, w0} from '../timing';
import {ft, hero, lab, mk, rel} from './common';

// railway-wheel, 2 JAN 2027. Ids are the 1-based sentences of vo/timing_film.json; every start is a word.
// GAPS still without their own picture (2 JAN, 9:00 AM IST): S24-26 and S32-34 the kitchen (idli; idli and chapati pulled apart),
// S36 Jamshedpur's laboratory, S106-110 (the pause; Raebareli 2013), S158-161 a Vande Bharat at a platform, its wheels.
// Repeats to thin out if better footage comes: fw_roll, fw_wheel, ok_test, ns_steel, ns_walk, px_second.

/** a word on the picture, from its word until `to`; low in the frame but clear of YouTube's own subtitles */
const L = (at: number, to: number, text: string, o: {size?: number; sub?: string; color?: string; x?: number; y?: number; align?: 'left' | 'center' | 'right'} = {}) =>
	lab(at, to, `${text}@${at}`, <Label at={at} text={text} x={o.x ?? 190} y={o.y ?? (o.sub ? 750 : 790)} {...o} />);

// your seat; the strange part
const A: Part = {
	shots: [
		ft(0, 'vb_pass', {hard: true, from: [1, 0, 0], to: [1.06, 0, 0]}),
		ft(w0(1, 'a hundred') - 6, 'vb_girl'),
		ft(s0(2), 'vb_robot'),
		ft(s0(3), 'bo_rim', {from: [1, 0, 0], to: [1.1, 0, 0]}),
		ft(s0(4), 'qm_turn'),
		ft(s0(5), 'qm_or'),
		ft(s0(6), 'qm_gate'),
		ft(w0(6, 'nearly'), 'qm_rows'),
		ft(s0(7), 'vb_field'),
		ft(s0(8), 'vb_rail'),
		ft(w0(8, 'chief'), 'qm_air'),
		ft(s0(10), 'qm_man'),
		ft(s0(11), 'vb_air'),
		ft(w0(11, 'foreign') - 20, 'bo_side'),
		ft(s0(12), 'fw_punch'),
		ft(s0(13), 'vb_body'),
		ft(s0(14), 'vb_fam', {to: [1.06, 0, 0]}),
		ft(s0(15), 'vb_seats', {from: [1, 0, 0], to: [1.16, 0, -60]}),
		ft(s0(16), 'bo_bogie'),
	],
	overlays: [
		L(w0(1, 'a hundred'), s0(2) - 8, '160 KM/H', {size: 84}),
		L(w0(3, 'abroad') - 20, s0(4) - 8, 'FIRST WHEELS: FROM ABROAD', {size: 64}),
		L(w0(6, 'nearly'), s0(7) - 8, 'NEARLY 2 LAKH WHEELS', {size: 76, sub: 'BENGALURU · 2023-24'}),
		L(w0(8, 'chief'), s0(9) - 8, 'CHIEF MECHANICAL ENGINEER', {size: 60, sub: 'RAIL WHEEL FACTORY, BENGALURU'}),
		L(w0(9, 'Sudhanshu'), s0(10) - 8, 'SUDHANSHU MANI', {size: 76}),
		L(w0(16, 'eight'), s0(17) - 8, 'UP TO 8.5 TONNES', {size: 84, sub: 'ON ONE WHEEL · OUR CALCULATION'}),
	],
};

// the coin, the turning, idli and chapati, two steels
const B: Part = {
	shots: [
		ft(w0(17, 'two') - 10, 'px_eleph', {from: [1, 0, 0], to: [1.08, -20, 0]}),
		hero(w0(18, 'only') - 240, 'coin'),
		hero(s0(20), 'spin'),
		ft(s0(23), 'qm_hot'),
		ft(s0(24), 'kt_batter'),
		ft(s0(25), 'kt_plate'),
		ft(s0(26), 'kt_pour2', {startAt: 1.4}),
		ft(w0(26, 'let'), 'kt_steam'),
		ft(s0(27), 'bl_mould', {tag: 'THE SAME METHOD · BELA, BIHAR'}),
		ft(s0(28), 'qm_scrap'),
		ft(w0(28, 'and the') - 8, 'bl_pit', {tag: 'BELA, BIHAR'}),
		ft(w0(28, 'poured') - 8, 'bl_flame', {tag: 'BELA, BIHAR'}),
		ft(s0(29), 'px_ball'),
		ft(w0(29, 'roll') - 20, 'px_pin'),
		ft(s0(30), 'pd_arm', {startAt: 0.1}),
		ft(s0(31), 'pd_press', {from: [1.15, -60, 0], to: [1.32, -160, 0]}),
		ft(w0(31, 'rolled'), 'pd_roll2', {from: [1.2, 60, -40], to: [1.5, 200, -110]}),
		ft(s0(32), 'kt_tear', {startAt: 0, rate: 1}),
		ft(s0(35), 'bl_cool', {tag: 'BELA, BIHAR'}),
		hero(w0(37, 'ran') - 180, 'crack'),
		ft(s0(39), 'vb_man'),
	],
	overlays: [
		L(w0(18, 'coin') - 20, s0(19) - 8, 'THE PATCH THAT CARRIES IT', {size: 60}),
		L(w0(20, 'fifteen'), s0(21) - 8, '15 TURNS A SECOND', {size: 76, sub: 'OUR CALCULATION · SLOWED HERE'}),
		L(w0(27, 'Bengaluru'), s0(28) - 8, 'POURED', {size: 92}),
		L(w0(31, 'pressed'), s0(32) - 8, 'PRESSED', {size: 92}),
		L(s0(37), s0(38) - 24, 'POURED', {size: 84}),
		L(w0(38, 'pressed'), s0(39) - 8, 'PRESSED', {size: 84}),
	],
};

// the officer's chair; 256
const at256 = s0(75) - 130;
const D: Part = {
	shots: [
		ft(s0(41), 'ok_test'),
		ft(s0(42), 'fw_press'),
		ft(s0(43), 'fw_op'),
		ft(s0(44), 'fw_wheel'),
		ft(s0(45), 'qm_lift'),
		ft(s0(47), 'bl_goods'),
		ft(w0(48, 'local') - 20, 'px_local'),
		ft(s0(49), 'qm_truck'),
		ft(w0(49, 'and except'), 'qm_red', {rate: 0.5}),
		ft(s0(52), 'bl_train'),
		ft(w0(52, 'only'), 'bl_coach'),
		ft(s0(53), 'st_files'),
		ft(s0(57), 'st_write'),
		ft(s0(60), 'st_write', {startAt: 6, from: [1.5, 120, -60], to: [1.75, 190, -90]}),
		ft(s0(63), 'pd_press2', {from: [1.2, -80, 0], to: [1.3, -120, 0]}),
		ft(s0(65), 'dg_fork'),
		ft(s0(67), 'dg_press'),
		ft(s0(69), 'fw_roll'),
		ft(s0(71), 'fw_stack'),
		ft(s0(72), 'ic_gate'),
		ft(s0(73), 'ic_weld'),
		ft(w0(73, 'completely'), 'ic_row2'),
		mk(at256, 'page256', () => <Page256 dur={s0(79) - at256} write={rel(w0(74, 'two hundred'), at256)} keep={rel(s0(75), at256)} again={rel(s0(76), at256)} />, {tag: ''}),
		ft(s0(79), 'dg_put'),
		ft(s0(80), 'ic_office', {tag: 'INTEGRAL COACH FACTORY, CHENNAI'}),
		ft(w0(80, 'brought'), 'fw_ring'),
		ft(s0(81), 'vb_air2'),
		ft(s0(82), 'bo_rim', {startAt: 1.5, from: [1.25, 0, 0], to: [1.35, 0, 0]}),
	],
	overlays: [
		L(w0(49, 'forty') - 10, w0(49, 'and except') - 8, 'MORE THAN 40 LAKH WHEELS', {size: 64, sub: 'SUDHANSHU MANI, IN HIS BLOG'}),
		L(w0(52, 'a hundred'), s0(53) - 8, 'ONLY TO 110 KM/H', {size: 84, color: C.amber}),
		L(w0(73, 'eighteen'), at256 - 12, 'ABOUT 18 MONTHS', {size: 76}),
	],
};

// the coach you take home, the late umbrella, the promise, the pencil
const E: Part = {
	shots: [
		ft(s0(83), 'vb_field'),
		ft(s0(84), 'ic_beam'),
		ft(s0(85), 'fw_saw'),
		ft(s0(87), 'fw_stack', {to: [1.12, 0, 0]}),
		ft(s0(88), 'ic_bogie'),
		ft(s0(89), 'ok_stack'),
		mk(s0(90), 'journey', () => <PageJourney dur={s0(97) - s0(90)} road={rel(s0(91), s0(90))} border={rel(w0(92, 'border'), s0(90))} air={rel(w0(93, 'plane') - 50, s0(90))} land={rel(w0(95, 'plane') + 30, s0(90))} />),
		ft(s0(97), 'vb_side'),
		ft(s0(98), 'ic_mono'),
		ft(s0(99), 'px_second'),
		ft(s0(100), 'ok_test'),
		ft(s0(102), 'px_lhb'),
		ft(s0(103), 'px_coach'),
		ft(s0(104), 'fw_roll'),
		ft(w0(104, 'nine'), 'fw_wheel', {startAt: 0}),
		ft(s0(105), 'bl_cope', {tag: 'BELA, BIHAR'}),
		ft(w0(105, 'still') - 10, 'pd_roll3', {from: [1.15, 40, 0], to: [1.3, 100, -40]}),
		ft(s0(111), 'rb_truck'),
		ft(w0(111, 'left'), 'rb_flag'),
		ft(s0(112), 'px_coach', {startAt: 2}),
		ft(s0(114), 'rb_garl'),
		ft(s0(115), 'px_umb', {to: [1.06, 0, 0]}),
		ft(s0(118), 'pd_roll', {from: [1.1, 30, 0], to: [1.3, 120, -40]}),
		ft(s0(120), 'dg_hot'),
		ft(s0(121), 'dg_press2'),
		ft(s0(122), 'dg_late'),
		ft(s0(123), 'vb_robot'),
		ft(s0(124), 'bo_side'),
		ft(s0(125), 'pd_press2', {from: [1.2, -60, 0], to: [1.3, -100, 0]}),
		ft(s0(128), 'fw_op'),
		ft(s0(129), 'pd_arm', {from: [1.1, 0, 0], to: [1.2, -40, 0]}),
		ft(s0(131), 'ns_steel'),
		ft(s0(133), 'ns_walk'),
		ft(s0(134), 'px_second', {startAt: 5}),
		ft(s0(135), 'ns_shake'),
		mk(s0(137), 'years', () => <PageYears dur={s0(144) - s0(137)} back={0} promise={rel(s0(141), s0(137))} eighty={rel(s0(142), s0(137))} twenty={rel(w0(142, 'for'), s0(137))} />, {tag: ''}),
		ft(s0(144), 'qm_scrap2'),
		ft(w0(145, 'buyer'), 'px_lhb', {startAt: 1}),
		ft(s0(146), 'vb_fam'),
		ft(s0(148), 'ns_steel', {from: [1.2, 0, 0], to: [1.3, 60, 0]}),
		ft(s0(150), 'ns_walk', {from: [1.15, 0, 0], to: [1.25, 0, 0]}),
		ft(s0(152), 'px_second', {startAt: 7}),
		ft(s0(153), 'px_station', {startAt: 0.5, to: [1.08, 0, 0]}),
		mk(s0(155), 'list', () => <PageList dur={s0(158) - s0(155)} head={12} not={rel(s0(156), s0(155))} pick={rel(w0(157, 'picked'), s0(155))} />, {tag: ''}),
		ft(s0(158), 'px_plat'),
	],
	overlays: [
		L(w0(104, 'nine') - 6, s0(105) - 8, '₹900 CRORE OF WHEELS', {size: 84, sub: 'IMPORTED IN 2024-25'}),
		L(w0(121, 'June'), s0(122) - 8, 'JUNE 2025: FIRST SUPPLIED', {size: 64, sub: 'VANDE BHARAT WHEELS FROM DURGAPUR'}),
		L(w0(122, 'four'), s0(123) - 8, 'MORE THAN 4,700 SUPPLIED', {size: 64, sub: 'BY END NOVEMBER 2026'}),
		L(w0(133, 'two'), s0(134) - 8, '2,28,000 WHEELS A YEAR', {size: 76, sub: 'BUILT TO MAKE'}),
		L(w0(150, 'three'), s0(151) - 8, '300 TRIAL WHEELS', {size: 76, sub: 'NOVEMBER 2026'}),
		L(s0(97), s0(98) - 8, 'TRIAL RUNS: MAY TO AUGUST 2022', {size: 64}),
		L(w0(111, 'left'), s0(112) - 8, 'DECEMBER 2021', {size: 84, sub: 'ENGINE WHEELS'}),
		L(w0(114, 'Nine') + 4, s0(115) - 8, '9 YEARS', {size: 110, color: C.amber}),
		L(w0(118, 'thirty'), s0(119) - 8, '33,515 WHEELS', {size: 84, sub: '2024-25'}),
		L(w0(119, 'fifty'), s0(120) - 8, '59,301 WHEELS', {size: 84, sub: '2025-26'}),
	],
};
export const PARTS: Part[] = [A, B, D, E];
