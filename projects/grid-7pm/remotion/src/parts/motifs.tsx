import React from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {Cam, ez, fitRate, tw, useSpring} from './kit';

// The film's recurring pictures (plan §5, word_map.md). Every value is a function of the frame (§10.2).

const clipSrc = (name: string) => staticFile(`assets/media/clips/${name}.mp4`);

/** time of day as minutes since midnight → "3:45 PM" */
export const clockText = (m: number): string => {
	const h24 = Math.floor(m / 60) % 24;
	const mm = Math.floor(m % 60);
	const h = h24 % 12 === 0 ? 12 : h24 % 12;
	return `${h}:${String(mm).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`;
};

/**
 * The clock motif: a plain analogue wall clock on the control-room desk. Its hands move only between keyed times
 * (minutes since midnight at frames), eased, so it lands on the word that names the time. `needle` turns the minute
 * hand into the exchange's price needle (S11): the hour hand fades and the tip takes a ₹ tag.
 */
export const Clock: React.FC<{
	keys: [number, number][]; // [frame, minutes since midnight]
	x: number;
	y: number;
	r?: number;
	date?: {at: number; text: string};
	needle?: number; // frame the minute hand becomes a price needle
	readout?: boolean; // the digital time under the dial
}> = ({keys, x, y, r = 220, date, needle, readout = true}) => {
	const f = useCurrentFrame();
	let m = keys[0][1];
	for (let i = 0; i + 1 < keys.length; i++) {
		const [fa, ma] = keys[i];
		const [fb, mb] = keys[i + 1];
		if (f >= fa) {
			m = tw(f, fa, fb, ma, mb, ez.sweep);
		}
	}
	const hourA = ((m / 60) % 12) * 30;
	const minA = (m % 60) * 6;
	const nd = needle === undefined ? 0 : tw(f, needle, needle + 24, 0, 1, ez.arrive);
	const dp = useSpring(date ? date.at : 0, 180, 20);
	return (
		<div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2}}>
			{/* the clock's shadow on the desk: it stands on something */}
			<div style={{position: 'absolute', left: r * 0.15, top: r * 1.92, width: r * 1.7, height: r * 0.22, borderRadius: '50%', background: 'rgba(0,0,0,0.55)', filter: 'blur(14px)'}} />
			<svg width={r * 2} height={r * 2} viewBox="-110 -110 220 220" style={{position: 'absolute', overflow: 'visible'}}>
				<defs>
					<radialGradient id="face" cx="40%" cy="35%" r="75%">
						<stop offset="0" stopColor="#f6f1e6" />
						<stop offset="1" stopColor="#cfc6b3" />
					</radialGradient>
				</defs>
				<circle r={108} fill="#2b2f36" />
				<circle r={100} fill="url(#face)" />
				{Array.from({length: 60}, (_, i) => {
					const a = (i * 6 * Math.PI) / 180;
					const big = i % 5 === 0;
					const r0 = big ? 82 : 90;
					return <line key={i} x1={Math.sin(a) * r0} y1={-Math.cos(a) * r0} x2={Math.sin(a) * 95} y2={-Math.cos(a) * 95} stroke="#22262c" strokeWidth={big ? 4 : 1.4} />;
				})}
				{[12, 3, 6, 9].map((n) => {
					const a = (n * 30 * Math.PI) / 180;
					return (
						<text key={n} x={Math.sin(a) * 66} y={-Math.cos(a) * 66 + 8} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={22} fill="#22262c">
							{n}
						</text>
					);
				})}
				<g transform={`rotate(${hourA})`} opacity={1 - nd}>
					<rect x={-4} y={-52} width={8} height={62} rx={3} fill="#1a1d22" />
				</g>
				<g transform={`rotate(${minA})`}>
					<rect x={-2.5} y={-84} width={5} height={96} rx={2} fill={nd > 0.5 ? C.amber : '#1a1d22'} />
				</g>
				<circle r={6} fill={C.amber} />
			</svg>
			{needle !== undefined && nd > 0 ? (
				<div
					style={{
						position: 'absolute',
						left: r + Math.sin((minA * Math.PI) / 180) * r * 0.98,
						top: r - Math.cos((minA * Math.PI) / 180) * r * 0.98,
						transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * nd})`,
						opacity: nd,
						fontFamily: F.label,
						fontWeight: 800,
						fontSize: 56,
						color: '#0d1117',
						background: C.accent,
						borderRadius: 999,
						width: 82,
						height: 82,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
					}}
				>
					₹
				</div>
			) : null}
			{readout ? (
				<div style={{position: 'absolute', left: '50%', top: r * 2 + 26, transform: 'translateX(-50%)', fontFamily: F.mono, fontWeight: 700, fontSize: 52, color: C.accent, whiteSpace: 'nowrap', background: 'rgba(3,7,13,0.78)', padding: '2px 18px'}}>
					{clockText(m)}
				</div>
			) : null}
			{date && f >= date.at ? (
				<div
					style={{
						position: 'absolute',
						left: r * 2 + 50,
						top: r * 0.55,
						transformOrigin: '50% 0%',
						transform: `perspective(800px) rotateX(${(1 - dp) * -90}deg)`,
						background: C.paper,
						color: '#1b1b1b',
						fontFamily: F.label,
						fontWeight: 800,
						textAlign: 'center',
						padding: '14px 30px 18px',
						boxShadow: '0 18px 40px rgba(0,0,0,0.6)',
						borderTop: `14px solid ${C.fail}`,
						whiteSpace: 'nowrap',
					}}
				>
					<div style={{fontSize: 132, lineHeight: 1}}>{date.text.split(' ')[0]}</div>
					<div style={{fontSize: 48, letterSpacing: 4}}>{date.text.split(' ').slice(1).join(' ')}</div>
				</div>
			) : null}
		</div>
	);
};

/** A footage clip as a soft backdrop (out of focus, darkened) for a drawing on the desk in front of it. */
export const Backdrop: React.FC<{name: string; dur: number; blur?: number; dim?: number}> = ({name, dur, blur = 10, dim = 0.55}) => (
	<Cam dur={dur} from={[1.12, 0, 0]} to={[1.18, -20, 0]}>
		<OffthreadVideo src={clipSrc(name)} playbackRate={fitRate(name, dur, 0)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: `blur(${blur}px) brightness(${1 - dim}) saturate(0.8)`}} />
	</Cam>
);

/** the desk's top edge in front of a backdrop: a dark laminate surface the props stand on */
export const DeskTop: React.FC<{y?: number}> = ({y = 700}) => (
	<div
		style={{
			position: 'absolute',
			left: 0,
			top: y,
			width: 1920,
			height: 1080 - y,
			background: `linear-gradient(180deg, #232830 0%, ${C.desk} 18%, #0b0d10 100%)`,
			boxShadow: '0 -2px 0 rgba(255,255,255,0.08), 0 -30px 60px rgba(0,0,0,0.35)',
		}}
	/>
);

