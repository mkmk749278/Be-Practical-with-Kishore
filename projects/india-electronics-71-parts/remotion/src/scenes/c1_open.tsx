import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {Part} from '../Film';
import {CoinGrid, CoinTower, MatNumber, Mat, MidFrame, Battery, Board, OnMat, PhoneBack, Pencil, Tag, Tray} from '../parts/bench';
import {Count, ez, Label, Place, tw} from '../parts/kit';
import {LL, MapScene} from '../parts/map';
import {camFit} from '../../../../../lib/remotion/map';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {ft, lab, mk, rel} from './common';

// S1-S20: the cold open. The first frame is the thumbnail's subject (hands, an opened phone, its board); sentence 1
// is the promise ("made in India"); the paradox (99% vs 22%) by 0:53; the loop (where does Made in India stop?).

/** S2: one phone face down on the mat, its Made in India sticker */
const StickerShot: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const st = tw(f, rel(w0(2, 'figure'), at), rel(w0(2, 'figure'), at) + 20, 0, 1, ez.arrive);
	return (
		<Mat zoom={[1.05, 1.18]} dur={260} ox="52% 70%">
			<OnMat x={960} y={560} w={380} h={780} rot={-8}>
				<PhoneBack sticker={st} />
			</OnMat>
		</Mat>
	);
};

/** S8: the two answers side by side, the phone between them */
const WhoRight: React.FC = () => (
	<Mat zoom={[1.0, 1.04]} dur={160}>
		<OnMat x={960} y={560} w={380} h={780} rot={3} scale={0.8}>
			<PhoneBack sticker={1} />
		</OnMat>
	</Mat>
);

/** S13-S14: a hundred one-rupee coins; twenty two of them turn brass */
const HundredRupees: React.FC<{at: number}> = ({at}) => (
	<Mat zoom={[1.0, 1.06]} dur={800}>
		<CoinGrid x={326} y={300} n={100} cols={20} r={28} gap={10.6} lit={22} litAt={rel(w0(14, 'twenty'), at) - 30} inAt={rel(s0(13), at)} />
	</Mat>
);

/** S15-S18: both numbers on the mat, and the gap: the board, glowing, between them */
const BothTrue: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const bd = tw(f, rel(w0(18, 'motherboard'), at) - 10, rel(w0(18, 'motherboard'), at) + 20, 0, 1, ez.arrive);
	return (
		<Mat zoom={[1.02, 1.1]} dur={560}>
			<OnMat x={960} y={600} w={300} h={240} scale={1.5} op={bd} lift={1 - bd}>
				<Board tone="amber" />
			</OnMat>
		</Mat>
	);
};

/** S20: the phone laid out in its layers, and the empty five-slot tray where the verdicts will go */
const LaidOut: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const k = (w: string, n = 0) => tw(f, rel(w0(20, w, n), at), rel(w0(20, w, n), at) + 30, 0, 1, ez.cam);
	const a = k('apart');
	const b = k('layer', 0);
	return (
		<Mat zoom={[1.0, 1.04]} dur={420}>
			<OnMat x={960 - 520 * a} y={420} w={380} h={780} scale={0.5}>
				<PhoneBack />
			</OnMat>
			<OnMat x={960 - 170 * a} y={420} w={380} h={780} scale={0.5} op={a}>
				<MidFrame />
			</OnMat>
			<OnMat x={960 + 170 * a} y={420} w={296} h={412} scale={0.6} op={a}>
				<Battery />
			</OnMat>
			<OnMat x={960 + 520 * a} y={420} w={300} h={240} scale={0.9} op={a}>
				<Board />
			</OnMat>
			<div style={{opacity: b}}>
				<Tray x={182} y={760} scale={1.0} marks={[]} held={[-1, -1, -1, -1, -1]} />
			</div>
		</Mat>
	);
};

const mapKeys = (at: number) => [
	{...camFit([LL.bengaluru, LL.noida], 300), f: 0},
	{...camFit([LL.bengaluru, LL.noida], 230), f: s1(12) - at},
];

