// Drawings for the cold open, ch.1 and ch.2 (word_map.md). Every element sits on the steel bench (Plate) or on the
// official map; every value is a pure function of the local frame; every move goes one way and stops.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COUNTRIES} from '../../../../../lib/remotion/map/indiaGeo';
import {C, F} from '../theme';
import {ez, tw, useSpring} from './kit';

/** frames since `at`, eased in over `len` (0 before) */
const on = (f: number, at: number, len = 18): number => tw(f, at, at + len, 0, 1, ez.arrive);

/** a caption sitting on the bench: amber rule, text, a soft shadow (≥ 44 px when the voice points to it) */
export const Tab: React.FC<{text: string; x: number; y: number; at?: number; size?: number; color?: string; align?: 'left' | 'center'; mono?: boolean}> = ({
	text,
	x,
	y,
	at = 0,
	size = 48,
	color = C.ink,
	align = 'left',
	mono,
}) => {
	const f = useCurrentFrame();
	const p = on(f, at, 14);
	if (f < at) {
		return null;
	}
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(${align === 'center' ? '-50%' : '0'}, ${(1 - p) * 14}px)`,
				opacity: p,
				fontFamily: mono ? F.mono : F.label,
				fontWeight: mono ? 700 : 800,
				fontSize: size,
				letterSpacing: mono ? 0 : 1,
				color,
				whiteSpace: 'nowrap',
				background: 'rgba(10,8,6,0.78)',
				padding: `${size * 0.12}px ${size * 0.3}px`,
				borderLeft: `${Math.max(4, size / 10)}px solid ${color === C.ink ? C.accent : color}`,
				boxShadow: '0 12px 30px rgba(0,0,0,0.55)',
				textTransform: 'uppercase',
			}}
		>
			{text}
		</div>
	);
};

// ------------------------------------------------------------------ the twelve plants (S3–S5, S18–S24)
/** Twelve plant tiles on the bench. `countA..countB` light them one by one; `chipAt` slides the 3 nm processor in
 *  and the light stops short of it; `sortAt` sorts them into rows of 1 / 2 / 9; `runAt` dims seven, five stay lit
 *  (all in the packaging row). Shapes, not places: towns are pinned only where a claim names them. */
export const Plants: React.FC<{countA?: number; countB?: number; chipAt?: number; sortAt?: number; rowAt?: [number, number, number]; runAt?: number; packAt?: number}> = ({
	countA = -1,
	countB = 0,
	chipAt = 1e9,
	sortAt = 1e9,
	rowAt = [1e9, 1e9, 1e9],
	runAt = 1e9,
	packAt = 1e9,
}) => {
	const f = useCurrentFrame();
	const sort = tw(f, sortAt, sortAt + 40, 0, 1, ez.sweep);
	// grid home: 6 × 2 in the middle of the bench; sorted home: row 1 (one), row 2 (two), row 3 (nine)
	const grid = (i: number): [number, number] => [420 + (i % 6) * 190, 330 + Math.floor(i / 6) * 210];
	const sorted = (i: number): [number, number] => (i === 0 ? [900, 380] : [900 + (i - 1) * 190, 570]);
	const nineRow = (i: number): [number, number] => [860 + (i - 3) * 112, 760];
	const chip = on(f, chipAt, 30);
	const rowLabels: [string, string, number, number][] = [
		['1 · PRINTS SILICON', '1', 380, rowAt[0]],
		['2 · POWER & DISPLAY CHIPS', '2', 570, rowAt[1]],
		['9 · PACKAGING', '9', 760, rowAt[2]],
	];
	const running = (i: number) => i >= 3 && i <= 7; // five packaging plants
	return (
		<AbsoluteFill>
			{Array.from({length: 12}, (_, i) => {
				const [gx, gy] = grid(i);
				const [sx, sy] = i >= 3 ? nineRow(i) : sorted(i);
				const x = gx + (sx - gx) * sort;
				const y = gy + (sy - gy) * sort;
				const lit = countA < 0 ? 1 : tw(f, countA + ((countB - countA) * i) / 12, countA + ((countB - countA) * i) / 12 + 10, 0, 1, ez.arrive);
				const dim = f >= runAt && !running(i) ? tw(f, runAt, runAt + 20, 0, 0.72) : 0;
				const w = i >= 3 ? 150 * (1 - sort) + 100 * sort : 150;
				const glow = (1 - dim) * lit;
				const isFab = i === 0;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: 120, transform: 'translate(-50%,-50%)'}}>
						<div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#2a2520', border: `3px solid rgba(255,181,58,${0.15 + 0.75 * glow})`, boxShadow: `0 16px 30px rgba(0,0,0,0.6), 0 0 ${40 * glow}px rgba(255,181,58,${0.45 * glow})`}} />
						{/* the plant: a low hall with a roof line, a chimney-less clean building */}
						<svg width={w} height={120} style={{position: 'absolute', inset: 0}}>
							<rect x={w * 0.16} y={46} width={w * 0.68} height={46} fill={`rgba(255,181,58,${0.18 + 0.6 * glow})`} />
							<path d={`M${w * 0.12} 48 L${w * 0.5} 26 L${w * 0.88} 48`} fill="none" stroke={`rgba(244,239,230,${0.3 + 0.6 * glow})`} strokeWidth={4} />
							{isFab ? <circle cx={w * 0.5} cy={69} r={14} fill="none" stroke={C.ink} strokeOpacity={0.4 + 0.6 * glow} strokeWidth={3} /> : null}
						</svg>
					</div>
				);
			})}
			{rowLabels.map(([t, , y, at]) => (f >= at ? <Tab key={t} text={t} x={80} y={y - 30} at={at} size={44} /> : null))}
			{f >= packAt ? <Tab text="ALL FIVE: PACKAGING" x={900} y={850} at={packAt} size={52} color={C.accent} /> : null}
			{/* the 3 nm processor slides in at the right; the plants' light stops short of it */}
			{f >= chipAt ? (
				<div style={{position: 'absolute', left: 1640 + (1 - chip) * 260, top: 430, transform: 'translate(-50%,-50%)', opacity: chip}}>
					<div style={{width: 210, height: 210, background: 'linear-gradient(135deg,#3a3f48,#1d2026)', border: '3px solid #9aa2ad', borderRadius: 14, boxShadow: '0 30px 50px rgba(0,0,0,0.7)'}}>
						<div style={{margin: 34, height: 142, background: 'repeating-linear-gradient(90deg,#4a505a 0 3px,#2b2f37 3px 7px)', borderRadius: 6}} />
					</div>
					<div style={{marginTop: 16, textAlign: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 46, color: C.ink}}>3 nm</div>
				</div>
			) : null}
			{f >= chipAt ? <div style={{position: 'absolute', left: 1460, top: 310, width: 4, height: 260, background: `rgba(255,70,54,${0.8 * on(f, chipAt + 30, 20)})`}} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the phone, opened chip by chip (S1–S2, S17, S27–S30, S167, S170)
type PhoneProps = {
	open?: number; // the back lifts away from this frame
	procAt?: number; // the processor lights
	memAt?: number; // the memory lights and lifts with its tag
	memTag?: string;
	procLift?: number; // the processor lifts out
	procName?: number; // its name on the die face
	procTag?: number; // TSMC · 3 nm · TAIWAN
	coolAt?: number; // its light goes cool (S2 "Not in India.")
	whole?: boolean; // closed, the viewer's phone
};
export const Phone: React.FC<PhoneProps> = ({open = 0, procAt = 1e9, memAt = 1e9, memTag = 'PACKED IN SANAND, GUJARAT', procLift = 1e9, procName = 1e9, procTag = 1e9, coolAt = 1e9, whole}) => {
	const f = useCurrentFrame();
	const lift = whole ? 0 : tw(f, open, open + 40, 0, 1, ez.sweep);
	const proc = on(f, procAt, 20);
	const mem = on(f, memAt, 20);
	const pl = tw(f, procLift, procLift + 30, 0, 1, ez.sweep);
	const cool = on(f, coolAt, 24);
	const procCol = `rgba(${255 - 120 * cool},${181 - 10 * cool},${58 + 150 * cool},${proc})`;
	return (
		<AbsoluteFill style={{perspective: 2200}}>
			<div style={{position: 'absolute', left: 960, top: 560, width: 520, height: 1000, transform: 'translate(-50%,-50%) rotateX(38deg) rotateZ(-14deg)', transformStyle: 'preserve-3d'}}>
				{/* shadow on the bench */}
				<div style={{position: 'absolute', inset: 0, transform: 'translateZ(-2px) translate(30px,40px)', background: 'rgba(0,0,0,0.55)', borderRadius: 64, filter: 'blur(26px)'}} />
				{/* the board inside the frame */}
				<div style={{position: 'absolute', inset: 0, borderRadius: 64, background: '#15171b', border: '10px solid #3b3f46'}}>
					<div style={{position: 'absolute', left: 40, top: 60, right: 40, height: 520, borderRadius: 18, background: 'linear-gradient(160deg,#1e3a2c,#13261d)', boxShadow: 'inset 0 0 0 2px #2f5a44'}}>
						{/* traces */}
						<svg width="420" height="520" style={{position: 'absolute', left: 0, top: 0}}>
							{Array.from({length: 22}, (_, i) => (
								<path key={i} d={`M${12 + i * 19} 0 V${120 + (i % 5) * 40} H${210} V520`} stroke="#c9a14a" strokeOpacity={0.22} strokeWidth={2} fill="none" />
							))}
						</svg>
						{/* the processor at the centre */}
						<div style={{position: 'absolute', left: 130, top: 170, width: 170, height: 170, transform: `translateZ(${200 * pl}px)`, borderRadius: 10, background: 'linear-gradient(135deg,#3a3f48,#1d2026)', border: '3px solid #8e96a1', boxShadow: `0 0 ${60 * proc}px ${procCol}`}}>
							<div style={{margin: 26, height: 118, borderRadius: 4, background: 'repeating-linear-gradient(90deg,#4a505a 0 2px,#2b2f37 2px 6px)', opacity: 0.9}} />
							{f >= procName ? (
								<div style={{position: 'absolute', left: 0, right: 0, top: 64, textAlign: 'center', fontFamily: F.label, fontWeight: 800, fontSize: 22, color: C.ink, opacity: on(f, procName)}}>DIMENSITY 9400</div>
							) : null}
						</div>
						{/* the memory, lower left */}
						<div style={{position: 'absolute', left: 40, top: 380, width: 150, height: 90, transform: `translateZ(${160 * mem}px)`, borderRadius: 6, background: '#22252b', border: '3px solid #6d747e', boxShadow: `0 0 ${50 * mem}px rgba(255,181,58,${0.8 * mem})`}} />
						{/* other parts */}
						{[
							[250, 380, 110, 70],
							[40, 40, 90, 90],
							[300, 40, 80, 100],
						].map(([x, y, w, h], i) => (
							<div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 5, background: '#1f2227', border: '2px solid #4b5159'}} />
						))}
					</div>
					{/* the battery */}
					<div style={{position: 'absolute', left: 40, top: 610, right: 40, bottom: 40, borderRadius: 18, background: 'linear-gradient(180deg,#2b2d31,#202226)', border: '2px solid #3d4148'}} />
				</div>
				{/* the back cover, lifting away one way */}
				<div style={{position: 'absolute', inset: 0, borderRadius: 64, background: 'linear-gradient(150deg,#2a2c31,#16171a)', border: '10px solid #3b3f46', transformOrigin: '50% 0%', transform: `translateZ(${4 + 30 * lift}px) rotateX(${-115 * lift}deg)`, opacity: 1 - 0.85 * Math.max(0, lift - 0.6) / 0.4}}>
					<div style={{position: 'absolute', left: 50, top: 50, width: 170, height: 170, borderRadius: 40, background: '#101114', border: '4px solid #43474e'}} />
				</div>
			</div>
			{f >= memAt && memTag ? <Tab text={memTag} x={150} y={760} at={memAt + 10} size={52} color={C.accent} /> : null}
			{f >= procTag ? <Tab text="TSMC · 3 nm · TAIWAN" x={1180} y={300} at={procTag} size={56} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the map (official boundary) and its pins
/** lon/lat → map units (Lambert azimuthal equal-area at 80E 22N, 3 km a unit), as lib/remotion/map */
export const proj = (lon: number, lat: number): [number, number] => {
	const r = Math.PI / 180;
	const l = (lon - 80) * r;
	const p = lat * r;
	const p0 = 22 * r;
	const k = Math.sqrt(2 / (1 + Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l)));
	return [(6371 * k * Math.cos(p) * Math.sin(l)) / 3, (-6371 * k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l))) / 3];
};
export const PL = {
	sanand: proj(72.38, 22.99),
	dholera: proj(72.19, 22.25),
	mohali: proj(76.72, 30.7),
	morigaon: proj(92.34, 26.25),
} as const;
type MapCam = {x: number; y: number; z: number};
const WIDE: MapCam = {x: 80, y: -10, z: 0.88};
export type Pin = {at: [number, number]; from: number; label: string; sub?: string; side?: 'left' | 'right'; color?: string};

export const MapPins: React.FC<{cam: [MapCam, MapCam] | MapCam; camA?: number; camB?: number; pins: Pin[]; reveal?: number; extra?: (z: number) => React.ReactNode}> = ({cam, camA = 0, camB = 90, pins, reveal = 0, extra}) => {
	const f = useCurrentFrame();
	const [a, b] = Array.isArray(cam) ? cam : [cam, cam];
	const k = tw(f, camA, camB, 0, 1, ez.cam);
	const z = Math.exp(Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * k);
	const c = {x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z};
	const show = on(f, reveal, 24);
	const sw = 1 / z;
	return (
		<AbsoluteFill style={{background: '#0d0b09'}}>
			<svg width={1920} height={1080}>
				<g transform={`translate(960 540) scale(${z}) translate(${-c.x} ${-c.y})`}>
					{Object.entries(COUNTRIES)
						.filter(([key]) => key !== 'IND')
						.map(([key, ds]) => ds.map((d, i) => <path key={key + i} d={d} fill="#1b1814" stroke="#36302a" strokeWidth={1.2 * sw} />))}
					{COUNTRIES.IND.map((d, i) => (
						<path key={i} d={d} fill="#3a2e20" fillOpacity={0.6 + 0.4 * show} stroke={C.accent} strokeOpacity={0.5 + 0.5 * show} strokeWidth={2.2 * sw} />
					))}
					{extra ? extra(z) : null}
					{pins.map((p) => {
						const pp = on(f, p.from, 16);
						if (f < p.from) {
							return null;
						}
						const col = p.color ?? C.accent;
						const left = p.side === 'left';
						return (
							<g key={p.label} transform={`translate(${p.at[0]} ${p.at[1]}) scale(${sw})`} opacity={pp}>
								<circle r={26 * pp + 4} fill={col} fillOpacity={0.22} />
								<circle r={11} fill={col} stroke="#0d0b09" strokeWidth={3} />
								<g transform={`translate(${left ? -26 : 26} ${-10})`}>
									<text x={0} y={0} textAnchor={left ? 'end' : 'start'} fontFamily={F.label} fontWeight={800} fontSize={48} fill={C.ink} stroke="#0d0b09" strokeWidth={8} paintOrder="stroke">
										{p.label}
									</text>
									{p.sub ? (
										<text x={0} y={44} textAnchor={left ? 'end' : 'start'} fontFamily={F.label} fontWeight={700} fontSize={32} fill={C.dim} stroke="#0d0b09" strokeWidth={7} paintOrder="stroke">
											{p.sub}
										</text>
									) : null}
								</g>
							</g>
						);
					})}
				</g>
			</svg>
		</AbsoluteFill>
	);
};
export const MAPS = {
	wide: WIDE,
	gujarat: {x: (PL.sanand[0] + PL.dholera[0]) / 2 + 40, y: (PL.sanand[1] + PL.dholera[1]) / 2 - 10, z: 3.2} as MapCam,
	punjab: {x: PL.mohali[0] + 30, y: PL.mohali[1] + 20, z: 2.6} as MapCam,
};

// ------------------------------------------------------------------ the hair across the die grid (S6–S8)
export const Hair: React.FC<{hairAt?: number; numAt?: number; diveAt?: number}> = ({hairAt = 0, numAt = 1e9, diveAt = 1e9}) => {
	const f = useCurrentFrame();
	const lay = tw(f, hairAt, hairAt + 36, 0, 1, ez.sweep);
	const dive = tw(f, diveAt, diveAt + 150, 0, 1, ez.cam);
	const s = 1 + 1.6 * dive;
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '58% 52%'}}>
				<Dies />
				<svg width={1920} height={1080} style={{position: 'absolute'}}>
					{/* the hair: one dark strand laid across the wafer, left to right */}
					<path d="M-40 760 C 400 640, 900 600, 1980 380" stroke="#120d09" strokeWidth={30} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${lay} 1`} />
					<path d="M-40 752 C 400 632, 900 592, 1980 372" stroke="#6b5440" strokeOpacity={0.5} strokeWidth={6} fill="none" pathLength={1} strokeDasharray={`${lay} 1`} />
					{/* lines finer than dust on the die beside it */}
					{Array.from({length: 40}, (_, i) => (
						<line key={i} x1={1060 + i * 2.2} y1={520} x2={1060 + i * 2.2} y2={600} stroke={C.accent} strokeWidth={0.5} strokeOpacity={on(f, diveAt + 60 + i, 10)} />
					))}
				</svg>
			</AbsoluteFill>
			{f >= numAt ? <Tab text="HAIR · ABOUT 80,000 nm" x={140} y={180} at={numAt} size={60} mono /> : null}
			{f >= diveAt + 60 ? <Tab text="CHIP LINES · THOUSANDS OF TIMES THINNER" x={140} y={820} at={diveAt + 60} size={46} /> : null}
		</AbsoluteFill>
	);
};

