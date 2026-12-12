import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Clip, ez, tw, useSpring} from './kit';
import {C, F} from '../theme';

// Our made shots for tejas-kaveri (treatment.md: the blueprint wall of the hangar). Every value is a function of the
// local frame; times passed in are local frames (rel() in scenes/common.tsx).

/** the wall: deep slate, a faint chalk grid, warm light from the hangar door, one slow push */
export const Wall: React.FC<{dur: number; children?: React.ReactNode; z?: [number, number]; ox?: string}> = ({dur, children, z = [1.0, 1.05], ox = '50% 50%'}) => {
	const f = useCurrentFrame();
	const s = tw(f, 0, dur, z[0], z[1], ez.lin);
	return (
		<AbsoluteFill style={{background: C.slate, overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: ox}}>
				<AbsoluteFill
					style={{
						backgroundImage: `linear-gradient(${C.chalk} 1px, transparent 1px), linear-gradient(90deg, ${C.chalk} 1px, transparent 1px)`,
						backgroundSize: '120px 120px',
						opacity: 0.45,
					}}
				/>
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 1300px 900px at 30% 20%, rgba(255,200,140,0.10), transparent 70%)'}} />
				{children}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const STEPS = ['THE EMPTY BAY', 'THE GROUND RUN', 'TAXI', 'HIGH SPEED TAXI', 'THE SKY'];

/** a small Tejas from above (our drawing), nose up */
export const JetGlyph: React.FC<{w: number; color: string; stroke?: string; op?: number}> = ({w, color, stroke, op = 1}) => (
	<svg width={w} height={w * 1.25} viewBox="0 0 80 100" style={{opacity: op, display: 'block'}}>
		<path
			d="M40 2 L44 26 L45 44 L76 74 L76 82 L46 76 L45 86 L54 94 L54 98 L40 95 L26 98 L26 94 L35 86 L34 76 L4 82 L4 74 L35 44 L36 26 Z"
			fill={color}
			stroke={stroke ?? 'none'}
			strokeWidth={stroke ? 2.5 : 0}
			strokeLinejoin="round"
		/>
	</svg>
);

/** THE BET: the climb as five steps rising left to right. `cur` is lit amber, earlier steps are done (green tick only
 *  when `done` says so), later ones wait in chalk. `reveal`: local frame the steps start arriving, one every 9 frames.
 *  `note`: a line under the climb. `beyond`: a sixth, dashed step past the sky (certification). */
export const Ladder: React.FC<{dur: number; cur: number; reveal?: number; done?: number; note?: string; noteAt?: number; beyond?: number; mark?: {i: number; text: string; at: number}}> = ({
	dur,
	cur,
	reveal = -100,
	done = -1,
	note,
	noteAt = 0,
	beyond,
	mark,
}) => {
	const f = useCurrentFrame();
	// with the dashed certification step the climb moves left so all six sit inside the frame through the push-in
	const X0 = beyond !== undefined ? 70 : 170;
	const SW = beyond !== undefined ? 285 : 300;
	const SH = 118;
	const LIFT = 0.45; // extra height on every step, so the first step's two-line name stays inside it
	const BASE = 900;
	return (
		<Wall dur={dur} z={[1.0, 1.04]} ox="40% 70%">
			{STEPS.map((t, i) => {
				const a = tw(f, reveal + i * 9, reveal + i * 9 + 22, 0, 1, ez.arrive);
				const lit = i === cur;
				const isDone = i <= done;
				const x = X0 + i * SW;
				const top = BASE - (i + 1 + LIFT) * SH;
				const glow = lit ? 0.6 + 0.4 * Math.sin(f / 14) : 0;
				return (
					<div key={i} style={{position: 'absolute', left: x, top, width: SW - 14, height: (i + 1 + LIFT) * SH, opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>
						<div
							style={{
								position: 'absolute',
								inset: 0,
								background: lit ? `linear-gradient(180deg, rgba(255,162,58,0.95), rgba(196,106,18,0.85))` : isDone ? 'rgba(88,194,125,0.28)' : 'rgba(225,236,245,0.07)',
								borderTop: `6px solid ${lit ? '#ffd29a' : isDone ? C.green : 'rgba(225,236,245,0.35)'}`,
								boxShadow: lit ? `0 0 ${50 + 40 * glow}px rgba(255,162,58,${0.35 + 0.25 * glow})` : 'none',
							}}
						/>
						<div style={{position: 'absolute', left: 18, top: 16, fontFamily: F.mono, fontWeight: 700, fontSize: 46, color: lit ? '#1a0f04' : C.ink}}>{i + 1}</div>
						<div style={{position: 'absolute', left: 18, top: 72, right: 10, fontFamily: F.label, fontWeight: 800, fontSize: 44, lineHeight: 1.02, color: lit ? '#1a0f04' : isDone ? C.ink : C.dim}}>{t}</div>
						{isDone ? <div style={{position: 'absolute', right: 18, top: 14, fontFamily: F.label, fontWeight: 800, fontSize: 46, color: C.green}}>✓</div> : null}
					</div>
				);
			})}
			{beyond !== undefined ? (
				<div style={{position: 'absolute', left: X0 + 5 * SW, top: BASE - (6 + LIFT) * SH, width: 250, height: (6 + LIFT) * SH, border: '4px dashed rgba(225,236,245,0.5)', borderBottom: 'none', opacity: tw(f, beyond, beyond + 24, 0, 1, ez.arrive)}}>
					<div style={{position: 'absolute', left: 16, top: 16, right: 8, fontFamily: F.label, fontWeight: 800, fontSize: 40, lineHeight: 1.05, color: C.ink}}>CERTIFI&shy;CATION</div>
					<div style={{position: 'absolute', left: 16, top: 112, right: 8, fontFamily: F.label, fontWeight: 700, fontSize: 32, lineHeight: 1.1, color: C.dim}}>MANY FLIGHTS AFTER THE FIRST</div>
				</div>
			) : null}
			{cur >= 0 ? (
				// the jet climbs to the lit step
				<div style={{position: 'absolute', left: X0 + cur * SW + SW / 2 - 50, top: BASE - (cur + 1 + LIFT) * SH - 150 - 6 * Math.sin(f / 20), opacity: tw(f, reveal + 50, reveal + 70, 0, 1)}}>
					<div style={{transform: 'rotate(90deg)'}}>
						<JetGlyph w={88} color={C.ink} />
					</div>
				</div>
			) : null}
			{mark ? (
				// in the open space over the low steps, pointing to its step (a note at the step itself ran off the frame)
				<div style={{position: 'absolute', left: X0, top: 150, opacity: tw(f, mark.at, mark.at + 18, 0, 1, ez.arrive), fontFamily: F.label, fontWeight: 800, fontSize: 48, color: C.amber, whiteSpace: 'nowrap', textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>
					{mark.text} →
				</div>
			) : null}
			{note ? (
				<div style={{position: 'absolute', left: X0, top: BASE + 40, fontFamily: F.label, fontWeight: 800, fontSize: 54, color: C.ink, opacity: tw(f, noteAt, noteAt + 20, 0, 1, ez.arrive), letterSpacing: 1}}>{note}</div>
			) : null}
		</Wall>
	);
};

/** horizontal thrust bars on one scale; each row arrives on its own frame. `gap` draws the missing piece between two
 *  rows' values in red-amber hatching, with its own label */
export type Bar = {label: string; v: number; v2?: number; color: string; at: number; text: string; inside?: boolean};
export const Thrust: React.FC<{dur: number; rows: Bar[]; max: number; unit?: string; gap?: {from: number; to: number; at: number; text: string}; title?: string}> = ({dur, rows, max, unit = 'kN', gap, title}) => {
	const f = useCurrentFrame();
	const X = 200;
	const WD = 1480;
	const sx = (v: number) => (v / max) * WD;
	return (
		<Wall dur={dur} z={[1.0, 1.05]}>
			{title ? <div style={{position: 'absolute', left: X, top: 150, fontFamily: F.label, fontWeight: 800, fontSize: 50, letterSpacing: 3, color: C.dim}}>{title}</div> : null}
			{rows.map((r, i) => {
				const k = tw(f, r.at, r.at + 40, 0, 1, ez.arrive);
				const y = 300 + i * 230;
				return (
					<div key={i} style={{position: 'absolute', left: X, top: y, opacity: Math.min(1, k * 2)}}>
						<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 48, color: C.ink, marginBottom: 14}}>{r.label}</div>
						<div style={{position: 'relative', width: WD, height: 84, background: 'rgba(225,236,245,0.06)'}}>
							<div style={{position: 'absolute', left: 0, top: 0, height: 84, width: sx(r.v) * k, background: r.color}} />
							{r.v2 ? <div style={{position: 'absolute', left: sx(r.v), top: 0, height: 84, width: (sx(r.v2) - sx(r.v)) * k, background: r.color, opacity: 0.5}} /> : null}
							<div style={{position: 'absolute', ...(r.inside ? {left: sx(r.v) * k - 150, color: '#1a0f04'} : {left: sx(r.v2 ?? r.v) * k + 20}), top: 6, fontFamily: F.mono, fontWeight: 700, fontSize: 60, whiteSpace: 'nowrap', ...(r.inside ? {color: '#1a0f04', width: 130, textAlign: 'right'} : {color: r.color})}}><Flap text={r.text} at={r.at + 10} size={54} color={r.inside ? C.amber : r.color} /></div>
						</div>
					</div>
				);
			})}
			{gap
				? (() => {
						const g = tw(f, gap.at, gap.at + 30, 0, 1, ez.arrive);
						const top = 300 + 54 + 230; // the second bar's height
						return (
							<>
								<div
									style={{
										position: 'absolute',
										left: X + sx(gap.from),
										top: top - 4,
										width: (sx(gap.to) - sx(gap.from)) * g,
										height: 92,
										border: `4px dashed ${C.fail}`,
										background: 'repeating-linear-gradient(45deg, rgba(255,90,74,0.32) 0 12px, transparent 12px 24px)',
									}}
								/>
								<div style={{position: 'absolute', left: X + sx(gap.from), top: top + 120, opacity: g, fontFamily: F.label, fontWeight: 800, fontSize: 56, color: C.fail, whiteSpace: 'nowrap'}}>{gap.text}</div>
							</>
						);
					})()
				: null}
		</Wall>
	);
};

/** a mechanical split-flap readout (engine v2 spec, owner 12 DEC): each digit flips up through the numbers from 0 to
 * its own value, one flap every 3 frames, digits staggered left to right; a pure function of the frame */
export const Flap: React.FC<{text: string; at: number; size?: number; color?: string; tile?: string}> = ({text, at, size = 60, color = C.ink, tile = 'rgba(8,12,16,0.92)'}) => {
	const f = useCurrentFrame();
	const W1 = size * 0.66;
	let di = 0;
	return (
		<span style={{display: 'inline-flex', gap: size * 0.06, verticalAlign: 'middle'}}>
			{text.split('').map((ch, i) => {
				if (!/[0-9]/.test(ch)) return <span key={i} style={{fontFamily: F.mono, fontWeight: 700, fontSize: size, color, lineHeight: 1}}>{ch}</span>;
				const n = Number(ch);
				const start = at + di++ * 5;
				const steps = Math.max(0, Math.min(n + 10, Math.floor((f - start) / 3))); // one full turn, then on to n
				const shown = f < start ? 0 : steps >= n + 10 ? n : steps % 10;
				const ph = f < start || steps >= n + 10 ? 1 : ((f - start) % 3) / 3; // flap travel within one step
				return (
					<span key={i} style={{position: 'relative', display: 'inline-block', width: W1, height: size * 1.12, background: tile, borderRadius: size * 0.08, overflow: 'hidden', boxShadow: 'inset 0 -2px 0 rgba(255,255,255,0.05)'}}>
						<span style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: size, color, transform: `scaleY(${0.35 + 0.65 * ph})`}}>{shown}</span>
						<span style={{position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: 'rgba(0,0,0,0.75)'}} />
					</span>
				);
			})}
		</span>
	);
};

/** a working life on a ruler: 1989 to now, the viewer at thirty growing to nearly seventy; marks arrive on their words */
export const Lifetime: React.FC<{dur: number; marks: {year: number; text: string; at: number; color?: string}[]; age?: {at: number; at2: number}; end?: number; endAt?: number}> = ({dur, marks, age, end = 2026, endAt = 0}) => {
	const f = useCurrentFrame();
	const Y0 = 1989;
	const Y1 = 2030;
	const X = 170;
	const WD = 1580;
	const sx = (y: number) => X + ((y - Y0) / (Y1 - Y0)) * WD;
	const grow = tw(f, endAt, endAt + 90, Y0, end, ez.sweep);
	const ageNow = age ? Math.round(tw(f, age.at, age.at2, 30, 67, ez.sweep)) : 30;
	return (
		<Wall dur={dur}>
			<div style={{position: 'absolute', left: X, top: 600, width: WD, height: 4, background: 'rgba(225,236,245,0.25)'}} />
			<div style={{position: 'absolute', left: X, top: 590, width: sx(grow) - X, height: 24, background: C.amber, boxShadow: '0 0 30px rgba(255,162,58,0.45)'}} />
			{[1990, 2000, 2010, 2020, 2030].map((y) => (
				<div key={y} style={{position: 'absolute', left: sx(y) - 60, top: 640, width: 120, textAlign: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: C.dim}}>
					{y}
				</div>
			))}
			{marks.map((m, i) => {
				const k = tw(f, m.at, m.at + 20, 0, 1, ez.arrive);
				const up = i % 2 === 0;
				return (
					<div key={i} style={{position: 'absolute', left: sx(m.year), top: up ? 330 : 720, opacity: k}}>
						<div style={{position: 'absolute', left: -2, top: up ? 180 : -110, width: 4, height: up ? 80 : 110, background: m.color ?? C.ink}} />
						<div style={{transform: m.year < 1995 ? 'none' : m.year > 2024 ? 'translateX(-100%)' : 'translateX(-50%)', fontFamily: F.mono, fontWeight: 700, fontSize: 64, color: m.color ?? C.ink, whiteSpace: 'nowrap', textAlign: m.year < 1995 ? 'left' : m.year > 2024 ? 'right' : 'center'}}>{m.year}</div>
						<div style={{transform: m.year < 1995 ? 'none' : m.year > 2024 ? 'translateX(-100%)' : 'translateX(-50%)', fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.ink, whiteSpace: 'nowrap', textAlign: 'center', marginTop: 4}}>{m.text}</div>
					</div>
				);
			})}
			{age ? (
				<div style={{position: 'absolute', right: 150, top: 140, textAlign: 'right', opacity: tw(f, age.at - 10, age.at + 10, 0, 1)}}>
					<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.dim, letterSpacing: 3}}>YOU, THAT YEAR</div>
					<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 150, color: C.ink, lineHeight: 1}}>{ageNow}</div>
				</div>
			) : null}
		</Wall>
	);
};