export const c1: Part = {
	shots: [
		ft(0, 'open_a', {hard: true, from: [1.08, 0, 0], to: [1.16, -30, 10]}),
		mk(s0(2), 'sticker', () => <StickerShot at={s0(2)} />),
		ft(s0(3), 'hands_phone', {grade: 'warm', from: [1.02, 0, 0], to: [1.1, 20, 0]}),
		ft(s0(5), 'open_b', {from: [1.12, 0, 0], to: [1.2, 20, -10]}),
		mk(s0(8), 'who right', () => <WhoRight />),
		mk(s0(9), 'brands map', () => <MapScene keys={mapKeys(s0(9))} pins={[
			{ll: LL.bengaluru, at: w0(10, 'bengaluru') - s0(9) + 12, label: 'Bengaluru', sub: 'APPLE · IPHONES SINCE 2017', side: 'right', color: C.brass},
			{ll: LL.noida, at: w0(11, 'noida') - s0(9) + 12, label: 'Noida', sub: 'SAMSUNG · OPENED 2018', side: 'right', color: C.brass},
		]} />, {tag: ''}),
		mk(s0(13), 'hundred rupees', () => <HundredRupees at={s0(13)} />, {tag: ''}),
		mk(s0(15), 'both true', () => <BothTrue at={s0(15)} />),
		ft(s0(19), 'hands_phone', {grade: 'warm', startAt: 6, from: [1.1, 0, 0], to: [1.02, 0, 0]}),
		mk(s0(20), 'laid out', () => <LaidOut at={s0(20)} />),
	],
	overlays: [
		lab(w0(1, 'ninety'), s1(1) + 20, '99 of 100', <MatNumber at={w0(1, 'ninety')} x={1500} y={600} text="99 in 100" sub="PHONES USED IN INDIA" size={130} />),
		lab(w0(2, 'figure'), s1(2) + 10, 'factsheet', <Tag at={w0(2, 'august')} x={1460} y={820} text="GOVERNMENT FACTSHEET" sub="AUGUST 2026 · 99.2%" size={46} />),
		lab(s0(5), s1(5) + 6, 'only assembly', <Tag at={w0(5, 'assembly')} x={1400} y={760} text="“IT'S ONLY ASSEMBLY.”" color={C.steel} size={56} />),
		lab(s0(6), s1(6) + 6, 'screwdriver', <Tag at={w0(6, 'screwdriver')} x={1400} y={760} text="“SCREWDRIVER WORK.”" color={C.steel} size={56} />),
		lab(s0(7), s1(7) + 10, 'from china', <Tag at={w0(7, 'china')} x={1340} y={760} text="“THE REAL PHONE COMES FROM CHINA.”" color={C.steel} size={50} />),
		lab(s0(8), s1(8) + 20, 'sides', <>
			<Tag at={s0(8)} x={470} y={480} text="99% MADE HERE" color={C.brass} size={52} rot={-3} />
			<Tag at={s0(8) + 10} x={1450} y={480} text="ONLY ASSEMBLY" color={C.steel} size={52} rot={2} />
		</>),
		lab(s0(12), s1(12) + 20, 'xiaomi', <Label at={w0(12, 'xiaomi')} text="XIAOMI: “ALMOST ALL MADE IN INDIA”" x={190} y={880} size={46} />),
		lab(w0(13, 'secretary'), s1(13) + 10, 'secretary', <Tag at={w0(13, 'secretary')} x={960} y={150} text="ELECTRONICS SECRETARY, MARCH 2026" sub="VALUE ADDED IN INDIA: ABOUT 22–23%" size={46} />),
		lab(w0(14, 'twenty'), s1(14) + 20, '22 of 100', <MatNumber at={w0(14, 'twenty')} x={960} y={790} text="₹22 of every ₹100" size={96} color={C.brass} />),
		lab(s0(15), s1(18) + 20, 'two numbers', <>
			<Tag at={s0(15)} x={480} y={300} text="99% MADE HERE" color={C.brass} size={58} rot={-3} />
			<Tag at={s0(16)} x={1440} y={300} text="UNDER ¼ OF THE VALUE" color={C.steel} size={58} rot={2} />
			<Pencil d="M300 400 Q 960 470 1640 400" at={w0(17, 'true')} dur={20} color={C.paper} len={1400} />
		</>),
		lab(s0(20), s1(20) + 20, 'stops', <Tag at={w0(20, 'stops')} x={1500} y={690} text="WHERE DOES MADE IN INDIA STOP?" size={40} rot={-1} />),
	],
};

