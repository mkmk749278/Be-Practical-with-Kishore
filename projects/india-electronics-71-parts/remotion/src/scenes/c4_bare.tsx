import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {Part} from '../Film';
import {Board, Mat, MatNumber, OnMat, Sprite, Tag, Tray, Washers} from '../parts/bench';
import {Bucket} from '../parts/cap';
import {Count, ez, Label, Place, tw} from '../parts/kit';
import {LL, MapScene} from '../parts/map';
import {OneSheet} from '../parts/stack';
import {camFit} from '../../../../../lib/remotion/map';
import {C} from '../theme';
import {s0, s1, w0} from '../timing';
import {ft, hero, lab, mk, NTS, rel, shot} from './common';
import {StackPlates} from '../parts/plates';

// S72-S104: the third layer, the bare board (the stack of rotis); S105-S118: the fourth, the capacitors.

/** the bare board on the mat, big */
const Bare: React.FC<{dur: number; z?: [number, number]}> = ({dur, z = [2.4, 2.7]}) => (
	<Mat zoom={z} dur={dur}>
		<OnMat x={960} y={540} w={300} h={240}>
			<Board parts={0} bare={1} />
		</OnMat>
	</Mat>
);

/** S77: an old radio board in one hand, this one in the other: big and sparse against small and dense */
const TwoBoards: React.FC<{dur: number}> = ({dur}) => (
	<Mat zoom={[1.0, 1.06]} dur={dur}>
		<OnMat x={560} y={530} w={600} h={420} rot={-4} scale={1.35}>
			<svg width={600} height={420}>
				<rect x={2} y={2} width={596} height={416} rx={8} fill="#c9a96a" stroke="#8a6a32" strokeWidth={4} />
				{Array.from({length: 8}, (_, i) => (
					<path key={i} d={`M${40 + i * 60} 40 V${120 + ((i * 53) % 200)} H${80 + ((i * 97) % 420)}`} stroke="#b87a3a" strokeWidth={10} fill="none" strokeLinecap="round" />
				))}
				{Array.from({length: 14}, (_, i) => (
					<circle key={i} cx={60 + ((i * 131) % 480)} cy={60 + ((i * 71) % 300)} r={9} fill="#d9d2c2" stroke="#7d6a4a" strokeWidth={3} />
				))}
			</svg>
		</OnMat>
		<OnMat x={1390} y={530} w={300} h={240} rot={3} scale={1.9}>
			<Board parts={0} bare={1} />
		</OnMat>
	</Mat>
);

/** S78: the radio board, one copper sheet */
const One: React.FC<{at: number}> = ({at}) => (
	// close on the edge of the sheet so its one copper layer reads (r02 review: a thin line across an empty mat)
	<Mat zoom={[1.4, 1.5]} dur={200} ox="50% 79%">
		<OneSheet at={rel(w0(78, 'one'), at)} />
	</Mat>
);

/** S100-S102: 106 approved projects as washers; the 38 producing stand out in brass (E05, E06) */
const Approved: React.FC<{at: number}> = ({at}) => (
	<Mat zoom={[1.0, 1.05]} dur={700}>
		<Washers x={430} y={330} n={106} cols={18} lit={38} inAt={rel(w0(101, 'hundred'), at) - 40} litAt={rel(w0(101, 'thirty'), at) - 20} r={22} />
	</Mat>
);

const TrayComing: React.FC<{at: number}> = ({at}) => (
	<Mat zoom={[1.0, 1.04]} dur={240}>
		<Tray x={182} y={380} marks={[['tick', -100], ['half', -100], ['coming', rel(w0(104, 'way'), at) - 20]]} held={[-100, -100, rel(s0(103), at) + 6, -1, -1]} hilite={2} />
	</Mat>
);

/** S105: the tiny blocks light up on the board */
const CapsGlow: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const g = tw(f, rel(w0(105, 'tiny'), at), rel(w0(105, 'blocks'), at) + 20, 0, 1, ez.arrive);
	return (
		<Mat zoom={[2.6, 3.0]} dur={200}>
			<OnMat x={960} y={540} w={300} h={240}>
				<Board glowCaps={g} />
			</OnMat>
		</Mat>
	);
};

/** S111-S112: India's first plant for small capacitors covers film, power and tantalum types: each lands on its word;
 *  the ceramic kind lies apart, dim, for S113 (r01 had AT&S board footage here) */
