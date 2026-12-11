import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {ez, tw} from './kit';
import {s0, w0} from '../timing';
import META from '../plates.json';

// 2.5D heroes (owner, 11 DEC: "Why not 2.5D?"). Blender Cycles renders each part once as a still or a cut-out with its
// shadow (scripts/blender/electronics_hero.py, PLATES=1); here the parts move, the layers drop and the camera pushes,
// all as pure functions of the film frame. Points and boxes are 1920x1080 pixels (scripts/plates_meta.py).

type Shot = keyof typeof META;
type XY = [number, number];
const pt = (s: Shot, k: string): XY => (META[s].points as Record<string, number[]>)[k] as XY;
const box = (s: Shot, k: string): number[] => (META[s].box as Record<string, number[]>)[k];
const hot = (s: Shot, k: string): number[] => (META[s].hot as Record<string, number[]>)[k];
const sm = (x: number) => {
	const t = Math.min(1, Math.max(0, x));
	return t * t * (3 - 2 * t);
};

const P: React.FC<{s: Shot; n: string; op?: number; dx?: number; dy?: number; clip?: string}> = ({s, n, op = 1, dx = 0, dy = 0, clip}) =>
	op <= 0 ? null : (
		<Img
			src={staticFile(`assets/media/plates/${s}__${n}.png`)}
			style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: op, transform: `translate(${dx}px, ${dy}px)`, clipPath: clip}}
		/>
	);

/** a push about a point: z the scale, (cx, cy) the point that stays put */
const Lens: React.FC<{z: number; c: XY; children: React.ReactNode}> = ({z, c, children}) => (
	<AbsoluteFill style={{overflow: 'hidden', background: '#060d0d'}}>
		<AbsoluteFill style={{transformOrigin: `${c[0]}px ${c[1]}px`, transform: `scale(${z})`}}>{children}</AbsoluteFill>
	</AbsoluteFill>
);

/** S20 "Let's take it apart, layer by layer": the phone on the mat, then its four layers slide out into a row */
export const LaidOut: React.FC<{seqStart: number}> = ({seqStart}) => {
	const G = seqStart + useCurrentFrame();
	const go = w0(20, 'apart') - 6; // the parts start to move on "apart"
	const swap = tw(G, go - 4, go, 0, 1, ez.lin); // the whole phone gives way to its parts, stacked where it lay (the same picture)
	const order = ['back', 'frame', 'battery', 'board'];
	const keyOf: Record<string, string> = {back: 'back', frame: 'frame', battery: 'battery', board: 'board'};
	const slide = (i: number) => tw(G, go + i * 9, go + i * 9 + 46, 0, 1, ez.cam);
	const end = go + 3 * 9 + 46;
	const row = tw(G, end + 4, end + 16, 0, 1, ez.lin); // the row as Cycles lit it, every shadow true
	const z = tw(G, seqStart, end, 1.45, 1.0, ez.cam) * tw(G, end, end + 400, 1, 1.05, ez.lin);
	const c: XY = [960, 560];
	return (
		<Lens z={z} c={c}>
			<P s="laid_out" n="desk" />
			{[...order].reverse().map((n) => {
				const k = slide(order.indexOf(n));
				const a = pt('laid_out', `${keyOf[n]}@a`);
				const r = pt('laid_out', `${keyOf[n]}@r`);
				const dx = (a[0] - r[0]) * (1 - k);
				const dy = (a[1] - r[1]) * (1 - k);
				if (n !== 'back') return <P key={n} s="laid_out" n={n} op={swap} dx={dx} dy={dy} />;
				// the back's sheen changes as it moves out from under the lamp: its two looks cross over the slide
				const sheen = sm((k - 0.04) / 0.26); // quick, while it moves fast: the two looks never sit side by side
				const ra = pt('laid_out', 'back@a');
				return (
					<React.Fragment key={n}>
						<P s="laid_out" n="back_a" op={swap * (1 - sm((k - 0.12) / 0.26))} dx={(r[0] - ra[0]) * k} dy={(r[1] - ra[1]) * k} />
						<P s="laid_out" n="back" op={swap * sheen} dx={dx} dy={dy} />
					</React.Fragment>
				);
			})}
			<P s="laid_out" n="assembled" op={1 - swap} />
			<P s="laid_out" n="row" op={row} />
		</Lens>
	);
};