/** S21-S38: the first layer, the case */
const BackOff: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const off = tw(f, rel(w0(22, 'back'), at) - 10, rel(w0(22, 'back'), at) + 40, 0, 1, ez.cam);
	return (
		<Mat zoom={[1.06, 1.0]} dur={260}>
			<OnMat x={960} y={540} w={380} h={780} scale={0.95}>
				<MidFrame />
			</OnMat>
			<OnMat x={960} y={360} w={300} h={240} scale={0.95 * (300 / 300)}>
				<Board />
			</OnMat>
			<OnMat x={960} y={660} w={296} h={412} scale={0.95}>
				<Battery />
			</OnMat>
			<OnMat x={960 + off * 620} y={540 - off * 60} w={380} h={780} rot={off * 18} lift={Math.sin(off * Math.PI) * 0.9} scale={0.95}>
				<PhoneBack />
			</OnMat>
		</Mat>
	);
};

/** S23-S24, S32-S38: the bare frame, the case you hold */
const FrameShot: React.FC<{at: number; tone?: 'brass' | 'plain'; z?: [number, number]; dur?: number; outline?: number}> = ({tone = 'plain', z = [1.0, 1.08], dur = 300, outline}) => (
	<Mat zoom={z} dur={dur}>
		<OnMat x={960} y={540} w={380} h={780} scale={1.05} rot={-4}>
			<MidFrame tone={tone} />
		</OnMat>
		{outline !== undefined ? <Pencil d="M780 140 Q 740 540 780 940 L1150 940 Q1190 540 1150 140 Z" at={outline} dur={40} color={C.brass} len={2400} w={6} /> : null}
	</Mat>
);

/** S28: phones made here, about thirty times the 2014-15 value (OUR CALCULATION, E37) */
const Thirty: React.FC<{at: number}> = ({at}) => (
	<Mat zoom={[1.0, 1.05]} dur={300}>
		<TowerPair at={at} />
	</Mat>
);
const TowerPair: React.FC<{at: number}> = ({at}) => (
	<>
		<CoinTower x={700} base={900} n={1} a={rel(s0(28), at)} b={rel(s0(28), at) + 4} label="2014–15" />
		<CoinTower x={1220} base={900} n={30} a={rel(w0(28, 'thirty'), at) - 20} b={rel(w0(28, 'thirty'), at) + 50} step={17} label="2024–25" />
	</>
);

/** S29-S31: the aluminium bar a frame is cut from: all shipped in, until Hindalco's approval (E23) */
const AluBar: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const ap = tw(f, rel(w0(30, 'hindalco'), at), rel(w0(30, 'hindalco'), at) + 30, 0, 1, ez.arrive);
	return (
		<Mat zoom={[1.0, 1.06]} dur={700}>
			<OnMat x={960} y={500} w={1100} h={150} rot={-6}>
				<svg width={1100} height={150}>
					<defs>
						<linearGradient id="alu" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor="#eef2f4" />
							<stop offset="0.5" stopColor="#a9b4ba" />
							<stop offset="1" stopColor="#6d7a81" />
						</linearGradient>
					</defs>
					<rect x={4} y={10} width={1092} height={130} rx={6} fill="url(#alu)" stroke={ap > 0.5 ? C.brass : '#56636a'} strokeWidth={4 + ap * 4} />
					{Array.from({length: 4}, (_, i) => (
						<rect key={i} x={60 + i * 260} y={34} width={190} height={82} rx={18} fill="none" stroke="rgba(40,50,56,0.5)" strokeWidth={3} strokeDasharray="10 8" />
					))}
				</svg>
			</OnMat>
		</Mat>
	);
};