const FirstPlant: React.FC<{at: number; dur: number}> = ({at, dur}) => {
	const f = useCurrentFrame();
	const land = (g: number) => tw(f, rel(g, at), rel(g, at) + 26, 0, 1, ez.arrive);
	const a = land(w0(111, 'first'));
	const b = land(w0(111, 'plant'));
	const c = land(w0(111, 'small'));
	const cer = 0.5 * tw(f, 0, 30, 0, 1);
	return (
		<Mat zoom={[1.0, 1.06]} dur={dur}>
			<OnMat x={360} y={470} w={480} h={270} scale={1.2} rot={-6} op={a} lift={1 - a}>
				<Sprite n="film" w={480} h={270} />
			</OnMat>
			<OnMat x={905} y={450} w={500} h={200} scale={1.2} rot={4} op={b} lift={1 - b}>
				<Sprite n="electro" w={500} h={200} />
			</OnMat>
			<OnMat x={1375} y={480} w={250} h={200} scale={1.2} rot={-3} op={c} lift={1 - c}>
				<Sprite n="tantalum" w={250} h={200} />
			</OnMat>
			<OnMat x={1705} y={470} w={300} h={260} scale={1.2} op={cer}>
				<Sprite n="caps" w={300} h={260} />
			</OnMat>
		</Mat>
	);
};

/** S113-S115: the approvals, and the ceramic kind apart: no plant (E14, our reading of the approvals) */
const NoneCeramic: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const k = tw(f, rel(w0(113, 'ceramic'), at), rel(w0(113, 'ceramic'), at) + 30, 0, 1, ez.arrive);
	return (
		<Mat zoom={[1.0, 1.06]} dur={700}>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<g transform="translate(1060 250) scale(1.43) translate(-1180 -330)">
				{Array.from({length: 40}, (_, j) => {
					const x = 1180 + (j % 8) * 70;
					const y = 330 + Math.floor(j / 8) * 70;
					return (
						<g key={j} opacity={k}>
							<rect x={x + 4} y={y + 6} width={44} height={26} rx={4} fill="rgba(0,10,10,0.35)" />
							<rect x={x} y={y} width={44} height={26} rx={4} fill="#d8c6a2" stroke={C.steel} strokeWidth={4} />
							<rect x={x} y={y} width={9} height={26} fill="#b9c2c8" />
							<rect x={x + 35} y={y} width={9} height={26} fill="#b9c2c8" />
						</g>
					);
				})}
				</g>
			</svg>
		</Mat>
	);
};

/** S118: a chip plant makes chips; the buckets and the bare board are other plants */
const ChipVs: React.FC = () => (
	<Mat zoom={[1.0, 1.05]} dur={300}>
		<OnMat x={520} y={520} w={200} h={200} scale={1.8}>
			<svg width={200} height={200}>
				<rect x={10} y={10} width={180} height={180} rx={10} fill="#16191b" stroke={C.brass} strokeWidth={6} />
				<rect x={60} y={60} width={80} height={80} rx={4} fill="#3a3f43" />
			</svg>
		</OnMat>
		<OnMat x={1100} y={520} w={300} h={240} scale={1.6}>
			<Board parts={0} bare={1} tone="steel" />
		</OnMat>
		<OnMat x={1560} y={520} w={160} h={90} scale={2}>
			<svg width={160} height={90}>
				<rect x={4} y={4} width={152} height={82} rx={8} fill="#d8c6a2" stroke={C.steel} strokeWidth={6} />
				<rect x={4} y={4} width={30} height={82} fill="#b9c2c8" />
				<rect x={126} y={4} width={30} height={82} fill="#b9c2c8" />
			</svg>
		</OnMat>
	</Mat>
);

const nKeys = (at: number) => [
	{...camFit([LL.bengaluru, LL.nanjangud], 500), zoom: 2.2, f: 0},
	{...camFit([LL.bengaluru, LL.nanjangud], 500), zoom: 2.8, f: s1(91) - at},
];
const scaleKeys = (at: number) => [
	{...camFit([LL.nanjangud], 500), zoom: 2.6, f: 0},
	{x: 0, y: 0, zoom: 0.9, f: s1(97) - at},
];
const tnKeys = (at: number) => [
	{...camFit([LL.tamilnadu, LL.nanjangud], 400), zoom: 1.8, f: 0},
	{...camFit([LL.tamilnadu, LL.nanjangud], 400), zoom: 2.2, f: s1(99) - at + 60},
];
const dhKeys = (at: number) => [
	{x: 0, y: 0, zoom: 0.9, f: 0},
	{...camFit([LL.dholera], 500), zoom: 1.8, f: s1(116) - at},
];

