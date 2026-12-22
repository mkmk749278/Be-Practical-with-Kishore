import React from 'react';
import type {Part} from '../Film';
import {Label} from '../parts/kit';
import {Calendar, EngineGrid, GhatReal, Il76, JetGrid, Ladder, Lifetime, SignOff, SubscribePill, Thrust, WatchNext, Words} from '../parts/made';
import {Globe} from '../parts/globe';
import {Photo} from '../parts/kit';
import {C} from '../theme';
import {FILM_END, s0, s1, w0} from '../timing';
import {CALC, ft, ILL, lab, mk, rel, shot, TODAY} from './common';

// The whole film (vo.txt v2.1, 158 sentences). The spine is the ladder of five tests (plan.md, the bet): it opens the
// film (S13-14), returns at every step, and closes it (S153-151). Heroes are our Blender shots (OUR ILLUSTRATION);
// footage is PIB, DD India, DRDO and the Prime Minister's channel, each use <= 4.8 s of source, credited.

const L = (id: number, word: string, text: string, x: number, y: number, o: {to?: number; size?: number; color?: string; sub?: string} = {}) =>
	lab(w0(id, word), o.to ?? s1(id) + 40, `label ${text}`, <Label at={w0(id, word)} text={text} x={x} y={y} size={o.size ?? 56} color={o.color} sub={o.sub} />);

const stepCard = (id: number, cur: number, done: number, extra: Partial<React.ComponentProps<typeof Ladder>> = {}) =>
	mk(s0(id), `ladder ${cur}`, (dur) => <Ladder dur={dur} cur={cur} done={done} reveal={-100} {...extra} />, {tag: ''});

export const open: Part = {
	shots: [
		// S1: the thumbnail's subject: a Tejas, its engine half out on the cradle
		ft(0, 'hero_bay', {hard: true, from: [1.0, 0, 0], to: [1.06, 0, 0]}),
		ft(s0(3), 'pm_apron', {tag: TODAY}),
		shot(s0(4), 'gtre team', (dur) => <Photo src="pib_gtre_team.jpg" dur={dur} fit="contain" from={[1.0, 0, 0]} to={[1.12, 0, -16]} />, {tag: 'GTRE, BENGALURU · FEB 2026', credit: 'PHOTO: PIB'}),
		// S5 'might fly on it': our take-off, labelled (the PIB climb carries a DD watermark: dropped 12 DEC)
		ft(s0(5), 'hero_sky', {tag: 'OUR ILLUSTRATION · NOT YET FLOWN', startAt: 3}),
		// S6 'But hold on.': off the PIB climb before the jet leaves frame (its DD watermark fades in after)
		ft(s0(6), 'hero_crane', {startAt: 0}),
		// S6-S10: the paradox, as a measured gap
		mk(s0(7), 'thrust gap', (dur) => (
			<Thrust
				dur={dur}
				max={100}
				title="PUSH, IN KILONEWTONS"
				rows={[
					{label: 'WHAT THE TEJAS NEEDS', v: 83, v2: 85, color: C.steel, at: rel(w0(8, 'needs'), s0(7)), text: '83–85'},
					{label: 'THE KAVERI, AS REPORTED', v: 72, color: C.amber, at: rel(w0(7, 'seventy'), s0(7)), text: '72', inside: true},
				]}
				gap={{from: 72, to: 84, at: rel(s0(9), s0(7)), text: '≈ 1 IN 7, MISSING'}}
			/>
		), {tag: CALC}),
		ft(s0(11), 'hero_twin', {}),
		ft(w0(12, 'leave'), 'pm_lift', {tag: TODAY}),
		// S13-S14: the climb, all five steps, the bet laid out
		mk(s0(13), 'ladder reveal', (dur) => <Ladder dur={dur} cur={-1} reveal={6} note="FROM THE HANGAR FLOOR TO THE SKY" noteAt={rel(w0(14, 'hangar'), s0(13))} />, {tag: ''}),
	],
	overlays: [
		L(4, 'Kaveri', 'KAVERI', 190, 760, {size: 64, color: C.amber, sub: "INDIA'S OWN ENGINE", to: s0(5) - 10}),
		L(4, 'Bengaluru', 'BENGALURU', 190, 640, {size: 48, to: s0(5) - 10}),
		L(5, 'Air', 'THE AIR CHIEF: IT MIGHT FLY', 190, 820, {size: 48}),
	],
};

