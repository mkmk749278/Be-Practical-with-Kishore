import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import type {Part} from '../Film';
import {Battery, Board, CoinGrid, CoinTower, Mat, MatNumber, MidFrame, OnMat, PhoneBack, Tag, Tray, Washers, type Verdict} from '../parts/bench';
import {Clip, ez, Label, Place, tw, useSpring} from '../parts/kit';
import {C, F} from '../theme';
import {FILM_END, s0, s1, w0} from '../timing';
import {CR, ft, hero, lab, mk, NTS, rel, shot} from './common';
import {MlccShort, ScanPlates} from '../parts/plates';

// S119-S143 inside one capacitor; S144-S162 the machines; S163-S196 the score, the saying, the date, the sign-off.

/** S122: we have the money (a tall coin tower, our picture of it) */
const Money: React.FC<{dur: number}> = ({dur}) => (
	<Mat zoom={[1.0, 1.06]} dur={dur}>
		{[560, 760, 960, 1160, 1360].map((x, i) => (
			<CoinTower key={i} x={x} base={900} n={22 + i * 5} a={i * 4} b={i * 4 + 30} step={16} w={110} />
		))}
	</Mat>
);

/** the tray, with any verdicts already given and the next ones pencilled on their words */
const TrayAt: React.FC<{at: number; marks: [Verdict, number][]; held: number[]; hilite?: number; dur: number; z?: [number, number]}> = ({at, marks, held, hilite, dur, z = [1.0, 1.04]}) => (
	<Mat zoom={z} dur={dur}>
		<Tray x={182} y={380} marks={marks.map(([v, g]) => [v, g < 0 ? -100 : rel(g, at)] as [Verdict, number])} held={held.map((g) => (g < 0 ? g : rel(g, at)))} hilite={hilite} />
	</Mat>
);

/** S154: the secretary's words as published (E17), on paper on the mat */
const Quote: React.FC<{at: number; dur: number}> = ({dur}) => {
	// over a machine cell being built (r01 7:31: six seconds of a paper card on an empty mat)
	const f = useCurrentFrame();
	const k = tw(f, 14, 40, 0, 1, ez.arrive);
	const hl = tw(f, 60, 100, 0, 100, ez.sweep); // a marker sweeps the key phrase (reference study, 11 DEC)
	return (
		<AbsoluteFill>
			<Clip name="te_robot" dur={dur} from={[1.04, 0, 0]} to={[1.12, -30, 0]} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 35%, rgba(4,16,15,0.55) 100%)'}} />
			<div style={{position: 'absolute', left: 170, top: 520 + (1 - k) * 30, width: 1580, opacity: k, transform: 'rotate(-1deg)', boxShadow: '10px 16px 30px rgba(0,10,10,0.55)'}}>
				<div style={{background: C.paper, padding: '40px 70px', boxSizing: 'border-box'}}>
					<div style={{fontFamily: F.serif, fontStyle: 'italic', fontWeight: 500, fontSize: 72, color: '#262626', lineHeight: 1.2}}>
						“…opportunities remain open,{' '}
						<span style={{backgroundImage: 'linear-gradient(#f2d16b, #f2d16b)', backgroundRepeat: 'no-repeat', backgroundSize: `${hl}% 78%`, backgroundPosition: '0 70%', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>particularly in capital equipment</span>…”
					</div>
					<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 34, color: '#5a5f62', marginTop: 26}}>S. KRISHNAN, ELECTRONICS SECRETARY · MARCH 2026 · AS PUBLISHED BY PIB</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};

/** S158-S159, S189: a desk calendar on the mat, the page that matters */
const Calendar: React.FC<{dur: number; flip?: number}> = ({dur, flip = 0}) => {
	const f = useCurrentFrame();
	const k = tw(f, flip, flip + 30, 0, 1, ez.arrive);
	return (
		<Mat zoom={[1.0, 1.08]} dur={dur}>
			<OnMat x={960} y={520} w={560} h={620} rot={-3} lift={0.2 * (1 - k)}>
				<div style={{width: 560, height: 620, background: C.paper, borderTop: `70px solid ${C.fail}`, boxSizing: 'border-box', textAlign: 'center', paddingTop: 40, opacity: 0.4 + 0.6 * k}}>
					<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 64, color: '#333', letterSpacing: 6}}>APRIL 2027</div>
					<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 300, color: '#222', lineHeight: 1.05}}>30</div>
					<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 40, color: '#666', letterSpacing: 2}}>FRIDAY</div>
				</div>
			</OnMat>
		</Mat>
	);
};

