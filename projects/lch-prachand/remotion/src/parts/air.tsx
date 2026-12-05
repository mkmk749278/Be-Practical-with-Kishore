import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {C, F, rho} from '../theme';
import {ez, tw, useSpring} from './kit';

// The film's one recurring graphic and its motif (treatment.md): a pilot's altitude tape on the left edge that rolls
// with every height the voice speaks, and the air itself as fine motes whose density is the true ISA ratio.

export type HKey = {f: number; h: number; d?: number}; // reach height h by frame f + d (d = roll length, frames)
export type Win = [number, number]; // frames the tape is on screen

export const heightAt = (keys: HKey[], f: number): number => {
	let h = keys[0]?.h ?? 0;
	for (const k of keys) {
		const d = k.d ?? 60;
		if (f < k.f) break;
		h = tw(f, k.f, k.f + d, h, k.h, ez.sweep);
	}
	return h;
};

const onAt = (wins: Win[], f: number): number => {
	let o = 0;
	for (const [a, b] of wins) {
		o = Math.max(o, Math.min(tw(f, a, a + 24, 0, 1, ez.arrive), tw(f, b - 24, b, 1, 0, ez.leave)));
	}
	return o;
};

const TOP = 150;
const BOT = 930;
const SPAN = 3000; // metres visible on the tape at once

/** the altitude tape: a 0-6,000 m scale, ticks every 500 m, the number box at its middle (>= 44 px) */
export const AltTape: React.FC<{keys: HKey[]; wins: Win[]; offset?: number}> = ({keys, wins, offset = 0}) => {
	const f = useCurrentFrame() + offset;
	const o = onAt(wins, f);
	if (o <= 0) return null;
	const h = heightAt(keys, f);
	const prev = heightAt(keys, f - 1);
	const moving = Math.abs(h - prev) > 0.5;
	const mid = (TOP + BOT) / 2;
	const pxPerM = (BOT - TOP) / SPAN;
	const ticks: React.ReactNode[] = [];
	for (let m = 0; m <= 6000; m += 250) {
		const y = mid - (m - h) * pxPerM;
		if (y < TOP - 10 || y > BOT + 10) continue;
		const major = m % 500 === 0;
		const fade = Math.min(1, Math.min(y - TOP, BOT - y) / 90);
		ticks.push(
			<g key={m} opacity={Math.max(0, fade)}>
				<line x1={major ? 96 : 110} x2={130} y1={y} y2={y} stroke={C.ink} strokeWidth={major ? 3 : 2} opacity={0.85} />
				{major && m % 1000 === 0 ? (
					<text x={88} y={y + 9} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={26} fill={C.dim}>
						{m / 1000}k
					</text>
				) : null}
			</g>,
		);
	}
	const val = Math.round(h / 10) * 10;
	return (
		<AbsoluteFill style={{opacity: o, pointerEvents: 'none'}}>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<defs>
					<linearGradient id="tapebg" x1="0" x2="0" y1="0" y2="1">
						<stop offset="0" stopColor="#020611" stopOpacity="0" />
						<stop offset="0.15" stopColor="#020611" stopOpacity="0.5" />
						<stop offset="0.85" stopColor="#020611" stopOpacity="0.5" />
						<stop offset="1" stopColor="#020611" stopOpacity="0" />
					</linearGradient>
				</defs>
				<rect x={30} y={TOP - 30} width={110} height={BOT - TOP + 60} fill="url(#tapebg)" />
				<line x1={130} x2={130} y1={TOP} y2={BOT} stroke={C.ink} strokeWidth={2} opacity={0.5} />
				{ticks}
			</svg>
			<div
				style={{
					position: 'absolute',
					left: 22,
					top: mid - 40,
					height: 80,
					display: 'flex',
					alignItems: 'center',
					background: 'rgba(3,10,24,0.88)',
					border: `3px solid ${moving ? C.ice : 'rgba(243,246,250,0.75)'}`,
					padding: '0 16px',
					fontFamily: F.mono,
					fontWeight: 700,
					fontSize: 52,
					color: C.ink,
					whiteSpace: 'nowrap',
					boxShadow: moving ? `0 0 28px ${C.ice}66` : 'none',
				}}
			>
				{val.toLocaleString('en-IN')}
				<span style={{fontSize: 30, marginLeft: 10, color: C.dim}}>m</span>
			</div>
		</AbsoluteFill>
	);
};