export const step1: Part = {
	shots: [
		stepCard(15, 0, -1),
		ft(s0(17), 'pib_rear', {tag: TODAY, from: [1.02, 0, 0], to: [1.12, 0, 10]}),
		mk(s0(18), 'globe', (dur) => (
			<Globe dur={dur} from={[-71.0, 42.5]} to={[77.59, 12.97]} fromLabel="GE · USA" toLabel="HAL · BENGALURU" turnAt={rel(w0(18, 'American'), s0(18)) + 10} turnLen={200} toAt={rel(s0(19), s0(18)) + 60} />
		), {tag: ''}),
		ft(s0(21), 'pm_side', {tag: TODAY}),
		ft(s0(22), 'hero_twin', {startAt: 0.5}),
		ft(s0(25), 'pm_name', {tag: TODAY, then: ['pm_apron', 'pm_taxi']}),
		ft(s0(29), 'hero_swap', {startAt: 0}),
		ft(s0(31), 'hero_orbit', {startAt: 0}),
		ft(s0(33), 'hero_swap', {startAt: 5.0}),
		// S35-S36 'drawn for this very jet': the engine going into its bay
		ft(s0(35), 'hero_track', {startAt: 0}),
		// S37-S43: the engine's whole life on one ruler
		mk(s0(37), 'lifetime', (dur) => (
			<Lifetime
				dur={dur}
				endAt={rel(w0(38, 'nearly'), s0(37))}
				age={{at: rel(w0(38, 'thirty'), s0(37)), at2: rel(w0(38, 'seventy'), s0(37))}}
				marks={[
					{year: 1989, text: 'KAVERI SANCTIONED · FOR THE TEJAS', at: rel(w0(37, 'sanctioned'), s0(37)), color: C.amber},
				]}
			/>
		), {tag: ''}),
		// S39-S40 'Your whole working life': the people who built the jet, then back to the ruler
		ft(s0(39), 'hal_crowd', {tag: 'HAL NASHIK'}),
		mk(s0(41), 'lifetime 2', (dur) => (
			<Lifetime
				dur={dur}
				endAt={10}
				marks={[
					{year: 1989, text: 'KAVERI SANCTIONED · FOR THE TEJAS', at: 0, color: C.amber},
					{year: 2008, text: 'CUT LOOSE FROM THE TEJAS', at: rel(w0(43, 'two'), s0(41)), color: C.fail},
				]}
			/>
		), {tag: ''}),
		ft(s0(44), 'pm_wing', {tag: TODAY}),
		ft(s0(45), 'hal_line', {}),
		ft(s0(46), 'pib_roll', {tag: TODAY}),
		ft(s0(47), 'swift_roll', {tag: "DRDO'S FLYING-WING DEMONSTRATOR"}),
	],
	overlays: [
		L(19, 'G-E', 'GE F404', 1180, 200, {size: 64, color: C.steel, sub: 'AMERICAN'}),
		L(21, 'eighty', '≈ 84 kN', 1180, 340, {size: 64}),
		L(22, 'four', '≈ 4 m LONG', 190, 760, {size: 56}),
		L(22, 'thousand', '1,000+ kg', 190, 860, {size: 56}),
		L(23, 'seventy', '70 kg OF AIR A SECOND', 190, 760, {size: 56}),
		L(24, 'own', 'ABOUT YOUR OWN WEIGHT', 190, 860, {size: 48, color: C.amber}),
		L(28, 'full', 'FULL AUTHORITY DIGITAL ENGINE CONTROL', 190, 820, {size: 48}),
		L(32, 'size', 'DIFFERENT SIZE', 1040, 220, {size: 52, color: C.amber}),
		L(32, 'weight', 'DIFFERENT WEIGHT', 1040, 320, {size: 52, color: C.amber}),
		L(32, 'mounting', 'DIFFERENT MOUNTING POINTS', 1040, 420, {size: 52, color: C.amber}),
		L(36, 'drawn', 'DRAWN FOR THIS VERY JET', 190, 820, {size: 52, color: C.amber, to: s0(37) - 10}),
		L(34, 'brain', 'A DIFFERENT HEART, A DIFFERENT BRAIN', 190, 820, {size: 48}),
	],
};