/**
 * H3, the split horizon (= the thumbnail), built from two real shots: noon solar on the left, a coal plant at blue hour
 * on the right, the light sliding from left to right as the sentence moves from noon to dark.
 *  noon:   frame the noon light blooms on the left
 *  curtail: frame the left panels start to grey out block by block (curtailment)
 *  dark:   frame the right half lights up at dusk
 */
export const SplitHorizon: React.FC<{dur: number; noon: number; curtail: number; dark: number}> = ({dur, noon, curtail, dark}) => {
	const f = useCurrentFrame();
	const bloom = tw(f, noon, noon + 50, 0, 1, ez.arrive) * tw(f, dark - 40, dark + 30, 1, 0.35, ez.sweep);
	const dusk = tw(f, dark - 20, dark + 50, 0, 1, ez.arrive);
	// the light's centre slides from the left third to past the split
	const sunX = interpolate(f, [0, dark + 40], [360, 1240], {extrapolateRight: 'clamp', easing: ez.cam});
	const sunY = interpolate(f, [0, dark + 40], [300, 560], {extrapolateRight: 'clamp', easing: ez.cam});
	const COLS = 6;
	const ROWS = 4;
	return (
		<AbsoluteFill style={{background: C.night}}>
			{/* left: noon solar */}
			<div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, overflow: 'hidden'}}>
				<Cam dur={dur} from={[1.06, 0, 0]} to={[1.14, 30, 0]} ease={(t) => t}>
					<OffthreadVideo src={clipSrc('f01_53')} playbackRate={fitRate('f01_53', dur, 0)} muted style={{position: 'absolute', left: 0, width: 1920, height: 1080, objectFit: 'cover', filter: `contrast(1.04) saturate(${0.95 - 0.25 * dusk}) brightness(${1 + 0.18 * bloom - 0.3 * dusk})`}} />
				</Cam>
				{/* curtailment: blocks of the field grey out one after another (drawn, cyan → grey) */}
				<svg width={960} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
					{Array.from({length: COLS * ROWS}, (_, i) => {
						const c = i % COLS;
						const r = Math.floor(i / COLS);
						const order = random(`cur${i}`) * 0.5 + (c / COLS) * 0.5;
						const t0 = curtail + order * 70;
						const p = tw(f, t0, t0 + 14, 0, 1, ez.arrive);
						return p > 0 ? <rect key={i} x={c * 160} y={540 + r * 135} width={160} height={135} fill="#6d737b" opacity={0.5 * p} style={{mixBlendMode: 'saturation'}} /> : null;
					})}
				</svg>
				<AbsoluteFill style={{background: `rgba(255,248,220,${0.22 * bloom})`, mixBlendMode: 'screen'}} />
			</div>
			{/* right: the coal plant at blue hour, dark until "dark" */}
			<div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, overflow: 'hidden'}}>
				<Cam dur={dur} from={[1.08, -40, 0]} to={[1.14, -70, 0]} ease={(t) => t}>
					<OffthreadVideo src={clipSrc('f03_31')} playbackRate={fitRate('f03_31', dur, 0)} muted style={{position: 'absolute', left: -480, width: 1920, height: 1080, objectFit: 'cover', filter: `contrast(1.08) saturate(${0.5 + 0.5 * dusk}) brightness(${0.35 + 0.65 * dusk})`}} />
				</Cam>
			</div>
			{/* the seam: a soft vertical blend so it reads as one horizon */}
			<div style={{position: 'absolute', left: 900, top: 0, width: 120, height: 1080, background: 'linear-gradient(90deg, rgba(0,0,0,0), rgba(0,0,0,0.35), rgba(0,0,0,0))'}} />
			{/* the light itself: a soft glow (no drawn disc) travelling along the horizon */}
			<AbsoluteFill style={{background: `radial-gradient(circle 420px at ${sunX}px ${sunY}px, rgba(255,214,140,${0.35 - 0.2 * dusk}), transparent 70%)`, mixBlendMode: 'screen'}} />
		</AbsoluteFill>
	);
};