/** a close patch of the wafer's die grid under amber light (the same look as H1) */
export const Dies: React.FC<{dark?: number[]; darkAt?: number; red?: number[]; redAt?: number; cutAt?: number; probeAt?: number}> = ({dark = [], darkAt = 1e9, red = [], redAt = 1e9, cutAt = 1e9, probeAt = 1e9}) => {
	const f = useCurrentFrame();
	const cut = tw(f, cutAt, cutAt + 40, 0, 1, ez.sweep);
	const cols = 9;
	const rows = 5;
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 30%, #6b4a1c, #2a2018 60%, #0f0c09)'}}>
			<div style={{position: 'absolute', left: 120, top: 120, width: 1680, height: 840, transform: 'perspective(2000px) rotateX(34deg)', transformOrigin: '50% 60%'}}>
				{Array.from({length: cols * rows}, (_, i) => {
					const x = (i % cols) * 186;
					const y = Math.floor(i / cols) * 168;
					const dk = dark.includes(i) ? on(f, darkAt, 20) : 0;
					const rd = red.includes(i) ? on(f, redAt, 20) : 0;
					const pr = f >= probeAt && f < probeAt + cols * rows * 2 ? (Math.floor((f - probeAt) / 2) === i ? 1 : 0) : 0;
					const gap = 6 + 26 * cut;
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: x + (i % cols - 4) * gap * 0.5,
								top: y + (Math.floor(i / cols) - 2) * gap * 0.5,
								width: 180,
								height: 162,
								background: rd
									? `rgba(${120 + 100 * rd},40,30,1)`
									: `linear-gradient(${120 + (i * 37) % 60}deg, rgba(255,190,90,${0.55 - 0.4 * dk}), rgba(120,90,200,${0.25 - 0.2 * dk}) 55%, rgba(255,150,60,${0.4 - 0.3 * dk}))`,
								boxShadow: pr ? `0 0 40px ${C.accent}` : 'inset 0 0 0 1px rgba(0,0,0,0.5)',
							}}
						>
							<div style={{position: 'absolute', inset: 22, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 2px, transparent 2px 9px)'}} />
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ money, talent (S9–S11)
export const Notes: React.FC<{at?: number}> = ({at = 0}) => {
	const f = useCurrentFrame();
	return (
		<div style={{position: 'absolute', left: 860, top: 120, width: 760, height: 560}}>
			{Array.from({length: 9}, (_, i) => {
				const p = on(f, at + i * 4, 14);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: 120 + (i % 3) * 8,
							top: 300 - i * 18 - (1 - p) * 60,
							width: 520,
							height: 230,
							opacity: p,
							transform: `rotate(${-6 + (i * 7) % 9}deg)`,
							background: 'linear-gradient(135deg,#d8b9a0,#b89077)',
							border: '6px solid #efe0d2',
							boxShadow: '0 14px 26px rgba(0,0,0,0.5)',
						}}
					>
						<div style={{position: 'absolute', right: 30, top: 24, fontFamily: F.label, fontWeight: 800, fontSize: 64, color: '#6b3f2f'}}>₹500</div>
						<div style={{position: 'absolute', left: 40, top: 40, width: 120, height: 150, borderRadius: 70, border: '4px solid rgba(107,63,47,0.45)'}} />
					</div>
				);
			})}
		</div>
	);
};