/** November 2010: a four-engine transport from above, the Kaveri in one of its four places, flying at 6,000 m */
export const Il76: React.FC<{dur: number; litAt: number; altAt: number}> = ({dur, litAt, altAt}) => {
	const f = useCurrentFrame();
	const lit = tw(f, litAt, litAt + 24, 0, 1, ez.arrive);
	const alt = tw(f, altAt, altAt + 30, 0, 1, ez.arrive);
	const drift = tw(f, 0, dur, -40, 40, ez.lin);
	const pods = [-330, -190, 190, 330];
	return (
		<Wall dur={dur}>
			<div style={{position: 'absolute', left: 260 + drift, top: 120}}>
				<svg width={1100} height={860} viewBox="-550 -430 1100 860">
					{/* fuselage, wing, tail: our drawing, not to scale */}
					<path d="M-28 -400 Q0 -430 28 -400 L34 330 L0 400 L-34 330 Z" fill="#3a4654" stroke="#8495a6" strokeWidth={3} />
					<path d="M-34 -70 L-520 40 L-520 80 L-34 30 Z M34 -70 L520 40 L520 80 L34 30 Z" fill="#3a4654" stroke="#8495a6" strokeWidth={3} />
					<path d="M-30 290 L-200 360 L-200 385 L-30 345 Z M30 290 L200 360 L200 385 L30 345 Z" fill="#3a4654" stroke="#8495a6" strokeWidth={3} />
					{pods.map((x, i) => {
						const k = i === 2;
						const y = -40 + Math.abs(x) * 0.22;
						return (
							<g key={i}>
								<rect x={x - 22} y={y - 70} width={44} height={120} rx={20} fill={k ? `rgba(255,162,58,${0.35 + 0.65 * lit})` : '#5d6d7c'} stroke={k ? C.amber : '#8495a6'} strokeWidth={4} />
								{k ? <circle cx={x} cy={y + 64} r={18 + 6 * Math.sin(f / 6)} fill={`rgba(255,162,58,${0.5 * lit})`} /> : null}
							</g>
						);
					})}
				</svg>
			</div>
			<div style={{position: 'absolute', left: 1220, top: 360, opacity: lit}}>
				<div style={{width: 120, height: 4, background: C.amber, marginBottom: 14}} />
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 60, color: C.amber}}>KAVERI</div>
				<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 40, color: C.dim}}>ONE OF FOUR ENGINES</div>
			</div>
			<div style={{position: 'absolute', left: 1220, top: 600, opacity: alt}}>
				<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 92, color: C.ink}}>6,000 m</div>
				<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 40, color: C.dim}}>TAKE-OFF TO LANDING</div>
			</div>
			<div style={{position: 'absolute', left: 190, top: 900, fontFamily: F.serif, fontWeight: 600, fontSize: 64, color: C.ink, textShadow: '0 3px 20px rgba(0,0,0,0.8)'}}>Russia, November 2010</div>
		</Wall>
	);
};