/** S180-S182: a hundred rupees: 22 brass now; the target, 35 to 40, outlined */
const Honest: React.FC<{at: number; dur: number}> = ({at, dur}) => {
	const f = useCurrentFrame();
	const tg = tw(f, rel(w0(182, 'thirty'), at), rel(w0(182, 'forty'), at) + 20, 0, 1, ez.arrive);
	return (
		<Mat zoom={[1.0, 1.05]} dur={dur}>
			<CoinGrid x={430} y={330} n={100} cols={20} r={23} gap={10} lit={22} litAt={-200} inAt={-200} />
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				{Array.from({length: 18}, (_, i) => {
					const j = 22 + i;
					const cx = 430 + (j % 20) * 56;
					const cy = 330 + Math.floor(j / 20) * 56;
					return <circle key={i} cx={cx} cy={cy} r={27} fill="none" stroke={C.brass} strokeWidth={4} strokeDasharray="6 6" opacity={tg} />;
				})}
			</svg>
		</Mat>
	);
};

/** S184: the saying, on the mat beside the phone */
const Saying: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const a = tw(f, 10, 40, 0, 1, ez.arrive);
	const b = tw(f, 120, 150, 0, 1, ez.arrive);
	return (
		<Mat zoom={[1.0, 1.06]} dur={dur} lamp={[960, 420]}>
			<OnMat x={420} y={560} w={380} h={780} scale={0.7} rot={-6}>
				<PhoneBack sticker={1} />
			</OnMat>
			<div style={{position: 'absolute', left: 720, top: 330, width: 1060, textShadow: '0 6px 30px rgba(0,10,10,0.6)'}}>
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 80, color: C.ink, lineHeight: 1.15, opacity: a}}>A phone becomes Indian when what's inside it is Indian,</div>
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 80, color: C.brass, lineHeight: 1.15, marginTop: 20, opacity: b}}>not when its sticker is.</div>
			</div>
		</Mat>
	);
};

/** S188-S190: six washers for six machine makers, and the room for more */
const Six: React.FC<{dur: number}> = ({dur}) => (
	<Mat zoom={[1.0, 1.05]} dur={dur}>
		<Washers x={640} y={520} n={6} cols={6} lit={6} inAt={0} litAt={10} r={48} />
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{Array.from({length: 6}, (_, i) => (
				<circle key={i} cx={640 + i * 106} cy={660} r={48} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 8" opacity={0.6} />
			))}
		</svg>
	</Mat>
);

/** S191-S194: the closed phone on the bench; the tray beside it, one part still in the machines slot */
const Close: React.FC<{dur: number}> = ({dur}) => (
	// the tray at full size with every part in its slot (r01 9:15: slots empty, labels 19 px at 0.62 scale)
	<Mat zoom={[1.0, 1.08]} dur={dur} ox="50% 60%">
		<Tray x={182} y={430} marks={[['tick', -100], ['half', -100], ['coming', -100], ['not', -100], ['start', -100]]} held={[-100, -100, -100, -100, -100]} hilite={4} />
	</Mat>
);

const SubscribePill: React.FC<{at: number; press: number}> = ({at, press}) => {
	const f = useCurrentFrame();
	const p = useSpring(at);
	const pr = useSpring(press, 260, 16);
	const glow = tw(f, press + 10, press + 60, 0, 1, ez.arrive);
	return (
		<div style={{position: 'absolute', left: 190, bottom: 130, transform: `translateY(${(1 - p) * 32}px)`, opacity: p, display: 'flex', alignItems: 'center', gap: 16, padding: '10px 14px 10px 12px', borderRadius: 999, background: 'rgba(6,24,23,0.92)', border: '2px solid rgba(238,243,248,0.16)'}}>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 52, height: 52, borderRadius: 999}} />
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, color: C.ink, letterSpacing: 0.8, whiteSpace: 'nowrap'}}>BE PRACTICAL WITH KISHORE</div>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, padding: '10px 22px', borderRadius: 999, color: pr > 0.5 ? C.ink : '#0d1117', background: pr > 0.5 ? '#ff3b3b' : C.ink}}>SUBSCRIBE</div>
		</div>
	);
};

