import React from 'react';
import type {Overlay, Part, Shot} from '../Film';
import {Count, Label, Place} from '../parts/kit';
import {Desk, EndCard, Ink, Ledger, Loop, Note, Order, type Part as LP, Phase, Shield, Slips, Squadrons, Stamp, Stroke, SubscribePill, TrainBoard, TwoLines, Words} from '../parts/made';
import {C} from '../theme';
import {DURATION, s0, s1, w0} from '../timing';
import {ft, ILL, ILLV, lab, mk, rel} from './common';

// tejas-radar, sentence by sentence (ids as in vo/timing.json, 0-based).
const low = (at: number, text: string, sub?: string, color: string = C.ink) => <Label at={at} text={text} sub={sub} x={190} y={806} size={66} color={color} />;
const o = (from: number, to: number, el: React.ReactNode): Overlay => lab(from, to, `o${from}`, el);

const nose: Part = {
	shots: [
		ft(0, 'hero_nose', {hard: true}),
		ft(s0(3), 'aw_head'),
		ft(s0(4), 'ds_plate'),
		ft(s0(6), 'hero_two', {startAt: 1.2}),
		ft(w0(6, 'had already') - 8, 'aw_go'),
		ft(s0(7), 'hero_two', {startAt: 7}),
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
		ft(s0(14), 'aw_head2'),
		mk(s0(15), 'order1', (d) => <Order dur={d} head="83 jets to build" half1={rel(w0(15, 'half'), s0(15))} half2={rel(s0(16), s0(15))} q={rel(w0(16, 'desk'), s0(15))} />, {tag: ''}),
		ft(s0(17), 'ds_two', {startAt: 2}),
		ft(s0(18), 'as_meet', {tag: ILLV}),
		mk(s0(19), 'cert', (d) => (
			<Desk dur={d}>
				<Ink at={0} x={230} y={170} text="UTTAM" size={150} color={C.ours} />
				<Ink at={8} x={230} y={350} text="for the Tejas Mk1A" size={80} hand />
				<Stamp at={rel(w0(19, 'fully'), s0(19))} text="NOT FULLY CERTIFIED" x={980} y={680} size={104} />
			</Desk>
		), {tag: ''}),
		ft(s0(21) - 24, 'aw_climb'),
		ft(s0(23), 'aw_cock'),
		ft(s0(24), 'hero_wait'),
		mk(s0(26), 'shield', (d) => <Shield dur={d} at={rel(w0(26, 'protect'), s0(26))} stampAt={rel(w0(26, 'weren'), s0(26))} />, {tag: ''}),
	],
	overlays: [
		o(w0(13, 'more') - 20, s0(14) - 6, low(w0(13, 'more') - 20, 'DUE: FEBRUARY 2024')),
		o(w0(14, 'one'), s0(15) - 6, low(w0(14, 'one') - 4, '0 HANDED OVER')),
		o(w0(24, 'missiles') - 40, s0(25), <><Label at={w0(24, 'missiles')} text="+ ITS MISSILES" x={190} y={740} size={60} /><Label at={w0(24, 'computers')} text="+ ITS COMPUTERS" x={190} y={840} size={60} /></>),
	],
};

