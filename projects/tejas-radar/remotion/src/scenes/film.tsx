import React from 'react';
import type {Overlay, Part, Shot} from '../Film';
import {Count, Label, Place} from '../parts/kit';
import {Desk, EndCard, Ink, Ledger, Order, type Part as LP, Phase, Shield, Slips, Squadrons, Stamp, SubscribePill, TrainBoard, TwoLines, Words} from '../parts/made';
import {C} from '../theme';
import {DURATION, s0, s1, w0} from '../timing';
import {ft, ILL, ILLV, lab, mk, rel} from './common';

// tejas-radar, sentence by sentence (ids as in vo/timing.json, 0-based).
const low = (at: number, text: string, sub?: string, color: string = C.ink) => <Label at={at} text={text} sub={sub} x={190} y={sub ? 715 : 745} size={66} color={color} />;
const o = (from: number, to: number, el: React.ReactNode): Overlay => lab(from, to, `o${from}`, el);

const nose: Part = {
	shots: [
		ft(0, 'hero_nose', {hard: true}),
		ft(s0(3), 'mj_hall'),
		ft(s0(4), 'ds_plate'),
		ft(s0(6), 'hero_two', {startAt: 1.7}),
		ft(w0(6, 'had already') - 8, 'mj_rise'),
		ft(s0(7), 'hero_two', {startAt: 5.8}),
		ft(s0(8), 'ds_two'),
		ft(s0(10), 'nk_open2', {then: ['nk_line']}),
		mk(s0(11), 'lines1', (d) => <TwoLines dur={d} a={rel(w0(11, 'radar'), s0(11))} b={rel(w0(11, 'goes'), s0(11)) + 10} foot="Signed: you" footAt={rel(w0(11, 'your name'), s0(11))} />),
	],
	overlays: [
		o(w0(1, 'hundreds'), s0(2) - 6, low(w0(1, 'hundreds'), 'HUNDREDS OF TINY RADIOS')),
		o(w0(2, 'designed'), s0(3) - 6, low(w0(2, 'designed'), 'DESIGNED IN ISRAEL', undefined, C.theirsLit)),
		o(s0(4), s0(6) - 6, low(w0(4, 'India'), 'INDIA’S OWN', 'on show at Aero India 2025', C.oursLit)),
		o(w0(6, 'Uttam'), w0(6, 'had already') - 10, low(w0(6, 'Uttam'), 'UTTAM', undefined, C.oursLit)),
		o(w0(6, 'tested') - 6, s0(7) - 6, low(w0(6, 'tested'), 'UTTAM: TESTED IN THE AIR', 'the jet shown is a standard Tejas', C.oursLit)),
		o(w0(10, 'man'), s0(11) - 6, low(w0(10, 'man'), 'HAL, THE JET’S MAKER')),
	],
};

const chair: Part = {
	shots: [
		ft(s0(12) - 30, 'nk_line', {from: [1.3, 120, 0], to: [1.4, 150, 0]}),
		ft(s0(14), 'mj_over'),
		mk(s0(15), 'order1', (d) => <Order dur={d} head="83 jets to build" half1={rel(w0(15, 'half'), s0(15))} half2={rel(s0(16), s0(15))} q={rel(w0(16, 'desk'), s0(15))} />, {tag: ''}),
		ft(s0(17), 'ds_two', {startAt: 2}),
		ft(s0(18), 'mj_work1'),
		ft(s0(19), 'ds_face'),
		ft(s0(21) - 24, 'dn_up'),
		ft(s0(23), 'mj_belly'),
		ft(s0(24), 'mj_hang'),
		ft(w0(24, 'with') - 8, 'mj_miss', {then: ['mj_nose']}),
		mk(s0(26), 'shield', (d) => <Shield dur={d} at={rel(w0(26, 'protect'), s0(26))} stampAt={rel(w0(26, 'weren'), s0(26))} />, {tag: ''}),
	],
	overlays: [
		o(w0(19, 'fully') - 6, s0(20) - 4, low(w0(19, 'fully') - 6, 'NOT FULLY CERTIFIED', 'the Indian radar, for this jet')),
		o(w0(13, 'more') - 20, s0(14) - 6, low(w0(13, 'more') - 20, 'DUE: FEBRUARY 2024')),
		o(w0(14, 'one'), s0(15) - 6, low(w0(14, 'one') - 4, '0 HANDED OVER')),
		o(w0(24, 'missiles') - 40, s0(25), <><Label at={w0(24, 'missiles')} text="+ ITS MISSILES" x={190} y={660} size={60} /><Label at={w0(24, 'computers')} text="+ ITS COMPUTERS" x={190} y={760} size={60} /></>),
	],
};

