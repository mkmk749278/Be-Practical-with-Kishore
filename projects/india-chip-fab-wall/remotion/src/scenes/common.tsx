import React from 'react';
import {AbsoluteFill, Img, Loop, staticFile, useCurrentFrame} from 'remotion';
import type {Overlay, Shot} from '../Film';
import {Clip, Count, Credit, Hero, Honesty, Insert, Label, Photo, Plate, Print, ez, tw, useSpring} from '../parts/kit';
import {C, F} from '../theme';
import {s0, w0} from '../timing';

/** cutaways land 9 frames (0.15 s) before their word (§9.5) */
export const pre = (f: number): number => f - 9;

export const CR = {
	px: 'VIDEO: PEXELS',
	pxb: 'VIDEO: PIXABAY',
	pxp: 'PHOTO: PIXABAY',
	ucl: 'PHOTO: UCL MAPS · CC BY 2.0',
	tnw: 'PHOTO: THE NEXT WEB · CC BY-SA 2.0',
	streetcar: 'PHOTO: 4300STREETCAR · CC BY 4.0',
	llnl: 'PHOTO: LLNL',
	isro: 'PHOTO: ISRO · GODL-INDIA',
	nasa: 'IMAGE: NASA/GSFC/ASU',
	esa: 'IMAGE: ESA · CC BY-SA 3.0 IGO',
	ndtv: 'VIDEO: NDTV',
	tata: 'VIDEO: TATA ELECTRONICS',
	dt: 'VIDEO: DHOLERATIMES',
	ht: 'VIDEO: HINDUSTAN TIMES',
	micron: 'VIDEO: MICRON TECHNOLOGY',
	wikiWafer: 'PHOTO: WIKIMEDIA · CC BY 2.0',
	doeCleanroom: 'PHOTO: FERMILAB / U.S. DOE · PUBLIC DOMAIN',
	sdo: 'IMAGE: NASA/SDO · PUBLIC DOMAIN',
} as const;

/** a shot with an optional honesty tag and credit */
export const shot = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, opts: {tag?: string; credit?: string; hard?: boolean} = {}): Shot => ({
	at,
	name,
	hard: opts.hard,
	el,
	// drawn by Film outside the reframing, so they never drift off the frame
	fixed: (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{opts.tag ? <Honesty text={opts.tag} /> : null}
			{opts.credit ? <Credit text={opts.credit} /> : null}
		</AbsoluteFill>
	),
});

export const lab = (from: number, to: number, name: string, el: React.ReactNode): Overlay => ({from, to, name, el});

export const clip = (at: number, name: string, credit: string, startAt = 0, tag?: string, grade: 'day' | 'none' = 'day') =>
	shot(at, name, (d) => <Clip name={name} dur={d} startAt={startAt} grade={grade} />, {credit, tag});

/** our Blender hero shot whose second `startAt` falls on frame `at` (lead-corrected) */
export const hero = (at: number, name: string, startAt = 0, tag = 'ILLUSTRATION') =>
	shot(at, name, (d, l) => <Hero name={name} dur={d} startAt={Math.max(0, startAt - l / 60)} />, {tag});

export const photo = (at: number, src: string, credit: string, fit: 'cover' | 'contain' = 'contain') =>
	shot(at, src, (d) => <Photo src={src} dur={d} fit={fit} />, {credit});

export const insert = (at: number, name: string, credit: string, aspect = 16 / 9, startAt = 0, height = 760) =>
	shot(at, name, (d) => <Insert name={name} dur={d} aspect={aspect} startAt={startAt} height={height} />, {credit});

/** a drawing on the plate; `el` gets the shot's length and lead so it can turn word frames into its own */
export const draw = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, tag?: string, from?: [number, number, number], to?: [number, number, number], bg?: string) =>
	shot(at, name, (d, l) => (
		<Plate dur={d} seed={name} from={from} to={to} bg={bg}>
			{el(d, l)}
		</Plate>
	), {tag});

/** a real photograph laid on the bench as a print, with its honesty tag and credit (r05) */
export const print = (at: number, name: string, src: string, opts: {tilt?: number; width?: number; x?: number; credit?: string; tag?: string} = {}) =>
	shot(at, name, (d, l) => (
		<Plate dur={d} seed={name} from={[1.0, 0, 0]} to={[1.07, 0, -10]} bg="none">
			<Print src={src} at={l} tilt={opts.tilt} width={opts.width} x={opts.x} />
		</Plate>
	), {tag: opts.tag ?? 'ILLUSTRATIVE PHOTO', credit: opts.credit ?? 'PHOTO: PIXABAY'});