/** 99 engines ordered: one small engine each; `got` filled steel as they arrive, `soon` outlined amber pulsing */
export const EngineGrid: React.FC<{dur: number; inAt: number; got: number; gotAt: number; soon?: number; soonAt?: number; bad?: number; badAt?: number; head?: string}> = ({dur, inAt, got, gotAt, soon = 0, soonAt = 1e9, bad = -1, badAt = 1e9, head}) => {
	const f = useCurrentFrame();
	const COLS = 11;
	const n = Math.round(tw(f, gotAt, gotAt + 70, 0, got, ez.sweep));
	return (
		<Wall dur={dur} z={[1.0, 1.04]}>
			{head ? <div style={{position: 'absolute', left: 180, top: 70, fontFamily: F.label, fontWeight: 800, fontSize: 54, color: C.ink, opacity: tw(f, inAt, inAt + 20, 0, 1)}}>{head}</div> : null}
			{Array.from({length: 99}, (_, i) => {
				const c = i % COLS;
				const r = Math.floor(i / COLS);
				const a = tw(f, inAt + i * 0.6, inAt + i * 0.6 + 12, 0, 1, ez.arrive);
				const isGot = i < n;
				const isSoon = i >= got && i < got + soon && f >= soonAt;
				const isBad = i === bad && f >= badAt;
				const pulse = 0.5 + 0.5 * Math.sin(f / 9);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: 180 + c * 140,
							top: 170 + r * 92,
							width: 112,
							height: 54,
							borderRadius: 27,
							opacity: a,
							background: isBad ? 'rgba(255,90,74,0.85)' : isGot ? C.steel : 'transparent',
							border: `3px solid ${isBad ? C.fail : isSoon ? `rgba(255,162,58,${0.5 + 0.5 * pulse})` : isGot ? C.steel : 'rgba(225,236,245,0.22)'}`,
						}}
					/>
				);
			})}
			<div style={{position: 'absolute', right: 120, bottom: 70, textAlign: 'right', opacity: tw(f, gotAt, gotAt + 20, 0, 1)}}>
				<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 120, color: C.ink, lineHeight: 1}}>{n}<span style={{fontSize: 60, color: C.dim}}> / 99</span></div>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.dim}}>DELIVERED</div>
			</div>
		</Wall>
	);
};