const DS = 'DRDO’S SIDE, IN OUR WORDS';
const answers: Part = {
	shots: [
		ft(s0(27), 'hero_desk'),
		ft(s0(28), 'ds_talk'),
		ft(s0(29), 'as_mic', {tag: ILLV}),
		ft(s0(30), 'as_rack', {tag: ILLV}),
		ft(s0(31), 'a4_cham', {tag: ILLV}),
		ft(s0(32), 'as_units', {tag: ILLV}),
		ft(s0(33), 'hal_crowd'),
		mk(s0(34), 'slips', (d) => <Slips dur={d} xs={[rel(w0(34, 'meetings'), s0(34)), rel(w0(34, 'every time'), s0(34)), rel(w0(34, 'slipped'), s0(34))]} />, {tag: ''}),
		ft(s0(35), 'mj_three'),
		ft(s0(36), 'nk_open2', {startAt: 0.2, from: [1.12, 0, 20], to: [1.22, 0, 30]}),
		ft(s0(37), 'nk_pilot'),
		mk(s0(38), 'squad', (d) => <Squadrons dur={d} gapAt={rel(w0(38, 'one in'), s0(38))} />, {tag: ''}),
		ft(s0(39), 'mj_hal'),
		ft(w0(39, 'D K') - 40, 'sn_a'),
		ft(w0(40, 'and the') - 8, 'mj_line'),
		ft(s0(41), 'sn_c'),
		mk(w0(42, 'headquarters') - 16, 'letter', (d) => (
			<Desk dur={d} tilt={-0.8} z={[1.02, 1.09]}>
				<Ink at={2} x={960} y={170} align="center" text="FROM DRDO HEADQUARTERS" size={96} color={C.ours} />
				<Ink at={16} x={960} y={300} align="center" text="to HAL, as HAL tells it" size={84} hand />
				<Ink at={rel(w0(42, 'given') - 10, w0(42, 'headquarters') - 16)} x={960} y={450} align="center" text="A DEADLINE" size={180} />
			</Desk>
		), {tag: ''}),
		ft(s0(43), 'a4_radar', {tag: ILLV}),
		mk(w0(43, 'end') - 12, 'dead2', (d) => (
			<Desk dur={d} tilt={0.9} z={[1.02, 1.1]}>
				<Ink at={2} x={960} y={120} align="center" text="OUR RADAR" size={110} color={C.ours} />
				<Ink at={6} x={960} y={262} align="center" text="certified by" size={84} hand />
				<Ink at={rel(w0(43, 'end'), w0(43, 'end') - 12)} x={960} y={365} align="center" text="END OF 2024" size={190} />
				<Ink at={rel(w0(43, 'you may'), w0(43, 'end') - 12)} x={960} y={625} align="center" text="or go ahead without it" size={90} hand />
				<Stamp at={rel(w0(44, 'passed'), w0(43, 'end') - 12)} text="PASSED" x={1360} y={800} size={120} />
			</Desk>
		), {tag: ''}),
		ft(s0(45), 'hero_desk', {startAt: 4.5}),
		ft(s0(46), 'mj_hal', {from: [1.12, 0, 0], to: [1.02, 0, 0]}),
		ft(s0(47), 'pib_rear'),
		ft(s0(48), 'nk_taxi'),
		mk(s0(49), 'pick', (d) => <TwoLines dur={d} foot="Which one do you pick?" footAt={rel(w0(50, 'which'), s0(49))} a={-60} b={-60} />),
	],
	overlays: [
		o(s0(29) + 6, s0(30) - 6, <Words at={s0(29) + 6} text="Good enough to build." sub={DS} quote />),
		o(w0(30, 'little') - 20, s0(31) - 6, <Words at={w0(30, 'little') - 20} text="A little more time." sub={DS} quote />),
		o(w0(31, 'buy') - 6, s0(32) - 6, <Words at={w0(31, 'buy') - 6} text="Buy only the shield." sub={DS} quote />),
		o(w0(32, 'keep') - 6, s0(33) - 10, <Words at={w0(32, 'keep') - 6} text="Keep our radar." sub={DS} quote />),
		o(s0(33) + 10, s0(34) - 6, low(s0(33) + 10, 'YOUR OWN FACTORY', 'HAL’s people, Nashik')),
		o(w0(36, 'twelve') - 14, s0(37) - 6, <Words at={w0(36, 'twelve') - 14} text="12 to 18 months more" sub="HAL’S ESTIMATE, INDIAN RADAR AND SHIELD TOGETHER" y={740} size={90} />),
		o(w0(46, 'answer'), s0(47) - 6, low(w0(46, 'answer'), 'HAL’S ANSWER: NOT FOUND IN PUBLIC')),
		o(w0(28, 'D'), s0(29) - 6, low(w0(28, 'D'), 'DRDO’S UTTAM', undefined, C.oursLit)),
		o(w0(39, 'D K'), s0(40) - 6, <Place at={w0(39, 'D K')} text="D K Sunil" sub="HAL CHAIRMAN, 2025" y={700} scrim />),
		o(w0(40, 'no aircraft') - 90, s0(41) - 6, <Words at={w0(40, 'no aircraft') - 90} text="No aircraft to hand over." sub="D K SUNIL’S POINT, IN OUR WORDS" y={700} />),
		o(w0(45, 'middle'), s0(46) - 6, <Label at={w0(45, 'our radar')} text="OUR RADAR + A BOUGHT SHIELD?" x={190} y={800} size={58} color={C.oursLit} />),
		o(w0(48, 'reported'), s0(49) - 6, low(w0(48, 'reported'), 'REPORTED: HAL HELPS MAKE IT', 'the Israeli radar, in partnership')),
	],
};

