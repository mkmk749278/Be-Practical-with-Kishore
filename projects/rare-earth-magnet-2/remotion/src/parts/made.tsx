import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {ez, tw} from './kit';

// The made pictures of this film: the government's own page, and chalk on a workshop slate. Pure functions of the frame.

/** a page of the government's tender (3200x1800 crop, shown at 1920x1080), with a camera that walks to one place on it */
export const Page: React.FC<{src: string; dur: number; go: number; dimAt?: number; to: [number, number, number]; children?: React.ReactNode}> = ({src, dur, go, dimAt, to, children}) => {
	const f = useCurrentFrame();
	const k = tw(f, go - 70, go + 20, 0, 1, ez.cam);
	const s = 1 + 0.0002 * f + (to[0] - 1) * k;
	const x = 960 + (to[1] - 960) * k;
	const y = 540 + (to[2] - 540) * k;
	return (
		<AbsoluteFill style={{background: C.paper, overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${960 - x * s}px, ${540 - y * s}px) scale(${s})`, transformOrigin: '0 0'}}>
				<Img src={staticFile(`assets/media/stills/${src}`)} style={{width: 1920, height: 1080}} />
				{children}
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 38% 30%, rgba(255,214,150,0.16), rgba(60,36,10,0.20) 90%)', opacity: tw(f, 0, dur, 0.9, 1)}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(28,21,14,0.94) 0%, rgba(28,21,14,0.94) 10%, rgba(28,21,14,0) 14.5%)'}} />
			{dimAt === undefined ? null : <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(28,21,14,0) 62%, rgba(28,21,14,0.92) 74%)', opacity: tw(f, dimAt - 20, dimAt + 10, 0, 1)}} />}
		</AbsoluteFill>
	);
};

/** a pencil ring that draws itself */
export const Ring: React.FC<{at: number; x: number; y: number; rx: number; ry: number; w?: number}> = ({at, x, y, rx, ry, w = 5}) => {
	const f = useCurrentFrame();
	const p = tw(f, at, at + 34, 0, 1, ez.sweep);
	return (
		<svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}>
			<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke="#c8480f" strokeWidth={w} pathLength={1} strokeDasharray={`${p * 1.04} 2`} strokeLinecap="round" transform={`rotate(-7 ${x} ${y})`} opacity={p > 0 ? 1 : 0} />
		</svg>
	);
};
/** a marker stroke under words on the page */
export const Mark: React.FC<{at: number; x: number; y: number; w: number; h: number; d?: number}> = ({at, x, y, w, h, d = 50}) => {
	const f = useCurrentFrame();
	return <div style={{position: 'absolute', left: x, top: y, width: w * tw(f, at, at + d, 0, 1, ez.sweep), height: h, background: 'rgba(255,170,40,0.45)', mixBlendMode: 'multiply'}} />;
};

/** the slate: dark stone, old chalk dust, a wooden edge */
export const Slate: React.FC<{dur: number; children: React.ReactNode; from?: number; to?: number}> = ({dur, children, from = 1, to = 1.05}) => {
	const f = useCurrentFrame();
	const s = tw(f, 0, dur, from, to, ez.lin);
	return (
		<AbsoluteFill style={{background: C.slate, overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${s})`}}>
				<svg width={1920} height={1080} style={{position: 'absolute'}}>
					<filter id="dust" x="0" y="0" width="100%" height="100%">
						<feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves={4} seed={7} />
						<feColorMatrix values="0 0 0 0 0.9  0 0 0 0 0.9  0 0 0 0 0.86  0 0 0 0.55 -0.2" />
					</filter>
					<filter id="grit" x="0" y="0" width="100%" height="100%">
						<feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={2} seed={3} />
						<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.35 -0.16" />
					</filter>
					<rect width={1920} height={1080} filter="url(#dust)" opacity={0.5} />
					<rect width={1920} height={1080} filter="url(#grit)" opacity={0.5} />
				</svg>
				<svg width={1920} height={1080} style={{position: 'absolute'}}>
					<filter id="chalk" x="-5%" y="-5%" width="110%" height="110%">
						<feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={2} seed={11} result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale={5} result="d" />
						<feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.4 2.6" result="m" />
						<feComposite in="d" in2="m" operator="in" />
					</filter>
					<g filter="url(#chalk)" fill="none" strokeLinecap="round" strokeLinejoin="round">{children}</g>
				</svg>
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 25%, rgba(255,214,150,0.16), rgba(0,0,0,0.25) 95%)'}} />
		</AbsoluteFill>
	);
};