/** the air as motes: N x rho(h) of them; thick and slow at the sea, sparse and fast up high */
export const Motes: React.FC<{h: number; n?: number; opacity?: number; seed?: string; wind?: number}> = ({h, n = 150, opacity = 0.5, seed = 'm', wind = 1}) => {
	const f = useCurrentFrame();
	const r = rho(h);
	const count = Math.round(n * r);
	const speed = (0.4 + 1.6 * (1 - r)) * wind;
	const dots: React.ReactNode[] = [];
	for (let i = 0; i < n; i++) {
		// the motes kept at a height are always the same ones, so thinning reads as air leaving, not a re-shuffle
		const rank = random(`${seed}r${i}`);
		const keep = rank < r ? 1 : tw(rank, r, r + 0.04, 1, 0);
		if (keep <= 0) continue;
		const x0 = random(`${seed}x${i}`) * 2100 - 90;
		const y0 = random(`${seed}y${i}`) * 1180 - 50;
		const sz = 1.6 + random(`${seed}s${i}`) * 3.2;
		const ph = random(`${seed}p${i}`) * 6.28;
		const x = ((x0 - f * speed * (1.2 + sz * 0.3) + 4200) % 2100) - 90;
		const y = ((y0 + f * speed * 0.35 + Math.sin(f / 70 + ph) * 12 + 2360) % 1180) - 50;
		dots.push(<circle key={i} cx={x} cy={y} r={sz} fill="#ffffff" opacity={keep * (0.35 + 0.65 * random(`${seed}o${i}`))} />);
	}
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', opacity, filter: 'blur(0.6px)'}} data-count={count}>
			{dots}
		</svg>
	);
};

/** ten breaths in a row: `gone` of them fade (4 in 10 at Siachen); the voice's ratio made countable */
export const TenBreaths: React.FC<{at: number; gone: number; goneAt: number; x?: number; y?: number; caption?: string}> = ({at, gone, goneAt, x = 960, y = 860, caption}) => {
	const f = useCurrentFrame();
	const s = useSpring(at, 160, 20);
	if (f < at - 2) return null;
	const items = Array.from({length: 10}, (_, i) => {
		const lost = i >= 10 - gone;
		const k = lost ? tw(f, goneAt + (i - (10 - gone)) * 5, goneAt + (i - (10 - gone)) * 5 + 22, 1, 0.12, ez.cam) : 1;
		const sc = tw(f, at + i * 2, at + i * 2 + 14, 0.2, 1, ez.arrive);
		return (
			<div key={i} style={{width: 64, height: 64, margin: '0 10px', borderRadius: 32, background: `radial-gradient(circle at 40% 38%, #ffffff, ${C.ice} 55%, rgba(169,220,255,0.15) 100%)`, opacity: k, transform: `scale(${sc})`, border: lost ? `2px dashed rgba(243,246,250,${1 - k})` : 'none'}} />
		);
	});
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - s) * 20}px)`, opacity: s, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
			<div style={{display: 'flex', padding: '18px 22px', background: 'rgba(3,10,24,0.55)', borderRadius: 54}}>{items}</div>
			{caption ? <div style={{marginTop: 12, fontFamily: F.label, fontWeight: 700, fontSize: 40, color: C.ink, background: 'rgba(3,10,24,0.7)', padding: '2px 16px'}}>{caption}</div> : null}
		</div>
	);
};

/** words breathed onto cold canopy glass: each line fogs in on its word, holds, and clears at `clear` */
export const Glass: React.FC<{lines: {at: number; text: string; size?: number; italic?: boolean}[]; clear?: number; x?: number; y?: number; who?: string; whoAt?: number; align?: 'left' | 'center'}> = ({
	lines,
	clear = 1e9,
	x = 1010,
	y = 380,
	who,
	whoAt = 0,
	align = 'center',
}) => {
	const f = useCurrentFrame();
	const out = tw(f, clear, clear + 30, 1, 0, ez.leave);
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: align === 'center' ? 'translateX(-50%)' : undefined, width: 1440, textAlign: align, opacity: out}}>
			{lines.map((l, i) => {
				const k = tw(f, l.at - 6, l.at + 26, 0, 1, ez.arrive);
				const blur = tw(f, l.at - 6, l.at + 34, 14, 0, ez.arrive);
				return (
					<div
						key={i}
						style={{
							fontFamily: F.serif,
							fontStyle: l.italic === false ? 'normal' : 'italic',
							fontWeight: 600,
							fontSize: l.size ?? 84,
							lineHeight: 1.18,
							color: C.ink,
							opacity: k,
							filter: `blur(${blur}px)`,
							textShadow: '0 0 30px rgba(190,225,255,0.45), 0 4px 30px rgba(0,0,0,0.85)',
							marginBottom: 10,
						}}
					>
						{l.text}
					</div>
				);
			})}
			{who ? (
				<div style={{marginTop: 22, fontFamily: F.label, fontWeight: 700, fontSize: 40, letterSpacing: 3, color: C.ice, opacity: tw(f, whoAt, whoAt + 20, 0, 1, ez.arrive)}}>{who}</div>
			) : null}
		</div>
	);
};

/** a darkened, softened plate for words on glass: real footage behind, frost on top */
export const Frost: React.FC<{amount?: number}> = ({amount = 0.55}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at 50% 45%, rgba(10,24,48,${amount}) 0%, rgba(2,6,14,${amount + 0.2}) 100%)`, backdropFilter: 'blur(6px)'}} />
);
