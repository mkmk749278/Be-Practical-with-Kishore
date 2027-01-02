import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {F} from '../theme';
import {ez, tw} from './kit';

// One pencil, one ruled page: the film's only home for numbers (treatment.md). Everything is a function of the frame;
// `at` values are frames local to the shot.
const LEAD = '#34343a';
const RULE = 86;

const Sheet: React.FC<{dur: number; children: React.ReactNode; from?: number; to?: number; ox?: string}> = ({dur, children, from = 1.02, to = 1.08, ox = '45% 50%'}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: '#6b4a2f', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${tw(f, 0, dur, from, to, ez.lin)}) rotate(-1.1deg)`, transformOrigin: ox}}>
				<svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{overflow: 'visible'}}>
					<defs>
						<filter id="lead" x="-5%" y="-5%" width="110%" height="110%">
							<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
							<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.35" result="g" />
							<feComposite in="SourceGraphic" in2="g" operator="in" />
						</filter>
						<filter id="paper" x="0" y="0" width="100%" height="100%">
							<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="9" />
							<feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.27  0 0 0 0 0.16  0 0 0 0.16 -0.03" />
						</filter>
						<linearGradient id="light" x1="0" y1="0" x2="1" y2="0.6">
							<stop offset="0" stopColor="#fff6df" stopOpacity="0.55" />
							<stop offset="0.6" stopColor="#fff6df" stopOpacity="0" />
							<stop offset="1" stopColor="#3a2410" stopOpacity="0.25" />
						</linearGradient>
					</defs>
					<rect x="-200" y="-200" width="2320" height="1480" fill="#efe7d2" />
					{Array.from({length: 16}, (_, k) => (
						<line key={k} x1="-200" x2="2120" y1={58 + k * RULE} y2={58 + k * RULE} stroke="#9db4c6" strokeWidth="2.5" opacity="0.75" />
					))}
					<line x1="176" x2="176" y1="-200" y2="1280" stroke="#d08a84" strokeWidth="3.5" opacity="0.8" />
					<rect x="-200" y="-200" width="2320" height="1480" filter="url(#paper)" />
					{children}
					<rect x="-200" y="-200" width="2320" height="1480" fill="url(#light)" style={{pointerEvents: 'none'}} />
				</svg>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** handwriting that appears from left to right, as written */
const Write: React.FC<{at: number; d: number; x: number; y: number; t: string; s: number; w: number; c?: string; o?: number}> = ({at, d, x, y, t, s, w, c = LEAD, o = 1}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + d, 0, 1, ez.sweep);
	if (k <= 0) return null;
	const id = `w${at}_${Math.round(x)}_${Math.round(y)}`;
	return (
		<>
			<clipPath id={id}><rect x={x - 20} y={y - s * 1.1} width={(w + 40) * k} height={s * 1.7} /></clipPath>
			<g clipPath={`url(#${id})`}>
				<text x={x} y={y} fontFamily={F.hand} fontWeight={700} fontSize={s} fill={c} opacity={o} filter="url(#lead)">{t}</text>
			</g>
		</>
	);
};

const Stroke: React.FC<{at: number; d: number; path: string; w?: number}> = ({at, d, path, w = 9}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + d, 0, 1, ez.sweep);
	return k <= 0 ? null : <path d={path} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} fill="none" stroke={LEAD} strokeWidth={w} strokeLinecap="round" filter="url(#lead)" />;
};

/** the pencil, its tip at (x, y) */
const Pencil: React.FC<{x: number; y: number; lift?: number; o?: number}> = ({x, y, lift = 0, o = 1}) => (
	<g opacity={o}>
		<g transform={`translate(${x + 10 + lift * 0.9},${y + 16 + lift * 1.2}) rotate(-52)`} opacity={0.24 - Math.min(0.12, lift / 500)}>
			<path d="M0 0 L74 -19 L900 -19 L900 19 L74 19 Z" fill="#20140a" style={{filter: `blur(${7 + lift / 8}px)`}} />
		</g>
		<g transform={`translate(${x},${y - lift}) rotate(-52)`}>
			<path d="M0 0 L22 -6 L22 6 Z" fill="#26262a" />
			<path d="M22 -6 L74 -20 L74 20 L22 6 Z" fill="#dcb483" />
			<path d="M74 -20 Q84 -13 74 -7 Q86 0 74 7 Q84 13 74 20 L900 20 L900 -20 Z" fill="#b5322b" />
			<path d="M78 -7 L900 -7 L900 -20 L74 -20 Q84 -13 78 -7 Z" fill="#d6544b" />
			<path d="M78 7 L900 7 L900 20 L74 20 Q84 13 78 7 Z" fill="#85211d" />
		</g>
	</g>
);

