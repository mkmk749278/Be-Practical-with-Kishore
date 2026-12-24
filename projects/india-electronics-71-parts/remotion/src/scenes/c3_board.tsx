import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {Part} from '../Film';
import {Board, CoinTower, Drawers, Mat, MatNumber, MidFrame, OnMat, Pencil, Sprite, Tag, Tray} from '../parts/bench';
import {ez, Label, Place, tw} from '../parts/kit';
import {C, F} from '../theme';
import {s0, s1, w0} from '../timing';
import {CALC, ft, hero, ILL, lab, mk, rel, shot} from './common';
import {BoardMacro} from '../parts/plates';

// S39-S71: the second layer, the stuffed (joined) board. Indian hands join it; the bare board and the parts come in.

/** S39: the frame lifts away and the board lies there, big */
const LiftFrame: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const off = tw(f, rel(w0(39, 'lift'), at), rel(w0(39, 'away'), at) + 30, 0, 1, ez.cam);
	const z = tw(f, rel(w0(39, 'motherboard'), at) - 20, rel(w0(39, 'motherboard'), at) + 60, 1, 1.9, ez.cam);
	return (
		<Mat zoom={[1, 1.03]} dur={200}>
			<div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 42%'}}>
				<OnMat x={960} y={430} w={300} h={240} scale={0.95}>
					<Board />
				</OnMat>
				<OnMat x={960 - off * 700} y={540} w={380} h={780} lift={Math.sin(off * Math.PI) * 0.8} op={1 - off * 0.6} scale={0.95}>
					<MidFrame />
				</OnMat>
			</div>
		</Mat>
	);
};

/** S45 end, S53-S56: the board on the mat; parts can lock in (glow), be stripped (bare), or lift off in steel */
const BoardShot: React.FC<{at: number; dur: number; strip?: number; lift?: number; glow?: number; tone?: 'amber' | 'steel' | 'none'; z?: [number, number]}> = ({strip, lift, glow, tone = 'none', z = [2.4, 2.6], dur}) => {
	const f = useCurrentFrame();
	const st = strip !== undefined ? tw(f, strip, strip + 40, 1, 0, ez.cam) : 1;
	const lf = lift !== undefined ? tw(f, lift, lift + 40, 0, 1, ez.cam) : 0;
	const gl = glow !== undefined ? tw(f, glow, glow + 30, 0, 1, ez.arrive) * tw(f, glow + 50, glow + 90, 1, 0.3) : 0;
	return (
		<Mat zoom={z} dur={dur}>
			<OnMat x={960} y={540} w={300} h={240}>
				<Board parts={st} tone={tone} glowCaps={gl} />
			</OnMat>
			{lf > 0 ? (
				<OnMat x={960 + 40 * lf} y={540 - 60 * lf} w={300} h={240} lift={lf} op={lf}>
					<Board parts={1} bare={0} tone="steel" seed="mb" />
				</OnMat>
			) : null}
		</Mat>
	);
};

/** S45: the board rides through the reflow oven: it slides under a band of heat; the solder catches the glow (r01 2:17
 *  had factory footage with no oven in it) */
const Oven: React.FC<{at: number; dur: number}> = ({at, dur}) => {
	const f = useCurrentFrame();
	const x = tw(f, 0, dur, 800, 1120, ez.lin); // slow, under the heat band, never out of frame (r02 review: it raced off the edge)
	const heat = tw(f, rel(w0(45, 'oven'), at) - 20, rel(w0(45, 'oven'), at) + 20, 0, 1, ez.arrive);
	const flow = tw(f, rel(w0(45, 'solder'), at), rel(w0(45, 'flows'), at) + 30, 0, 1, ez.cam);
	const flicker = tw(f, 0, dur, 0.9, 1, ez.lin); // the heaters warm up, one way (no flicker: handoff 11 DEC)
	return (
		<Mat zoom={[1.9, 2.05]} dur={dur} lamp={[960, 540]}>
			<OnMat x={x} y={540} w={300} h={240}>
				<Board glowCaps={0.6 * flow} />
			</OnMat>
			<AbsoluteFill
				style={{
					background: `radial-gradient(ellipse 360px 900px at 960px 540px, rgba(255,120,40,${0.55 * heat * flicker}), rgba(255,90,30,${0.18 * heat}) 45%, transparent 75%)`,
					mixBlendMode: 'screen',
				}}
			/>
		</Mat>
	);
};