const SignOff: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const k = tw(f, 10, 50, 0, 1, ez.arrive);
	const out = tw(f, dur - 60, dur, 1, 0, ez.leave);
	// the phone keeps turning under the name to the last frame (r01: a 3.9 s still frame in silence)
	const rot = tw(f, 0, dur, -9, 3, ez.lin);
	return (
		<AbsoluteFill style={{opacity: out}}>
			<Mat zoom={[1.0, 1.16]} dur={dur} lamp={[960, 500]}>
				<OnMat x={960} y={560} w={380} h={780} scale={0.95} rot={rot} op={0.4}>
					<PhoneBack sticker={1} />
				</OnMat>
			</Mat>
			<AbsoluteFill style={{background: 'rgba(4,16,15,0.5)'}} />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: k, transform: `scale(${tw(f, 0, dur, 0.97, 1.05, ez.lin)})`}}>
				<Img src={staticFile('brand/logo_square.png')} style={{width: 170, height: 170, borderRadius: 999, marginBottom: 32}} />
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 116, color: C.ink, letterSpacing: 4}}>Be Practical with Kishore</div>
				<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 52, color: C.brass, letterSpacing: 10, marginTop: 14}}>STAY PRACTICAL</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** after the sign-off (owner, 11 DEC): the family TV on a dark wall plays the opening of our rare-earth film, its title
 *  beside it; the YouTube end screen's video element goes over the screen (handoff.md). 20 s, one slow push, no words */
const WatchNext: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const room = tw(f, 0, 40, 0, 1, ez.arrive);
	const power = tw(f, 34, 56, 0, 1, ez.arrive);
	const t1 = tw(f, 70, 100, 0, 1, ez.arrive);
	const t2 = tw(f, 100, 130, 0, 1, ez.arrive);
	const z = tw(f, 0, dur, 1.0, 1.04, ez.lin);
	const TX = 120;
	const TY = 170;
	const TW = 1120;
	const TH = 630;
	return (
		<AbsoluteFill style={{background: '#050909', opacity: room}}>
			<AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '50% 50%'}}>
				{/* the wall, lit by one warm lamp on the right and by the screen itself */}
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 900px 700px at 1640px 260px, rgba(255,200,130,0.16), transparent 70%), linear-gradient(180deg, #0d1615 0%, #0a1110 78%, #070b0b 100%)'}} />
				<div style={{position: 'absolute', left: TX - 260, top: TY - 200, width: TW + 520, height: TH + 400, background: `radial-gradient(ellipse at 50% 50%, rgba(120,170,220,${0.22 * power}), transparent 65%)`}} />
				{/* the console the TV stands on */}
				<div style={{position: 'absolute', left: 0, top: 880, width: 1920, height: 200, background: 'linear-gradient(180deg, #3a2618 0%, #26180f 40%, #120b07 100%)', boxShadow: '0 -6px 24px rgba(0,0,0,0.6)'}} />
				<div style={{position: 'absolute', left: TX + TW / 2 - 160, top: TY + TH + 20, width: 320, height: 70, background: 'linear-gradient(180deg, #1b1d1f, #0c0d0e)', borderRadius: 8}} />
				{/* the TV */}
				<div style={{position: 'absolute', left: TX - 22, top: TY - 22, width: TW + 44, height: TH + 44, background: '#0b0c0d', borderRadius: 18, boxShadow: '0 30px 60px rgba(0,0,0,0.7), inset 0 0 0 2px #222528'}} />
				<div style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, overflow: 'hidden', background: '#000'}}>
					<div style={{position: 'absolute', inset: 0, opacity: power}}>
						<Clip name="next_magnet" dur={dur} grade="none" from={[1.0, 0, 0]} to={[1.04, 0, 0]} />
					</div>
					<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 40%)'}} />
				</div>
				<div style={{position: 'absolute', left: TX, top: TY + TH + 30, fontFamily: F.label, fontWeight: 700, fontSize: 38, letterSpacing: 1.5, color: C.dim, opacity: power * 0.9}}>FROM OUR FILM ON RARE EARTHS · OUR ILLUSTRATION</div>
				{/* the title beside it */}
				<div style={{position: 'absolute', left: 1310, top: 150, width: 540}}>
					<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.brass, opacity: t1, transform: `translateY(${(1 - t1) * 20}px)`}}>WATCH NEXT</div>
					<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 64, lineHeight: 1.06, color: C.ink, marginTop: 26, opacity: t1, transform: `translateY(${(1 - t1) * 24}px)`, letterSpacing: -1}}>India Has 7M Tons of Rare Earths.</div>
					<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 64, lineHeight: 1.06, color: C.brass, marginTop: 22, opacity: t2, transform: `translateY(${(1 - t2) * 24}px)`, letterSpacing: -1}}>Why Can't We Make Magnets?</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const V = (v: Verdict, g: number): [Verdict, number] => [v, g];