/** 180 jets ordered: every one an outline; the counter holds at zero */
export const JetGrid: React.FC<{dur: number; inAt: number; zeroAt: number}> = ({dur, inAt, zeroAt}) => {
	const f = useCurrentFrame();
	const COLS = 20;
	return (
		<Wall dur={dur} z={[1.0, 1.06]}>
			{Array.from({length: 180}, (_, i) => {
				const c = i % COLS;
				const r = Math.floor(i / COLS);
				const a = tw(f, inAt + i * 0.35, inAt + i * 0.35 + 14, 0, 1, ez.arrive);
				return (
					<div key={i} style={{position: 'absolute', left: 150 + c * 82, top: 40 + r * 84, opacity: a}}>
						<JetGlyph w={56} color="transparent" stroke="rgba(225,236,245,0.55)" />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 150, bottom: 40, display: 'flex', alignItems: 'baseline', gap: 30, opacity: tw(f, inAt + 30, inAt + 50, 0, 1)}}>
				<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 80, color: C.ink}}>180 ORDERED</div>
				<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 80, color: C.fail, opacity: tw(f, zeroAt, zeroAt + 16, 0, 1, ez.arrive)}}>· 0 DELIVERED</div>
			</div>
		</Wall>
	);
};

/** a ghat road from above, a loaded car climbing its bends; the engine's seven bars, one gone */
export const Ghat: React.FC<{dur: number; goneAt: number}> = ({dur, goneAt}) => {
	const f = useCurrentFrame();
	const path = 'M 260 980 C 900 960, 1500 900, 1300 760 C 1100 640, 500 700, 520 560 C 540 420, 1300 470, 1400 330 C 1480 220, 900 170, 700 90';
	const t = tw(f, 0, dur, 0.04, 0.7, ez.lin);
	const gone = tw(f, goneAt, goneAt + 24, 0, 1, ez.arrive);
	return (
		<Wall dur={dur} z={[1.0, 1.05]}>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<path d={path} fill="none" stroke="#4a3f33" strokeWidth={90} strokeLinecap="round" />
				<path d={path} fill="none" stroke="#2c3138" strokeWidth={70} strokeLinecap="round" />
				<path d={path} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={4} strokeDasharray="30 30" />
			</svg>
			<Car path={path} t={t} />
			<div style={{position: 'absolute', left: 1500, top: 620}}>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.dim, marginBottom: 16}}>POWER</div>
				<div style={{display: 'flex', gap: 10}}>
					{Array.from({length: 7}, (_, i) => (
						<div key={i} style={{width: 34, height: 110, background: i === 6 ? `rgba(255,162,58,${1 - gone * 0.85})` : C.amber, border: i === 6 ? `3px dashed rgba(255,90,74,${gone})` : 'none'}} />
					))}
				</div>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.fail, marginTop: 16, opacity: gone}}>1 IN 7 GONE</div>
			</div>
		</Wall>
	);
};