// ------------------------------------------------------------------ the step line (S35–S38, S45, S60–S61)
/** Two stairs climbing left to right: the world's best fabs and SCL Mohali one step below; TSMC a small step on the
 *  right (1987). `darkAt` takes the light out (the fire); `awayAt` sends the world's stair up out of frame (1998);
 *  `lightAt` turns the gap into violet light (S61). */
export const Steps: React.FC<{climbA?: number; climbB?: number; gapAt?: number; tsmcAt?: number; darkAt?: number; awayAt?: number; lightAt?: number}> = ({
	climbA = 0,
	climbB = 60,
	gapAt = 1e9,
	tsmcAt = 1e9,
	darkAt = 1e9,
	awayAt = 1e9,
	lightAt = 1e9,
}) => {
	const f = useCurrentFrame();
	const climb = tw(f, climbA, climbB, 0, 1, ez.sweep);
	const dark = on(f, darkAt, 30);
	const away = tw(f, awayAt, awayAt + 70, 0, 1, ez.sweep);
	const lt = on(f, lightAt, 30);
	const stair = (x0: number, y0: number, n: number, dy: number) => {
		let d = `M${x0} ${y0}`;
		for (let i = 0; i < n; i++) {
			d += ` h120 v${-dy}`;
		}
		return d + ' h120';
	};
	return (
		<AbsoluteFill style={{opacity: 1 - 0.75 * dark}}>
			<svg width={1920} height={1080}>
				<path d={stair(240, 860 - 520 * away, 6, 70)} stroke={C.ink} strokeWidth={10} fill="none" pathLength={1} strokeDasharray={`${climb} 1`} transform={`translate(0 ${-700 * away})`} />
				<path d={stair(240, 930, 5, 70)} stroke={C.accent} strokeWidth={14} fill="none" pathLength={1} strokeDasharray={`${climb} 1`} />
				{f >= gapAt ? <rect x={1070} y={440} width={120} height={70} fill={lt > 0 ? C.violet : C.accent} fillOpacity={0.35 + 0.4 * lt} style={{filter: lt > 0 ? `drop-shadow(0 0 ${30 * lt}px ${C.violet})` : undefined}} opacity={on(f, gapAt)} /> : null}
				{f >= tsmcAt ? <path d="M1560 780 h120 v-40 h120" stroke={C.dim} strokeWidth={8} fill="none" opacity={on(f, tsmcAt)} /> : null}
			</svg>
			{f >= climbA + 20 && away < 0.5 ? <Tab text="THE WORLD'S BEST FABS" x={1240} y={370 - 700 * away} at={climbA + 20} size={44} /> : null}
			{f >= climbA + 30 ? <Tab text="SCL MOHALI · 1980s" x={1240} y={590} at={climbA + 30} size={48} color={C.accent} /> : null}
			{f >= gapAt ? <Tab text={lt > 0 ? 'NOW: A DIFFERENT LIGHT' : 'ONE STEP BEHIND'} x={1240} y={470} at={gapAt} size={48} color={lt > 0 ? C.violet : C.ink} /> : null}
			{f >= tsmcAt ? <Tab text="TSMC · 1987" x={1560} y={800} at={tsmcAt} size={40} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ 7 FEB 1989 (S39–S42), labelled ILLUSTRATION
/** A fab hall at night; the sky turns red on `redAt`; fifteen small red lights come down the road from `engA`;
 *  grey dawn and smoke from `dawnAt`. Drawn, never a fake photograph. */
/** smooth value noise of the frame (deterministic, no trig): the fire's flicker */
const hash = (n: number): number => {
	const x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ ((n | 0) >>> 13);
	return ((Math.imul(x, 0xc2b2ae35) >>> 0) % 10007) / 10007;
};
const vnoise = (t: number): number => {
	const i = Math.floor(t);
	const u = t - i;
	const k = u * u * (3 - 2 * u);
	return hash(i) * (1 - k) + hash(i + 1) * k;
};

export const Fire: React.FC<{redAt?: number; engA?: number; engB?: number; dawnAt?: number}> = ({redAt = 0, engA = 1e9, engB = 1e9, dawnAt = 1e9}) => {
	const f = useCurrentFrame();
	const red = tw(f, redAt, redAt + 90, 0, 1, ez.sweep);
	const dawn = tw(f, dawnAt, dawnAt + 60, 0, 1, ez.sweep);
	// r04 (owner, 1 DEC): rising smoke, a flickering firelight on the skyline, fine archival grain
	const flick = 0.55 * vnoise(f / 5) + 0.3 * vnoise(f / 2.2 + 40) + 0.15 * vnoise(f / 1.1 + 90);
	const fire = red * (1 - dawn);
	const sky = dawn > 0 ? `linear-gradient(180deg, rgb(${70 + 40 * (1 - dawn)},${66},${64}) 0%, #2b2826 70%)` : `linear-gradient(180deg, rgb(${10 + 170 * red},${10 + 20 * red},${18}) 0%, rgb(${20 + 200 * red},${18 + 50 * red},${14}) 62%, #0b0806 63%)`;
	return (
		<AbsoluteFill style={{background: sky}}>
			<svg width={1920} height={1080}>
				<defs>
					<filter id="fire-smoke" x="0" y="0" width="100%" height="100%">
						<feTurbulence type="fractalNoise" baseFrequency="0.0035 0.006" numOctaves={4} seed={7} />
						<feColorMatrix values="0 0 0 0 0.03  0 0 0 0 0.025  0 0 0 0 0.02  0 0 0 3.2 -1.25" />
					</filter>
					<linearGradient id="fire-smoke-fade" x1="0" y1="1" x2="0" y2="0">
						<stop offset="0" stopColor="#fff" stopOpacity={0} />
						<stop offset="0.25" stopColor="#fff" stopOpacity={1} />
						<stop offset="1" stopColor="#fff" stopOpacity={0.35} />
					</linearGradient>
					<mask id="fire-smoke-mask">
						<rect x={0} y={0} width={1920} height={640} fill="url(#fire-smoke-fade)" />
					</mask>
					<radialGradient id="fire-glow" cx="0.5" cy="0.5" r="0.5">
						<stop offset="0" stopColor="#ffb347" stopOpacity={1} />
						<stop offset="0.45" stopColor="#ff6a1a" stopOpacity={0.55} />
						<stop offset="1" stopColor="#ff3a10" stopOpacity={0} />
					</radialGradient>
					<filter id="fire-grain" x="0" y="0" width="100%" height="100%">
						<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={(f % 97) + 1} />
						<feColorMatrix type="saturate" values="0" />
					</filter>
				</defs>
				{/* firelight behind the hall, breathing with the flames */}
				{fire > 0 ? <ellipse cx={960} cy={500} rx={1100} ry={330} fill="url(#fire-glow)" opacity={fire * (0.45 + 0.4 * flick)} /> : null}
				{/* dark smoke rising from the hall: the noise field drifts up, one way, never back */}
				{fire > 0 ? (
					<g mask="url(#fire-smoke-mask)" opacity={0.9 * fire}>
						<g transform={`translate(${-0.25 * f} ${-1.6 * f})`}>
							<rect x={-200} y={-200} width={2400} height={640 + 2.2 * f + 400} filter="url(#fire-smoke)" />
						</g>
					</g>
				) : null}
				{/* the hall and its stacks */}
				<path d="M300 700 V520 L520 470 L740 520 V470 L960 420 L1180 470 V520 L1400 470 L1620 520 V700 Z" fill={dawn > 0 ? '#191716' : '#080605'} />
				<rect x={1450} y={360} width={40} height={160} fill={dawn > 0 ? '#191716' : '#080605'} />
				{/* the roofline catches the flicker */}
				{fire > 0 ? (
					<path d="M300 520 L520 470 L740 520 V470 L960 420 L1180 470 V520 L1400 470 L1620 520" fill="none" stroke="#ff8a2a" strokeWidth={3} strokeOpacity={fire * (0.35 + 0.5 * flick)} style={{filter: 'drop-shadow(0 0 10px #ff7a1a)'}} />
				) : null}
				{dawn > 0
					? Array.from({length: 6}, (_, i) => <circle key={i} cx={900 + i * 60} cy={400 - i * 70 - dawn * 40} r={70 + i * 30} fill="#4d4945" fillOpacity={0.35 * dawn} />)
					: null}
				{/* the road and fifteen engines' lights */}
				<path d="M0 940 L1920 760" stroke="#1d1712" strokeWidth={60} />
				{Array.from({length: 15}, (_, i) => {
					const t = tw(f, engA + i * ((engB - engA) / 15), engA + i * ((engB - engA) / 15) + 120, 0, 1, ez.cam);
					if (f < engA + i * ((engB - engA) / 15) || dawn > 0) {
						return null;
					}
					const x = -40 + 1300 * t;
					return <circle key={i} cx={x} cy={940 - (x * 180) / 1920} r={9} fill="#ff3a2a" style={{filter: 'drop-shadow(0 0 12px #ff3a2a)'}} />;
				})}
				{/* fine archival grain over the whole scene, new each frame */}
				<rect x={0} y={0} width={1920} height={1080} filter="url(#fire-grain)" opacity={0.07} style={{mixBlendMode: 'overlay'}} />
			</svg>
			{f >= engA && dawn === 0 ? <Tab text={`${Math.min(15, Math.floor(tw(f, engA, engB, 0, 15, (t) => t)))} FIRE ENGINES`} x={140} y={180} at={engA} size={60} mono /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the calendar leaf (S43–S44, S55, S171, S176)
export const Calendar: React.FC<{years: string[]; at: number; per?: number; sub?: string}> = ({years, at, per = 8, sub}) => {
	const f = useCurrentFrame();
	const i = Math.max(0, Math.min(years.length - 1, Math.floor((f - at) / per) + 1));
	const flip = f >= at && i < years.length - 1 ? ((f - at) % per) / per : 0;
	const leaf = (t: string, z: number, rot = 0) => (
		<div style={{position: 'absolute', inset: 0, transformOrigin: '50% 0%', transform: `rotateX(${rot}deg)`, zIndex: z, background: C.paper, borderRadius: 12, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.label, fontWeight: 800, fontSize: t.length > 5 ? 108 : 150, color: C.pencil, whiteSpace: 'nowrap', backfaceVisibility: 'hidden'}}>
			{t}
		</div>
	);
	return (
		<AbsoluteFill style={{perspective: 1800}}>
			<div style={{position: 'absolute', left: 960, top: 520, width: 620, height: 400, transform: 'translate(-50%,-50%) rotateX(12deg)', transformStyle: 'preserve-3d'}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: -40, height: 60, background: C.fire, borderRadius: '12px 12px 0 0'}} />
				{leaf(years[Math.min(i + (flip > 0 ? 1 : 0), years.length - 1)], 1)}
				{flip > 0 ? leaf(years[i], 2, -170 * flip) : null}
			</div>
			{sub && f >= at + per * (years.length - 1) ? <Tab text={sub} x={960} y={790} at={at + per * (years.length - 1)} size={52} align="center" /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ three nodes, step by step (S52, S54, S138–S140, S147–S148)
export const Nodes: React.FC<{at: [number, number, number]; only90?: number; labels?: [string, string, string]}> = ({at, only90 = 1e9, labels = ['90 nm', '55 nm', '28 nm']}) => {
	const f = useCurrentFrame();
	const solo = on(f, only90, 20);
	return (
		<AbsoluteFill>
			{labels.map((t, i) => {
				const p = on(f, at[i], 20);
				if (f < at[i]) {
					return null;
				}
				const dim = i > 0 ? 1 - 0.7 * solo : 1;
				return (
					<div key={t} style={{position: 'absolute', left: 380 + i * 420, top: 700 - i * 150, width: 380, height: 150 + i * 150, opacity: p * dim, transform: `translateY(${(1 - p) * 40}px)`}}>
						<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#4a3b25,#2a2219)', borderTop: `8px solid ${C.accent}`, boxShadow: '0 30px 50px rgba(0,0,0,0.55)'}} />
						<div style={{position: 'absolute', left: 30, top: 20, fontFamily: F.mono, fontWeight: 700, fontSize: 84, color: i === 0 && solo > 0 ? C.accent : C.ink}}>{t}</div>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ a document on the bench (quotes verbatim)
/** One page, one push (Plate does the move). `lines` are the source's words; `hi` underlines line i from frame `at`. */
export const Page: React.FC<{head: string; source: string; lines: string[]; hi?: [number, number][]; blank?: number; blankAt?: number}> = ({head, source, lines, hi = [], blank = -1, blankAt = 1e9}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
			<div style={{width: 1240, padding: '60px 80px 70px', background: C.paper, transform: 'rotate(-1.5deg)', boxShadow: '0 40px 90px rgba(0,0,0,0.7)', color: C.pencil}}>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: '#7a6a52'}}>{source}</div>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 50, margin: '18px 0 30px'}}>{head}</div>
				{lines.map((l, i) => {
					const h = hi.find(([k]) => k === i);
					const u = h ? tw(f, h[1], h[1] + 40, 0, 1, ez.sweep) : 0;
					const bl = i === blank ? on(f, blankAt, 24) : 0;
					return (
						<div key={i} style={{position: 'relative', fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 46, lineHeight: 1.35, marginBottom: 14}}>
							<span style={{opacity: 1 - bl}}>{l}</span>
							{bl > 0 ? <span style={{position: 'absolute', left: 0, top: 10, width: '70%', height: 44, background: '#d8d0bf', opacity: bl}} /> : null}
							{u > 0 ? <span style={{position: 'absolute', left: 0, bottom: -2, height: 8, width: `${100 * u}%`, background: C.accent}} /> : null}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the money block (S3, S16, S50, S161)
export const Block: React.FC<{text: string; at?: number; sub?: string; slice?: string; sliceAt?: number}> = ({text, at = 0, sub, slice, sliceAt = 1e9}) => {
	const f = useCurrentFrame();
	const p = useSpring(at, 120, 18);
	const sl = on(f, sliceAt, 24);
	return (
		<AbsoluteFill style={{perspective: 1800}}>
			<div style={{position: 'absolute', left: 960, top: 540, transform: `translate(-50%,-50%) rotateX(28deg) rotateZ(-8deg) translateY(${(1 - p) * -120}px)`, opacity: p}}>
				<div style={{width: 900, height: 380, background: 'linear-gradient(135deg,#d0a45b,#8a6331)', boxShadow: '0 60px 80px rgba(0,0,0,0.6)', border: '4px solid #f0c983', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 104, color: '#1a120a'}}>
					{text}
				</div>
				{slice ? <div style={{position: 'absolute', left: 0, top: 0, width: 300, height: 380, background: `rgba(255,181,58,${0.18 * sl})`, border: `6px solid rgba(255,181,58,${sl})`, boxSizing: 'border-box'}} /> : null}
			</div>
			{sub ? <Tab text={sub} x={960} y={830} at={at + 12} size={48} align="center" /> : null}
			{slice && f >= sliceAt ? <Tab text={slice} x={440} y={210} at={sliceAt} size={56} color={C.accent} /> : null}
		</AbsoluteFill>
	);
};
