import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {ez, tw} from './kit';

// The capacitor (S105-S143). OUR ILLUSTRATION, never to scale unless said.

/** S107-S108: a little bucket for electricity on the mat: it fills and drains, again and again, and the chip's
 *  power line beside it goes from ragged to steady as the bucket works */
export const Bucket: React.FC<{at: number; smooth: number}> = ({at, smooth}) => {
	const f = useCurrentFrame();
	const t = f - at;
	const level = 0.5 + 0.38 * Math.sin(t / 11);
	const sk = tw(f, smooth, smooth + 50, 0, 1, ez.sweep);
	const pts: string[] = [];
	for (let i = 0; i <= 120; i++) {
		const x = 980 + i * 6.5;
		const rag = Math.sin(i * 0.9 + t / 4) * 46 + Math.sin(i * 2.3 + t / 3) * 22;
		const y = 520 + rag * (1 - sk) + Math.sin(i * 0.4 + t / 9) * 4 * sk;
		pts.push(`${i ? 'L' : 'M'}${x} ${y}`);
	}
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			<defs>
				<linearGradient id="bk" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0" stopColor="#8a959c" />
					<stop offset="0.5" stopColor="#d9e0e4" />
					<stop offset="1" stopColor="#7a858c" />
				</linearGradient>
				<clipPath id="bkin">
					<path d="M430 360 L750 360 L710 760 L470 760 Z" />
				</clipPath>
			</defs>
			<ellipse cx={610} cy={790} rx={190} ry={30} fill="rgba(0,10,10,0.4)" />
			<path d="M430 360 L750 360 L710 760 L470 760 Z" fill="url(#bk)" stroke="#5c6870" strokeWidth={5} />
			<g clipPath="url(#bkin)">
				<rect x={400} y={760 - 400 * level} width={400} height={400} fill={C.lamp} opacity={0.85} />
				<path d={`M400 ${760 - 400 * level} q50 -10 100 0 t100 0 t100 0 t100 0`} stroke="#fff3d6" strokeWidth={4} fill="none" />
			</g>
			<ellipse cx={590} cy={360} rx={160} ry={22} fill="none" stroke="#5c6870" strokeWidth={5} />
			{/* the chip it feeds */}
			<rect x={1780} y={470} width={110} height={110} rx={8} fill="#16191b" stroke="#3c4246" strokeWidth={3} />
			<text x={1835} y={630} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={40} fill={C.dim}>
				CHIP
			</text>
			<path d={pts.join(' ')} stroke={sk > 0.5 ? C.lamp : '#ff9a7a'} strokeWidth={6} fill="none" strokeLinejoin="round" />
			<path d="M760 520 H975" stroke={C.lamp} strokeWidth={6} strokeDasharray="14 12" />
		</svg>
	);
};

export type SandT = {
	at: number; // the chip on the mat
	open?: number; // it opens into its sheets
	labels?: number; // ceramic / metal labels
	hundreds?: number; // the sheets multiply
	hair?: number; // a hair laid across for scale
	bump?: number; // one uneven sheet
	short?: number; // two metal films touch: a spark, red
	bake?: number; // into the oven: warm glow, shrink
	crack?: number; // a crack runs through
};