// the ghat line on a real Indian hill road (owner, 12 DEC: "a plain road"): vehicles climbing in Sikkim, our power
// gauge over it; one bar of seven fades on "seven"
export const GhatReal: React.FC<{dur: number; goneAt: number}> = ({dur, goneAt}) => {
	const f = useCurrentFrame();
	const gone = tw(f, goneAt, goneAt + 24, 0, 1, ez.arrive);
	const inn = tw(f, 40, 70, 0, 1, ez.arrive);
	return (
		<AbsoluteFill>
			<Clip name="px_ghat" dur={dur} from={[1.04, 0, 0]} to={[1.16, -40, 30]} />
			<div style={{position: 'absolute', left: 1420, top: 200, padding: '26px 34px', background: 'rgba(12,14,18,0.62)', borderRadius: 10, opacity: inn}}>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 44, color: '#e8e2d6', marginBottom: 16}}>POWER</div>
				<div style={{display: 'flex', gap: 10}}>
					{Array.from({length: 7}, (_, i) => (
						<div key={i} style={{width: 34, height: 110, background: i === 6 ? `rgba(255,162,58,${1 - gone * 0.85})` : C.amber, border: i === 6 ? `3px dashed rgba(255,90,74,${gone})` : 'none'}} />
					))}
				</div>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.fail, marginTop: 16, opacity: gone}}>1 IN 7 GONE</div>
			</div>
		</AbsoluteFill>
	);
};