/** A light bulb hanging over the desk, its glow and a price tag on a string (S12–S14). */
export const Bulb: React.FC<{x: number; on: number; lit: number; tag: string; tagAt: number; sub: string; dimLevel?: number}> = ({x, on, lit, tag, tagAt, sub, dimLevel = 0.18}) => {
	const f = useCurrentFrame();
	const g = f < on ? 0 : tw(f, on, on + 18, 0, 1, ez.arrive) * (dimLevel + (1 - dimLevel) * tw(f, lit, lit + 20, 0, 1, ez.arrive));
	const flick = f >= lit && f < lit + 10 ? 0.75 + 0.25 * random(`fl${f}`) : 1;
	const glow = g * flick;
	const tp = useSpring(tagAt, 170, 16);
	return (
		<div style={{position: 'absolute', left: x, top: 0}}>
			<div style={{position: 'absolute', left: -2, top: 0, width: 4, height: 300, background: '#1b1b1b'}} />
			<div style={{position: 'absolute', left: -22, top: 290, width: 44, height: 50, background: 'linear-gradient(90deg,#3a3a3a,#777,#3a3a3a)', borderRadius: 6}} />
			<div
				style={{
					position: 'absolute',
					left: -70,
					top: 330,
					width: 140,
					height: 170,
					borderRadius: '50% 50% 48% 48% / 58% 58% 42% 42%',
					background: `radial-gradient(circle at 50% 45%, rgba(255,240,200,${0.25 + 0.75 * glow}), rgba(255,190,90,${0.12 + 0.6 * glow}) 55%, rgba(60,60,60,0.35) 100%)`,
					boxShadow: `0 0 ${40 + 160 * glow}px ${10 + 50 * glow}px rgba(255,181,58,${0.55 * glow})`,
					border: '2px solid rgba(255,255,255,0.18)',
				}}
			/>
			{/* light pool on the desk below */}
			<div style={{position: 'absolute', left: -380, top: 700, width: 760, height: 220, borderRadius: '50%', background: `radial-gradient(ellipse, rgba(255,190,90,${0.4 * glow}), transparent 70%)`}} />
			{f >= tagAt ? (
				<div style={{position: 'absolute', left: 0, top: 560, transform: `translate(-50%, ${(1 - tp) * 30}px) rotate(${(1 - tp) * 8 - 3}deg)`, opacity: tp, textAlign: 'center'}}>
					<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 96, color: '#111', background: C.paper, padding: '6px 30px', boxShadow: '0 16px 40px rgba(0,0,0,0.6)', whiteSpace: 'nowrap', borderTop: `10px solid ${C.accent}`}}>{tag}</div>
					<div style={{marginTop: 12, fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.ink, background: 'rgba(3,7,13,0.78)', padding: '4px 16px', whiteSpace: 'nowrap', display: 'inline-block'}}>{sub}</div>
				</div>
			) : null}
		</div>
	);
};