/** a stamp (NOT APPROVED…): lands with a spring on its word */
export const Stamp: React.FC<{at: number; text: string; color: string; x?: number; y?: number}> = ({at, text, color, x = 1340, y = 760}) => {
	const f = useCurrentFrame();
	const p = useSpring(at, 220, 14);
	if (f < at) {
		return null;
	}
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(-50%, -50%) rotate(-6deg) scale(${1.6 - 0.6 * p})`,
				opacity: p,
				border: `8px solid ${color}`,
				color,
				padding: '14px 34px',
				fontFamily: F.label,
				fontWeight: 800,
				fontSize: 64,
				letterSpacing: 6,
				background: 'rgba(3,7,13,0.55)',
				whiteSpace: 'nowrap',
			}}
		>
			{text}
		</div>
	);
};

/** Lower-thirds sit clear of YouTube's subtitles (a third of the audience reads them; viewer review r3 fix 2): the
 *  old rows y 760 / 820 / 860 move up to 570 / 640 / 690, ~25% larger, so even a two-row stack ends above 75% of the
 *  frame height. Tags placed higher (dates, names at the top) keep their place and size. */
export const lowY = (y: number, sub?: string): number => (y < 740 ? y : (y >= 850 ? 690 : y >= 800 ? 640 : 570) - (sub && y >= 800 ? 50 : 0));
export const tag = (from: number, to: number, text: string, x = 140, y = 760, size = 56, color: string = C.ink, mono = false, sub?: string): Overlay =>
	lab(from, to, 'tag ' + text, <Label at={0} text={text} x={x} y={lowY(y, sub)} size={y >= 740 ? Math.min(84, Math.round(size * 1.25)) : size} color={color} mono={mono} sub={sub} />);

export const cnt = (from: number, land: number, to: number, value: number, unit: string, x = 140, y = 200, size = 110, color: string = C.accent, startValue = 0, show?: number): Overlay =>
	lab(show ?? from, to, 'count ' + unit, <Count show={0} a={from - (show ?? from)} b={Math.max(12, land - from) + from - (show ?? from)} from={startValue} to={value} x={x} y={y} size={size} unit={unit} color={color} />);

export const stamp = (from: number, to: number, text: string, color: string, x?: number, y?: number): Overlay =>
	lab(from, to, 'stamp ' + text, <Stamp at={0} text={text} color={color} x={x} y={y !== undefined && y > 700 ? 640 : y} />);

/** the viewer's own objection, as they would say it to Kishore */
export const Ask: React.FC<{text: string}> = ({text}) => {
	const p = useSpring(0, 200, 16);
	return (
		<div style={{position: 'absolute', left: 140, top: 520, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: '0% 100%', opacity: p}}>
			<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 36, letterSpacing: 3, color: C.accent, marginBottom: 10, textShadow: '0 2px 10px rgba(0,0,0,0.9)'}}>YOU ASK KISHORE</div>
			<div style={{display: 'inline-block', fontFamily: F.label, fontWeight: 800, fontSize: 60, color: '#0d1117', background: C.ink, padding: '18px 34px', borderRadius: '28px 28px 28px 4px', boxShadow: '0 20px 60px rgba(0,0,0,0.6)', whiteSpace: 'nowrap'}}>
				{text}
			</div>
		</div>
	);
};
export const ask = (from: number, to: number, text: string): Overlay => lab(from, to, 'ask ' + text, <Ask text={text} />);

/** the big count in the middle of the frame ("One." "Two." "Three."): one word, huge, then gone */
export const Big: React.FC<{text: string; color?: string}> = ({text, color = C.ink}) => {
	const p = useSpring(0, 260, 18);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', pointerEvents: 'none'}}>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 260, color, transform: `scale(${1.25 - 0.25 * p})`, opacity: p, textShadow: '0 10px 60px rgba(0,0,0,0.85)'}}>{text}</div>
		</AbsoluteFill>
	);
};
export const big = (from: number, to: number, text: string, color?: string): Overlay => lab(from, to, 'big ' + text, <Big text={text} color={color} />);

/** the subscribe ask: a pill on "subscribe", pressed once, then breathing */
export const SubscribePill: React.FC<{press: number}> = ({press}) => {
	const f = useCurrentFrame();
	const p = useSpring(0);
	const pr = useSpring(press, 260, 16);
	const pressDown = tw(f, press, press + 6, 0, 1, ez.arrive);
	const pressUp = tw(f, press + 6, press + 16, 0, 1, ez.arrive);
	const tap = 1 - 0.06 * pressDown * (1 - pressUp);
	const glow = tw(f, press + 10, press + 60, 0, 1, ez.arrive);
	return (
		<div
			style={{
				position: 'absolute',
				left: 80,
				bottom: 130,
				transform: `translateY(${(1 - p) * 32}px)`,
				opacity: p,
				display: 'flex',
				alignItems: 'center',
				gap: 16,
				padding: '10px 14px 10px 12px',
				borderRadius: 999,
				background: 'rgba(13,17,23,0.92)',
				border: '2px solid rgba(238,243,248,0.16)',
				boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
			}}
		>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 52, height: 52, borderRadius: 999}} />
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, color: C.ink, letterSpacing: 0.8, whiteSpace: 'nowrap'}}>BE PRACTICAL WITH KISHORE</div>
			<div
				style={{
					fontFamily: F.label,
					fontWeight: 800,
					fontSize: 28,
					letterSpacing: 1.5,
					padding: '10px 22px',
					borderRadius: 999,
					whiteSpace: 'nowrap',
					color: pr > 0.5 ? C.ink : '#0d1117',
					background: pr > 0.5 ? '#ff3b3b' : C.ink,
					transform: `scale(${tap})`,
					boxShadow: `0 0 ${14 + 18 * glow}px rgba(255,59,59,${0.25 + 0.35 * glow * pr})`,
				}}
			>
				SUBSCRIBE
			</div>
		</div>
	);
};

export {Count, Label, s0, w0};