export const c6: Part = {
	shots: [
		ft(s0(119), 'te_floor', {}),
		ft(s0(121), 'te_team', {}),
		mk(s0(122), 'money', (dur) => <Money dur={dur} />, {tag: ''}),
		ft(s0(123), 'te_machine', {}),
		ft(s0(124), 'mu_chip', {}),
		hero(s0(125), 'mlcc_a', {tag: NTS}),
		shot(s0(127), 'plates scan', (d, lead) => <ScanPlates seqStart={s0(127) - lead} dur={d} />, {tag: 'A REAL ONE, BROKEN OPEN · ABOUT 1 MM ACROSS', credit: 'SCAN: RIK LITTLEFIELD · CC BY 4.0'}),
		hero(s0(128), 'mlcc_b', {tag: NTS}),
		ft(s0(130), 'mu_sheet', {}),
		ft(s0(131), 'mu_print', {}),
		ft(w0(131, 'hundreds'), 'mu_grid', {}),
		shot(s0(132), 'plates mlcc', (d, lead) => <MlccShort seqStart={s0(132) - lead} dur={d} />, {tag: NTS}),
		ft(s0(134), 'mu_bake', {}),
		ft(s0(135), 'mu_grains', {}),
		hero(s0(136), 'mlcc_bake', {tag: NTS}),
		ft(s0(138), 'mu_cut', {}),
		mk(s0(139), 'wall', (dur) => <TrayAt at={s0(139)} dur={dur} marks={[V('tick', -1), V('half', -1), V('coming', -1)]} held={[-100, -100, -100, s0(139) + 20, -1]} hilite={3} />, {tag: ''}),
		mk(s0(142), 'outside first', (dur) => <TrayAt at={s0(142)} dur={dur} marks={[V('tick', -1), V('half', -1), V('coming', -1)]} held={[-100, -100, -100, -100, -1]} hilite={0} />, {tag: ''}),
		mk(s0(144), 'deeper', (dur) => <Mat zoom={[2.4, 3.2]} dur={dur}><OnMat x={960} y={540} w={300} h={240}><Board /></OnMat></Mat>, {tag: ''}),
		ft(s0(146), 'at_laser', {startAt: 0.8}),
		ft(s0(147), 'at_wet', {}),
		ft(s0(148), 'mu_bake', {startAt: 1.5}),
		ft(s0(149), 'sy_head', {startAt: 1}),
		ft(s0(150), 'at_drill2', {}),
		ft(s0(151), 'te_pneu', {}),
		ft(s0(152), 'at_awp', {}),
		ft(w0(153, 'walk'), 'at_op', {}),
		shot(s0(154), 'quote', (dur) => <Quote at={s0(154)} dur={dur} />, {credit: CR.teal}),
		ft(s0(155), 'te_build', {}),
		ft(w0(155, 'approved'), 'te_line', {}),
		ft(w0(155, 'titan'), 'te_cam', {}),
		ft(s0(156), 'te_woman', {}),
		mk(s0(158), 'calendar', (dur) => <Calendar dur={dur} flip={rel(w0(159, 'thirtieth'), s0(158))} />, {tag: ''}),
		mk(s0(160), 'hardest', (dur) => <TrayAt at={s0(160)} dur={dur} marks={[V('tick', -1), V('half', -1), V('coming', -1), V('not', w0(160, 'hardest')), V('start', w0(162, 'barely'))]} held={[-100, -100, -100, -100, w0(161, 'machines')]} hilite={4} />, {tag: ''}),
		hero(s0(163), 'back_together'),
		mk(s0(164), 'score', (dur) => (
			<TrayAt
				at={s0(164)}
				dur={dur}
				z={[1.0, 1.06]}
				marks={[V('tick', w0(165, 'ours')), V('half', w0(166, 'half')), V('coming', w0(167, 'coming')), V('not', w0(168, 'not')), V('start', w0(169, 'just'))]}
				held={[s0(164), s0(164), s0(164), s0(164), s0(164)]}
			/>
		), {tag: ''}),
		ft(s0(173), 'hands_phone', {grade: 'warm', startAt: 3}),
		mk(s0(174), 'label', (dur) => <Mat zoom={[1.4, 1.9]} dur={dur} ox="50% 78%"><OnMat x={960} y={540} w={380} h={780}><PhoneBack sticker={1} /></OnMat></Mat>, {tag: ''}),
		mk(s0(176), 'parts inside', (dur) => <Mat zoom={[2.4, 2.6]} dur={dur}><OnMat x={960} y={540} w={300} h={240}><Board tone="steel" /></OnMat></Mat>, {tag: ''}),
		ft(w0(178, 'work'), 'at_woman', {}),
		ft(s0(179), 'at_team', {}),
		mk(s0(180), 'honest', (dur) => <Honest at={s0(180)} dur={dur} />, {tag: ''}),
		mk(s0(183), 'saying', (dur) => <Saying dur={dur} />, {tag: ''}),
		ft(s0(185), 'sy_bench', {startAt: 0.5}),
		ft(s0(186), 'at_etch', {startAt: 0.5}),
		mk(s0(187), 'six', (dur) => <Six dur={dur} />, {tag: ''}),
		mk(s0(189), 'calendar 2', (dur) => <Calendar dur={dur} flip={6} />, {tag: ''}),
		ft(s0(190), 'te_cells', {}),
		mk(s0(191), 'close', (dur) => <Close dur={dur} />, {tag: ''}),
		shot(s0(195), 'sign-off', (dur) => <SignOff dur={dur} />),
		shot(FILM_END, 'watch next', (dur) => <WatchNext dur={dur} />, {hard: true}),
	],
	overlays: [
		lab(s0(119), s1(119) + 30, 'wait', <Place at={s0(119)} text="Why is it so hard?" x={190} y={820} warm scrim />),
		lab(s0(121), s1(121) + 6, 'engineers', <Label at={w0(121, 'engineers')} text="THE ENGINEERS: YES" x={190} y={860} size={50} />),
		lab(s0(122), s1(122) + 6, 'money', <Tag at={w0(122, 'money')} x={960} y={160} text="THE MONEY: YES" size={56} color={C.brass} />),
		lab(s0(124), s1(124) + 10, 'inside', <Label at={w0(124, 'inside')} text="INSIDE ONE CAPACITOR" x={190} y={860} size={52} />),
		lab(s0(126), s1(126) + 10, 'layers', <>
			<Tag at={w0(126, 'ceramic')} x={500} y={150} text="CERAMIC" size={52} />
			<Tag at={w0(126, 'metal')} x={1420} y={150} text="METAL" size={52} color={C.steel} />
		</>),
		lab(s0(127), s1(127) + 10, 'hundreds', <Label at={w0(127, 'several')} text="SEVERAL HUNDRED SHEETS · MURATA" x={190} y={860} size={48} />),
		lab(w0(129, 'hundredth'), s1(129) + 20, 'hair', <Tag at={w0(129, 'hundredth')} x={960} y={150} text="EACH SHEET: ABOUT 1/100 OF A HAIR" sub="MURATA" size={52} />),
		lab(w0(131, 'bump'), s1(131) + 6, 'no bump', <Label at={w0(131, 'bump')} text="WITHOUT A SINGLE BUMP" x={190} y={860} size={50} />),
		lab(w0(132, 'shorts'), s1(133) + 10, 'dead', <Tag at={w0(133, 'dead')} x={1560} y={820} text="DEAD." size={80} color={C.fail} />),
		lab(s0(136), s1(137) + 10, 'shrinks', <>
			<Tag at={w0(136, 'shrinks')} x={480} y={150} text="IT SHRINKS" size={52} color={C.amber} />
			<Tag at={w0(137, 'crack')} x={1440} y={150} text="AND CAN CRACK" size={52} color={C.fail} />
		</>),
		lab(s0(138), s1(138) + 10, 'billions', <Label at={w0(138, 'billions')} text="BILLIONS, EVERY ONE PERFECT" x={190} y={860} size={52} />),
		lab(s0(139), s1(141) + 10, 'wall', <MatNumber at={w0(141, 'years')} x={960} y={130} text="Years of practice, at scale." size={80} color={C.ink} />),
		lab(s0(142), s1(143) + 10, 'out first', <>
			<Tag at={w0(142, 'outside')} x={330} y={780} text="CRACKED FIRST" size={40} color={C.brass} />
			<Tag at={w0(143, 'inside')} x={1100} y={780} text="TAKES LONGER" size={40} color={C.steel} />
		</>),
		lab(s0(144), s1(145) + 10, 'deeper', <Tag at={w0(145, 'makes')} x={960} y={150} text="WHAT MAKES THE PARTS?" size={54} />),
		lab(s0(144), s1(145) + 10, 'layer 5', <Tag at={s0(144)} x={1480} y={860} text="LAYER 5" sub="THE MACHINES" size={60} />),
		lab(s0(146), s1(146) + 6, 'laser', <Label at={w0(146, 'laser')} text="THE LASER" x={190} y={860} size={56} />),
		lab(s0(147), s1(147) + 6, 'copper line', <Label at={w0(147, 'line')} text="THE COPPER LINE" x={190} y={860} size={56} />),
		lab(s0(148), s1(148) + 6, 'ovens', <Label at={w0(148, 'ovens')} text="THE OVENS" x={190} y={860} size={56} />),
		lab(s0(149), s1(149) + 6, 'pnp', <Label at={w0(149, 'pick')} text="THE PICK AND PLACE" x={190} y={860} size={56} />),
		lab(s0(153), s1(153) + 10, 'abroad', <Tag at={w0(153, 'abroad')} x={1460} y={820} text="MOST MACHINES: FROM ABROAD" size={46} color={C.steel} />),
		lab(s0(155), s1(155) + 10, 'six firms', <>
			<Label at={w0(155, 'six')} text="6 FIRMS APPROVED · MARCH 2026" x={190} y={800} size={50} />
		</>),
		lab(w0(155, 'titan'), s1(155) + 10, 'titan', <Label at={w0(155, 'titan')} text="TITAN ENGINEERING & AUTOMATION" x={190} y={900} size={42} color={C.brass} />),
		lab(s0(156), s1(157) + 10, 'small', <Place at={s0(156)} text="A start. A small one." x={190} y={820} warm scrim />),
		lab(w0(159, 'window'), s1(159) + 10, 'window', <Tag at={w0(159, 'window')} x={1440} y={860} text="WINDOW FOR MACHINE MAKERS CLOSES" sub="UNLESS EXTENDED" size={40} />),
		lab(s0(170), s1(172) + 10, 'ladder', <MatNumber at={w0(171, 'ladder')} x={960} y={120} text="That's how a ladder works." size={76} />),
		lab(s0(174), s1(175) + 10, 'believe', <Tag at={w0(175, 'label')} x={1440} y={200} text="TRUE · ABOUT THE LABEL" size={50} color={C.brass} />),
		lab(s0(177), s1(177) + 10, 'right', <Tag at={w0(177, 'right')} x={960} y={850} text="THE PARTS INSIDE: HE'S RIGHT" size={50} color={C.steel} />),
		lab(w0(178, 'work'), s1(178) + 10, 'wrong', <Label at={w0(178, 'wrong')} text="THE WORK: HE'S WRONG" x={190} y={860} size={52} />),
		lab(s0(180), s1(182) + 10, 'honest', <>
			<MatNumber at={w0(181, 'quarter')} x={600} y={800} text="22% today" size={130} bold color={C.brass} />
			<MatNumber at={w0(182, 'thirty')} x={1340} y={800} text="aim: 35–40%" size={130} bold color={C.dim} />
		</>),
		lab(s0(185), s1(185) + 6, 'jobs', <Label at={w0(185, 'jobs')} text="ASSEMBLY: THE JOBS" x={190} y={860} size={54} />),
		lab(s0(186), s1(186) + 10, 'power', <Label at={w0(186, 'power')} text="THE LAYERS INSIDE: THE POWER" x={190} y={860} size={54} />),
		lab(s0(188), s1(188) + 10, 'six today', <MatNumber at={w0(188, 'six')} x={960} y={150} text="6 machine makers today" size={110} bold color={C.brass} />),
		lab(s0(189), s1(189) + 10, 'how many more', <Tag at={w0(189, 'many')} x={1520} y={260} text="HOW MANY MORE?" size={52} />),
		lab(s0(193), s1(194) + 20, 'question', <div style={{position: 'absolute', left: 190, top: 120, width: 1540, background: 'rgba(6,24,23,0.86)', padding: '24px 36px', borderLeft: `8px solid ${C.brass}`}}>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 40, color: C.dim, letterSpacing: 2}}>YOUR ANSWER, BELOW THIS FILM</div>
			<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 60, color: C.ink, lineHeight: 1.15, marginTop: 8}}>Machines first, or keep growing assembly and let the parts follow?</div>
		</div>),
		lab(s0(50), s0(50) + 210, 'mid pill', <SubscribePill at={s0(50)} press={s0(50) + 80} />),
		lab(s0(191), s1(192) + 10, 'subscribe', <SubscribePill at={s0(191)} press={w0(191, 'subscribe')} />),
	],
};