// a point along an SVG path, measured once (pure: same path, same result)
const lenCache: Record<string, SVGPathElement> = {};
const Car: React.FC<{path: string; t: number}> = ({path, t}) => {
	if (typeof document === 'undefined') return null;
	if (!lenCache[path]) {
		const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
		el.setAttribute('d', path);
		lenCache[path] = el;
	}
	const el = lenCache[path];
	const L = el.getTotalLength();
	const p = el.getPointAtLength(L * t);
	const q = el.getPointAtLength(Math.min(L, L * t + 4));
	const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
	return (
		<div style={{position: 'absolute', left: p.x - 40, top: p.y - 20, width: 80, height: 40, transform: `rotate(${ang}deg)`}}>
			<div style={{position: 'absolute', inset: 0, borderRadius: 10, background: '#e8e2d4', boxShadow: '0 6px 14px rgba(0,0,0,0.6)'}} />
			<div style={{position: 'absolute', left: 30, top: 5, width: 32, height: 30, borderRadius: 6, background: '#3a4654'}} />
		</div>
	);
};

/** one big word or line in the serif over moving footage, held dark underneath */
export const Words: React.FC<{dur: number; clip: string; text: string; sub?: string; at?: number; size?: number; startAt?: number}> = ({dur, clip, text, sub, at = 0, size = 120, startAt = 0}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 26, 0, 1, ez.arrive);
	return (
		<AbsoluteFill>
			<Clip name={clip} dur={dur} grade="none" startAt={startAt} />
			<AbsoluteFill style={{background: 'rgba(8,12,16,0.62)'}} />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', padding: '0 180px', opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: size, lineHeight: 1.12, color: C.ink, textAlign: 'center', textShadow: '0 4px 30px rgba(0,0,0,0.8)'}}>{text}</div>
				{sub ? <div style={{fontFamily: F.label, fontWeight: 700, fontSize: 42, letterSpacing: 3, color: C.amber, marginTop: 36, textAlign: 'center'}}>{sub}</div> : null}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** the date: June 2028, on the hangar wall calendar */
export const Calendar: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const k = tw(f, 8, 36, 0, 1, ez.arrive);
	return (
		<Wall dur={dur} z={[1.0, 1.08]}>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				<div style={{width: 760, background: '#f3ede0', boxShadow: '0 40px 90px rgba(0,0,0,0.6)', transform: `rotate(-2deg) translateY(${(1 - k) * 60}px)`, opacity: k}}>
					<div style={{background: C.amberDeep, padding: '22px 0', textAlign: 'center', fontFamily: F.label, fontWeight: 800, fontSize: 80, color: '#fff', letterSpacing: 10}}>JUNE</div>
					<div style={{padding: '30px 0 40px', textAlign: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 210, color: '#1b2026', lineHeight: 1}}>2028</div>
					<div style={{paddingBottom: 34, textAlign: 'center', fontFamily: F.label, fontWeight: 800, fontSize: 40, color: '#5a5048'}}>THE YEAR AND A HALF RUNS OUT</div>
				</div>
			</AbsoluteFill>
		</Wall>
	);
};