/** S48-S49: phone boards sold to China, one year to the next (E09; 40x is OUR CALCULATION, E38) */
const Forty: React.FC<{at: number}> = ({at}) => (
	<Mat zoom={[1.0, 1.05]} dur={600}>
		<CoinTower x={620} base={930} n={1} a={rel(w0(48, 'march'), at)} b={rel(w0(48, 'march'), at) + 4} label="2024–25" w={80} step={16} />
		<CoinTower x={1240} base={930} n={42} a={rel(w0(48, 'billion'), at) - 30} b={rel(w0(48, 'billion'), at) + 50} label="2025–26" w={80} step={16} />
	</Mat>
);

/** S61-S63: the organiser: one drawer per kind of electrical good; lit = China sends most of our imports */
const DrawerShot: React.FC<{at: number; dur: number}> = ({at, dur}) => {
	const f = useCurrentFrame();
	const lit = f < rel(s0(63), at) ? 44 : 71;
	return (
		<Mat zoom={[1.0, 1.16]} dur={dur}>
			<Drawers x={300} y={170} cols={16} n={96} lit={lit} litAt={f < rel(s0(63), at) ? rel(w0(62, 'forty'), at) - 30 : rel(w0(63, 'seventy'), at) - 50} dur={50} cw={74} ch={46} />
		</Mat>
	);
};

/** S64: buy the bare board, buy the parts, join them, sell the board on */
const Flow: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const t = (w: string, n = 0) => rel(w0(64, w, n), at);
	// the bare board is already sliding in on the first frame (r01 3:13: an empty mat until "bare")
	const bIn = tw(f, 0, t('bare') + 24, 0, 1, ez.cam);
	const pIn = tw(f, t('parts') - 14, t('parts') + 30, 0, 1, ez.cam);
	const join = tw(f, t('joins') - 6, t('beautifully') + 20, 0, 1, ez.cam);
	const out = tw(f, t('sells'), t('onward') + 20, 0, 1, ez.cam);
	const px = 2300 - 1000 * pIn - 420 * join;
	const py = 450 + 110 * join;
	return (
		<Mat zoom={[1.0, 1.03]} dur={400}>
			<OnMat x={240 + 640 * bIn + 800 * out} y={560} w={300} h={240} scale={2.2}>
				<Board parts={join} tone={join > 0.5 ? 'amber' : 'steel'} />
			</OnMat>
			{join < 1 ? (
				<>
					<OnMat x={px} y={py} w={300} h={260} scale={1.5 * (1 - 0.4 * join)} op={1 - join} lift={0.6 * (1 - join)}>
						<Sprite n="caps" w={300} h={260} />
					</OnMat>
					<OnMat x={px + 260} y={py + 40} w={250} h={200} scale={1.2 * (1 - 0.4 * join)} rot={8} op={1 - join} lift={0.6 * (1 - join)}>
						<Sprite n="tantalum" w={250} h={200} />
					</OnMat>
					<OnMat x={px + 120} y={py + 190} w={500} h={200} scale={0.95 * (1 - 0.4 * join)} rot={-5} op={1 - join} lift={0.6 * (1 - join)}>
						<Sprite n="electro" w={500} h={200} />
					</OnMat>
				</>
			) : null}
		</Mat>
	);
};