/** S124-S137: one capacitor cut open, the sandwich of ceramic and metal, a hair for scale, the short, the crack */
export const Sandwich: React.FC<{t: SandT}> = ({t}) => {
	const f = useCurrentFrame();
	const open = t.open !== undefined ? tw(f, t.open, t.open + 40, 0, 1, ez.cam) : 0;
	const many = t.hundreds !== undefined ? tw(f, t.hundreds, t.hundreds + 70, 0, 1, ez.sweep) : 0;
	const bumpK = t.bump !== undefined ? tw(f, t.bump, t.bump + 30, 0, 1, ez.cam) : 0;
	const shortK = t.short !== undefined ? tw(f, t.short, t.short + 10, 0, 1, ez.arrive) : 0;
	const bakeK = t.bake !== undefined ? tw(f, t.bake, t.bake + 60, 0, 1, ez.cam) : 0;
	const crackK = t.crack !== undefined ? tw(f, t.crack, t.crack + 30, 0, 1, ez.sweep) : 0;
	const hairK = t.hair !== undefined ? tw(f, t.hair, t.hair + 40, 0, 1, ez.cam) : 0;
	const W = 900 * (1 - 0.06 * bakeK);
	const X = 960 - W / 2;
	const H = 420 * (1 - 0.06 * bakeK);
	const Y = 330;
	const n = Math.round(8 + many * 52);
	const lh = H / n;
	const shown = 0.25 + 0.75 * open;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			<ellipse cx={990} cy={Y + H + 40} rx={W * 0.58} ry={30} fill="rgba(0,10,10,0.4)" />
			{/* end caps (the terminals) */}
			<rect x={X - 70} y={Y - 10} width={80} height={H + 20} rx={10} fill="#b9c2c8" stroke="#6c777e" strokeWidth={3} />
			<rect x={X + W - 10} y={Y - 10} width={80} height={H + 20} rx={10} fill="#b9c2c8" stroke="#6c777e" strokeWidth={3} />
			<rect x={X} y={Y} width={W} height={H} fill="#d8c6a2" />
			{/* the sheets: ceramic body with metal films reaching from alternate ends */}
			<g opacity={shown}>
				{Array.from({length: n - 1}, (_, i) => {
					const y = Y + (i + 1) * lh;
					const fromLeft = i % 2 === 0;
					const bumped = i === Math.floor(n / 2) && bumpK > 0;
					const by = bumped ? -lh * 0.9 * bumpK : 0;
					const x0 = fromLeft ? X : X + W * 0.12;
					const x1 = fromLeft ? X + W * 0.88 : X + W;
					return (
						<path
							key={i}
							d={bumped ? `M${x0} ${y} L${X + W * 0.45} ${y} Q${X + W * 0.52} ${y + by} ${X + W * 0.6} ${y} L${x1} ${y}` : `M${x0} ${y} L${x1} ${y}`}
							stroke={shortK > 0 && bumped ? C.fail : '#7d8790'}
							strokeWidth={Math.max(1.4, lh * 0.28)}
							fill="none"
						/>
					);
				})}
			</g>
			{shortK > 0 ? (
				<g opacity={shortK}>
					<circle cx={X + W * 0.52} cy={Y + Math.floor(n / 2) * lh} r={30 + 20 * Math.sin(f / 2)} fill="#fff1c0" opacity={0.85} />
					<rect x={X} y={Y} width={W} height={H} fill={C.fail} opacity={0.22} />
				</g>
			) : null}
			{bakeK > 0 ? <rect x={X} y={Y} width={W} height={H} fill="#ff8a3a" opacity={0.28 * bakeK * (crackK > 0 ? 1 - crackK * 0.6 : 1)} /> : null}
			{crackK > 0 ? (
				<path
					d={`M${X + W * 0.62} ${Y} l-30 70 l40 50 l-50 80 l30 60 l-40 90 l20 ${H - 350}`}
					stroke="#1b1208"
					strokeWidth={6}
					fill="none"
					strokeDasharray={`${900 * crackK} 900`}
				/>
			) : null}
			{/* a hair, laid across for scale: each ceramic sheet is about a hundredth of its thickness (Murata) */}
			{hairK > 0 ? (
				<g opacity={hairK}>
					<path d={`M${X - 160} ${Y + H + 120 - 30 * hairK} C ${X + 200} ${Y + H + 60}, ${X + 600} ${Y + H + 170}, ${X + W + 160} ${Y + H + 100}`} stroke="#2a1d14" strokeWidth={34} fill="none" strokeLinecap="round" />
					<path d={`M${X + W + 210} ${Y + H + 95} h16`} stroke={C.ink} strokeWidth={3} />
				</g>
			) : null}
		</svg>
	);
};