export const step2: Part = {
	shots: [
		stepCard(48, 1, 0),
		ft(s0(50), 'hero_run', {}),
		ft(s0(52), 'pm_blue', {tag: TODAY}),
		ft(s0(53), 'hal_fuse', {tag: 'TEJAS MK1A LINE, HAL NASHIK'}),
		ft(s0(54), 'hero_fan', {startAt: 0}),
		ft(s0(57), 'hero_orbit', {startAt: 4}),
		ft(s0(59), 'pm_crew', {then: ['pm_crew2', 'pm_name']}),
		ft(s0(61), 'hal_taxi', {}),
		shot(s0(62), 'quote', (dur) => <Words dur={dur} clip="hal_salute" at={rel(s0(63), s0(62))} size={84} text="“This will give us so much data that we’ll be able to go to the next stage.”" sub="AIR CHIEF MARSHAL ASHUTOSH DIXIT" />, {credit: 'VIDEO: DD INDIA'}),
		shot(s0(64), 'gtre kde', (dur) => <Photo src="pib_gtre_kde.jpg" dur={dur} fit="contain" from={[1.0, 0, 0]} to={[1.26, 90, 20]} />, {tag: 'KAVERI DERIVATIVE ENGINE · GTRE, FEB 2026', credit: 'PHOTO: PIB'}),
		ft(s0(66), 'hero_run', {startAt: 1.5}),
		mk(s0(67), 'data', (dur) => <Words dur={dur} clip="hero_run" startAt={5} at={rel(s0(69), s0(67))} size={220} text="Data." />),
	],
	overlays: [
		L(54, 'air', 'THE AIR?', 190, 700, {size: 60, to: s1(56) + 40}),
		L(55, 'heat', 'THE HEAT?', 190, 800, {size: 60, to: s1(56) + 40}),
		L(56, 'pipes', 'PIPES, WIRES, COMPUTERS?', 190, 900, {size: 60}),
		L(58, 'test', 'A TEST STAND: THE CLASSROOM', 190, 820, {size: 52}),
		L(59, 'fighter', 'INSIDE A FIGHTER: FIRST DAY AT WORK', 190, 820, {size: 52}),
	],
};

export const flown: Part = {
	shots: [
		ft(s0(70), 'pm_side', {tag: TODAY, then: ['pm_wing']}),
		ft(s0(73), 'pm_cloud', {tag: TODAY, startAt: 1.5}),
		mk(s0(76), 'il76', (dur) => <Il76 dur={dur} litAt={rel(w0(76, 'Kaveri'), s0(76))} altAt={rel(w0(77, 'six'), s0(76))} />),
		mk(w0(78, 'without'), 'dry thrust', (dur) => (
			<Thrust
				dur={dur}
				max={60}
				title="WITHOUT THE AFTERBURNER · HIGH ALTITUDE TRIALS, 2026 REPORTS"
				rows={[
					{label: 'EXPECTED', v: 46, color: C.steel, at: 10, text: '46 kN'},
					{label: 'REPORTED', v: 48.5, color: C.amber, at: rel(w0(78, 'beaten'), w0(78, 'without')), text: '48.5 kN'},
				]}
			/>
		), {tag: ''}),
		ft(s0(81), 'swift_roll', {tag: "DRDO'S FLYING-WING DEMONSTRATOR"}),
		ft(s0(82), 'swift_lift', {tag: "DRDO'S FLYING-WING DEMONSTRATOR"}),
		ft(s0(83), 'pib_rear', {tag: TODAY}),
		ft(s0(84), 'hal_taxi', {}),
	],
	overlays: [
		L(81, 'Ghaa-tuk', 'GHATAK · ≈ 49 kN · NO PILOT', 190, 820, {size: 52, color: C.amber}),
	],
};