const DS = 'DRDO’S SIDE, IN OUR WORDS';
const HS = 'HAL’S SIDE, IN OUR WORDS';
const answers: Part = {
	shots: [
		ft(s0(27), 'hero_desk'),
		ft(s0(28), 'ds_plate', {startAt: 0.4}),
		mk(s0(29), 'drdo1', (d) => <Note dur={d} who={DS} color={C.ours} lines={[{at: 4, text: 'Good enough to build.'}, {at: rel(w0(30, 'little'), s0(29)), text: 'Give us a little more time.'}, {at: rel(w0(30, 'proving'), s0(29)), text: 'We’ll prove it in your jet.'}]} photo="ds_plate" />, {tag: ''}),
		mk(s0(31), 'drdo2', (d) => <Note dur={d} who={DS} color={C.ours} lines={[{at: rel(w0(31, 'buy'), s0(31)), text: 'Shield: buy it outside.'}, {at: rel(w0(32, 'keep'), s0(31)), text: 'Radar: keep ours.'}]} photo="ds_plate" photoAt={2.4} />, {tag: ''}),
		ft(s0(33), 'nk_open2'),
		mk(s0(34), 'slips', (d) => <Slips dur={d} xs={[rel(w0(34, 'meetings'), s0(34)), rel(w0(34, 'every time'), s0(34)), rel(w0(34, 'slipped'), s0(34))]} />, {tag: ''}),
		ft(s0(35), 'aw_head2'),
		mk(s0(36), 'months', (d) => <Note dur={d} who={HS} color={C.theirs} lines={[{at: rel(w0(36, 'cost'), s0(36)), text: 'If we wait for ours:'}, {at: rel(w0(36, 'twelve'), s0(36)), text: '12 to 18 months more'}]} foot="HAL’s estimate for the Indian radar and shield together" photo="nk_line" />, {tag: ''}),
		ft(s0(37), 'nk_pilot'),
		mk(s0(38), 'squad', (d) => <Squadrons dur={d} gapAt={rel(w0(38, 'one in'), s0(38))} />, {tag: ''}),
		ft(s0(39), 'sn_a'),
		ft(s0(40), 'sn_b'),
		ft(s0(41), 'sn_c'),
		mk(s0(42), 'dead1', (d) => <Note dur={d} who="AS HAL TELLS IT" color={C.theirs} lines={[{at: rel(w0(42, 'headquarters'), s0(42)), text: 'A deadline from'}, {at: rel(w0(42, 'headquarters'), s0(42)) + 10, text: 'DRDO headquarters'}]} photo="sn_a" photoAt={1} />, {tag: ''}),
		mk(s0(43), 'dead2', (d) => (
			<Desk dur={d} tilt={0.9} z={[1.02, 1.1]}>
				<Ink at={4} x={960} y={190} align="center" text="Certified by" size={90} hand />
				<Ink at={rel(w0(43, 'end'), s0(43))} x={960} y={330} align="center" text="END OF 2024" size={190} />
				<Ink at={rel(w0(43, 'you may'), s0(43))} x={960} y={620} align="center" text="or go ahead without it" size={90} hand />
				<Stamp at={rel(w0(44, 'passed'), s0(43))} text="PASSED" x={1360} y={800} size={120} />
			</Desk>
		), {tag: ''}),
		ft(s0(45), 'hero_desk', {startAt: 4.5}),
		mk(s0(46), 'answer', (d) => (
			<Desk dur={d} tilt={-1.2} z={[1.02, 1.1]}>
				<Ink at={0} x={230} y={180} text="Our radar + a bought shield" size={92} hand />
				<Ink at={rel(w0(46, 'answer'), s0(46)) - 20} x={230} y={430} text="HAL’s answer:" size={84} color={C.theirs} />
				<Stroke d="M 830 520 L 1660 520" a={rel(w0(46, 'answer'), s0(46))} b={rel(w0(46, 'answer'), s0(46)) + 26} color={C.pencil} w={5} />
				<Ink at={rel(w0(46, 'find'), s0(46))} x={960} y={690} align="center" text="not found in public" size={92} hand color={C.red} />
			</Desk>
		), {tag: ''}),
		ft(s0(47), 'nk_line', {from: [1.15, -90, 20], to: [1.22, -120, 20]}),
		ft(s0(48), 'nk_taxi'),
		mk(s0(49), 'pick', (d) => <TwoLines dur={d} foot="Which one do you pick?" footAt={rel(w0(50, 'which'), s0(49))} a={-60} b={-60} />),
	],
	overlays: [
		o(w0(28, 'D'), s0(29) - 6, low(w0(28, 'D'), 'DRDO’S UTTAM', undefined, C.oursLit)),
		o(w0(39, 'D K'), s0(40) - 6, <Place at={w0(39, 'D K')} text="D K Sunil" sub="HAL CHAIRMAN, 2025" y={790} scrim />),
		o(w0(40, 'no aircraft') - 90, s0(41) - 6, <Words at={w0(40, 'no aircraft') - 90} text="No aircraft to hand over." sub="D K SUNIL’S POINT, IN OUR WORDS" y={790} />),
		o(w0(45, 'middle'), s0(46) - 6, <Label at={w0(45, 'our radar')} text="OUR RADAR + A BOUGHT SHIELD?" x={190} y={840} size={58} color={C.oursLit} />),
		o(w0(48, 'reported'), s0(49) - 6, low(w0(48, 'reported'), 'REPORTED: HAL HELPS MAKE IT', 'the Israeli radar, in partnership')),
	],
};