/** chapter 4: two hundred and fifty-six, then a line under it */
export const Page256: React.FC<{dur: number; write: number; keep: number; again: number}> = ({dur, write, keep, again}) => {
	const f = useCurrentFrame();
	const x = tw(f, write, write + 70, 560, 1290, ez.sweep);
	const under = tw(f, again, again + 34, 0, 1, ez.sweep);
	const px = f < keep ? x : tw(f, keep, again, 1290, 560, ez.cam) + under * 760;
	const py = f < keep ? 600 + Math.sin(f * 0.62) * 70 * (f > write && f < write + 70 ? 1 : 0) : tw(f, keep, again, 600, 752, ez.cam) - under * 10;
	return (
		<Sheet dur={dur}>
			<Write at={write} d={70} x={560} y={690} t="256" s={520} w={760} />
			<Write at={write + 60} d={36} x={220} y={228} t="wheels for two trains" s={120} w={960} o={0.9} />
			<Stroke at={again} d={34} path="M560 752 C 760 736, 1010 764, 1320 742" w={12} />
			<Pencil x={px} y={py} lift={f < write - 6 || f > again + 40 ? 46 : f > keep && f < again ? 30 : 0} />
		</Sheet>
	);
};

/** the answer: 256 beside eighty thousand, twenty times; twenty rows of pencil strokes, one for each year */
export const PageYears: React.FC<{dur: number; back: number; promise: number; eighty: number; twenty: number}> = ({dur, back, promise, eighty, twenty}) => {
	const f = useCurrentFrame();
	const n = 20;
	const step = Math.max(3, (dur - twenty - 40) / n);
	const done = Math.max(0, Math.min(n, (f - twenty) / step));
	const row = Math.min(n - 1, Math.floor(done));
	const cell = (k: number): [number, number] => [890 + (k % 4) * 232, 430 + Math.floor(k / 4) * 129];
	const [cx, cy] = cell(row);
	const writing = f >= eighty && f < eighty + 50;
	const px = f < eighty ? tw(f, promise, eighty, 560, 880, ez.cam) : writing ? tw(f, eighty, eighty + 50, 880, 1700, ez.sweep) : f < twenty ? tw(f, eighty + 50, twenty, 1700, 890, ez.cam) : cx + (done - row) * 190;
	const py = f < eighty ? tw(f, promise, eighty, 660, 250, ez.cam) : writing ? 250 + Math.sin(f * 0.7) * 34 : f < twenty ? tw(f, eighty + 50, twenty, 250, 410, ez.cam) : cy - 18;
	return (
		<Sheet dur={dur} from={1.0} to={1.04}>
			<Write at={back} d={1} x={230} y={640} t="256" s={250} w={380} />
			<Write at={back} d={1} x={236} y={745} t="for two trains" s={96} w={440} o={0.9} />
			<line x1="750" x2="750" y1="150" y2="1000" stroke={LEAD} strokeWidth={5} opacity={tw(f, promise, promise + 30, 0, 0.55)} filter="url(#lead)" />
			<Write at={eighty} d={50} x={870} y={292} t="80,000 a year" s={190} w={960} />
			{Array.from({length: n}, (_, k) => {
				const [x, y] = cell(k);
				return <Write key={k} at={twenty + k * step} d={Math.max(3, step * 0.85)} x={x} y={y} t="80,000" s={84} w={225} o={0.72 + 0.28 * random(`y${k}`)} />;
			})}
			<Pencil x={px} y={py} lift={f < promise ? 46 : f > dur - 36 ? tw(f, dur - 36, dur - 10, 0, 50) : writing || f >= twenty ? 0 : 30} />
		</Sheet>
	);
};

/** the running list: the pencil comes down to "Train wheel" and waits; nothing is crossed out */
export const PageList: React.FC<{dur: number; head: number; not: number; pick: number}> = ({dur, head, not, pick}) => {
	const f = useCurrentFrame();
	const items = ['Tejas engine', 'Fighter radar', 'Strong magnets', 'Train wheel'];
	const x = f < pick ? tw(f, not, not + 60, 1640, 1300, ez.cam) : tw(f, pick, pick + 46, 1300, 1010, ez.cam);
	const y = f < pick ? tw(f, not, not + 60, 620, 850, ez.cam) : tw(f, pick, pick + 46, 850, 905, ez.cam);
	return (
		<Sheet dur={dur} from={1.0} to={1.1} ox="25% 90%">
			<Write at={head} d={50} x={220} y={222} t="What India still buys" s={140} w={1000} />
			<Stroke at={head + 40} d={26} path="M224 262 C 520 250, 860 272, 1180 256" w={7} />
			{items.map((t, k) => <Write key={t} at={head + 50 + k * 12} d={24} x={270} y={432 + k * 170 + (k === 3 ? 14 : 0)} t={t} s={k === 3 ? 190 : 138} w={900} o={k === 3 ? 1 : 0.72} />)}
			<Pencil x={x} y={y} lift={f < pick ? 54 : tw(f, pick + 10, pick + 50, 54, 14)} o={tw(f, not, not + 14, 0, 1)} />
		</Sheet>
	);
};
