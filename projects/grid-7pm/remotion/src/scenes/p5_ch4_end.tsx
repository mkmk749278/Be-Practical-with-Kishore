import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {camFit} from '../../../../../lib/remotion/map';
import type {Part} from '../Film';
import {Fan3D} from '../parts/Fan3D';
import {DayGraph} from '../parts/graph';
import {Cam, Clip, ez, Hero, tw} from '../parts/kit';
import {LL, MapScene} from '../parts/map';
import {GlassBucket, InverterMountain, StorageBar, Swing, TwoClocks, TwoLakes} from '../parts/storage';
import {C, F} from '../theme';
import {s0, s1, w0} from '../timing';
import {clip, cnt, CR, draw, lab, pre, shot, SubscribePill, tag} from './common';

// Chapter 4 "The water battery" (S129–S164), chapter 5 "The night floor rises" (S165–S180) and the landing (S181–S198),
// word_map.md rows 72–94. H2_runner (Blender: pump 0–240, slow 240–360, hold 360–420, generate 420–600+).
const at = (word: number, start: number, l: number) => word - start + l;

/** the saying, in two lines on the plant at blue hour (S186–S187) */
const Saying: React.FC<{l2: number}> = ({l2}) => {
	const f = useCurrentFrame();
	const a = tw(f, 0, 20, 0, 1, ez.arrive);
	const b = tw(f, l2, l2 + 20, 0, 1, ez.arrive);
	const line = (t: string, o: number, y: number, col: string) => (
		<div style={{position: 'absolute', left: 140, top: y, opacity: o, transform: `translateY(${(1 - o) * 16}px)`, fontFamily: F.label, fontWeight: 800, fontSize: 76, color: col, textShadow: '0 6px 30px rgba(0,0,0,0.9)', background: 'rgba(3,7,13,0.45)', padding: '0 20px'}}>
			{t}
		</div>
	);
	return (
		<AbsoluteFill>
			{line('POWER IS EASY AT NOON.', a, 300, C.ink)}
			{line('A NATION IS TESTED AT NIGHT.', b, 410, C.accent)}
		</AbsoluteFill>
	);
};

/** S196: the question for the comments, held clear of the end-screen zone (right half, lower area) */
const Question: React.FC = () => {
	const p = tw(useCurrentFrame(), 0, 20, 0, 1, ez.arrive);
	return (
		<div style={{position: 'absolute', left: 140, top: 200, opacity: p, maxWidth: 900, fontFamily: F.label, fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: C.ink, background: 'rgba(3,7,13,0.78)', padding: '16px 26px', borderLeft: `8px solid ${C.accent}`}}>
			AT 7 PM, WHAT DO YOU SWITCH ON FIRST?
		</div>
	);
};

const lakes = pre(s0(133));
const inv = pre(s0(137));
const pin = pre(s0(139));
const tehri = pre(s0(141));
const bar = pre(s0(149));
const cal = pre(s0(156));
const glass = pre(s0(159));
const racks = pre(s0(165));
const band = pre(s0(174));
const yard = pre(s0(188));

