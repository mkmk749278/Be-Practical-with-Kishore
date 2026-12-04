import React from 'react';
import {AbsoluteFill, OffthreadVideo, random, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {Cam, ez, fitRate, tw} from './kit';

// 21 May 2026 (EAC-PM WP/53/2026, claims G34, G36): only the published points are exact; the line between them is
// drawn smooth and the shot carries the ILLUSTRATION · EAC-PM FIGURES tag.
//   demand: 224.1 GW at 8:00 AM, 270.8 GW at 3:45 PM (G34)
//   net load (what the sun can't cover): 169.2 GW at 11:15 AM, 252.0 GW at 10:45 PM (G36)
// Hours are minutes since midnight; the axis runs 6 AM to midnight.
const H0 = 6 * 60;
const H1 = 24 * 60;
const GX = 260;
const GW = 1400;
const GY = 200; // top of the plot
const GH = 560;
const V0 = 120; // GW at the plot's floor
const V1 = 290; // GW at the top
export const gx = (m: number) => GX + ((m - H0) / (H1 - H0)) * GW;
export const gy = (v: number) => GY + GH - ((v - V0) / (V1 - V0)) * GH;

// keyed points (minutes, GW); between the published points the shape is drawn
const DEMAND: [number, number][] = [
	[360, 212], [480, 224.1], [600, 248], [720, 262], [945, 270.8], [1080, 262], [1200, 258], [1305, 256], [1440, 246],
];
const NET: [number, number][] = [
	[360, 206], [480, 196], [600, 176], [675, 169.2], [780, 174], [900, 192], [1020, 222], [1140, 243], [1245, 250], [1305, 252.0], [1440, 244],
];

/** monotone-ish Catmull-Rom through the points, sampled */
const curve = (pts: [number, number][], m: number): number => {
	if (m <= pts[0][0]) return pts[0][1];
	if (m >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
	let i = 0;
	while (pts[i + 1][0] < m) i++;
	const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
	const t = (m - p1[0]) / (p2[0] - p1[0]);
	const t2 = t * t, t3 = t2 * t;
	const v = 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
	return v;
};
export const demandAt = (m: number) => curve(DEMAND, m);
export const netAt = (m: number) => curve(NET, m);

const path = (fn: (m: number) => number, a: number, b: number): string => {
	const N = 120;
	let d = '';
	for (let k = 0; k <= N; k++) {
		const m = a + ((b - a) * k) / N;
		d += `${k === 0 ? 'M' : 'L'}${gx(m).toFixed(1)} ${gy(fn(m)).toFixed(1)}`;
	}
	return d;
};

/**
 * The day graph on the control-room desk screen. Each prop is a frame (local to the shot) or undefined to leave that
 * layer out: demand draws in, the solar wedge fills between demand and net load, the gap (net load) glows cyan, a
 * cursor runs to a time, the wedge drains after sunset.
 */
export const DayGraph: React.FC<{
	demandFrom?: number; // the demand line draws
	wedgeFrom?: number; // the solar wedge fills
	netFrom?: number; // the net line (what the sun can't cover) glows
	cursor?: [number, number, number]; // from frame, to frame, minutes target
	lowDot?: number; // the lowest point pulses
	drainFrom?: number; // the wedge drains after sunset (to 0 by drainTo)
	drainTo?: number;
	extra?: React.ReactNode;
}> = ({demandFrom, wedgeFrom, netFrom, cursor, lowDot, drainFrom, drainTo, extra}) => {
	const f = useCurrentFrame();
	const dp = demandFrom === undefined ? 0 : tw(f, demandFrom, demandFrom + 60, 0, 1, ez.sweep);
	const wp = wedgeFrom === undefined ? 0 : tw(f, wedgeFrom, wedgeFrom + 40, 0, 1, ez.arrive);
	const np = netFrom === undefined ? 0 : tw(f, netFrom, netFrom + 40, 0, 1, ez.arrive);
	const drain = drainFrom === undefined ? 0 : tw(f, drainFrom, drainTo ?? drainFrom + 60, 0, 1, ez.sweep);
	// after the drain, the "net" equals demand (the sun is gone): the wedge's lower edge rises to the demand line
	const lower = (m: number) => {
		const sunset = 18 * 60 + 45;
		const k = m > sunset - 240 ? drain : 0;
		return netAt(m) + (demandAt(m) - netAt(m)) * k * Math.min(1, Math.max(0, (m - (sunset - 240)) / 240));
	};
	const wedge = `${path(demandAt, H0, H1)} ${path(lower, H1, H0).replace(/^M/, 'L')} Z`;
	const cm = cursor ? tw(f, cursor[0], cursor[1], H0, cursor[2], ez.sweep) : undefined;
	const pulse = lowDot === undefined || f < lowDot ? 0 : 0.5 + 0.5 * Math.sin((f - lowDot) / 6);
	const hours = [6, 9, 12, 15, 18, 21, 24];
	return (
		<AbsoluteFill>
			{/* the screen: a dark panel standing on the desk */}
			<div style={{position: 'absolute', left: 150, top: 90, width: 1620, height: 820, background: 'linear-gradient(180deg,#0b1018,#070a10)', border: '10px solid #1d2229', borderRadius: 10, boxShadow: '0 40px 90px rgba(0,0,0,0.75), inset 0 0 120px rgba(79,211,230,0.06)'}} />
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				{hours.map((h) => (
					<g key={h}>
						<line x1={gx(h * 60)} y1={GY} x2={gx(h * 60)} y2={GY + GH} stroke="#2a3340" strokeWidth={2} />
						<text x={gx(h * 60)} y={GY + GH + 54} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={34} fill={C.dim}>
							{h === 12 ? 'NOON' : h === 24 ? '12 AM' : `${h % 12} ${h < 12 ? 'AM' : 'PM'}`}
						</text>
					</g>
				))}
				{wp > 0 ? <path d={wedge} fill={C.solar} opacity={0.55 * wp} /> : null}
				{dp > 0 ? <path d={path(demandAt, H0, H0 + (H1 - H0) * dp)} fill="none" stroke="#c9ced6" strokeWidth={6} strokeLinecap="round" /> : null}
				{np > 0 ? (
					<>
						<path d={path(lower, H0, H1)} fill="none" stroke={C.cyan} strokeWidth={9} opacity={np} strokeLinecap="round" style={{filter: 'drop-shadow(0 0 10px rgba(79,211,230,0.8))'}} />
					</>
				) : null}
				{cm !== undefined ? (
					<g>
						<line x1={gx(cm)} y1={GY - 10} x2={gx(cm)} y2={GY + GH} stroke={C.ink} strokeWidth={3} strokeDasharray="10 8" />
						<circle cx={gx(cm)} cy={gy(netAt(cm))} r={14} fill={C.cyan} />
					</g>
				) : null}
				{pulse > 0 ? <circle cx={gx(675)} cy={gy(169.2)} r={18 + 18 * pulse} fill="none" stroke={C.cyan} strokeWidth={5} opacity={1 - 0.6 * pulse} /> : null}
			</svg>
			{extra}
		</AbsoluteFill>
	);
};

/**
 * The tide (set piece, S34–S37): the city's night skyline with dark water rising up the buildings as the net load
 * climbs; the windows above the waterline stay lit. `level` 0..1 is the water's height (0 street, 1 about the 10th floor).
 */
export const Tide: React.FC<{name: string; dur: number; from: number; to: number; top?: number; x?: number; w?: number; tint?: string}> = ({name, dur, from, to, top = 0.62, x = 0, w = 1920, tint = '6,30,44'}) => {
	const f = useCurrentFrame();
	const level = tw(f, from, to, 0, 1, (t) => ez.sweep(t));
	const y = 1080 - level * 1080 * top;
	const wave = (k: number) => Array.from({length: 33}, (_, i) => `${i === 0 ? 'M' : 'L'}${(i * w) / 32} ${y + Math.sin(i * 0.9 + f / 14 + k) * 6 + (random(`tw${i}`) - 0.5) * 3}`).join(' ');
	return (
		<div style={{position: 'absolute', left: x, top: 0, width: w, height: 1080, overflow: 'hidden'}}>
			<Cam dur={dur} from={[1.04, 0, 0]} to={[1.08, 0, -10]} ease={(t) => t}>
				<OffthreadVideo src={staticFile(`assets/media/clips/${name}.mp4`)} playbackRate={fitRate(name, dur, 0)} muted style={{position: 'absolute', left: (w - 1920) / 2, width: 1920, height: 1080, objectFit: 'cover', filter: 'contrast(1.08) saturate(0.85) brightness(0.9)'}} />
			</Cam>
			<svg width={w} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
				<defs>
					<linearGradient id={`water${x}`} x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor={`rgba(${tint},0.82)`} />
						<stop offset="1" stopColor={`rgba(${tint},0.96)`} />
					</linearGradient>
				</defs>
				<path d={`${wave(0)} L${w} 1080 L0 1080 Z`} fill={`url(#water${x})`} />
				<path d={wave(0)} fill="none" stroke={C.cyan} strokeWidth={4} opacity={0.85} />
				<path d={wave(1.7)} fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.35} transform="translate(0 18)" />
			</svg>
		</div>
	);
};