const waited: Part = {
	shots: [
		mk(s0(51) - 40, 'sign', (d) => <TwoLines dur={d} a={-60} b={-60} which={0} signAt={rel(w0(51, 'signed'), s0(51) - 40)} />),
		ft(s0(52), 'pib_roll'),
		ft(s0(54) - 6, 'dn_land'),
		ft(s0(55), 'nk_salute'),
		mk(s0(56), 'train', (d) => <TrainBoard dur={d} lateAt={rel(w0(57, 'running'), s0(56))} />, {tag: ''}),
		ft(s0(58), 'kv_bay', {startAt: 0.5}),
		ft(s0(59), 'kv_nine', {startAt: 1}),
		ft(s0(61), 'hero_nose', {startAt: 5.2}),
		ft(s0(63), 'mj_front'),
		ft(s0(65), 'mj_bank'),
		ft(w0(65, 'missiles') - 40, 'mj_miss', {startAt: 0.8, from: [1.2, 0, 0], to: [1.28, 0, 0]}),
		ft(s0(66), 'hero_beam', {startAt: 0}),
		mk(s0(67), 'phase', (d) => <Phase dur={d} tiltAt={rel(w0(67, 'after'), s0(67))} />),
		ft(w0(67, 'swings') - 26, 'hero_beam', {startAt: 2.2}),
		mk(s0(68), 'miss', (d) => <Phase dur={d} tiltAt={-70} missAt={rel(w0(68, 'missile'), s0(68))} />),
		ft(s0(69), 'as_room', {tag: ILLV, rate: 0.7}),
		ft(s0(70), 'dn_roll'),
		ft(w0(70, 'test') - 10, 'a4_radar', {tag: ILLV}),
		ft(w0(70, 'fault') - 24, 'a4_sig', {tag: ILLV}),
		ft(s0(71), 'a4_wom', {tag: ILLV, startAt: 1.2}),
		ft(w0(71, 'fly') - 24, 'mj_rise', {startAt: 1}),
		ft(s0(72), 'rk_a'),
		ft(s0(73), 'mj_trio'),
		ft(w0(73, 'ready') - 10, 'mj_form'),
		ft(w0(73, 'with some') - 6, 'mj_work1', {from: [1.14, 0, 0], to: [1.24, 0, 0]}),
		ft(s0(74), 'dn_chute'),
	],
	overlays: [
		o(w0(52, 'eighty') - 10, s0(54) - 12, <Count a={w0(52, 'eighty') - 10} b={w0(52, 'eighty') + 20} from={40} to={83} x={190} y={660} size={150} sub="OF 83 JETS: THE ISRAELI RADAR" />),
		o(s0(70), w0(70, 'test') - 12, low(s0(70), 'FLY')),
		o(w0(70, 'test') - 8, w0(70, 'fault') - 26, low(w0(70, 'test') - 8, 'TEST')),
		o(w0(70, 'fault') - 22, s0(71) - 4, low(w0(70, 'fault') - 22, 'FIND A FAULT', undefined, '#ff8a75')),
		o(s0(71) + 4, w0(71, 'fly') - 26, low(s0(71) + 4, 'NEW SOFTWARE', undefined, C.oursLit)),
		o(w0(71, 'fly') - 22, s0(72) - 6, low(w0(71, 'fly') - 22, 'FLY AGAIN')),
		o(w0(75, 'officially') - 12, s0(76) - 26, low(w0(75, 'officially') - 12, 'WHICH FIXES: NOT PUBLIC')),
		o(s0(51), s0(52) - 14, <Label at={w0(51, 'Israeli')} text="HAL’S CHOICE, 2025" x={1130} y={790} size={48} color={C.theirsLit} />),
		o(w0(58, 'America'), s0(59) - 6, low(w0(58, 'America'), 'ENGINES: AMERICAN, AND LATE')),
		o(w0(60, 'nothing'), s0(61) - 6, low(w0(60, 'nothing'), 'NOTHING IN THEIR TAILS')),
		o(w0(62, 'Israeli'), s0(63) - 6, low(w0(62, 'Israeli'), 'PART OF THE DELAY: THE RADAR', undefined, C.theirsLit)),
		o(w0(66, 'never'), s0(67) - 6, low(w0(66, 'never'), 'THE PLATE NEVER MOVES')),
		o(w0(67, 'moment'), w0(67, 'swings') - 30, <Label at={w0(67, 'moment')} text="EACH ONE A MOMENT LATER" x={1130} y={330} size={50} />),
		o(w0(67, 'swings'), s0(68) - 6, low(w0(67, 'swings'), 'THE BEAM DOES', undefined, C.oursLit)),
		o(w0(72, 'Ravi'), s0(73) - 6, <Place at={w0(72, 'Ravi')} text="Ravi K" sub="HAL CHAIRMAN, 2026" y={700} scrim />),
		o(s0(73) + 6, w0(73, 'with some') - 14, low(s0(73) + 6, 'DECEMBER 2026', 'reported ready, no official handover yet')),
	],
};