export const p5: Part = {
	shots: [
		// S129–S132: is anyone fixing this? Yes: a mountain full of water
		clip(pre(s0(129)), 'f05_3', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(132, 'mountain')), 'f05_26', {from: [1.02, 0, 0], to: [1.1, -30, 0]}),
		// S133–S136: two lakes on the sheet; the spillway chute for 1 s when the water comes down
		draw(lakes, 'two lakes', (d, l) => <TwoLakes lakes={at(w0(134, 'two'), lakes, l)} pump={at(w0(135, 'pumps'), lakes, l)} gen={at(w0(136, 'water'), lakes, l)} />, 'ILLUSTRATION', [1.0, 0, 0], [1.05, -20, 0], 'sheet'),
		// S137–S138: like the battery under your inverter, except it holds water
		draw(inv, 'inverter', (d, l) => <InverterMountain box={at(w0(137, 'inverter'), inv, l) - 20} water={at(w0(138, 'water'), inv, l)} />, 'ILLUSTRATION', [1.0, 0, 0], [1.04, 0, 0], 'sheet'),
		// S139–S140: Pinnapuram, near Kurnool: the pin, then the real place from space
		shot(pin, 'kurnool pin', (d, l) => (
			<MapScene keys={[{...camFit([LL.north, LL.south], 120, 0)}, {...camFit([LL.kurnool], 300, 80), zoom: 1.8}]} pins={[{ll: LL.kurnool, at: at(w0(139, 'kurnool'), pin, l), label: 'KURNOOL', sub: 'ANDHRA PRADESH'}]} />
		)),
		shot(pre(w0(139, 'pinnapuram')), 'pinnapuram s2', (d) => (
			<Cam dur={d} from={[1.0, 0, 0]} to={[1.45, 60, 40]} ease={(t) => t}>
				<Img src={staticFile('assets/media/photos/s01_pinnapuram.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</Cam>
		), {credit: CR.s2, tag: 'SATELLITE IMAGE'}),
		// S141–S145: north to Tehri: the dam, the cavern's machines, the banner, the engineers, all four units
		clip(pre(w0(141, 'tehri')), 'f05_9', {from: [1.02, 0, 0], to: [1.1, 0, 0]}),
		clip(pre(s0(142)), 'f05_70', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(142, 'turn')), 'f05_95', {from: [1.04, 0, 0], to: [1.1, 0, 0]}),
		clip(pre(w0(143, 'variable')), 'f05_119', {from: [1.0, 0, 0], to: [1.04, 0, 0]}),
		clip(pre(s0(144)), 'f05_118', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(144, 'fixed')), 'f05_120', {from: [1.04, 0, 0], to: [1.1, 0, 0]}),
		clip(pre(s0(145)), 'f05_106', {from: [1.02, 0, 0], to: [1.1, -20, 0]}),
		// S146–S148: the H2 set piece: the runner pumps, slows, stops, turns the other way
		// (render frame 120 lands on "uphill"; the slow begins at 240, the reverse at 420)
		shot(pre(s0(146)), 'H2 runner', (d, l) => <Hero name="H2_runner" dur={d} startAt={Math.max(0, 2.0 - (w0(147, 'uphill') - pre(s0(146)) - l) / 60)} />, {tag: 'ILLUSTRATION · SIMPLIFIED'}),
		// S149–S153: how many does India have
		draw(bar, 'storage bar', (d, l) => <StorageBar fillAt={at(w0(150, 'seven'), bar, l)} greyAt={at(w0(152, 'gujarat'), bar, l)} buildAt={at(w0(153, 'sixteen'), bar, l)} />, undefined, [1.0, 0, 0], [1.04, 0, 0]),
		// S154–S155: you might say, Kishore, why not just batteries
		clip(pre(s0(154)), 'f05_26', {from: [1.04, 0, 0], to: [1.12, 30, 0]}),
		// S156–S157: California's evening swing
		draw(cal, 'california', (d, l) => <Swing at={at(w0(156, 'california'), cal, l)} shrink={at(w0(157, 'twenty'), cal, l)} />, 'ILLUSTRATION', [1.0, 0, 0], [1.04, 0, 0]),
		// S158–S161: and India? the glass and the bucket
		draw(glass, 'glass bucket', (d, l) => <GlassBucket glass={at(w0(160, 'twenty'), glass, l)} bucket={at(w0(161, 'hundred'), glass, l)} />, 'ILLUSTRATION · EAC-PM FIGURES', [1.0, 0, 0], [1.05, 0, 0]),
		// S162–S164: big plans, a long way to go
		clip(pre(s0(162)), 'f05_95', {from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(s0(164)), 'f05_120', {from: [1.08, 0, 0], to: [1.0, 0, 0]}),
		// S165–S170: a new machine joins the grid: the data hall; the same at noon and at 7:30
		clip(racks, 'px_racks', {tag: 'ILLUSTRATIVE FOOTAGE', from: [1.0, 0, 0], to: [1.14, 0, 0]}),
		shot(pre(s0(168)), 'two clocks', (d, l) => (
			<AbsoluteFill>
				<Clip name="px_racks" dur={d} startAt={8} from={[1.14, 0, 0]} to={[1.24, -60, 0]} ease={(t) => t} style={{filter: 'brightness(0.55) blur(3px)'}} />
				<TwoClocks same={at(w0(168, 'same'), pre(s0(168)), l)} />
			</AbsoluteFill>
		), {credit: CR.px, tag: 'ILLUSTRATIVE FOOTAGE'}),
		// S171–S173: the reply to Parliament (Business Standard's report of it), the number nearly doubled
		clip(pre(s0(171)), 'f01_13', {startAt: 0.5, from: [1.1, 0, 0], to: [1.16, -30, 0]}),
		// S174–S178: served by renewables? at noon, sure; at seven, gone; the load lands on the machines
		draw(band, 'band', (d, l) => (
			<DayGraph demandFrom={-200} wedgeFrom={-200} netFrom={-200} drainFrom={at(w0(176, 'seven'), band, l)} drainTo={at(w0(177, 'gone'), band, l) + 20} />
		), 'ILLUSTRATION · OUR CALCULATION', [1.0, 0, 0], [1.05, 0, 0]),
		// S179–S180: a number to remember: 300 GW next summer
		clip(pre(s0(179)), 'f02_6', {grade: 'night', from: [1.02, 0, 0], to: [1.1, 0, 0]}),
		// S181: tonight, when you switch on your fan
		clip(pre(s0(181)), 'f03_15', {grade: 'night', from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		clip(pre(w0(181, 'switch')), 'f03_25_26', {from: [1.02, 0, 0], to: [1.06, 0, 0]}),
		shot(pre(w0(181, 'fan')), 'landing fan', (d) => <Fan3D start={0} push={[0, d]} />),
		// S182–S185: the boiler climbing back (H1), the steel growing, Tehri's water falling (H2), for you
		shot(pre(s0(182)), 'H1 climb', (d) => <Hero name="H1_header" dur={d} startAt={3.0} />, {tag: 'ILLUSTRATION'}),
		shot(pre(w0(184, 'tehri')), 'H2 falling', (d) => <Hero name="H2_runner" dur={d} startAt={7.2} />, {tag: 'ILLUSTRATION · SIMPLIFIED'}),
		clip(pre(w0(185, 'for')), 'f03_20', {grade: 'night', from: [1.02, 0, 0], to: [1.08, 0, 0]}),
		// S186–S187: the saying over the plant at blue hour
		clip(pre(s0(186)), 'f03_31', {grade: 'none', startAt: 1.0, from: [1.04, 0, 0], to: [1.08, 0, 0], rate: 0.5}),
		// S188–S192: the yardstick
		draw(yard, 'yardstick', (d, l) => <GlassBucket glass={at(w0(188, 'yardstick'), yard, l)} bucket={at(w0(190, 'hundred'), yard, l)} />, 'ILLUSTRATION · EAC-PM FIGURES', [1.0, 0, 0], [1.04, 0, 0]),
		// S193–S196: the town at night; the pill on "subscribe"; the question
		clip(pre(s0(193)), 'f03_274', {grade: 'night', from: [1.0, 0, 0], to: [1.06, 0, 0], rate: 0.5}),
		clip(pre(s0(195)), 'f03_66', {grade: 'night', from: [1.0, 0, 0], to: [1.05, 0, 0], rate: 0.5}),
		// S197–S198: the plant at blue hour, the sign-off
		clip(pre(s0(197)), 'f03_31', {grade: 'none', from: [1.0, 0, 0], to: [1.03, 0, 0], rate: 0.5}),
	],
	overlays: [
		tag(w0(139, 'pinnapuram'), s1(139) + 10, 'PINNAPURAM', 140, 760, 64, C.accent),
		cnt(w0(139, 'one'), w0(139, 'one') + 70, s1(140), 1680, 'MW', 140, 120, 110, C.cyan),
		tag(w0(140, 'twenty'), s1(140) + 10, 'SINCE 2025', 140, 290, 48, C.ink),
		tag(w0(141, 'uttarakhand'), s1(141) + 10, 'TEHRI · UTTARAKHAND', 140, 760, 56, C.ink),
		tag(w0(142, 'four'), s1(142), '4 MACHINES · TURN BOTH WAYS', 140, 760, 48, C.ink),
		tag(w0(145, 'four'), s1(145) + 10, 'ALL 4 RUNNING', 140, 760, 56, C.accent),
		tag(w0(156, 'california'), s1(157) + 10, 'CALIFORNIA · 10+ GW OF BATTERIES', 140, 120, 48, C.ink),
		tag(w0(159, 'two'), s1(159) + 10, 'INDIA · 2.7 GW OF BATTERIES', 140, 120, 48, C.ink),
		tag(w0(167, 'seven'), s1(167) + 10, '7:30 PM?', 140, 120, 64, C.accent, true),
		cnt(w0(171, 'twenty'), w0(171, 'twenty') + 70, s1(171) + 10, 26.3, 'GW BY 2031-32', 140, 120, 96, C.accent),
		tag(w0(171, 'parliament'), s1(172), 'REPLY TO PARLIAMENT, JULY 2026', 140, 860, 44, C.dim),
		tag(w0(172, 'thirteen'), s1(173) + 10, 'MARCH ESTIMATE · 13.56 GW', 140, 290, 48, C.ink),
		tag(w0(173, 'doubled'), s1(173) + 10, 'NEARLY DOUBLED', 140, 400, 56, C.accent),
		tag(w0(178, 'machines'), s1(178) + 10, 'ON THE SAME MACHINES', 260, 780, 48, C.accent),
		cnt(w0(180, 'three'), w0(180, 'three') + 70, s1(180) + 10, 300, 'GW · NEXT SUMMER', 140, 120, 110, C.accent),
		lab(w0(186, 'power'), s1(187) + 40, 'saying', <Saying l2={w0(187, 'nation') - w0(186, 'power')} />),
		tag(w0(188, 'yardstick'), s1(190) + 10, 'YARDSTICK', 140, 120, 64, C.accent),
		tag(w0(191, 'watch'), s1(192) + 20, "WATCH: NEXT SUMMER'S PEAK · CERC TRIALS", 140, 120, 56, C.accent),
		lab(w0(193, 'subscribe') - 6, w0(193, 'subscribe') + 210, 'subscribe pill', <SubscribePill press={36} />),
		lab(w0(196, 'when') - 6, s1(196) + 60, 'question', <Question />),
	],
};