const waited: Part = {
	shots: [
		mk(s0(51) - 40, 'sign', (d) => <TwoLines dur={d} a={-60} b={-60} which={0} signAt={rel(w0(51, 'signed'), s0(51) - 40)} />),
		mk(s0(52), 'order2', (d) => <Order dur={d} head="83 jets, one radar" half1={-120} half2={-120} allAt={rel(w0(52, 'all'), s0(52))} />, {tag: ''}),
		ft(s0(54) - 6, 'aw_walk'),
		ft(s0(55), 'nk_salute'),
		mk(s0(56), 'train', (d) => <TrainBoard dur={d} lateAt={rel(w0(57, 'running'), s0(56))} />, {tag: ''}),
		ft(s0(58), 'kv_bay', {startAt: 0.5}),
		ft(s0(59), 'kv_nine', {startAt: 1}),
		ft(s0(61), 'hero_nose', {startAt: 5.2}),
		ft(s0(63), 'hero_desk', {startAt: 2}),
		ft(s0(65), 'aw_nose'),
		ft(s0(66), 'hero_beam', {startAt: 4.6}),
		mk(s0(67), 'phase', (d) => <Phase dur={d} tiltAt={rel(w0(67, 'after'), s0(67))} />),
		ft(w0(67, 'swings') - 26, 'hero_beam', {startAt: 9}),
		mk(s0(68), 'miss', (d) => <Phase dur={d} tiltAt={-70} missAt={rel(w0(68, 'missile'), s0(68))} />),
		ft(s0(69), 'as_rack', {tag: ILLV}),
		mk(s0(70), 'loop', (d) => <Loop dur={d} bg="aw_climb" ats={[rel(w0(70, 'fly'), s0(70)), rel(w0(70, 'test'), s0(70)), rel(w0(70, 'fault'), s0(70)), rel(w0(71, 'software'), s0(70))]} />, {tag: '', credit: 'VIDEO: AVIATION WALL · YOUTUBE'}),
		ft(s0(72), 'rk_a'),
		ft(s0(73), 'nk_taxi', {startAt: 0.4}),
		ft(w0(73, 'with some') - 6, 'aw_cock', {startAt: 0.6}),
		mk(s0(74), 'fixes', (d) => (
			<Desk dur={d} tilt={0.8} z={[1.02, 1.09]}>
				<Ink at={-30} x={230} y={180} text="Radar fixes still to come:" size={92} />
				{[0, 1, 2].map((i) => <Stroke key={i} d={`M 330 ${470 + i * 140} L 1560 ${470 + i * 140}`} a={i * 6} b={i * 6 + 24} color={C.pencil} w={5} />)}
				{[0, 1, 2].map((i) => <Ink key={`n${i}`} at={i * 6} x={235} y={400 + i * 140} text={`${i + 1}.`} size={72} />)}
				<Stamp at={rel(w0(75, 'officially'), s0(74))} text="NOT PUBLIC" x={1230} y={600} size={110} />
			</Desk>
		), {tag: ''}),
	],
	overlays: [
		o(s0(51), s0(52) - 14, <Label at={w0(51, 'Israeli')} text="HAL’S CHOICE, 2025" x={1130} y={900} size={48} color={C.theirsLit} />),
		o(w0(58, 'America'), s0(59) - 6, low(w0(58, 'America'), 'ENGINES: AMERICAN, AND LATE')),
		o(w0(60, 'nothing'), s0(61) - 6, low(w0(60, 'nothing'), 'NOTHING IN THEIR TAILS')),
		o(w0(62, 'Israeli'), s0(63) - 6, low(w0(62, 'Israeli'), 'PART OF THE DELAY: THE RADAR', undefined, C.theirsLit)),
		o(w0(66, 'never'), s0(67) - 6, low(w0(66, 'never'), 'THE PLATE NEVER MOVES')),
		o(w0(67, 'moment'), w0(67, 'swings') - 30, <Label at={w0(67, 'moment')} text="EACH ONE A MOMENT LATER" x={960} y={930} size={56} align="center" />),
		o(w0(67, 'swings'), s0(68) - 6, low(w0(67, 'swings'), 'THE BEAM DOES', undefined, C.oursLit)),
		o(w0(72, 'Ravi'), s0(73) - 6, <Place at={w0(72, 'Ravi')} text="Ravi K" sub="HAL CHAIRMAN, 2026" y={790} scrim />),
		o(s0(73) + 6, w0(73, 'with some') - 14, low(s0(73) + 6, 'DECEMBER 2026', 'reported ready, no official handover yet')),
	],
};