export const taxi: Part = {
	shots: [
		stepCard(85, 2, 1),
		ft(s0(88), 'hero_taxi', {}),
		ft(s0(89), 'pm_crew', {tag: TODAY}),
		ft(s0(90), 'hero_taxi', {startAt: 2.5}),
		ft(s0(91), 'hero_taxi', {startAt: 4.5}),
		ft(s0(94), 'pm_taxi', {tag: TODAY}),
		stepCard(95, 2, 1, {note: 'THE TARGET: ONE AND A HALF YEARS', noteAt: 30}),
		mk(s0(98), 'forty years', (dur) => (
			<Lifetime dur={dur} end={2028} endAt={10} marks={[{year: 1989, text: 'SANCTIONED', at: 0, color: C.amber}, {year: 2028, text: 'CLIMB ENDS · NEARLY 40 YEARS', at: rel(w0(98, 'forty'), s0(98)), color: C.amber}]} />
		), {tag: ''}),
		// S102-S103: the callback to film 1 (The Blade That Should Melt), owner's ask 12 DEC
		ft(s0(102), 'hero_crane', {startAt: 3.5}),
		ft(s0(103), 'hero_fan', {startAt: 1}),
		stepCard(104, 3, 2),
		ft(s0(106), 'hero_fast', {}),
		ft(s0(108), 'pib_roll', {tag: TODAY}),
	],
	overlays: [
		L(102, 'first', 'OUR FIRST FILM: 30 TEJAS JETS ARE READY. WHY CAN\'T THEY FLY?', 150, 820, {size: 46}),
	],
};