export const SubscribePill: React.FC<{at: number; press: number}> = ({at, press}) => {
	const p = useSpring(at);
	const pr = useSpring(press, 260, 16);
	return (
		<div style={{position: 'absolute', left: 190, bottom: 130, transform: `translateY(${(1 - p) * 32}px)`, opacity: p, display: 'flex', alignItems: 'center', gap: 16, padding: '10px 14px 10px 12px', borderRadius: 999, background: 'rgba(10,16,22,0.92)', border: '2px solid rgba(238,243,248,0.16)'}}>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 52, height: 52, borderRadius: 999}} />
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, color: C.ink, letterSpacing: 0.8, whiteSpace: 'nowrap'}}>BE PRACTICAL WITH KISHORE</div>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, padding: '10px 22px', borderRadius: 999, color: pr > 0.5 ? C.ink : '#0d1117', background: pr > 0.5 ? '#ff3b3b' : C.ink}}>SUBSCRIBE</div>
		</div>
	);
};

export const SignOff: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const k = tw(f, 10, 50, 0, 1, ez.arrive);
	const out = tw(f, dur - 60, dur, 1, 0, ez.leave);
	return (
		<AbsoluteFill style={{opacity: out}}>
			<Clip name="pm_cloud" dur={dur} startAt={2.5} grade="none" from={[1.04, 0, 0]} to={[1.14, 0, 0]} />
			<AbsoluteFill style={{background: 'rgba(8,12,16,0.62)'}} />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: k, transform: `scale(${tw(f, 0, dur, 0.97, 1.05, ez.lin)})`}}>
				<Img src={staticFile('brand/logo_square.png')} style={{width: 170, height: 170, borderRadius: 999, marginBottom: 32}} />
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 116, color: C.ink, letterSpacing: 4}}>Be Practical with Kishore</div>
				<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 52, color: C.amber, letterSpacing: 10, marginTop: 14}}>STAY PRACTICAL</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** after the sign-off: the family TV plays our first Tejas film's world; the YouTube end screen's video element goes
 *  over the screen. 20 s, one slow push, no words spoken */