const wrong: Part = {
	shots: [
		ft(s0(76) - 60, 'hero_two', {startAt: 8}),
		ft(s0(77), 'bh_a'),
		ft(s0(78) - 10, 'bh_b'),
		ft(s0(79), 'hero_desk', {startAt: 5}),
		ft(w0(80, 'larger') - 50, 'nk_line'),
		ft(s0(81), 'bh_c'),
		ft(s0(83), 'aw_walk', {startAt: 0.6}),
		mk(s0(85), 'trials', (d) => (
			<Desk dur={d} tilt={-1.1} z={[1.02, 1.1]}>
				<Ink at={-20} x={230} y={170} text="UTTAM: TRIAL RESULTS" size={92} color={C.ours} />
				{[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 230, top: 360 + i * 105, width: [1380, 1190, 1420, 900][i], height: 62, background: '#15120f'}} />)}
				<Stamp at={rel(w0(85, 'public') - 30, s0(85))} text="NOT PUBLIC" x={1230} y={850} size={130} />
			</Desk>
		), {tag: ''}),
		ft(s0(86), 'nk_pilot'),
		ft(s0(87), 'hero_nose', {startAt: 7.4}),
		mk(s0(88), 'again', (d) => <TwoLines dur={d} a={-60} b={-60} foot="Would you still have signed?" footAt={rel(w0(88, 'would'), s0(88))} />),
		ft(s0(89) - 14, 'aw_head', {startAt: 1}),
		ft(w0(90, 'Defence') - 10, 'hero_wait', {startAt: 2}),
		ft(s0(91), 'as_room'),
		ft(w0(91, 'critical') - 40, 'as_gold'),
		ft(w0(91, 'biggest') - 8, 'as_oven'),
		ft(s0(92) - 14, 'as_mod'),
		ft(s0(94), 'nk_salute', {startAt: 0.5}),
		ft(w0(94, 'Air Chief') - 14, 'dx_a'),
		ft(s0(95), 'hero_wait', {startAt: 5}),
	],
	overlays: [
		o(w0(77, 'Bhadauria'), s0(78) - 14, <Place at={w0(77, 'Bhadauria')} text="R K S Bhadauria" sub="FORMER CHIEF, INDIAN AIR FORCE" y={790} scrim />),
		o(s0(78), s0(79) - 6, <Words at={s0(78)} text="“A bad decision.”" quote y={810} size={120} />),
		o(w0(79, 'more range'), s0(80) - 6, low(w0(79, 'more range'), 'HIS CLAIM: OURS SEES FARTHER', undefined, C.oursLit)),
		o(w0(80, 'larger'), s0(81) - 6, low(w0(80, 'larger'), 'HIS VIEW OF HAL’S INTEREST')),
		o(w0(82, 'complex') - 10, s0(83) - 6, <Words at={w0(82, 'complex') - 10} text="“A complex process.”" quote y={810} size={120} />),
		o(s0(90), w0(90, 'Defence') - 16, <Count a={s0(90)} b={w0(90, 'more')} from={0} to={97} x={190} y={740} size={150} sub="MORE JETS ON ORDER" />),
		o(w0(90, 'names'), s0(91) - 14, low(w0(90, 'names'), 'UTTAM, NAMED FOR THESE', undefined, C.oursLit)),
		o(w0(91, 'Hyderabad'), w0(91, 'critical') - 46, <Place at={w0(91, 'Hyderabad')} text="Hyderabad" sub="ASTRA MICROWAVE" y={790} scrim />),
		o(w0(91, 'biggest'), s0(92) - 20, <Count a={w0(91, 'biggest')} b={w0(91, 'ever')} from={0} to={2205} prefix="₹" unit="crore" x={190} y={730} size={140} sub="ABOUT · FOR UTTAM’S PARTS" />),
		o(w0(93, 'honest') - 6, w0(93, 'watch') - 4, low(w0(93, 'honest') - 6, 'NO HONEST DATE YET')),
		o(w0(94, 'first'), w0(94, 'Air Chief') - 20, <Label at={w0(94, 'first')} text="SIGN 1: A FULL SQUADRON" x={190} y={806} size={62} />),
		o(w0(94, 'Air Chief'), s0(95) - 6, <Label at={w0(94, 'end of')} text="BY THE END OF MARCH 2027" sub="Air Chief Marshal Ashutosh Dixit’s expectation" x={190} y={800} size={62} />),
		o(w0(95, 'first'), s0(96) - 40, <Label at={w0(95, 'first')} text="SIGN 2: UTTAM IN THE NOSE" x={190} y={806} size={62} color={C.oursLit} />),
	],
};

