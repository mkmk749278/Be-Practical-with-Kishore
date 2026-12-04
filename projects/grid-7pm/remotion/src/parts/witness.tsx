import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, random, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {Cam, ez, fitRate, tw, useSpring} from './kit';

// Chapter 3 pictures: the small plant's daily loop, the 70% ring, the two witnesses, the curtailment wipe, Delhi's lights.

const INK = '#1d232b';

/**
 * S94–S98: Shree Cement's unit (≈ 150 MW, G29) on the sheet: about 30% by day, full power at night, every day. The
 * 24-hour loop draws once, then repeats with day and night shading sliding underneath.
 */
export const DailyLoop: React.FC<{drawAt: number; lowAt: number; fullAt: number; everyAt: number}> = ({drawAt, lowAt, fullAt, everyAt}) => {
	const f = useCurrentFrame();
	const X0 = 260;
	const W = 1400;
	const Y100 = 280;
	const Y0 = 800;
	const y = (p: number) => Y0 - ((Y0 - Y100) * p) / 100;
	// one day: night full → morning down to 30 → day 30 → evening up to 100 → night
	const at = (h: number) => {
		const d = Math.min(1, Math.max(0, (h - 7) / 2)) * (1 - Math.min(1, Math.max(0, (h - 17) / 2)));
		return 100 - 70 * d;
	};
	const days = f >= everyAt ? 1 + tw(f, everyAt, everyAt + 160, 0, 2, (t) => t) : 1;
	const draw = tw(f, drawAt, drawAt + 70, 0, 1, ez.sweep);
	const hours = 24 * days;
	const visible = 24 * draw + (days - 1) * 24;
	const dayW = W / days;
	let d = '';
	for (let k = 0; k <= 200; k++) {
		const h = (visible * k) / 200;
		d += `${k === 0 ? 'M' : 'L'}${(X0 + (h / hours) * W).toFixed(1)} ${y(at(h % 24)).toFixed(1)}`;
	}
	const lp = useSpring(lowAt, 160, 18);
	const fp = useSpring(fullAt, 160, 18);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{Array.from({length: Math.ceil(days)}, (_, i) => (
				<g key={i}>
					<rect x={X0 + i * dayW + (7 / 24) * dayW} y={Y100 - 30} width={(10 / 24) * dayW} height={Y0 - Y100 + 30} fill="rgba(246,201,69,0.18)" />
					<rect x={X0 + i * dayW} y={Y100 - 30} width={(7 / 24) * dayW} height={Y0 - Y100 + 30} fill="rgba(13,22,38,0.10)" />
					<rect x={X0 + i * dayW + (17 / 24) * dayW} y={Y100 - 30} width={(7 / 24) * dayW} height={Y0 - Y100 + 30} fill="rgba(13,22,38,0.10)" />
				</g>
			))}
			<path d={`M${X0} ${Y100 - 40}V${Y0}H${X0 + W + 20}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.7} />
			<path d={d} stroke={INK} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
			<g opacity={lp}>
				<text x={X0 + (12 / 24) * dayW} y={y(30) + 70} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={56} fill="#b0402a">
					≈ 30%
				</text>
			</g>
			<g opacity={fp}>
				<text x={X0 + (21 / 24) * dayW} y={y(100) - 24} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={56} fill="#b0402a">
					100%
				</text>
			</g>
		</svg>
	);
};

/** S113: the ring of the committee's causes: about 70% from old age, poor coal and upsets (G27, G12) */
export const CauseRing: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const p = tw(f, at, at + 50, 0, 0.7, ez.sweep);
	const R = 190;
	const a1 = -Math.PI / 2 + p * 2 * Math.PI;
	const large = p > 0.5 ? 1 : 0;
	const s = useSpring(at, 160, 18);
	return (
		<div style={{position: 'absolute', left: 1260, top: 220, opacity: s}}>
			<svg width={520} height={520} viewBox="-260 -260 520 520">
				<circle r={R} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={60} />
				{p > 0 ? <path d={`M0 ${-R} A${R} ${R} 0 ${large} 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R}`} fill="none" stroke={C.accent} strokeWidth={60} /> : null}
				<text y={22} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={96} fill={C.ink}>
					≈{Math.round(p * 100)}%
				</text>
			</svg>
			<div style={{marginTop: 10, textAlign: 'center', fontFamily: F.label, fontWeight: 800, fontSize: 40, color: C.ink, background: 'rgba(3,7,13,0.82)', padding: '6px 14px', lineHeight: 1.25}}>
				OLD AGE · POOR COAL
				<br />
				UPSETS IN RUNNING
			</div>
		</div>
	);
};

/** S116–S118: the two witnesses' pages side by side under one lamp; on "Nobody" the lamp flickers */
export const TwoPages: React.FC<{flicker: number}> = ({flicker}) => {
	const f = useCurrentFrame();
	const fl = f >= flicker && f < flicker + 40 ? 0.55 + 0.45 * random(`lamp${Math.floor(f / 3)}`) : 1;
	const page = (id: string, x: number, rot: number, tagText: string) => (
		<div style={{position: 'absolute', left: x, top: 140, width: 620, transform: `rotate(${rot}deg)`}}>
			<Img src={staticFile(`assets/media/photos/docs/${id}.png`)} style={{width: 620, boxShadow: '0 30px 80px rgba(0,0,0,0.8)'}} />
			<div style={{marginTop: 18, fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.ink, background: 'rgba(3,7,13,0.82)', padding: '4px 14px', display: 'inline-block'}}>{tagText}</div>
		</div>
	);
	return (
		<AbsoluteFill style={{background: '#0b0907'}}>
			<Cam dur={400} from={[1.0, 0, 0]} to={[1.06, 0, -20]}>
				{page('cea_692', 220, -3, 'NTPC: BENDING DAMAGES')}
				{page('cea_estab', 1080, 2.5, 'CEA: NOT ESTABLISHED')}
			</Cam>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 55% 60% at 50% 30%, rgba(255,214,150,${0.16 * fl}), rgba(0,0,0,${0.55 + 0.25 * (1 - fl)}) 85%)`}} />
		</AbsoluteFill>
	);
};

