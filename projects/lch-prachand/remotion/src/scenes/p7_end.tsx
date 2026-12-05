import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import type {Part} from '../Film';
import {Clip, ez, Label, Photo, tw, useSpring} from '../parts/kit';
import {Frost, Glass} from '../parts/air';
import {C, F} from '../theme';
import {DURATION, s0, s1, w0} from '../timing';
import {CR, dd, FILE, lab, rel, shot} from './common';

// S148-S169: 5,140 m once more. The missing missile (P14, the owner's neutral wording), the same air (P09), the
// saying on cold glass and its silence, the machine (P18), Pundir's crew, the two days to watch, the ask, the question.
const HIM = 'LCH IN THE HIMALAYA · FILE';


/** the question, as the voice asks it: the viewer's own summer */
const Question: React.FC<{at: number}> = ({at}) => (
	<Glass y={330} lines={[{at, text: 'Summer 1999.', size: 96}, {at: at + 40, text: 'Where were you when the Kargil news came on?', size: 66}]} />
);

const SubscribePill: React.FC<{press: number}> = ({press}) => {
	const f = useCurrentFrame();
	const p = useSpring(0);
	const pr = useSpring(press, 260, 16);
	const glow = tw(f, press + 10, press + 60, 0, 1, ez.arrive);
	return (
		<div style={{position: 'absolute', left: 190, bottom: 130, transform: `translateY(${(1 - p) * 32}px)`, opacity: p, display: 'flex', alignItems: 'center', gap: 16, padding: '10px 14px 10px 12px', borderRadius: 999, background: 'rgba(5,12,26,0.92)', border: '2px solid rgba(238,243,248,0.16)'}}>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 52, height: 52, borderRadius: 999}} />
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, color: C.ink, letterSpacing: 0.8, whiteSpace: 'nowrap'}}>BE PRACTICAL WITH KISHORE</div>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, padding: '10px 22px', borderRadius: 999, color: pr > 0.5 ? C.ink : '#0d1117', background: pr > 0.5 ? '#ff3b3b' : C.ink, boxShadow: `0 0 ${14 + 18 * glow}px rgba(255,59,59,${0.25 + 0.35 * glow * pr})`}}>SUBSCRIBE</div>
		</div>
	);
};

/** the sign-off over the dawn silhouettes: the channel's name in the serif, nothing else */
const SignOff: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const k = tw(f, 20, 60, 0, 1, ez.arrive);
	const out = tw(f, dur - 40, dur, 1, 0, ez.leave);
	return (
		<AbsoluteFill style={{opacity: out}}>
			<Clip name="d14" dur={dur} rate={0.5} startAt={0} from={[1.1, 0, 0]} to={[1.16, 0, 0]} />
			<AbsoluteFill style={{background: 'rgba(2,6,14,0.5)'}} />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: k}}>
				<Img src={staticFile('brand/logo_square.png')} style={{width: 120, height: 120, borderRadius: 999, marginBottom: 28}} />
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 88, color: C.ink, letterSpacing: 4}}>Be Practical with Kishore</div>
				<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 40, color: C.ice, letterSpacing: 8, marginTop: 10}}>STAY PRACTICAL</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

export const p7: Part = {
	shots: [
		dd(s0(148), 'd172', {tag: HIM, hard: true, from: [1.0, 0, 0], to: [1.1, 0, 0]}),
		dd(s0(149), 'd86', {tag: FILE}),
		dd(s0(151), 'h05', {tag: 'DRDO HELINA TRIAL · FIRED FROM AN ALH', credit: CR.drdo}),
		dd(s0(152), 'd195', {tag: FILE}),
		shot(s0(153), 'same air', (dur) => <Photo src="drass_13_dras-ladakh16-jpg.jpg" dur={dur} grade="past" from={[1.2, -120, 40]} to={[1.32, -160, 50]} />, {credit: 'PHOTO: DRASS VALLEY · CC BY-SA 4.0 · WIKIMEDIA COMMONS'}),
		shot(s0(154), 'saying', (dur) => (
			<AbsoluteFill>
				<Clip name="d147a" dur={dur} from={[1.15, 0, 0]} to={[1.3, -40, 0]} rate={0.5} />
				<Frost amount={0.5} />
				<Glass
					y={330}
					lines={[
						{at: rel(s0(154), s0(154)), text: 'Thin air doesn’t shoot back.', size: 96},
						{at: rel(w0(155, 'takes'), s0(154)), text: 'It just takes four parts in ten of your breath before the fight begins.', size: 64},
					]}
				/>
			</AbsoluteFill>
		), {tag: HIM}),
		dd(s0(156), 'd264', {tag: FILE}),
		dd(w0(158, 'built'), 'd265', {tag: FILE}),
		shot(s0(159), 'pundir', (dur) => (
			<AbsoluteFill>
				<Photo src="drass_16_kargil-war-memorial-drass-1-jpg.jpg" dur={dur} grade="past" from={[1.0, 0, 0]} to={[1.1, 0, 0]} />
				<Frost amount={0.45} />
				<Glass y={420} lines={[{at: rel(w0(159, 'rajiv'), s0(159)), text: 'Rajiv Pundir’s crew · 28 May 1999', size: 64, italic: false}]} />
			</AbsoluteFill>
		), {credit: 'PHOTO: KARGIL WAR MEMORIAL, DRASS · CC BY-SA 4.0 · WIKIMEDIA COMMONS'}),
		dd(s0(160), 'd136', {tag: FILE}),
		dd(s0(161), 'h05', {tag: 'DRDO HELINA TRIAL · FIRED FROM AN ALH', credit: CR.drdo, startAt: 2.5}),
		dd(s0(162), 'd111b', {tag: HIM, startAt: 2}),
		dd(s0(164), 'd268', {tag: FILE}),
		dd(s0(166), 'd14', {tag: FILE, rate: 0.5}),
		dd(s0(167), 'd15', {tag: FILE, rate: 0.5}),
		shot(s0(168), 'sign-off', (dur) => <SignOff dur={dur} />),
	],
	overlays: [
		lab(w0(150, 'stopping'), s1(150) + 30, 'tanks', <Label at={w0(150, 'stopping')} text="STOPPING TANKS" x={960} y={820} align="center" size={60} />),
		lab(w0(151, 'missile'), s1(152) + 10, 'next test', <Label at={w0(151, 'missile')} text="ITS OWN ANTI-TANK MISSILE" sub="THE NEXT BIG TEST" x={190} y={800} size={52} />),
		lab(w0(153, 'point'), s1(153) + 20, 'p5140', <Label at={w0(153, 'point')} text="POINT 5140 · SAME AIR AS 1999" x={190} y={820} size={52} />),
		lab(w0(158, 'above'), s1(158) + 20, 'above5000', <Label at={w0(158, 'above')} text="BUILT FOR ABOVE 5,000 m" x={190} y={820} size={56} />),
		lab(w0(160, 'squadron'), s1(160) + 30, 'day1', <Label at={w0(160, 'first')} text="1 · THE FIRST OF 156 IN A SQUADRON" sub="DUE ~2027–28" x={190} y={760} size={50} />),
		lab(w0(161, 'missile'), s1(162) + 30, 'day2', <Label at={w0(161, 'missile')} text="2 · THAT MISSILE, FIRED IN THE OPEN" x={190} y={880} size={50} />),
		lab(w0(164, 'subscribe') - 30, w0(164, 'subscribe') + 210, 'pill', <SubscribePill press={30} />),
		lab(s0(167), s1(167) + 40, 'question', <Question at={0} />),
	],
};
export const END = DURATION;