export const c4: Part = {
	shots: [
		hero(s0(72), 'board_strip'),
		ft(s0(73), 'old_board', {grade: 'warm'}),
		mk(s0(74), 'bare 2', (dur) => <Bare dur={dur} z={[2.7, 2.9]} />, {tag: ''}),
		mk(s0(75), 'two boards', (dur) => <TwoBoards dur={dur} />, {tag: ''}),
		mk(s0(78), 'one sheet', () => <One at={s0(78)} />),
		ft(s0(79), 'old_board', {grade: 'warm', startAt: 8, from: [1.2, 0, 0], to: [1.3, -30, 0]}),
		mk(s0(80), 'bare 3', (dur) => <Bare dur={dur} z={[3.0, 3.3]} />, {tag: ''}),
		shot(s0(82), 'plates stack', (d, lead) => <StackPlates seqStart={s0(82) - lead} dur={d} part="build" />, {tag: NTS}),
		ft(w0(86, 'laser'), 'at_laser', {}),
		shot(s0(87), 'plates drill', (d, lead) => <StackPlates seqStart={s0(87) - lead} dur={d} part="drill" />, {tag: NTS}),
		ft(s0(90), 'at_walk', {}),
		mk(s0(91), 'nanjangud', () => <MapScene keys={nKeys(s0(91))} pins={[{ll: LL.nanjangud, at: w0(91, 'nanjangud') - s0(91) + 12, label: 'Nanjangud', sub: 'NEAR MYSURU · AT&S', side: 'right', color: C.brass}]} />, {tag: ''}),
		ft(w0(91, 'board'), 'at_hall', {}),
		ft(s0(92), 'at_eng', {}),
		ft(s0(93), 'at_etch', {}),
		ft(s0(94), 'at_two', {}),
		mk(s0(95), 'scale', () => <MapScene keys={scaleKeys(s0(95))} pins={[{ll: LL.nanjangud, at: 0, label: 'One plant', side: 'right', color: C.brass}]} />, {tag: ''}),
		ft(s0(98), 'at_copper', {}),
		mk(s0(99), 'kaynes', () => <MapScene keys={tnKeys(s0(99))} pins={[{ll: LL.tamilnadu, at: w0(99, 'tamil') - s0(99) + 12, label: 'Tamil Nadu', sub: 'KAYNES · ₹1,684 CR · APPROVED', side: 'right', color: C.amber}]} />, {tag: ''}),
		mk(s0(100), 'approved', () => <Approved at={s0(100)} />, {tag: ''}),
		mk(s0(103), 'tray coming', () => <TrayComing at={s0(103)} />, {tag: ''}),
		mk(s0(105), 'caps glow', () => <CapsGlow at={s0(105)} />, {tag: ''}),
		ft(s0(106), 'mu_onboard', {}),
		mk(s0(107), 'bucket', (dur) => <Mat zoom={[1.0, 1.04]} dur={dur}><Bucket at={0} smooth={rel(w0(108, 'smooth'), s0(107)) - 30} /></Mat>),
		ft(s0(109), 'hands_phone', {grade: 'warm', startAt: 9}),
		ft(s0(110), 'mu_phone', {}),
		mk(s0(111), 'first plant', (dur) => <FirstPlant at={s0(111)} dur={dur} />),
		mk(w0(113, 'not'), 'none ceramic', () => <NoneCeramic at={w0(113, 'not')} />, {tag: ''}),
		mk(s0(116), 'dholera', () => <MapScene keys={dhKeys(s0(116))} pins={[{ll: LL.dholera, at: w0(116, 'dholera') - s0(116) + 12, label: 'Dholera', sub: 'TATA CHIP PLANT · BEING BUILT', side: 'right', color: C.steel}]} />, {tag: ''}),
		mk(s0(117), 'chip vs', () => <ChipVs />),
	],
	overlays: [
		lab(w0(72, 'bare'), s1(72) + 10, 'layer 3', <Tag at={w0(72, 'bare')} x={1480} y={160} text="LAYER 3" sub="THE BARE BOARD" size={60} />),
		lab(s0(73), s1(73) + 10, 'years', <Tag at={w0(73, 'circuit')} x={1440} y={820} text="“WE'VE MADE BOARDS FOR YEARS”" size={46} color={C.steel} />),
		lab(w0(76, 'radio'), s1(77) + 10, 'radio', <>
			<Tag at={w0(76, 'radio')} x={560} y={860} text="OLD RADIO BOARD" size={46} />
			<Tag at={w0(76, 'this')} x={1380} y={860} text="PHONE BOARD" size={46} />
		</>),
		lab(s0(78), s1(78) + 10, 'one copper', <Tag at={w0(78, 'one')} x={960} y={240} text="ONE SHEET OF COPPER" size={54} />),
		lab(s0(84), s1(85) + 10, 'rotis', <Tag at={w0(84, 'rotis')} x={960} y={150} text="LIKE A TALL STACK OF ROTIS" size={54} rot={-1} />),
		lab(w0(86, 'small'), s1(86) + 6, 'too small', <Label at={w0(86, 'small')} text="HOLES TOO SMALL TO SEE" x={190} y={860} size={50} />),
		lab(w0(89, 'scrap'), s1(89) + 20, 'scrap', <Tag at={w0(89, 'scrap')} x={1560} y={560} text="SCRAP" size={70} color={C.fail} />),
		lab(w0(91, 'board'), s1(91) + 10, 'ats 25', <Label at={w0(91, 'twenty')} text="A BOARD PLANT FOR 25+ YEARS" x={190} y={860} size={50} />),
		lab(s0(92), s1(92) + 10, 'workforce', <Count a={w0(92, 'tripled')} b={w0(92, 'tripled') + 50} from={380} to={1100} x={190} y={760} size={190} sub="PEOPLE · AT&S'S OWN FIGURES" />),
		lab(s0(93), s1(93) + 10, 'first', <Label at={w0(93, 'first')} text="“INDIA'S FIRST” · AT&S'S OWN CLAIM" x={190} y={860} size={46} />),
		lab(s0(94), s1(94) + 10, 'skill here', <Place at={s0(94)} text="The skill is here." x={190} y={820} warm scrim />),
		lab(w0(96, 'scale'), s1(97) + 10, 'scale', <MatNumber at={w0(96, 'scale')} x={1440} y={420} text="Scale." size={220} color={C.brass} />),
		lab(s0(98), s1(98) + 10, 'scheme', <Label at={w0(98, 'scheme')} text="A SCHEME THAT PAYS FIRMS TO MAKE PARTS HERE" x={190} y={860} size={42} />),
		lab(s0(100), s1(102) + 10, 'approved', <>
			<MatNumber at={w0(101, 'hundred')} x={600} y={860} text="106 approved" size={110} bold color={C.dim} />
			<MatNumber at={w0(101, 'thirty')} x={1340} y={860} text="38 producing" size={110} bold color={C.brass} />
			<Tag at={s0(100)} x={960} y={110} text="APPROVAL ISN'T PRODUCTION" sub="AS OF AUGUST 2026" size={48} />
		</>),
		lab(s0(106), s1(106) + 10, 'capacitors', <Label at={w0(106, 'capacitors')} text="CAPACITORS" x={190} y={860} size={60} />),
		lab(s0(105), s1(105) + 10, 'layer 4', <Tag at={s0(105)} x={1480} y={160} text="LAYER 4" sub="THE TINY BLOCKS" size={60} />),
		lab(s0(107), s1(108) + 10, 'bucket', <Tag at={w0(107, 'bucket')} x={600} y={150} text="A LITTLE BUCKET FOR ELECTRICITY" size={48} />),
		lab(w0(108, 'smooth'), s1(108) + 10, 'steady', <Tag at={w0(108, 'smooth')} x={1380} y={740} text="SMOOTH, STEADY POWER" size={46} />),
		lab(w0(110, 'eight'), s1(110) + 10, '800', <MatNumber at={w0(110, 'eight')} x={1300} y={330} text="800–1,000" sub="IN ONE PHONE · MURATA" size={200} bold />),
		lab(s0(111), s1(112) + 10, 'first cap', <Label at={w0(111, 'march')} text="MARCH 2026 · FIRST PLANT FOR SMALL CAPACITORS" sub="FILM, POWER AND TANTALUM TYPES" x={190} y={820} size={42} />),
		lab(w0(113, 'ceramic'), s1(115) + 10, 'ceramic', <>
			<Tag at={w0(113, 'ceramic')} x={1450} y={150} text="THE CERAMIC KIND" size={50} color={C.steel} />
			<MatNumber at={w0(114, 'single')} x={560} y={220} text="0" sub="CERAMIC CAPACITOR PLANTS" size={360} bold color={C.steel} />
			<Tag at={w0(114, 'single')} x={560} y={760} text="OUR READING OF EVERY APPROVAL" size={34} color={C.dim} />
			<Tag at={w0(115, 'shipped')} x={1450} y={800} text="ALMOST ALL SHIPPED IN" size={50} color={C.steel} />
		</>),
		lab(s0(117), s1(118) + 10, 'chip vs', <>
			<Tag at={w0(117, 'chips')} x={520} y={760} text="CHIP PLANT: CHIPS" size={44} color={C.brass} />
			<Tag at={w0(118, 'buckets')} x={1560} y={760} text="NOT THESE" size={44} color={C.steel} />
			<Tag at={w0(118, 'bare')} x={1100} y={760} text="NOR THE BARE BOARD" size={44} color={C.steel} />
		</>),
	],
};
