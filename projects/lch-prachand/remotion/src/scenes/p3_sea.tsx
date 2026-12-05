import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {Part} from '../Film';
import {Drift, ez, Label, Place, tw} from '../parts/kit';
import {heightAt, TenBreaths} from '../parts/air';
import {M1Rotor, M2Engine, M3Curves, SeaLevel} from '../parts/made';
import {s0, s1, w0, w1} from '../timing';
import {HEIGHTS} from './heights';
import {CALC, dd, FILE, ILL, lab, ph, rel, shot} from './common';
import {LEH, SEA, have} from './stills';

// S46-S71: zero metres, Marina Beach, then the two starving breaths (blades, engines) and the name (P09, P20).
// The one warm scene: the beach in the 'sea' grade. The made shots share one air (the tape's height).

const useH = (at: number): number => heightAt(HEIGHTS, useCurrentFrame() + at - 12);

const M1: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame() + at - 12;
	const h = useH(at);
	return (
		<M1Rotor
			h={h}
			pitch={tw(f, w0(56, 'bite'), w1(56, 'harder'), 0, 1, ez.sweep)}
			power={tw(f, w0(56, 'costs'), w1(56, 'power'), 0, 1, ez.sweep)}
			labelsAt={{lift: rel(s0(51), at), liftOut: rel(w0(53, 'six'), at) - 20, bite: rel(w0(56, 'bite'), at), power: rel(w0(56, 'costs'), at)}}
		/>
	);
};
const M2: React.FC<{at: number}> = ({at}) => <M2Engine h={useH(at)} inAt={rel(w0(59, 'less'), at)} outAt={rel(w0(59, 'power'), at)} />;
const M3: React.FC<{at: number}> = ({at}) => (
	<M3Curves h={useH(at)} draw={rel(s0(60), at)} cross={rel(w0(61, 'hands'), at)} loads={[rel(w0(62, 'fuel'), at), rel(w0(62, 'gun'), at), rel(w0(62, 'rockets'), at)]} />
);


/** the name, with its first word lit: "the name says the first part" */
const LightName: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const k = (d: number) => tw(f, at + d, at + d + 18, 0, 1, ez.arrive);
	const words = ['LIGHT', 'COMBAT', 'HELICOPTER'];
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}>
			{words.map((w, i) => (
				<span
					key={w}
					style={{
						fontFamily: "'EB Garamond', Georgia, serif",
						fontWeight: 600,
						fontSize: 104,
						letterSpacing: 8,
						margin: '0 22px',
						color: i === 0 ? '#ffffff' : 'rgba(243,246,250,0.55)',
						textShadow: i === 0 ? '0 0 36px rgba(169,220,255,0.9), 0 4px 24px rgba(0,0,0,0.9)' : '0 4px 24px rgba(0,0,0,0.9)',
						opacity: k(i * 8),
					}}
				>
					{w}
				</span>
			))}
		</div>
	);
};

export const p3: Part = {
	shots: [
		have(SEA) ? ph(s0(46), SEA, {grade: 'sea', hard: true, from: [1.0, 0, 0], to: [1.12, 0, -20]}) : shot(s0(46), 'sea level', () => <SeaLevel />, {tag: ILL, hard: true}),
		shot(s0(50), 'M1 rotor', () => <M1 at={s0(50)} />, {tag: ILL}),
		shot(s0(57), 'M2 engine', () => <M2 at={s0(57)} />, {tag: ILL}),
		shot(s0(60), 'M3 curves', () => <Drift><M3 at={s0(60)} /></Drift>, {tag: ILL}),
		ph(s0(63), LEH, {from: [1.02, 0, 0], to: [1.14, 30, 0]}),
		dd(s0(65), 'd26', {tag: FILE}),
		dd(s0(66), 'd69', {tag: 'MI-17 · FILE', grade: 'past', startAt: 2}),
		dd(s0(67), 'd55', {tag: 'MI-17 · FILE', grade: 'past', then: ['d56', 'd57']}),
		dd(s0(68), 'd73', {credit: 'VIDEO: DD INDIA · HAL', then: ['d74']}),
		dd(w0(69, 'light'), 'd75'),
		dd(w0(69, 'engines'), 'd82', {startAt: 0.3, from: [1.1, 0, 0], to: [1.2, -30, 0]}),
		dd(s0(70), 'd132', {from: [1.0, 0, 0], to: [1.08, 0, 0]}),
	],
	overlays: [
		lab(s0(46), s1(47) + 40, 'marina', <Place at={s0(47)} text="Marina Beach" sub="CHENNAI · SEA LEVEL" warm />),
		lab(s0(48), s1(49) + 20, 'full breath', <TenBreaths at={w0(48, 'lungs')} gone={0} goneAt={1e9} caption="A FULL BREATH" />),
		lab(w0(53, 'six'), s1(55), 'six in ten', <TenBreaths at={w0(53, 'six')} gone={4} goneAt={w0(53, 'six') + 10} y={880} caption="AT 5,000 m · 6 IN 10" />),
		lab(w0(53, 'six'), s1(55), 'calc tag', <div style={{position: 'absolute', left: 190, top: 110, fontFamily: "'Inter Tight'", fontWeight: 700, fontSize: 30, letterSpacing: 2, color: '#a8b4c4', background: 'rgba(3,7,13,0.7)', padding: '6px 14px'}}>{CALC} · STANDARD ATMOSPHERE</div>),
		lab(w0(64, 'chest'), s1(64) + 30, 'chest', <Label at={w0(64, 'chest')} text="THE FIRST FEW STAIRS" x={190} y={820} />),
		lab(w0(65, 'two'), s1(65) + 10, 'two places', <Label at={w0(65, 'two')} text="BLADES · ENGINES" x={960} y={820} align="center" size={56} />),
		lab(w0(71, 'light'), s1(71) + 60, 'name', <LightName at={w0(71, 'light')} />),
	],
};
