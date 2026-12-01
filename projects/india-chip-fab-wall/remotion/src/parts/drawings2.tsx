// Drawings for ch.3 "The colour of light" (word_map.md S62–S116): the photo studio, the brush, the two beams, the
// name plate, the EUV light path, the sun, the mirror the size of Rajasthan. Violet is only ever the scanner's light.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {Tab} from './drawings';
import {RAJASTHAN} from './geo';
import {ez, tw} from './kit';

const on = (f: number, at: number, len = 18): number => tw(f, at, at + len, 0, 1, ez.arrive);
const glow = (c: string, r: number) => `drop-shadow(0 0 ${r}px ${c})`;

// ------------------------------------------------------------------ the photo studio (S63–S65)
/** A lamp above, the circuit pattern (the mask) under it, a lens, and the small picture landing on a die below.
 *  `lampAt` lights the lamp; `maskAt` draws the pattern; `shrinkAt` sends the picture through the lens, small. */
export const Studio: React.FC<{lampAt?: number; printAt?: number; maskAt?: number; shrinkAt?: number}> = ({lampAt = 0, printAt = 1e9, maskAt = 1e9, shrinkAt = 1e9}) => {
	const f = useCurrentFrame();
	const lamp = on(f, lampAt, 24);
	const mask = on(f, maskAt, 30);
	const shrink = tw(f, shrinkAt, shrinkAt + 60, 0, 1, ez.sweep);
	const print = on(f, printAt, 24);
	const pattern = (w: number, op: number) => (
		<g opacity={op}>
			{Array.from({length: 9}, (_, i) => (
				<rect key={i} x={-w / 2 + (i * w) / 9} y={-w * 0.32} width={w / 22} height={w * 0.64} fill={C.ink} />
			))}
			<rect x={-w / 2} y={-w * 0.05} width={w} height={w / 18} fill={C.ink} />
		</g>
	);
	return (
		<AbsoluteFill>
			<svg width={1920} height={1080}>
				{/* the cone of light from the lamp down through the mask and the lens */}
				<path d="M900 150 L1020 150 L1180 430 L740 430 Z" fill={C.accent} fillOpacity={0.12 * lamp} />
				<path d="M770 470 L1150 470 L975 860 L945 860 Z" fill={C.accent} fillOpacity={0.14 * lamp * mask} />
				{/* the lamp */}
				<rect x={860} y={80} width={200} height={70} rx={10} fill="#2b2724" stroke="#6b6458" strokeWidth={4} />
				<rect x={880} y={140} width={160} height={14} fill={C.accent} opacity={0.3 + 0.7 * lamp} style={{filter: glow(C.accent, 30 * lamp)}} />
				{/* the mask: a glass plate with the circuit */}
				<rect x={740} y={430} width={440} height={40} fill="rgba(200,220,230,0.18)" stroke="#9aa2ad" strokeWidth={3} />
				<g transform="translate(960 450) scale(1 0.08)">{pattern(400, mask)}</g>
				{/* the lens */}
				<ellipse cx={960} cy={620} rx={200} ry={34} fill="rgba(190,220,240,0.22)" stroke="#c7d3dc" strokeWidth={4} />
				{/* the wafer and the small picture on one die */}
				<rect x={760} y={860} width={400} height={26} fill="#2b2f37" stroke="#6b6458" strokeWidth={3} />
				<g transform={`translate(960 ${860 - 60 * (1 - shrink)}) scale(${1 - 0.82 * shrink} ${(1 - 0.82 * shrink) * 0.35})`} opacity={shrink > 0 ? 1 : 0}>
					{pattern(400, 1)}
				</g>
				{/* "A chip is a photograph": the print on the bench beside the studio */}
				<g opacity={print} transform={`translate(1380 ${640 - 30 * print})`}>
					<rect x={0} y={0} width={360} height={280} fill={C.paper} />
					<rect x={20} y={20} width={320} height={240} fill="#2b2f37" />
					{Array.from({length: 24}, (_, i) => (
						<rect key={i} x={28 + (i % 6) * 52} y={28 + Math.floor(i / 6) * 58} width={46} height={52} fill="#6b4a1c" stroke="#ffb53a" strokeOpacity={0.6} />
					))}
				</g>
			</svg>
			{f >= maskAt ? <Tab text="THE CIRCUIT'S PATTERN" x={1220} y={420} at={maskAt} size={44} /> : null}
			{f >= shrinkAt ? <Tab text="MADE SMALL BY THE LENS" x={1220} y={600} at={shrinkAt} size={44} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the brush (S67–S69, S79–S84, S88, S115–S116)
// The letter क in four strokes (headline, stem, loop, tail), each drawn by a brush moving along it.
const KA = [
	'M560 300 H1360', // the headline
	'M1010 300 V820', // the stem
	'M1010 520 C 860 420, 640 470, 690 600 C 740 720, 930 690, 1010 600', // the loop
	'M1010 560 C 1130 470, 1290 520, 1250 640 C 1220 730, 1160 760, 1130 820', // the tail
];
/** Paper on the bench and a thick brush. mode 'line': one stroke as wide as the brush (S67–S69). mode 'letter': the
 *  small letter written in four thick strokes at `strokes`, each one with a cost tick (S79–S84, S115). `swapAt`: the
 *  thick brush is laid down and a fine one picked up (S88). */
export const Brush: React.FC<{mode: 'line' | 'letter'; strokes: number[]; liftAt?: number; costAt?: number; swapAt?: number; done?: boolean; costLabel?: boolean; saying?: [number, number]}> = ({
	mode,
	strokes,
	liftAt = 1e9,
	swapAt = 1e9,
	done,
	costLabel = true,
	saying,
}) => {
	const f = useCurrentFrame();
	const paths = mode === 'line' ? ['M420 560 H1500'] : KA;
	const width = mode === 'line' ? 96 : 34;
	const prog = paths.map((_, i) => (done ? 1 : strokes[i] === undefined ? 0 : tw(f, strokes[i], strokes[i] + 34, 0, 1, ez.sweep)));
	const cur = prog.findIndex((p) => p > 0 && p < 1);
	const nDone = prog.filter((p) => p >= 1).length;
	const lift = on(f, liftAt, 20);
	const swap = tw(f, swapAt, swapAt + 50, 0, 1, ez.sweep);
	// where the brush tip is: along the current stroke (sampled from the path's own geometry in the browser)
	const tip = (() => {
		const i = cur >= 0 ? cur : Math.max(0, nDone - 1);
		const d = paths[i];
		if (typeof document === 'undefined') {
			return [960, 540];
		}
		const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
		el.setAttribute('d', d);
		const L = el.getTotalLength();
		const pt = el.getPointAtLength(L * (cur >= 0 ? prog[cur] : 1));
		return [pt.x, pt.y];
	})();
	const strokesUsed = mode === 'letter' ? (done ? 4 : nDone + (cur >= 0 ? 1 : 0)) : 0;
	return (
		<AbsoluteFill>
			<svg width={1920} height={1080}>
				{/* the paper */}
				<rect x={300} y={160} width={1320} height={780} fill={C.paper} transform="rotate(-1.2 960 550)" style={{filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.6))'}} />
				{/* ink: the thick brush leaves a stroke as wide as itself */}
				{paths.map((d, i) => (
					<path key={i} d={d} stroke="#15110d" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none" pathLength={1} strokeDasharray={`${prog[i]} 1`} />
				))}
				{/* each pass of the brush is a pass of the scanner: a faint violet echo under the newest stroke */}
				{mode === 'letter' && cur >= 0 ? <path d={paths[cur]} stroke={C.violet} strokeOpacity={0.35} strokeWidth={width + 18} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${prog[cur]} 1`} /> : null}
				{/* the brush: a wooden handle and a dark tuft, its tip on the stroke; it lifts away at the end */}
				<g transform={`translate(${tip[0] + 260 * lift + 500 * swap} ${tip[1] - 220 * lift - 300 * swap}) rotate(-28)`} opacity={1 - swap}>
					<rect x={-14} y={-420} width={28} height={330} rx={12} fill="#8a5a2b" stroke="#4d3218" strokeWidth={3} />
					<rect x={-20} y={-100} width={40} height={40} fill="#b9b2a5" />
					<path d={`M-${width / 2} -60 Q0 30 ${width / 2} -60 Z`} fill="#15110d" />
				</g>
				{swap > 0 ? (
					<g transform={`translate(${1500 - 300 * swap} ${300 + 100 * (1 - swap)}) rotate(-28)`} opacity={swap}>
						<rect x={-6} y={-420} width={12} height={340} rx={6} fill="#b98a4e" />
						<path d="M-6 -80 L0 -10 L6 -80 Z" fill="#15110d" />
					</g>
				) : null}
			</svg>
			{mode === 'letter' && strokesUsed > 0 && costLabel ? (
				<div style={{position: 'absolute', right: 140, top: 170, fontFamily: F.mono, fontWeight: 700, fontSize: 64, color: C.accent, background: 'rgba(10,8,6,0.82)', padding: '6px 22px', borderLeft: `6px solid ${C.accent}`}}>
					{strokesUsed} {strokesUsed === 1 ? 'STROKE' : 'STROKES'} · {'₹'.repeat(strokesUsed)}
				</div>
			) : null}
			{saying && f >= saying[0] ? <Tab text="A THICK BRUSH CAN WRITE SMALL LETTERS." x={960} y={40} at={saying[0]} size={54} align="center" /> : null}
			{saying && f >= saying[1] ? <Tab text="IT JUST PAYS FOR EVERY STROKE." x={960} y={970} at={saying[1]} size={60} align="center" color={C.accent} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the two lights (S89–S91)
/** The thick 193 nm beam (violet, our depiction), then a thin 13.5 nm beam beside it, then fourteen thin beams filling
 *  the thick one. */
export const Beams: React.FC<{thickAt?: number; thinAt?: number; fillAt?: number; lineAt?: number}> = ({thickAt = 0, thinAt = 1e9, fillAt = 1e9, lineAt = 1e9}) => {
	const f = useCurrentFrame();
	const thick = tw(f, thickAt, thickAt + 30, 0, 1, ez.sweep);
	const thin = tw(f, thinAt, thinAt + 30, 0, 1, ez.sweep);
	const fill = tw(f, fillAt, fillAt + 50, 0, 1, ez.sweep);
	const W = 420;
	const w = W / 14;
	return (
		<AbsoluteFill>
			<svg width={1920} height={1080}>
				{/* the wafer at the bottom */}
				<rect x={200} y={900} width={1520} height={30} fill="#2b2f37" stroke="#6b6458" strokeWidth={3} />
				<rect x={560 - W / 2} y={220} width={W} height={680 * thick} fill={C.violet} fillOpacity={0.55} style={{filter: glow(C.violet, 40)}} />
				{/* one pass draws one line on the wafer, as wide as the light allows (about 38 nm) */}
				<rect x={560 - W / 2} y={902} width={W * tw(f, lineAt, lineAt + 50, 0, 1, ez.sweep)} height={22} fill={C.accent} />
				<rect x={1360 - w / 2} y={220} width={w} height={680 * thin} fill={C.violet} fillOpacity={0.85} style={{filter: glow(C.violet, 24)}} />
				{Array.from({length: 14}, (_, i) => (
					<rect key={i} x={560 - W / 2 + i * w + 3} y={220} width={w - 6} height={680 * tw(f, fillAt + i * 3, fillAt + i * 3 + 24, 0, 1, ez.sweep)} fill={C.ink} fillOpacity={0.6 * fill} />
				))}
			</svg>
			{f >= thickAt ? <Tab text="193 nm · DHOLERA'S LIGHT" x={560} y={140} at={thickAt + 10} size={48} align="center" /> : null}
			{f >= thinAt ? <Tab text="13.5 nm · EXTREME UV" x={1360} y={140} at={thinAt + 10} size={48} align="center" /> : null}
			{f >= fillAt ? <Tab text="ABOUT 14 TIMES FINER" x={960} y={960} at={fillAt + 20} size={56} align="center" color={C.accent} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ a name, not a ruler (S74–S76)
export const NamePlate: React.FC<{compareAt?: number; flipAt?: number; rulerAt?: number}> = ({compareAt = 0, flipAt = 1e9, rulerAt = 1e9}) => {
	const f = useCurrentFrame();
	const cmp = on(f, compareAt, 24);
	const flip = tw(f, flipAt, flipAt + 36, 0, 1, ez.sweep);
	const ruler = tw(f, rulerAt, rulerAt + 50, 0, 1, ez.sweep);
	return (
		<AbsoluteFill style={{perspective: 1600}}>
			{/* the line one pass can draw: about 38 nm */}
			<div style={{position: 'absolute', left: 1180, top: 300, opacity: cmp, fontFamily: F.mono, fontWeight: 700, fontSize: 56, color: C.ink}}>
				<div style={{width: 380, height: 38, background: C.violet, boxShadow: `0 0 30px ${C.violet}`}} />
				<div style={{marginTop: 18}}>~38 nm · ONE PASS</div>
			</div>
			{/* the 28 nm plate: it turns over to show what it really is */}
			<div style={{position: 'absolute', left: 300, top: 300, width: 640, height: 260, transformStyle: 'preserve-3d', transform: `rotateX(${180 * flip}deg)`}}>
				<div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', background: 'linear-gradient(135deg,#d0a45b,#8a6331)', border: '4px solid #f0c983', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 130, color: '#1a120a', boxShadow: '0 40px 70px rgba(0,0,0,0.6)'}}>
					28 nm
				</div>
				<div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)', background: '#1f1b16', border: `4px solid ${C.accent}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: F.label, fontWeight: 800, color: C.ink}}>
					<div style={{fontSize: 70}}>A NAME,</div>
					<div style={{fontSize: 70, color: C.accent}}>NOT A RULER</div>
				</div>
			</div>
			{/* the ruler under it slides away, one way */}
			<div style={{position: 'absolute', left: 300 - 1400 * ruler, top: 640, width: 1000, height: 90, background: '#d8c9a3', opacity: 1 - ruler, boxShadow: '0 20px 30px rgba(0,0,0,0.5)'}}>
				{Array.from({length: 41}, (_, i) => (
					<div key={i} style={{position: 'absolute', left: 20 + i * 24, top: 0, width: 3, height: i % 5 === 0 ? 50 : 28, background: '#3a3226'}} />
				))}
			</div>
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the EUV light path (S95–S99)
/** A violet beam leaves its source; in air it fades in a few centimetres; a glass block stops it; the lens is lifted out
 *  of the path; the air is pumped out (a needle to zero); then mirrors turn the light, one way along the path. */
export const LightPath: React.FC<{airAt?: number; glassAt?: number; noLensAt?: number; vacAt?: number; mirrorAt?: number}> = ({airAt = 0, glassAt = 1e9, noLensAt = 1e9, vacAt = 1e9, mirrorAt = 1e9}) => {
	const f = useCurrentFrame();
	const air = tw(f, airAt, airAt + 30, 0, 1, ez.sweep);
	const glass = on(f, glassAt, 20);
	const noLens = tw(f, noLensAt, noLensAt + 40, 0, 1, ez.sweep);
	const vac = tw(f, vacAt, vacAt + 50, 0, 1, ez.sweep);
	const mir = tw(f, mirrorAt, mirrorAt + 90, 0, 1, ez.sweep);
	const inVac = vac > 0;
	// the mirror path: source → M1 → M2 → M3 → wafer
	const pts = [
		[220, 540],
		[760, 300],
		[1180, 760],
		[1620, 360],
		[1620, 900],
	];
	const segLen = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
	const total = segLen.reduce((a, b) => a + b, 0);
	let left = total * mir;
	return (
		<AbsoluteFill style={{background: `rgba(0,0,0,${0.35 * vac})`}}>
			<svg width={1920} height={1080}>
				{/* the source */}
				<circle cx={200} cy={540} r={46} fill="#2b2724" stroke="#6b6458" strokeWidth={4} />
				<circle cx={200} cy={540} r={16} fill={C.violet} style={{filter: glow(C.violet, 20)}} />
				{!inVac ? (
					<>
						{/* in air: the beam dies within a short reach */}
						<rect x={246} y={530} width={260 * air} height={20} fill="url(#fade)" />
						<defs>
							<linearGradient id="fade" x1="0" x2="1">
								<stop offset="0" stopColor={C.violet} stopOpacity={0.95} />
								<stop offset="1" stopColor={C.violet} stopOpacity={0} />
							</linearGradient>
						</defs>
						{/* a glass block: the light stops at its face */}
						<g opacity={glass}>
							<rect x={760} y={420} width={90} height={240} fill="rgba(180,210,230,0.25)" stroke="#c7d3dc" strokeWidth={4} />
							<rect x={560} y={530} width={200 * glass} height={20} fill={C.violet} fillOpacity={0.9} style={{filter: glow(C.violet, 16)}} />
						</g>
						{/* the lens (from ch.3), lifted out of the path */}
						<ellipse cx={1200} cy={540 - 420 * noLens} rx={46} ry={150} fill="rgba(190,220,240,0.22)" stroke="#c7d3dc" strokeWidth={4} opacity={1 - noLens} />
					</>
				) : null}
				{inVac ? (
					<>
						{/* mirrors: dark discs, each catching and turning the light */}
						{pts.slice(1, 4).map(([x, y], i) => (
							<g key={i} transform={`translate(${x} ${y}) rotate(${[-25, 30, -35][i]})`}>
								<rect x={-80} y={-12} width={160} height={24} rx={8} fill="#c9cdd2" stroke="#6b6458" strokeWidth={3} />
							</g>
						))}
						<rect x={1520} y={900} width={200} height={20} fill="#2b2f37" stroke="#6b6458" strokeWidth={3} />
						{pts.slice(1).map((p, i) => {
							const L = segLen[i];
							const k = Math.max(0, Math.min(1, left / L));
							left -= L;
							const a = pts[i];
							return k > 0 ? <line key={i} x1={a[0]} y1={a[1]} x2={a[0] + (p[0] - a[0]) * k} y2={a[1] + (p[1] - a[1]) * k} stroke={C.violet} strokeWidth={14} strokeLinecap="round" style={{filter: glow(C.violet, 18)}} /> : null;
						})}
					</>
				) : null}
				{/* the vacuum gauge */}
				<g transform="translate(1700 150)" opacity={on(f, vacAt - 10, 20)}>
					<circle r={80} fill="#1f1b16" stroke="#6b6458" strokeWidth={6} />
					<line x1={0} y1={0} x2={70 * Math.cos(Math.PI * (1.2 - 0.95 * vac))} y2={-70 * Math.sin(Math.PI * (1.2 - 0.95 * vac))} stroke={C.accent} strokeWidth={6} strokeLinecap="round" />
				</g>
			</svg>
			{f >= airAt + 10 && !inVac && glass === 0 ? <Tab text="SWALLOWED BY AIR" x={260} y={620} at={airAt + 10} size={52} /> : null}
			{f >= glassAt && !inVac && noLens === 0 ? <Tab text="SWALLOWED BY GLASS" x={560} y={700} at={glassAt} size={52} /> : null}
			{f >= noLensAt && !inVac ? <Tab text="NO LENS AT ALL" x={1000} y={760} at={noLensAt} size={56} color={C.accent} /> : null}
			{inVac ? <Tab text="A VACUUM · MIRRORS ONLY" x={140} y={180} at={vacAt} size={56} color={C.accent} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ hotter than the sun (S106)
export const Sun: React.FC<{at?: number}> = ({at = 0}) => {
	const f = useCurrentFrame();
	const p = tw(f, at, at + 60, 0, 1, ez.sweep);
	return (
		<AbsoluteFill>
			<div
				style={{
					position: 'absolute',
					left: 260,
					top: 260,
					width: 520,
					height: 520,
					borderRadius: '50%',
					overflow: 'hidden',
					boxShadow: '0 0 60px rgba(255,130,30,0.45)',
				}}
			>
				<Img
					src={staticFile('assets/media/photos/nasa_sdo_hmi_sun.jpg')}
					style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%', transform: 'scale(1.07)'}}
				/>
			</div>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<defs>
					<radialGradient id="plasma">
						<stop offset="0" stopColor="#ffffff" />
						<stop offset="0.5" stopColor="#d8ccff" />
						<stop offset="1" stopColor={C.violet} stopOpacity={0} />
					</radialGradient>
				</defs>
				{/* the bars: the sun's surface, one unit; the plasma, forty */}
				<rect x={980} y={860 - 16} width={40} height={16} fill={C.accent} />
				<rect x={1100} y={860 - 640 * p} width={40} height={640 * p} fill="#e9e2ff" style={{filter: glow(C.violet, 20)}} />
				<circle cx={1120} cy={860 - 640 * p - 50} r={60 * p} fill="url(#plasma)" />
			</svg>
			<Tab text="THE SUN'S SURFACE · NASA SDO" x={250} y={820} at={0} size={42} />
			{f >= at + 40 ? <Tab text="PLASMA · ~40× HOTTER" x={1170} y={160} at={at + 40} size={56} color={C.accent} /> : null}
		</AbsoluteFill>
	);
};

// ------------------------------------------------------------------ the mirror the size of Rajasthan (S108–S110)
/** A dished mirror grows until its rim is Rajasthan's outline (Germany is about Rajasthan's size, C25); one bump the
 *  size of a tenth of a millimetre. */
export const MirrorMap: React.FC<{growAt?: number; mapAt?: number; bumpAt?: number}> = ({growAt = 1e9, mapAt = 1e9, bumpAt = 1e9}) => {
	const f = useCurrentFrame();
	const grow = tw(f, growAt, growAt + 70, 0, 1, ez.sweep);
	const map = on(f, mapAt, 30);
	const bump = on(f, bumpAt, 24);
	// Rajasthan's outline in map units spans x −348..−58, y −308..−42: centre it and fit 760 px high
	const z = 760 / 266;
	return (
		<AbsoluteFill>
			<svg width={1920} height={1080}>
				<defs>
					<radialGradient id="mir" cx="0.4" cy="0.35">
						<stop offset="0" stopColor="#f4f6f8" />
						<stop offset="0.6" stopColor="#a8b0b8" />
						<stop offset="1" stopColor="#5b636b" />
					</radialGradient>
				</defs>
				{/* the mirror: a disc that grows to the size of the map, then gives way to it */}
				<ellipse cx={960} cy={540} rx={(120 + 280 * grow) * (1 - 0.6 * map)} ry={(120 + 280 * grow) * (1 - 0.6 * map)} fill="url(#mir)" opacity={1 - map} stroke="#6b6458" strokeWidth={6} />
				<g transform={`translate(960 560) scale(${z}) translate(${203} ${175})`} opacity={map}>
					<path d={RAJASTHAN} fill="url(#mir)" stroke={C.accent} strokeWidth={2.4 / z} />
				</g>
				{/* the tallest bump */}
				<g opacity={bump} transform="translate(1000 520)">
					<path d="M-40 0 Q0 -14 40 0" stroke={C.accent} strokeWidth={6} fill="none" />
					<circle r={6} fill={C.accent} />
				</g>
			</svg>
			{f >= mapAt ? <Tab text="IF IT WERE AS BIG AS RAJASTHAN" x={140} y={180} at={mapAt} size={52} /> : null}
			{f >= bumpAt ? <Tab text="TALLEST BUMP · 0.1 mm" x={1060} y={430} at={bumpAt} size={56} color={C.accent} /> : null}
		</AbsoluteFill>
	);
};