/** S65-S67: the title, on paper, on the mat */
const TitlePaper: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	// owner, 19 DEC: the new title keeps the part hidden; "That's the motherboard in the title" names it, so "This Part"
	// lights on "motherboard"
	const u1 = rel(w0(65, 'motherboard'), at);
	return (
		<Mat zoom={[1.0, 1.07]} dur={420}>
			<OnMat x={960} y={500} w={1500} h={300} rot={-2}>
				<div style={{width: 1500, height: 300, background: C.paper, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 70px', boxSizing: 'border-box'}}>
					<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 78, color: '#262626', lineHeight: 1.15}}>India Makes 99% of Its Phones.</div>
					<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 78, color: '#262626', lineHeight: 1.15}}>
						Not <span style={{color: f > u1 ? '#a35a12' : '#262626'}}>This Part</span>.
					</div>
				</div>
			</OnMat>
		</Mat>
	);
};

/** S68, S71: the joined board goes in slot two: half ours */
const TrayHalf: React.FC<{at: number; landed: number; mark: number}> = ({landed, mark}) => (
	<Mat zoom={[1.0, 1.04]} dur={300}>
		<Tray x={182} y={380} marks={[['tick', -100], ['half', mark]]} held={[-100, landed, -1, -1, -1]} hilite={1} />
	</Mat>
);