/** S34-S36: the frame goes into the tray's first slot; the pencil ticks it */
const TrayCase: React.FC<{at: number}> = ({at}) => (
	<Mat zoom={[1.0, 1.04]} dur={360}>
		<Tray x={182} y={380} marks={[['tick', rel(w0(36, 'tick'), at)]]} held={[rel(s0(34), at) + 6, -1, -1, -1, -1]} hilite={0} />
	</Mat>
);

export const c2: Part = {
	shots: [
		ft(s0(21), 'open_a', {startAt: 2.5, rate: 0.8, from: [1.2, -40, 0], to: [1.3, -60, 10]}),
		mk(s0(22), 'back off', () => <BackOff at={s0(22)} />),
		mk(s0(23), 'frame', () => <FrameShot at={s0(23)} outline={rel(w0(24, 'frame'), s0(23))} />),
		ft(s0(25), 'sy_floor', {}),
		ft(s0(27), 'sy_bench', {}),
		mk(s0(28), 'thirty', () => <Thirty at={s0(28)} />, {tag: 'OUR CALCULATION'}),
		mk(s0(29), 'alu bar', () => <AluBar at={s0(29)} />),
		mk(s0(32), 'cases', () => <FrameShot at={s0(32)} tone="brass" z={[1.08, 1.0]} dur={300} />, {tag: ''}),
		mk(s0(34), 'tray case', () => <TrayCase at={s0(34)} />, {tag: ''}),
		mk(s0(37), 'shell', () => <FrameShot at={s0(37)} z={[1.0, 1.22]} dur={280} />, {tag: ''}),
	],
	overlays: [
		lab(s0(23), s1(24) + 10, 'layer 1', <Tag at={s0(23)} x={1480} y={300} text="LAYER 1" sub="THE OUTSIDE" size={60} />),
		lab(w0(26, 'twenty'), s1(27) + 20, 'units', <Count a={w0(26, 'two')} b={w0(27, 'three') + 40} from={2} to={300} x={190} y={760} size={120} unit="+ UNITS" sub="MAKING PHONES · 2014 → 2025" raw />),
		lab(s0(28), s1(28) + 10, 'x30', <MatNumber at={w0(28, 'thirty')} x={960} y={110} text="about 30×" sub="PHONES MADE IN INDIA, BY VALUE" size={110} color={C.brass} />),
		lab(w0(29, 'imported'), s1(29) + 10, 'imported', <Tag at={w0(29, 'imported')} x={960} y={720} text="ALL IMPORTED" sub="UNTIL JANUARY 2026" color={C.steel} size={56} />),
		lab(w0(30, 'hindalco'), s1(31) + 10, 'hindalco', <Tag at={w0(30, 'hindalco')} x={960} y={720} text="HINDALCO · APPROVED" sub="TO MAKE THEM HERE · ON ITS WAY" color={C.brass} size={56} />),
		lab(s0(33), s1(33) + 10, 'ministry', <Tag at={w0(33, 'ministry')} x={1480} y={760} text="MINISTRY: CASES" sub="ABOUT 100% OF INDIA'S NEEDS" color={C.brass} size={50} />),
		lab(s0(37), s1(38) + 10, 'shell', <Tag at={w0(37, 'shell')} x={1480} y={780} text="ONLY A SHELL" size={56} />),
		lab(w0(35, 'proud'), s1(36) + 20, 'proud right', <Place at={w0(35, 'proud')} text="The proud side is right." x={190} y={140} warm />),
	],
};