/**
 * S122–S123: solar switched off at noon: a solar park whose panels grey out block by block, a wipe across the frame
 * (drawn over real footage).
 */
export const Curtail: React.FC<{name: string; dur: number; at: number}> = ({name, dur, at}) => {
	const f = useCurrentFrame();
	const COLS = 12;
	const ROWS = 7;
	return (
		<AbsoluteFill>
			<Cam dur={dur} from={[1.04, 0, 0]} to={[1.1, -20, 0]} ease={(t) => t}>
				<OffthreadVideo src={staticFile(`assets/media/clips/${name}.mp4`)} playbackRate={fitRate(name, dur, 0)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			</Cam>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				{Array.from({length: COLS * ROWS}, (_, i) => {
					const c = i % COLS;
					const r = Math.floor(i / COLS);
					const t0 = at + (c / COLS) * 70 + random(`cw${i}`) * 16;
					const p = tw(f, t0, t0 + 12, 0, 1, ez.arrive);
					return p > 0 ? <rect key={i} x={c * 160} y={r * 155} width={160} height={155} fill="#5d636b" opacity={0.62 * p} style={{mixBlendMode: 'saturation'}} /> : null;
				})}
			</svg>
			<AbsoluteFill style={{background: `rgba(20,24,30,${0.35 * tw(f, at + 40, at + 110, 0, 1, ez.sweep)})`}} />
		</AbsoluteFill>
	);
};

/** S126: a quarter of the frame's lights go dark, in a sweep (more than a quarter of Delhi's daily use, G40) */
export const QuarterDark: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const p = tw(f, at, at + 40, 0, 1, ez.sweep);
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', left: 0, top: 0, width: 480 * p, height: 1080, background: 'rgba(2,3,6,0.86)'}} />
			<div style={{position: 'absolute', left: 480 * p - 3, top: 0, width: 6, height: 1080, background: C.cyan, opacity: p > 0 && p < 1 ? 0.9 : 0}} />
		</AbsoluteFill>
	);
};