export const sky: Part = {
	shots: [
		stepCard(109, 4, 3),
		ft(s0(111), 'hero_sky', {tag: 'OUR ILLUSTRATION · NOT YET FLOWN'}),
		mk(s0(114), 'bar', (dur) => <Ladder dur={dur} cur={4} done={3} />, {tag: ''}),
		ft(s0(115), 'pm_wing', {tag: TODAY, startAt: 0.8}),
		mk(s0(117), 'bar 2', (dur) => <Ladder dur={dur} cur={4} done={3} beyond={rel(w0(117, 'certification'), s0(117))} />, {tag: ''}),
		mk(s0(118), 'ghat', (dur) => <GhatReal dur={dur} goneAt={rel(w0(118, 'seven'), s0(118))} />, {tag: 'ILLUSTRATIVE FOOTAGE · ' + CALC}),
		ft(s0(121), 'pm_lift', {tag: TODAY}),
		ft(s0(123), 'hal_line', {}),
		mk(s0(124), 'engines', (dur) => (
			<EngineGrid
				dur={dur}
				inAt={6}
				head="99 ENGINES ORDERED FROM GE · 2021"
				got={0}
				gotAt={99999}
			/>
		), {tag: ''}),
		// S125-S127: a Tejas flying on the American engine, then the line that waits: a fuselage, the people
		ft(s0(125), 'pm_blue', {tag: TODAY}),
		ft(s0(126), 'hal_fuse', {tag: 'TEJAS MK1A LINE, HAL NASHIK'}),
		ft(s0(127), 'hal_crowd', {tag: 'HAL NASHIK'}),
		mk(s0(128), 'engines 2', (dur) => (
			<EngineGrid
				dur={dur}
				inAt={6}
				head="99 ENGINES ORDERED FROM GE · 2021"
				got={16}
				gotAt={rel(w0(128, 'sixteen'), s0(128))}
				soon={4}
				soonAt={rel(w0(128, 'four'), s0(128))}
				bad={12}
				badAt={rel(w0(129, 'technical'), s0(128))}
			/>
		), {tag: ''}),
		mk(s0(131), 'jets', (dur) => <JetGrid dur={dur} inAt={6} zeroAt={rel(s0(133), s0(131))} />, {tag: ''}),
		ft(s0(134), 'hero_nine', {}),
		// S137: 'we stood behind jets like these': the empty bay, close
		ft(s0(137), 'hero_bay', {startAt: 6.5}),
		ft(s0(138), 'hero_nine', {startAt: 5}),
	],
	overlays: [
		L(112, 'Perhaps', '“PERHAPS”', 190, 760, {size: 72, color: C.amber, to: s0(114) - 10}),
		L(113, 'flight', 'IF EVERY FLIGHT SAFETY REQUIREMENT IS MET', 190, 880, {size: 44}),
		L(126, 'March', 'FIRST ENGINE: MARCH 2025 · ABOUT 2 YEARS LATE', 190, 960, {size: 44, to: s1(126)}),
		L(127, 'promised', 'PROMISED: 20 ENGINES, JUNE–DECEMBER', 190, 960, {size: 44, to: s1(127)}),
		L(130, 'penalties', 'PENALTIES ON GE', 190, 960, {size: 48, color: C.fail}),
		L(134, 'nine', 'FEBRUARY: 9 FINISHED JETS, WAITING', 190, 820, {size: 52}),
	],
};

export const end: Part = {
	shots: [
		ft(s0(140), 'pm_lift', {tag: TODAY}),
		ft(s0(144), 'hero_track', {startAt: 4}),
		// S147 'never the test': the ceremony is not the test; S148 the people who will live with it, then the engine inside its own fighter
		ft(s0(147), 'hal_salute', {startAt: 0.8}),
		ft(s0(148), 'pm_crew2', {}),
		ft(w0(148, 'inside'), 'hero_fast', {startAt: 0.5}),
		mk(s0(152), 'saying', (dur) => <Words dur={dur} clip="px_tea" startAt={5} size={88} text="An engine you own, even a weaker one, teaches you more than a stronger one you rent." />, {tag: 'ILLUSTRATIVE FOOTAGE'}),
		mk(s0(153), 'next engine', (dur) => <Ladder dur={dur} cur={4} done={3} mark={{i: 4, text: 'THE NEXT ENGINE STARTS HERE', at: rel(w0(154, 'five'), s0(153))}} />, {tag: ''}),
		mk(s0(155), 'calendar', (dur) => <Calendar dur={dur} />, {tag: ''}),
		ft(s0(156), 'pm_cloud', {tag: TODAY, startAt: 0.2}),
		shot(s0(157), 'sign-off', (dur) => <SignOff dur={dur} />, {credit: 'VIDEO: NARENDRA MODI · YOUTUBE'}),
		shot(FILM_END, 'watch next', (dur) => <WatchNext dur={dur} />, {tag: ILL}),
	],
	overlays: [
		L(149, 'leak', 'EVERY LEAK', 190, 700, {size: 60, to: s1(151) + 30}),
		L(150, 'hot', 'EVERY HOT SPOT', 190, 800, {size: 60, to: s1(151) + 30}),
		L(151, 'lesson', 'EVERY LESSON', 190, 900, {size: 60, color: C.amber}),
		lab(s0(156), s1(156) + 30, 'subscribe', <SubscribePill at={s0(156)} press={w0(156, 'Subscribe') + 20} />),
	],
};

export const PARTS: Part[] = [open, step1, step2, flown, taxi, sky, end];