/**
 * 61 evenings as 61 lit windows on a building face over the night skyline; 36 of them go dark one after another
 * (the evenings India couldn't meet demand, G08). The count runs with them.
 */
export const Evenings: React.FC<{start: number; land: number}> = ({start, land}) => {
	const f = useCurrentFrame();
	const N = 61;
	const DARK = 36;
	// which windows go dark: a fixed, seeded choice spread across the face
	const order = Array.from({length: N}, (_, i) => i).sort((a, b) => random(`ev${a}`) - random(`ev${b}`));
	const darkRank = new Map(order.slice(0, DARK).map((w, k) => [w, k]));
	const COLS = 11;
	const n = Math.round(tw(f, start, land, 0, DARK, (t) => t));
	const appear = tw(f, start - 30, start, 0, 1, ez.arrive);
	return (
		<div style={{position: 'absolute', left: 1180, top: 170, opacity: appear}}>
			<div style={{position: 'relative', padding: 26, background: 'rgba(8,10,14,0.86)', border: '2px solid rgba(255,255,255,0.08)', boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
				<div style={{display: 'grid', gridTemplateColumns: `repeat(${COLS}, 42px)`, gap: 12}}>
					{Array.from({length: N}, (_, i) => {
						const k = darkRank.get(i);
						const off = k !== undefined && k < n;
						return <div key={i} style={{width: 42, height: 54, background: off ? '#12161c' : '#ffcf7a', boxShadow: off ? 'inset 0 0 0 2px #232a33' : '0 0 14px rgba(255,190,90,0.55)'}} />;
					})}
				</div>
			</div>
			<div style={{marginTop: 18, fontFamily: F.mono, fontWeight: 700, fontSize: 64, color: C.ink, background: 'rgba(3,7,13,0.82)', padding: '0 18px', display: 'inline-block', borderLeft: `6px solid ${C.fail}`}}>
				{n} <span style={{fontSize: 40, color: C.dim}}>OF 61 EVENINGS SHORT</span>
			</div>
		</div>
	);
};

/** The promise beat: the picture bows very slightly on `at` (about 2%), then settles, as if the steel gave. */
export const Bend: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 26, 0, 1, ez.arrive) * tw(f, at + 40, at + 110, 1, 0, ez.sweep);
	return (
		<AbsoluteFill style={{transform: `perspective(1600px) rotateY(${k * 2.4}deg) scaleY(${1 + 0.018 * k})`, transformOrigin: '30% 60%'}}>{children}</AbsoluteFill>
	);
};
