// Drawings for ch.4 "Then buy one", ch.5 "Where thick light rules", the landing and the bridge (word_map.md
// S117–S192). Everything on the bench; every move one way.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {Tab} from './drawings';
import {ez, tw, useSpring} from './kit';

const on = (f: number, at: number, len = 18): number => tw(f, at, at + len, 0, 1, ez.arrive);

/** a 300 mm wafer seen from above: die grid, amber sheen; `dark` dies go out from `darkAt` */
export const Wafer: React.FC<{r?: number; cx?: number; cy?: number; dark?: number[]; darkAt?: number}> = ({r = 320, cx = 960, cy = 600, dark = [], darkAt = 1e9}) => {
	const f = useCurrentFrame();
	const n = 14;
	const s = (2 * r) / n;
	const cells: React.ReactNode[] = [];
	let k = 0;
	for (let i = 0; i < n; i++) {
		for (let j = 0; j < n; j++) {
			const x = cx - r + i * s;
			const y = cy - r + j * s;
			if (Math.hypot(x + s / 2 - cx, y + s / 2 - cy) > r - s * 0.75) {
				continue;
			}
			const dk = dark.includes(k) ? on(f, darkAt, 20) : 0;
			cells.push(<rect key={k} x={x + 1.5} y={y + 1.5} width={s - 3} height={s - 3} fill={dk > 0 ? `rgba(${60 + 40 * (1 - dk)},20,16,1)` : `hsl(${32 + ((i * 7 + j * 11) % 30)}, 70%, ${38 + ((i + j) % 4) * 4}%)`} />);
			k++;
		}
	}
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<defs>
				<radialGradient id="wsheen" cx="0.35" cy="0.3">
					<stop offset="0" stopColor="#fff2d2" stopOpacity={0.55} />
					<stop offset="0.5" stopColor="#8b6dff" stopOpacity={0.08} />
					<stop offset="1" stopColor="#000" stopOpacity={0} />
				</radialGradient>
			</defs>
			<circle cx={cx} cy={cy + 18} r={r} fill="rgba(0,0,0,0.55)" style={{filter: 'blur(14px)'}} />
			<circle cx={cx} cy={cy} r={r} fill="#3b3f46" stroke="#9aa2ad" strokeWidth={4} />
			{cells}
			<circle cx={cx} cy={cy} r={r} fill="url(#wsheen)" />
		</svg>
	);
};

// ------------------------------------------------------------------ the bill (S120–S123)
/** A bill unrolls on the bench; blocks rise beside it: the 2 nm fab, Dholera, and two and a half Dholeras stacked to
 *  the 2 nm fab's height (OUR CALCULATION). */