export const WatchNext: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const room = tw(f, 0, 40, 0, 1, ez.arrive);
	const power = tw(f, 34, 56, 0, 1, ez.arrive);
	const t1 = tw(f, 70, 100, 0, 1, ez.arrive);
	const t2 = tw(f, 100, 130, 0, 1, ez.arrive);
	const z = tw(f, 0, dur, 1.0, 1.04, ez.lin);
	const TX = 120;
	const TY = 170;
	const TW = 1120;
	const TH = 630;
	return (
		<AbsoluteFill style={{background: '#06090c', opacity: room}}>
			<AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: '50% 50%'}}>
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 900px 700px at 1640px 260px, rgba(255,200,130,0.16), transparent 70%), linear-gradient(180deg, #111820 0%, #0c1218 78%, #070b0f 100%)'}} />
				<div style={{position: 'absolute', left: 0, top: 880, width: 1920, height: 200, background: 'linear-gradient(180deg, #3a2618 0%, #26180f 40%, #120b07 100%)'}} />
				<div style={{position: 'absolute', left: TX - 22, top: TY - 22, width: TW + 44, height: TH + 44, background: '#0b0c0d', borderRadius: 18, boxShadow: '0 30px 60px rgba(0,0,0,0.7), inset 0 0 0 2px #222528'}} />
				<div style={{position: 'absolute', left: TX, top: TY, width: TW, height: TH, overflow: 'hidden', background: '#000'}}>
					<div style={{position: 'absolute', inset: 0, opacity: power}}>
						<Clip name="hero_nine" dur={dur} grade="none" from={[1.0, 0, 0]} to={[1.04, 0, 0]} />
					</div>
				</div>
				<div style={{position: 'absolute', left: 1310, top: 150, width: 540}}>
					<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: C.amber, opacity: t1}}>WATCH NEXT</div>
					<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 66, lineHeight: 1.06, color: C.ink, marginTop: 26, opacity: t1, letterSpacing: -1}}>30 Tejas Jets Are Ready.</div>
					<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 66, lineHeight: 1.06, color: C.amber, marginTop: 22, opacity: t2, letterSpacing: -1}}>Why Can't They Fly?</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