/** one chalk line, drawn over `d` frames from `at` */
export const Ln: React.FC<{at: number; d?: number; path: string; w?: number; c?: string; o?: number}> = ({at, d = 24, path, w = 7, c = C.chalk, o = 1}) => {
	const f = useCurrentFrame();
	const p = tw(f, at, at + d, 0, 1, ez.sweep);
	return p <= 0 ? null : <path d={path} stroke={c} strokeWidth={w} opacity={o} pathLength={1} strokeDasharray={`${p} 2`} />;
};
/** chalk words, written left to right */
export const Tx: React.FC<{at: number; x: number; y: number; t: string; s?: number; c?: string; d?: number; off?: number; anchor?: 'start' | 'middle'}> = ({at, x, y, t, s = 64, c = C.chalk, d, off, anchor = 'start'}) => {
	const f = useCurrentFrame();
	const n = d ?? 6 + t.length * 2;
	const p = tw(f, at, at + n, 0, t.length, ez.lin);
	const gone = off === undefined ? 0 : tw(f, off, off + 26, 0, 1, ez.sweep);
	if (p <= 0) return null;
	return (
		<text x={x} y={y} fontFamily={F.label} fontWeight={800} fontSize={s} fill={c} stroke="none" textAnchor={anchor} letterSpacing={1} opacity={1 - gone * 0.93}>
			{t.split('').map((ch, i) => <tspan key={i} opacity={Math.max(0, Math.min(1, p - i))}>{ch}</tspan>)}
		</text>
	);
};