const wrong: Part = {
	shots: [
		ft(s0(76) - 20, 'dn_high'),
		ft(s0(77), 'bh_a'),
		ft(s0(78) - 10, 'mj_blue', {from: [1.36, 60, -170], to: [1.42, 60, -180]}),
		ft(s0(79), 'ds_face', {from: [1.12, 0, 0], to: [1.03, 0, 0]}),
		ft(w0(80, 'larger') - 50, 'mj_work3'),
		ft(s0(81), 'bh_c'),
		ft(s0(83), 'mj_head3', {then: ['mj_side']}),
		ft(s0(85), 'as_woman', {tag: ILLV}),
		ft(w0(85, 'because') - 6, 'as_line', {tag: ILLV}),
		ft(s0(86), 'dn_touch'),
		ft(s0(87), 'dn_climb'),
		mk(s0(88), 'again', (d) => <TwoLines dur={d} a={-60} b={-60} foot="Would you still have signed?" footAt={rel(w0(88, 'would'), s0(88))} />),
		ft(s0(89) - 14, 'mj_line', {from: [1.12, 0, 0], to: [1.2, 0, 0]}),
		ft(s0(90), 'mj_form', {startAt: 1}),
		ft(w0(90, 'Defence') - 10, 'hero_wait', {startAt: 0}),
		ft(s0(91), 'as_room'),
		ft(w0(91, 'critical') - 40, 'as_gold', {startAt: 0.84, rate: 0.45}),
		ft(w0(91, 'biggest') - 8, 'as_oven'),
		ft(s0(92) - 14, 'as_mod'),
		ft(s0(94), 'nk_salute', {startAt: 0.5}),
		ft(w0(94, 'Air Chief') - 14, 'dx_a'),
		ft(s0(95), 'hero_wait', {startAt: 3.05}),
	],
	overlays: [
		o(w0(85, 'trial') - 8, s0(86) - 6, low(w0(85, 'trial') - 8, 'UTTAM’S TRIAL RESULTS: NOT PUBLIC')),
		o(w0(87, 'wasn') - 40, s0(88) - 6, low(w0(87, 'wasn') - 40, 'ALL THAT PRACTICE: NOT OURS')),
		o(w0(77, 'Bhadauria'), s0(78) - 14, <Place at={w0(77, 'Bhadauria')} text="R K S Bhadauria" sub="FORMER CHIEF, INDIAN AIR FORCE" y={700} scrim />),
		o(s0(78), s0(79) - 6, <Words at={s0(78)} text="“A bad decision.”" quote y={735} size={120} />),
		o(w0(79, 'more range'), s0(80) - 6, low(w0(79, 'more range'), 'HIS CLAIM: OURS SEES FARTHER', undefined, C.oursLit)),
		o(w0(80, 'larger'), s0(81) - 6, low(w0(80, 'larger'), 'HIS VIEW OF HAL’S INTEREST')),
		o(w0(82, 'complex') - 10, s0(83) - 6, <Words at={w0(82, 'complex') - 10} text="“A complex process.”" quote y={735} size={120} />),
		o(s0(90), w0(90, 'Defence') - 16, <Count a={s0(90)} b={w0(90, 'more')} from={0} to={97} x={190} y={660} size={150} sub="MORE JETS ON ORDER" />),
		o(w0(90, 'names'), s0(91) - 14, low(w0(90, 'names'), 'UTTAM, NAMED FOR THESE', undefined, C.oursLit)),
		o(w0(91, 'Hyderabad'), w0(91, 'critical') - 46, <Place at={w0(91, 'Hyderabad')} text="Hyderabad" sub="ASTRA MICROWAVE" y={700} scrim />),
		o(w0(91, 'biggest'), s0(92) - 20, <Count a={w0(91, 'biggest')} b={w0(91, 'ever')} from={0} to={2205} prefix="₹" unit="crore" x={190} y={660} size={140} sub="ABOUT · FOR UTTAM’S PARTS" />),
		o(w0(93, 'honest') - 6, w0(93, 'watch') - 4, low(w0(93, 'honest') - 6, 'NO HONEST DATE YET')),
		o(w0(94, 'first'), w0(94, 'Air Chief') - 20, <Label at={w0(94, 'first')} text="SIGN 1: A FULL SQUADRON" x={190} y={745} size={62} />),
		o(w0(94, 'Air Chief'), s0(95) - 6, <Label at={w0(94, 'end of')} text="BY THE END OF MARCH 2027" sub="Air Chief Marshal Ashutosh Dixit’s expectation" x={190} y={715} size={62} />),
		o(w0(95, 'first'), s0(96) - 40, <Label at={w0(95, 'first')} text="SIGN 2: UTTAM IN THE NOSE" x={190} y={745} size={62} color={C.oursLit} />),
	],
};