/** S82-S89: the ten-layer board, cut open. Layers drop one by one; the laser drills, copper fills; one sheet slips
 *  on "miss" and the sheets above go red on "scrap". The cues match the Blender scene's. */
export const StackPlates: React.FC<{seqStart: number; dur: number; part: 'build' | 'drill'}> = ({seqStart, dur, part}) => {
	const G = seqStart + useCurrentFrame();
	const n = 10;
	const d0 = s0(82) - 120;
	const d1 = w0(83, 'insulation');
	const drills: [number, number][] = [
		[w0(87, 'each') + 4, w0(87, 'filled')],
		[w0(88, 'drill') - 10, w0(88, 'fill') - 20],
		[w0(88, 'hole', 1) - 10, w0(88, 'fill') + 10],
	];
	const miss = w0(89, 'miss') - 8;
	const scrap = w0(89, 'scrap') - 24;
	const drop = (k: number) => sm((G - k) / 26);
	const dropY = (name: string, t: number) => (pt('stack', `${name}_up`)[1] - pt('stack', name)[1]) * (1 - t);
	const off = sm((G - miss) / 30);
	const shift = pt('stack', 'L6_off')[0] - pt('stack', 'L6')[0];
	const rr = sm((G - scrap) / 40);
	const top = drop(d1);
	let laser: {x: number; y: number} | null = null;
	const vias = drills.map(([a0, a1], k) => {
		const b = box('stack', `via${k}`);
		if (G >= a0 && G < a1 - 6) laser = {x: (b[0] + b[2]) / 2, y: b[1]};
		const g = tw(G, a1 - 30, a1 + 11, 0, 1, ez.lin); // the copper climbs the hole, bottom to top
		return <P key={k} s="stack" n={`via${k}`} op={g > 0 ? 1 : 0} clip={`inset(${(1 - g) * 100}% 0 0 0)`} />;
	});
	// the camera: the whole block while it builds; then in toward the first column as it is drilled
	const v0 = box('stack', 'via0');
	const z = part === 'build' ? tw(G, seqStart, seqStart + dur, 1.0, 1.07, ez.lin) : tw(G, seqStart, seqStart + dur, 1.08, 1.2, ez.lin);
	const c: XY = part === 'build' ? [960, 560] : [(v0[0] + v0[2]) / 2 + 200, 520];
	const L = laser as {x: number; y: number} | null;
	const flick = L ? 0.85 + 0.15 * ((G * 7919) % 5) / 4 : 0; // the beam's shimmer, a pure function of the frame
	return (
		<Lens z={z} c={c}>
			<P s="stack" n="desk" />
			{Array.from({length: n}, (_, i) => {
				const t = drop(d0 + (i * (d1 - d0)) / (n + 1));
				const dx = i === 6 ? shift * off : 0;
				return (
					<React.Fragment key={i}>
						<P s="stack" n={`L${i}`} op={t > 0 ? 1 : 0} dx={dx} dy={dropY(`L${i}`, t)} />
						{i >= 6 ? <P s="stack" n={`L${i}_red`} op={rr} dx={i === 6 ? shift * off - shift : 0} /> : null}
					</React.Fragment>
				);
			})}
			<P s="stack" n="top" op={top > 0 ? 1 - rr * 0.0 : 0} dy={(pt('stack', 'top_up')[1] - pt('stack', 'top')[1]) * (1 - top)} />
			{vias}
			{L ? (
				<div
					style={{
						position: 'absolute',
						left: L.x - 3,
						top: 0,
						width: 6,
						height: L.y + 8,
						background: 'linear-gradient(#ffd9f4, #ff5fd2)',
						boxShadow: `0 0 ${18 * flick}px 6px rgba(255,80,200,${0.55 * flick})`,
						opacity: flick,
					}}
				/>
			) : null}
			{L ? <div style={{position: 'absolute', left: L.x - 22, top: L.y - 14, width: 44, height: 28, borderRadius: '50%', background: 'radial-gradient(#fff 0%, rgba(255,120,220,0.8) 35%, rgba(255,80,200,0) 70%)', opacity: flick}} /> : null}
		</Lens>
	);
};