export const c3: Part = {
	shots: [
		mk(s0(39), 'lift frame', () => <LiftFrame at={s0(39)} />, {tag: ''}),
		shot(s0(40), 'plates board', (d, lead) => <BoardMacro seqStart={s0(40) - lead} dur={d} />, {tag: ILL}),
		ft(s0(42), 'sy_mach', {}),
		ft(w0(43, 'machine'), 'sy_head', {}),
		ft(w0(44, 'reel'), 'sy_reel', {}),
		ft(w0(44, 'drops'), 'sy_parts', {}),
		mk(s0(45), 'oven', (dur) => <Oven at={s0(45)} dur={dur} />),
		mk(w0(45, 'every'), 'lock', (dur) => <BoardShot at={w0(45, 'every')} dur={dur} glow={12} tone="none" z={[2.5, 2.7]} />, {tag: ''}),
		ft(s0(46), 'sy_women', {}),
		ft(s0(47), 'sy_line', {}),
		mk(w0(48, 'march'), 'forty', () => <Forty at={w0(48, 'march')} />, {tag: CALC}),
		ft(s0(50), 'sy_glove', {}),
		ft(w0(50, 'machines'), 'sy_feeder', {}),
		ft(s0(51), 'sy_line2', {}),
		mk(s0(53), 'hold on', (dur) => <BoardShot at={s0(53)} dur={dur} z={[2.3, 2.8]} strip={rel(w0(55, 'bare'), s0(53))} lift={rel(s0(56), s0(53))} />, {tag: ''}),
		mk(s0(61), 'drawers', (dur) => <DrawerShot at={s0(61)} dur={dur} />, {tag: ''}),
		mk(s0(64), 'flow', () => <Flow at={s0(64)} />),
		mk(s0(65), 'title', () => <TitlePaper at={s0(65)} />, {tag: ''}),
		mk(s0(68), 'tray half', () => <TrayHalf at={s0(68)} landed={12} mark={rel(w0(68, 'half'), s0(68))} />, {tag: ''}),
		ft(s0(69), 'sy_women', {startAt: 1.2, from: [1.15, 0, 0], to: [1.22, 10, 0]}),
		mk(s0(70), 'pieces', (dur) => <BoardShot at={s0(70)} dur={dur} z={[2.4, 2.6]} tone="steel" />, {tag: ''}),
		mk(s0(71), 'tray half 2', () => <TrayHalf at={s0(71)} landed={-100} mark={-100} />, {tag: ''}),
	],
	overlays: [
		lab(s0(40), s1(40) + 10, 'palm', <Tag at={w0(40, 'palm')} x={1520} y={820} text="SMALLER THAN YOUR PALM" size={46} />),
		lab(w0(41, 'grain'), s1(41) + 10, 'rice', <Tag at={w0(41, 'grain')} x={1440} y={820} text="EACH SMALLER THAN A GRAIN OF RICE" size={44} />),
		lab(w0(43, 'pick'), s1(43) + 20, 'pick and place', <Label at={w0(43, 'pick')} text="PICK AND PLACE" x={190} y={860} size={56} />),
		lab(s0(46), s1(47) + 10, 'news', <Label at={w0(46, 'china')} text="INDIA SELLS PHONE BOARDS TO CHINA" x={190} y={860} size={48} />),
		lab(w0(48, 'march'), s1(49) + 10, 'dollars', <>
			<Tag at={w0(48, 'march')} x={620} y={300} text="$35.8 MILLION" size={52} color={C.amber} />
			<Tag at={w0(48, 'billion')} x={1240} y={150} text="$1.50 BILLION" size={60} color={C.amber} />
			<MatNumber at={w0(49, 'forty')} x={960} y={360} text="40×" sub="IN ONE YEAR" size={300} bold color={C.amber} />
		</>),
		lab(s0(51), s1(52) + 20, 'skill', <Place at={w0(52, 'skill')} text="That's real skill." x={190} y={820} warm scrim />),
		lab(w0(55, 'bare'), s1(56) + 10, 'where from', <Tag at={w0(55, 'bare')} x={500} y={860} text="THE BARE BOARD?" size={50} color={C.steel} />),
		lab(s0(56), s1(56) + 10, 'parts?', <Tag at={s0(56)} x={1440} y={200} text="THE PARTS?" size={50} color={C.steel} />),
		lab(s0(57), s1(60) + 10, 'abroad', <>
			<Tag at={s0(57)} x={960} y={860} text="MOSTLY FROM ABROAD" size={56} color={C.steel} />
			<Tag at={w0(60, 'china')} x={1460} y={160} text="CHINA, AGAIN AND AGAIN" size={46} color={C.steel} rot={3} />
		</>),
		lab(s0(62), s1(63) + 20, 'kinds', <>
			<MatNumber at={w0(62, 'forty')} x={960} y={830} text="44 kinds · 2018–19" size={120} bold color={C.ink} />
		</>),
		lab(s0(63), Math.min(s1(63) + 30, s0(64)), 'kinds71', <MatNumber at={w0(63, 'seventy')} x={960} y={930} text="71 kinds · 2025–26" size={120} bold color="#9ec9ea" />),
		lab(s0(62), Math.min(s1(63) + 30, s0(64)), 'drawer key', <Tag at={w0(62, 'electrical')} x={960} y={70} text="EACH DRAWER: ONE KIND OF ELECTRICAL GOOD" sub="LIT: CHINA SENDS MOST OF OUR IMPORTS" size={40} color="#4f8fc0" />),
		lab(s0(64), s1(64) + 10, 'flow tags', <>
			<Tag at={w0(64, 'bare')} x={500} y={140} text="BUY THE BARE BOARD" size={44} color={C.steel} />
			<Tag at={w0(64, 'parts')} x={1420} y={140} text="BUY THE PARTS" size={44} color={C.steel} />
			<Tag at={w0(64, 'joins')} x={960} y={900} text="JOIN THEM HERE" size={48} color={C.amber} />
			<Tag at={w0(64, 'sells')} x={1500} y={850} text="SELL IT ON" size={44} color={C.amber} />
		</>),
		lab(w0(66, 'joined'), s1(67) + 10, 'joined', <>
			<Tag at={w0(66, 'joined')} x={560} y={800} text="JOINED HERE" size={50} color={C.amber} />
			<Tag at={w0(67, 'elsewhere')} x={1360} y={800} text="BARE BOARD & MOST PARTS: ELSEWHERE" size={40} color={C.steel} />
		</>),
		lab(s0(69), s1(69) + 10, 'hands', <Label at={s0(69)} text="THE HANDS: INDIAN" x={190} y={860} size={52} />),
		lab(s0(70), s1(70) + 10, 'pieces', <Tag at={s0(70)} x={960} y={860} text="THE PIECES: MOSTLY NOT" size={52} color={C.steel} />),
		lab(s0(71), s1(71) + 20, 'both half', <Place at={w0(71, 'both')} text="Both sides, half right." x={190} y={150} warm />),
	],
};