const ENG: LP = {name: 'Full engine', sub: 'for the Tejas', col: 0, at: -90, color: C.red};
const KAV: LP = {name: 'Kaveri engine', sub: 'its turn in a Tejas', col: 1, at: -90, color: C.ours};
const H0: [number, number, number] = [-90, -90, -90];
const list: Part = {
	shots: [
		mk(w0(96, 'list') - 20, 'led1', (d) => <Ledger dur={d} titleAt={4} heads={[rel(s0(98), w0(96, 'list') - 20), rel(s0(99), w0(96, 'list') - 20), rel(s0(100), w0(96, 'list') - 20)]} parts={[]} photos={{at: 26, out: rel(s0(98) - 44, w0(96, 'list') - 20), items: [{clip: 'kv_bay', startAt: 4}, {clip: 'kv_swap', startAt: 4.6}, {clip: 'ds_plate'}]}} />, {tag: ''}),
		ft(s0(101), 'kv_bay', {startAt: 4}),
		mk(s0(102) - 14, 'led2', (d) => <Ledger dur={d} heads={H0} parts={[{...ENG, at: rel(s0(102), s0(102) - 14)}]} ox="20% 45%" z={[1, 1.07]} />, {tag: ''}),
		ft(s0(103), 'kv_swap', {startAt: 2.5}),
		mk(s0(104) - 14, 'led3', (d) => <Ledger dur={d} heads={H0} parts={[ENG, {...KAV, at: rel(w0(104, 'made'), s0(104) - 14)}]} />, {tag: ''}),
		ft(s0(105) - 8, 'ds_plate', {startAt: 0.6}),
		mk(s0(106), 'led4', (d) => <Ledger dur={d} heads={H0} parts={[ENG, KAV, {name: 'Uttam radar', sub: 'built, flown, not fitted', from: 0, col: 1, at: rel(w0(106, 'under'), s0(106)), crossAt: rel(w0(107, 'cross'), s0(106)), moveAt: rel(s0(108), s0(106)) - 6, color: C.oursLit}]} />, {tag: ''}),
		ft(s0(109), 'mj_bank', {from: [1.1, 0, 0], to: [1.02, 0, 0]}),
		ft(s0(110), 'mj_hall'),
		mk(s0(111) - 30, 'led5', (d) => <Ledger dur={d} heads={H0} parts={[ENG, KAV, {name: 'Uttam radar', sub: 'needs time in this jet', col: 1, at: -90, color: C.oursLit}]} call={rel(w0(111, 'day'), s0(111) - 30)} ox="70% 45%" z={[1.02, 1.09]} />, {tag: ''}),
		mk(s0(112), 'end', (d) => <EndCard dur={d} cardAt={rel(s1(113) + 12, s0(112))} />, {tag: ''}),
	],
	overlays: [
		o(w0(109, 'Israeli'), s0(110) - 6, low(w0(109, 'Israeli'), 'WHAT THE ISRAELI ONE GOT')),
		o(s0(110), s0(111) - 36, low(s0(110), 'TIME INSIDE THIS JET', undefined, C.oursLit)),
		o(s0(111), s0(112) - 8, <SubscribePill at={s0(111)} press={s0(111) + 50} />),
	],
};

export const PARTS: Part[] = [nose, chair, answers, waited, wrong, list];
export const SHOTS: Shot[] = PARTS.flatMap((p) => p.shots);
void DURATION;
void ILL;