/** S132 "if one sheet is uneven, two metal films touch inside, and the part shorts out. Dead." */
export const MlccShort: React.FC<{seqStart: number; dur: number}> = ({seqStart, dur}) => {
	const G = seqStart + useCurrentFrame();
	const t1 = w0(132, 'uneven');
	const t2 = w0(132, 'touch');
	const t3 = w0(132, 'shorts');
	const bump = tw(G, t1 - 4, t1 + 10, 0, 1, ez.lin);
	const spark = tw(G, t2 - 2, t2 + 4, 0, 1, ez.lin);
	const dead = tw(G, t3 + 6, t3 + 22, 0, 1, ez.lin);
	const sp = hot('mlcc_c', 'spark');
	const flash = tw(G, t2, t2 + 3, 0, 1, ez.lin) * tw(G, t2 + 3, t2 + 24, 1, 0, ez.lin);
	// each plate keeps its own Cycles camera; the push hides the step between them
	const za = tw(G, seqStart, t1 + 10, 1.0, 1.18, ez.lin);
	const zb = tw(G, t1 - 4, seqStart + dur, 1.0, 1.08, ez.lin);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#060d0d'}}>
			<Lens z={za} c={[960, 540]}>
				<P s="mlcc_c" n="a" />
			</Lens>
			<AbsoluteFill style={{opacity: bump}}>
				<Lens z={zb} c={[sp[0], sp[1]]}>
					<P s="mlcc_c" n="bump" />
					<P s="mlcc_c" n="spark" op={spark * (1 - dead)} />
					<P s="mlcc_c" n="dead" op={dead} />
					<div
						style={{
							position: 'absolute',
							left: sp[0] - 420,
							top: sp[1] - 420,
							width: 840,
							height: 840,
							borderRadius: '50%',
							background: 'radial-gradient(rgba(255,244,220,0.95) 0%, rgba(255,190,110,0.55) 18%, rgba(255,150,60,0) 60%)',
							opacity: flash,
							mixBlendMode: 'screen',
						}}
					/>
				</Lens>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** S127: the real scan, broken open; a slow push, then the second angle */
export const ScanPlates: React.FC<{seqStart: number; dur: number}> = ({seqStart, dur}) => {
	const G = seqStart + useCurrentFrame();
	const mid = seqStart + dur * 0.55;
	const b = tw(G, mid - 18, mid + 18, 0, 1, ez.lin);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#060d0d'}}>
			<Lens z={tw(G, seqStart, mid + 18, 1.0, 1.1, ez.lin)} c={[960, 540]}>
				<P s="scan" n="a" />
			</Lens>
			<AbsoluteFill style={{opacity: b}}>
				<Lens z={tw(G, mid - 18, seqStart + dur, 1.04, 1.12, ez.lin)} c={[960, 540]}>
					<P s="scan" n="b" />
				</Lens>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** S40-S41 "Green, flat, smaller than your palm… chips… hundreds of little blocks, each smaller than a grain of rice":
 *  the dolly's three stops, each a Cycles still, joined by pushes and dissolves */
export const BoardMacro: React.FC<{seqStart: number; dur: number}> = ({seqStart, dur}) => {
	const G = seqStart + useCurrentFrame();
	const h = w0(41, 'hundreds');
	const r = w0(41, 'grain');
	const b = tw(G, h - 22, h - 4, 0, 1, ez.lin);
	const c = tw(G, r - 30, r - 10, 0, 1, ez.lin);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#060d0d'}}>
			<Lens z={tw(G, seqStart, h - 4, 1.0, 1.22, ez.lin)} c={[860, 560]}>
				<P s="board_macro" n="a" />
			</Lens>
			<AbsoluteFill style={{opacity: b}}>
				<Lens z={tw(G, h - 22, r - 10, 1.0, 1.12, ez.lin)} c={[1100, 500]}>
					<P s="board_macro" n="b" />
				</Lens>
			</AbsoluteFill>
			<AbsoluteFill style={{opacity: c}}>
				<Lens z={tw(G, r - 30, seqStart + dur, 1.0, 1.1, ez.lin)} c={[700, 520]}>
					<P s="board_macro" n="c" />
				</Lens>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