/** a villager in a few chalk lines, standing in the queue with a pot (or a spade) */
const Man: React.FC<{x: number; y: number; at: number; c?: string; spade?: boolean; pot?: boolean; s?: number}> = ({x, y, at, c = C.chalk, spade, pot = true, s = 1}) => {
	const f = useCurrentFrame();
	const sway = Math.sin((f + x) / 46) * 1.4;
	return (
		<g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway * 0.35})`}>
			<Ln at={at} d={16} c={c} path="M 0 -250 a 30 32 0 1 1 -0.1 0" />
			<Ln at={at + 2} d={14} c={c} path="M -34 -232 Q -30 -262 0 -258 Q 32 -262 34 -230" w={11} />
			<Ln at={at + 8} d={18} c={c} path="M -10 -184 Q -50 -170 -44 -92 L 42 -92 Q 50 -170 10 -184" />
			<Ln at={at + 14} d={18} c={c} path="M -42 -92 Q -52 -30 -34 0 M 40 -92 Q 50 -30 32 0 M 0 -80 Q -4 -40 0 -14" />
			{spade ? <Ln at={at + 20} d={20} c={c} w={9} path="M 44 -140 L 84 -120 M 88 -250 L 80 -40 M 60 -44 Q 62 20 80 26 Q 100 18 100 -42 Z" /> : <Ln at={at + 20} d={12} c={c} path="M 44 -140 L 74 -96" />}
			{pot ? <Ln at={at + 24} d={18} c={c} path="M 62 -84 h 32 M 66 -84 Q 40 -60 58 -34 Q 78 -20 98 -34 Q 116 -60 90 -84" w={6} /> : null}
			<Ln at={at + 26} d={12} c={c} w={5} o={0.5} path="M -60 6 h 170" />
		</g>
	);
};

/** S127-128: the well, the bucket, and the man who dug it at the back of the queue */
export const Well: React.FC<{dur: number; well: number; dug: number; last: number; ask: number}> = ({dur, well, dug, last, ask}) => {
	const f = useCurrentFrame();
	const by = 480 + Math.sin(Math.max(0, f - well - 60) / 40) * 26;
	return (
		<Slate dur={dur} from={1.0} to={1.07}>
			<Ln at={well} d={30} path="M 150 760 Q 150 700 300 700 Q 450 700 450 760 Q 450 820 300 820 Q 150 820 150 760" w={9} />
			<Ln at={well + 10} d={30} path="M 150 760 L 162 900 Q 300 960 438 900 L 450 760" w={9} />
			<Ln at={well + 24} d={26} path="M 176 846 h 56 M 262 872 h 66 M 356 850 h 60 M 220 908 h 54 M 330 912 h 50" w={5} o={0.7} />
			<Ln at={well + 20} d={26} path="M 176 716 L 176 380 M 424 716 L 424 380 M 150 380 L 450 380" w={10} />
			<Ln at={well + 40} d={14} path="M 300 384 a 22 22 0 1 1 -0.1 0" w={6} />
			<Ln at={well + 48} d={18} path={`M 300 428 L 300 ${by + 90}`} w={5} />
			<g transform={`translate(0 ${by - 480})`}><Ln at={well + 56} d={18} path="M 262 572 L 274 650 H 326 L 338 572 Z M 262 572 Q 300 530 338 572" /></g>
			{[0, 1, 2, 3].map((k) => <Man key={k} x={620 + k * 245} y={930} at={well + 60 + k * 14} s={1.55} />)}
			<Man x={1650} y={930} at={dug} s={1.75} c={C.amber} spade pot={false} />
			<Ln at={last} d={26} c={C.amber} w={9} path="M 1540 1000 Q 1670 1026 1830 996" />
			<Tx at={last} x={1670} y={400} t="LAST" s={104} c={C.amber} anchor="middle" />
			<Tx at={ask} x={1520} y={200} t="SO WILL HE?" s={92} c={C.amber} anchor="middle" />
		</Slate>
	);
};

/** S138-140: our list, two columns; the magnet's name is wiped on the left and written on the right */
export const List: React.FC<{dur: number; head: number; wipe: number; write: number; radar: number}> = ({dur, head, wipe, write, radar}) => {
	const f = useCurrentFrame();
	const x = tw(f, wipe, wipe + 30, 0, 1, ez.sweep);
	return (
		<Slate dur={dur} from={1.01} to={1.06}>
			<Tx at={head} x={150} y={210} t="CAN'T MAKE YET" s={82} c={C.chalkDim} />
			<Tx at={head + 14} x={1010} y={210} t="MADE, BUT WAITING" s={82} c={C.amber} />
			<Ln at={head + 6} d={30} path="M 150 250 H 850" w={6} o={0.7} />
			<Ln at={head + 20} d={30} c={C.amber} path="M 1010 246 H 1770" w={6} />
			<Ln at={head + 10} d={40} path="M 920 150 V 930" w={5} o={0.45} />
			<Tx at={4} d={1} x={150} y={430} t="Tejas engine" s={104} />
			<Tx at={4} d={1} x={150} y={610} t="Minesweeper" s={104} />
			<Tx at={4} d={1} x={150} y={790} t="Magnet" s={104} off={wipe} />
			{x > 0 ? <path d="M 140 745 L 560 756 L 150 776 L 560 790" stroke={C.chalkDim} strokeWidth={60} opacity={0.11} pathLength={1} strokeDasharray={`${x} 2`} /> : null}
			<Tx at={4} d={1} x={1010} y={430} t="Kaveri engine" s={104} />
			<Tx at={4} d={1} x={1010} y={610} t="Tejas radar" s={104} />
			<Ln at={radar} d={26} c={C.amber} path="M 1004 642 Q 1260 664 1540 638" w={7} />
			<Tx at={write} d={34} x={1010} y={790} t="Magnet" s={118} c={C.amber} />
		</Slate>
	);
};
export const jit = (k: string): number => random(k);