export const Bill: React.FC<{unroll?: number; l1?: number; l2?: number; l3?: number}> = ({unroll = 0, l1 = 1e9, l2 = 1e9, l3 = 1e9}) => {
	const f = useCurrentFrame();
	const u = tw(f, unroll, unroll + 40, 0, 1, ez.sweep);
	const big = tw(f, l1, l1 + 40, 0, 1, ez.sweep);
	const dh = tw(f, l2, l2 + 30, 0, 1, ez.sweep);
	const st = tw(f, l3, l3 + 60, 0, 1, ez.sweep);
	const H = 560; // the 2 nm fab's height: US$28 bn; one Dholera (US$11 bn) is 11/28 of it
	const h1 = (H * 11) / 28;
	const line = (t: string, v: string, at: number, y: number, col: string = C.pencil) =>
		f >= at ? (
			<div style={{position: 'absolute', left: 50, right: 50, top: y, display: 'flex', justifyContent: 'space-between', opacity: on(f, at), fontFamily: F.mono, fontWeight: 700, fontSize: 36, color: col, borderBottom: '2px dashed #b9ad94', paddingBottom: 10, whiteSpace: 'nowrap'}}>
				<span>{t}</span>
				<span>{v}</span>
			</div>
		) : null;
	return (
		<AbsoluteFill>
			{/* the bill */}
			<div style={{position: 'absolute', left: 120, top: 150, width: 880, height: 760 * u, overflow: 'hidden', background: C.paper, boxShadow: '0 30px 60px rgba(0,0,0,0.6)', transform: 'rotate(-1.5deg)'}}>
				<div style={{position: 'absolute', left: 50, top: 40, fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.pencil, letterSpacing: 2}}>THE BILL</div>
				{line('2 nm FAB, SAME SIZE', 'US$28 bn', l1, 150)}
				<div style={{position: 'absolute', left: 50, top: 214, fontFamily: F.label, fontWeight: 700, fontSize: 28, color: '#7a6a52', opacity: on(f, l1)}}>ESTIMATE: IBS</div>
				{line('DHOLERA', 'US$11 bn', l2, 300)}
				{line('2 nm FAB ÷ DHOLERA', '≈ 2½', l3, 430, '#8a4a12')}
			</div>
			{/* the blocks */}
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<rect x={1080} y={900 - H * big} width={260} height={H * big} fill="url(#gold)" stroke="#f0c983" strokeWidth={4} />
				{[0, 1, 2].map((i) => {
					const top = 900 - h1 * (i + 1);
					const show = i === 0 ? dh : tw(f, l3 + i * 14, l3 + i * 14 + 30, 0, 1, ez.sweep);
					const frac = i === 2 ? 0.5 : 1; // the last one is half a Dholera (2.5 × 11 = 27.5 ≈ 28)
					return show > 0 ? <rect key={i} x={1460} y={top + h1 * (1 - frac) + (1 - show) * -80} width={260} height={h1 * frac - 6} fill="#8a6331" stroke="#f0c983" strokeWidth={3} opacity={show} /> : null;
				})}
				<defs>
					<linearGradient id="gold" x1="0" x2="1">
						<stop offset="0" stopColor="#d0a45b" />
						<stop offset="1" stopColor="#8a6331" />
					</linearGradient>
				</defs>
			</svg>
			{f >= l1 ? <Tab text="2 nm FAB" x={1210} y={930} at={l1 + 20} size={44} align="center" /> : null}
			{f >= l2 ? <Tab text={st > 0.5 ? '2½ DHOLERAS' : 'DHOLERA'} x={1590} y={930} at={l2 + 10} size={44} align="center" color={C.accent} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the road (S127–S131)
/** A road forks on the bench: the SMIC branch (7 nm on the old light, stroke after stroke); then every other branch
 *  closes and only the long road remains. */
export const Road: React.FC<{forkAt?: number; smicAt?: number; closeAt?: number}> = ({forkAt = 0, smicAt = 1e9, closeAt = 1e9}) => {
	const f = useCurrentFrame();
	const fork = tw(f, forkAt, forkAt + 50, 0, 1, ez.sweep);
	const close = on(f, closeAt, 30);
	const branch = (d: string, k: number, col: string, op = 1) => <path d={d} stroke={col} strokeWidth={60} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} opacity={op} />;
	return (
		<AbsoluteFill>
			<svg width={1920} height={1080}>
				{branch('M120 900 C 520 880, 700 760, 820 620', fork, '#6e5c46')}
				{branch('M820 620 C 960 420, 1200 260, 1780 200', fork, '#6e5c46', 1 - 0.8 * close)}
				{branch('M820 620 C 1000 560, 1300 560, 1800 520', fork, '#6e5c46', 1 - 0.8 * close)}
				{/* the long road: it winds, stroke after stroke */}
				{branch('M820 620 C 900 760, 1100 700, 1200 820 C 1300 940, 1500 820, 1600 920 C 1680 990, 1760 960, 1840 1000', fork, '#a07a44')}
				{close > 0
					? [
							[1300, 300],
							[1300, 560],
						].map(([x, y], i) => (
							<g key={i} opacity={close} transform={`translate(${x} ${y})`}>
								<rect x={-70} y={-16} width={140} height={32} fill={C.fail} />
								<rect x={-70} y={-16} width={140} height={32} fill="url(#stripe)" />
							</g>
						))
					: null}
				<defs>
					<pattern id="stripe" width="40" height="32" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)">
						<rect width="20" height="32" fill="#f4efe6" />
					</pattern>
				</defs>
			</svg>
			{f >= smicAt ? <Tab text="SMIC · 7 nm · THE OLD LIGHT" x={1000} y={800} at={smicAt} size={50} color={C.accent} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ one in five (S160)
export const OneInFive: React.FC<{at?: number}> = ({at = 0}) => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill>
			<svg width={1920} height={1080}>
				{Array.from({length: 5}, (_, i) => {
					const x = 260 + i * 340;
					const lit = i === 2 ? on(f, at + 20, 24) : 0;
					const col = lit > 0 ? C.accent : '#5b5348';
					return (
						<g key={i} opacity={on(f, at + i * 5)}>
							{/* a desk with a screen and an engineer at it */}
							<rect x={x - 120} y={760} width={240} height={18} fill="#3a332b" />
							<rect x={x - 100} y={640} width={150} height={100} rx={8} fill="#1f1b16" stroke={col} strokeWidth={4} />
							<rect x={x - 88} y={652} width={126} height={76} fill={lit > 0 ? `rgba(255,181,58,${0.35 * lit})` : '#26221d'} />
							<circle cx={x + 80} cy={620} r={34} fill={col} />
							<path d={`M${x + 30} 760 Q${x + 80} 650 ${x + 130} 760 Z`} fill={col} />
						</g>
					);
				})}
			</svg>
			{f >= at + 30 ? <Tab text="NEARLY 1 IN 5 OF THE WORLD'S CHIP DESIGNERS · IN INDIA" x={960} y={300} at={at + 30} size={46} align="center" /> : null}
			{f >= at + 30 ? <Tab text="INDUSTRY ESTIMATES" x={960} y={380} at={at + 40} size={34} align="center" color={C.dim} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the three chips Dholera will make (S163)
export const ThreeChips: React.FC<{at: [number, number, number]}> = ({at}) => {
	const f = useCurrentFrame();
	const names = ['POWER MANAGEMENT', 'MICROCONTROLLERS', 'DISPLAY DRIVERS'];
	return (
		<AbsoluteFill>
			{names.map((n, i) => {
				const p = useSpringAt(f, at[i]);
				if (f < at[i]) {
					return null;
				}
				return (
					<div key={n} style={{position: 'absolute', left: 330 + i * 460, top: 380, opacity: p, transform: `translateY(${(1 - p) * -60}px)`}}>
						<div style={{width: 300, height: 220, background: 'linear-gradient(135deg,#2a2d33,#15171b)', border: '3px solid #8e96a1', borderRadius: 10, boxShadow: `0 30px 50px rgba(0,0,0,0.6), 0 0 40px rgba(255,181,58,0.35)`}}>
							{Array.from({length: 8}, (_, k) => (
								<div key={k} style={{position: 'absolute', left: 24 + k * 34, top: -18, width: 12, height: 18, background: '#b8bec6'}} />
							))}
							{Array.from({length: 8}, (_, k) => (
								<div key={k} style={{position: 'absolute', left: 24 + k * 34, bottom: -18, width: 12, height: 18, background: '#b8bec6'}} />
							))}
							<div style={{position: 'absolute', left: 30, top: 30, width: 18, height: 18, borderRadius: 9, background: '#3a3f48'}} />
						</div>
						<div style={{marginTop: 56, width: 300, textAlign: 'center', fontFamily: F.label, fontWeight: 800, fontSize: 36, color: C.ink}}>{n}</div>
					</div>
				);
			})}
		</AbsoluteFill>
	);
};
const useSpringAt = (f: number, at: number) => tw(f, at, at + 20, 0, 1, ez.arrive);

// ------------------------------------------------------------------ the yardstick (S173–S175)
export const Yardstick: React.FC<{tsmcAt?: number; dhoAt?: number; layAt?: number}> = ({tsmcAt = 0, dhoAt = 1e9, layAt = 1e9}) => {
	const f = useCurrentFrame();
	const lay = tw(f, layAt, layAt + 50, 0, 1, ez.sweep);
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', left: 240, top: 520, width: 1440 * Math.max(lay, 0.001), height: 120, background: '#d8c9a3', boxShadow: '0 20px 30px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
				{Array.from({length: 61}, (_, i) => (
					<div key={i} style={{position: 'absolute', left: 10 + i * 24, top: 0, width: 3, height: i % 5 === 0 ? 60 : 34, background: '#3a3226'}} />
				))}
			</div>
			{f >= tsmcAt ? (
				<div style={{position: 'absolute', left: 240, top: 300, opacity: on(f, tsmcAt)}}>
					<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.dim}}>TSMC, TAIWAN</div>
					<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 120, color: C.ink}}>2 nm</div>
				</div>
			) : null}
			{f >= dhoAt ? (
				<div style={{position: 'absolute', right: 240, top: 300, textAlign: 'right', opacity: on(f, dhoAt)}}>
					<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.dim}}>DHOLERA, AT START</div>
					<div style={{fontFamily: F.mono, fontWeight: 700, fontSize: 120, color: C.accent}}>90 nm</div>
				</div>
			) : null}
			{f >= layAt ? <Tab text="THE HONEST MEASURE" x={960} y={720} at={layAt + 20} size={56} align="center" /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ count wafers, not crores (S177)
export const WafersNotCrores: React.FC<{at?: number}> = ({at = 0}) => {
	const f = useCurrentFrame();
	const p = on(f, at, 30);
	return (
		<AbsoluteFill>
			{/* a stack of wafers, lit, beside a dimmed crore block */}
			<svg width={1920} height={1080}>
				{Array.from({length: 12}, (_, i) => (
					<ellipse key={i} cx={620} cy={700 - i * 22 * p} rx={260} ry={70} fill={i === 11 ? '#c48a3a' : '#5a5f68'} stroke="#c9cdd2" strokeWidth={3} />
				))}
				<rect x={1140} y={540} width={420} height={200} fill="#4a3b25" opacity={0.55} />
				<text x={1350} y={660} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={70} fill="#8a7f6d">₹ CR</text>
			</svg>
			<Tab text="COUNT WAFERS, NOT CRORES" x={960} y={150} at={at} size={84} align="center" color={C.accent} />
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the voltage sag (S182–S183)
/** A voltage trace on the bench: it drops to half for a fifth of a second (SEMI F47's 50% for 200 ms row); the
 *  guarded zone is that short bar; past it, the line is grey, unguarded. */
export const Sag: React.FC<{dropAt?: number; beyondAt?: number}> = ({dropAt = 0, beyondAt = 1e9}) => {
	const f = useCurrentFrame();
	const draw = tw(f, dropAt - 30, dropAt + 70, 0, 1, ez.sweep);
	const beyond = on(f, beyondAt, 30);
	return (
		<AbsoluteFill>
			<svg width={1920} height={1080}>
				{/* grid */}
				{[300, 500, 700].map((y) => (
					<line key={y} x1={200} x2={1720} y1={y} y2={y} stroke="#6b6458" strokeOpacity={0.4} strokeDasharray="8 10" />
				))}
				<text x={180} y={308} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={34} fill={C.dim}>100%</text>
				<text x={180} y={508} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={34} fill={C.dim}>50%</text>
				{/* the guarded window: half voltage for a fifth of a second */}
				<rect x={760} y={300} width={200} height={200} fill={C.accent} fillOpacity={0.14} stroke={C.accent} strokeWidth={3} />
				{/* the trace */}
				<path d="M200 300 H760 V500 H960 V300 H1720" stroke={C.ink} strokeWidth={8} fill="none" pathLength={1} strokeDasharray={`${draw} 1`} />
				{/* beyond it: a longer drop, unguarded */}
				<path d="M960 500 H1500" stroke="#8f949a" strokeWidth={8} strokeDasharray="14 12" fill="none" opacity={beyond} />
			</svg>
			{f >= dropAt ? <Tab text="HALF VOLTAGE · 1/5 SECOND" x={760} y={540} at={dropAt + 20} size={48} color={C.accent} /> : null}
			{f >= beyondAt ? <Tab text="BEYOND THAT: NOT PROTECTED" x={1000} y={640} at={beyondAt} size={48} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the sign-off (S191–S192)
export const SignOff: React.FC<{at?: number}> = ({at = 0}) => {
	const p = useSpring(at, 120, 18);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
			<div style={{opacity: p, transform: `translateY(-140px) scale(${0.92 + 0.08 * p})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
				<Img src={staticFile('brand/logo_square.png')} style={{width: 260, height: 260, borderRadius: 999, boxShadow: '0 30px 60px rgba(0,0,0,0.7)'}} />
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 64, color: C.ink, letterSpacing: 2}}>BE PRACTICAL WITH KISHORE</div>
			</div>
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the navy radar (S151): owner r04, ILLUSTRATION
/** a modern destroyer in side view on a dusk sea line; its mast radar turns one way and its beam sweeps out */
export const NavyRadar: React.FC<{at?: number}> = ({at = 0}) => {
	const f = useCurrentFrame();
	const t = Math.max(0, f - at);
	const turn = (t * 4) % 360; // one-way rotation, never back
	const sweep = Math.min(1, t / 50);
	const face = Math.abs(1 - (2 * (turn % 180)) / 180); // the bar's visible width as it spins (no trig)
	const hull = '#1b1f26';
	const edge = 'rgba(255,181,58,0.55)';
	return (
		<AbsoluteFill>
			<svg width={1920} height={1080}>
				<g transform="translate(0 -150)">
				<defs>
					<linearGradient id="nr-sky" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#0d1117" stopOpacity={0} />
						<stop offset="1" stopColor="#ff9a3a" stopOpacity={0.28} />
					</linearGradient>
					<radialGradient id="nr-beam" cx="0" cy="0.5" r="1">
						<stop offset="0" stopColor="#ffb53a" stopOpacity={0.55} />
						<stop offset="1" stopColor="#ffb53a" stopOpacity={0} />
					</radialGradient>
				</defs>
				<rect x={0} y={330} width={1920} height={430} fill="url(#nr-sky)" />
				{/* the sea */}
				<rect x={0} y={760} width={1920} height={320} fill="#0a0d12" />
				<line x1={0} y1={760} x2={1920} y2={760} stroke={edge} strokeWidth={2} />
				{/* the hull and superstructure: a stealth-faceted destroyer, side on */}
				<path d="M330 760 L1610 760 L1660 700 L420 700 Z" fill={hull} stroke={edge} strokeWidth={2} />
				<path d="M620 700 L700 600 L1060 600 L1120 700 Z" fill="#232831" stroke={edge} strokeWidth={2} />
				<path d="M760 600 L800 520 L960 520 L990 600 Z" fill="#2a303a" stroke={edge} strokeWidth={2} />
				<path d="M1200 700 L1240 650 L1380 650 L1400 700 Z" fill="#232831" stroke={edge} strokeWidth={2} />
				<rect x={460} y={680} width={60} height={20} fill="#2a303a" />
				<line x1={470} y1={690} x2={380} y2={672} stroke="#2a303a" strokeWidth={8} />
				{/* the mast */}
				<path d="M870 520 L862 360 L898 360 L890 520 Z" fill="#2a303a" stroke={edge} strokeWidth={2} />
				{/* the beam sweeping out from the radar */}
				<g transform={`translate(880 340) rotate(${-20 + 0.8 * turn})`} opacity={0.9 * sweep}>
					<path d="M0 0 L900 -160 A900 900 0 0 1 900 160 Z" fill="url(#nr-beam)" />
				</g>
				{/* the radar: a bar seen turning (its width follows the turn: a one-way spin seen side on) */}
				<rect x={880 - 70 * face} y={330} width={140 * face + 6} height={22} rx={4} fill="#c9ced6" stroke={edge} strokeWidth={2} />
				<circle cx={880} cy={364} r={8} fill="#c9ced6" />
				</g>
			</svg>
		</AbsoluteFill>
	);
};