const ENG: LP = {name: 'Full engine', sub: 'for the Tejas', col: 0, at: -90, color: C.red};
const KAV: LP = {name: 'Kaveri engine', sub: 'its turn in a Tejas', col: 1, at: -90, color: C.ours};
const H0: [number, number, number] = [-90, -90, -90];
const list: Part = {
	shots: [
		mk(w0(96, 'list') - 20, 'led1', (d) => <Ledger dur={d} titleAt={rel(w0(96, 'parts') - 20, w0(96, 'list') - 20)} heads={[rel(s0(98), w0(96, 'list') - 20), rel(s0(99), w0(96, 'list') - 20), rel(s0(100), w0(96, 'list') - 20)]} parts={[]} />, {tag: ''}),
		ft(s0(101), 'kv_bay', {startAt: 4}),
		mk(s0(102) - 14, 'led2', (d) => <Ledger dur={d} heads={H0} parts={[{...ENG, at: rel(s0(102), s0(102) - 14)}]} ox="20% 45%" z={[1, 1.07]} />, {tag: ''}),
		ft(s0(103), 'kv_swap', {startAt: 2.5}),
		mk(s0(104) - 14, 'led3', (d) => <Ledger dur={d} heads={H0} parts={[ENG, {...KAV, at: rel(w0(104, 'made'), s0(104) - 14)}]} />, {tag: ''}),
		ft(s0(105) - 8, 'hero_nose', {startAt: 9}),
		mk(s0(106), 'led4', (d) => <Ledger dur={d} heads={H0} parts={[ENG, KAV, {name: 'Uttam radar', sub: 'built, flown, not fitted', from: 0, col: 1, at: rel(w0(106, 'under'), s0(106)), crossAt: rel(w0(107, 'cross'), s0(106)), moveAt: rel(s0(108), s0(106)) - 6, color: C.oursLit}]} />, {tag: ''}),
		ft(s0(109), 'aw_go', {startAt: 0.3}),
		ft(s0(110), 'aw_climb'),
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
