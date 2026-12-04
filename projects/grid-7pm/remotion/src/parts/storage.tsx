import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {ez, tw, useSpring} from './kit';

const INK = '#1d232b';
const WATER = '#2f86b8';

/**
 * S133–S136: two lakes on the plant sheet, a tunnel between them and a machine at the bottom. On "pumps" cyan arrows
 * climb the tunnel (noon); on "evening" amber arrows run down through the turbine.
 */
export const TwoLakes: React.FC<{lakes: number; pump: number; gen: number}> = ({lakes, pump, gen}) => {
	const f = useCurrentFrame();
	const hill = tw(f, 0, Math.max(30, Math.min(lakes, 70)), 0, 1, (t) => t);
	const lp = tw(f, lakes, lakes + 40, 0, 1, ez.sweep);
	const up = f >= pump && f < gen;
	const down = f >= gen;
	// the water level: the top lake fills while pumping, empties while generating
	const top = 0.35 + 0.45 * tw(f, pump, gen, 0, 1, (t) => t) - 0.4 * tw(f, gen, gen + 200, 0, 1, (t) => t);
	const low = 1 - top + 0.1;
	const tunnel = 'M640 430 C760 520 900 640 1000 700 L1180 760';
	const flow = (dir: 1 | -1, col: string) =>
		Array.from({length: 7}, (_, i) => {
			const t = (((f / 50) * dir + i / 7) % 1 + 1) % 1;
			// points along the tunnel, rough parametric
			const x = 640 + 540 * t;
			const y = 430 + 330 * Math.pow(t, 0.9);
			const ang = (Math.atan2(330, 540) * 180) / Math.PI + (dir === 1 ? 180 : 0);
			return <path key={i} d="M-18 -12 L12 0 L-18 12 Z" fill={col} transform={`translate(${x} ${y}) rotate(${ang})`} />;
		});
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* the hill and the valley in pencil, drawn from the first frame (cut audit r03: 3.5 s of blank sheet) */}
			<path d="M160 420 C320 330 520 320 680 400 C900 520 1100 720 1250 800 C1450 860 1650 860 1780 850" stroke={INK} strokeWidth={4} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - hill} />
			<g opacity={lp}>
			{/* top lake */}
			<path d="M300 410 C380 380 560 380 640 420 L620 470 C540 500 380 500 320 470 Z" fill="none" stroke={INK} strokeWidth={5} />
			<clipPath id="tl">
				<path d="M300 410 C380 380 560 380 640 420 L620 470 C540 500 380 500 320 470 Z" />
			</clipPath>
			<rect x={300} y={470 - 90 * top} width={340} height={200} fill={WATER} opacity={0.65} clipPath="url(#tl)" />
			<text x={470} y={350} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={44} fill={INK}>
				TOP LAKE
			</text>
			{/* bottom lake */}
			<path d="M1260 800 C1360 780 1560 780 1680 800 L1660 860 C1560 890 1360 890 1280 860 Z" fill="none" stroke={INK} strokeWidth={5} />
			<clipPath id="bl">
				<path d="M1260 800 C1360 780 1560 780 1680 800 L1660 860 C1560 890 1360 890 1280 860 Z" />
			</clipPath>
			<rect x={1260} y={870 - 90 * low} width={420} height={200} fill={WATER} opacity={0.65} clipPath="url(#bl)" />
			<text x={1470} y={940} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={44} fill={INK}>
				LOW LAKE
			</text>
			{/* the tunnel and the machine */}
			<path d={tunnel} stroke={INK} strokeWidth={34} fill="none" opacity={0.18} />
			<path d={tunnel} stroke={INK} strokeWidth={4} fill="none" strokeDasharray="16 10" />
			<circle cx={1180} cy={760} r={40} fill="#f7f3ea" stroke={INK} strokeWidth={5} />
			<g transform={`translate(1180 760) rotate(${(f * (down ? -7 : up ? 7 : 0)) % 360})`}>
				{[0, 1, 2, 3, 4, 5].map((i) => (
					<line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 3) * 32} y2={Math.sin((i * Math.PI) / 3) * 32} stroke={INK} strokeWidth={5} />
				))}
			</g>
			{up ? flow(-1, C.cyan) : null}
			{down ? flow(1, C.amber) : null}
			</g>
		</svg>
	);
};

/** S137–S138: the inverter battery under the stairs, then the same box grows into a mountain with a lake on top */
export const InverterMountain: React.FC<{box: number; water: number}> = ({box, water}) => {
	const f = useCurrentFrame();
	const bp = useSpring(box, 160, 18);
	const g = tw(f, water - 20, water + 70, 0, 1, ez.sweep);
	const fill = tw(f, water + 30, water + 100, 0, 1, ez.sweep);
	// the box morphs: width and height grow, top narrows into a peak with a lake
	const w = 260 + 1100 * g;
	const h = 180 + 420 * g;
	const x = 960 - w / 2;
	const y = 860 - h;
	const inset = (w / 2 - 140) * g;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* staircase from the first frame (cut audit r03: a blank sheet), fading as the mountain grows */}
			<g opacity={(1 - g) * tw(f, 0, 24, 0, 1, ez.arrive)} stroke={INK} strokeWidth={5} fill="none">
				{Array.from({length: 7}, (_, i) => (
					<path key={i} d={`M${1240 - i * 80} ${860 - i * 70}h80v-70`} />
				))}
			</g>
			<g opacity={bp}>
			<path d={`M${x} 860 L${x + inset} ${y} L${x + w - inset} ${y} L${x + w} 860 Z`} fill={g > 0.5 ? '#b9a98a' : '#3b4049'} stroke={INK} strokeWidth={5} />
			{g < 0.5 ? (
				<g opacity={1 - g * 2}>
					<rect x={x + 30} y={y - 26} width={46} height={26} fill="#b0402a" />
					<rect x={x + w - 76} y={y - 26} width={46} height={26} fill={INK} />
					{/* under the box, on the sheet: it overflowed the 260 px box (cut audit r03: 'ERTER BATT') */}
					<text x={960} y={920} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={48} fill={INK}>
						INVERTER BATTERY
					</text>
				</g>
			) : null}
			{fill > 0 ? <ellipse cx={960} cy={y + 6} rx={(w / 2 - inset) * 0.9} ry={26 * fill} fill={WATER} opacity={0.85} /> : null}
			</g>
		</svg>
	);
};

/**
 * S149–S153: India's pumped storage as a bar on the desk: fills to about 7.4 GW; the Gujarat share greys out (it doesn't
 * pump); a dashed bar adds the 16 GW being built.
 */
export const StorageBar: React.FC<{fillAt: number; greyAt: number; buildAt: number}> = ({fillAt, greyAt, buildAt}) => {
	const f = useCurrentFrame();
	const SC = 50; // px per GW
	const v = tw(f, fillAt, fillAt + 50, 0, 7.4, ez.sweep);
	const grey = tw(f, greyAt, greyAt + 30, 0, 1, ez.arrive);
	const build = tw(f, buildAt, buildAt + 60, 0, 16, ez.sweep);
	const X = 375;
	const Y = 470;
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', left: X, top: Y, width: v * SC, height: 120, background: C.cyan}} />
			<div style={{position: 'absolute', left: X + (7.4 - 1.4) * SC, top: Y, width: 1.4 * SC * Math.min(1, v / 7.4), height: 120, background: '#5d636b', opacity: grey}} />
			<div style={{position: 'absolute', left: X + 7.4 * SC + 8, top: Y, width: build * SC, height: 120, border: `5px dashed ${C.cyan}`, boxSizing: 'border-box'}} />
			<div style={{position: 'absolute', left: X, top: Y - 92, fontFamily: F.mono, fontWeight: 700, fontSize: 64, color: C.cyan, background: 'rgba(3,7,13,0.8)', padding: '0 14px'}}>≈ {v.toFixed(1)} GW</div>
			{grey > 0 ? (
				<div style={{position: 'absolute', left: X + 6 * SC - 40, top: Y + 140, opacity: grey, fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.ink, background: 'rgba(3,7,13,0.8)', padding: '4px 14px', whiteSpace: 'nowrap'}}>GUJARAT ≈ 1.4 GW: DOES NOT PUMP</div>
			) : null}
			{build > 0.5 ? (
				<div style={{position: 'absolute', left: X + 7.4 * SC + 30, top: Y - 92, fontFamily: F.mono, fontWeight: 700, fontSize: 56, color: C.ink, background: 'rgba(3,7,13,0.8)', padding: '0 14px', whiteSpace: 'nowrap'}}>+16 GW BUILDING</div>
			) : null}
		</AbsoluteFill>
	);
};

/** S156–S157: California's evening swing shrinks from about 28 GW to about 10 GW with 10+ GW of batteries (G48) */
export const Swing: React.FC<{at: number; shrink: number}> = ({at, shrink}) => {
	const f = useCurrentFrame();
	const p = useSpring(at, 150, 18);
	const k = tw(f, shrink, shrink + 70, 28, 10, ez.sweep);
	const SC = 18; // px per GW
	const base = 820;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}} opacity={p}>
			<line x1={300} y1={base} x2={1620} y2={base} stroke={C.grid} strokeWidth={3} />
			{/* the evening climb as an arrow whose height is the swing */}
			<path d={`M520 ${base - 60} C800 ${base - 60} 1000 ${base - 60 - k * SC * 0.2} 1200 ${base - 60 - k * SC}`} stroke={C.cyan} strokeWidth={10} fill="none" />
			<line x1={1300} y1={base - 60} x2={1300} y2={base - 60 - k * SC} stroke={C.ink} strokeWidth={6} />
			<path d={`M1284 ${base - 40 - k * SC} L1300 ${base - 64 - k * SC} L1316 ${base - 40 - k * SC}`} fill={C.ink} />
			<text x={1340} y={base - 60 - (k * SC) / 2 + 20} fontFamily={F.mono} fontWeight={700} fontSize={72} fill={C.ink} stroke="rgba(3,7,13,0.9)" strokeWidth={10} paintOrder="stroke">
				≈ {Math.round(k)} GW
			</text>
			<text x={520} y={base + 70} fontFamily={F.label} fontWeight={800} fontSize={40} fill={C.dim}>
				EVENING SWING
			</text>
		</svg>
	);
};

/** S159–S161, S189–S190: a glass and a bucket on the desk: 24 GWh a day of storage vs about 130 GWh needed (G41) */
export const GlassBucket: React.FC<{glass: number; bucket: number}> = ({glass, bucket}) => {
	const f = useCurrentFrame();
	// the empty glass is on the desk from the first frame (cut audit r03: an empty slate before 'twenty-four')
	const gp = tw(f, 0, 20, 0, 1, ez.arrive);
	const bp = useSpring(bucket, 160, 18);
	const gl = tw(f, glass + 6, glass + 60, 0, 0.8, ez.sweep);
	const bl = tw(f, bucket + 6, bucket + 80, 0, 24 / 130, ez.sweep);
	const ripple = (k: number) => Math.sin(f / 9 + k) * 3;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* the glass */}
			<g opacity={gp} transform="translate(560 360)">
				<path d="M0 0 L160 0 L140 360 L20 360 Z" fill="rgba(200,230,245,0.10)" stroke="#d8e4ea" strokeWidth={5} />
				<path d={`M${3 + 20 * (1 - gl)} ${360 - 360 * gl + ripple(0)} L${157 - 20 * (1 - gl)} ${360 - 360 * gl + ripple(1)} L140 357 L20 357 Z`} fill={WATER} opacity={0.85} />
				<text x={80} y={430} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={56} fill={C.ink} stroke="rgba(3,7,13,0.9)" strokeWidth={8} paintOrder="stroke">
					24 GWh
				</text>
				<text x={80} y={480} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={36} fill={C.dim}>
					STORAGE, A DAY
				</text>
			</g>
			{/* the bucket: the same water poured in barely covers its floor */}
			<g opacity={bp} transform="translate(1040 300)">
				<path d="M0 0 L420 0 L370 420 L50 420 Z" fill="rgba(160,160,170,0.12)" stroke="#c9ced6" strokeWidth={6} />
				<path d={`M${50 - 50 * bl} ${420 - 420 * bl + ripple(2)} L${370 + 50 * bl} ${420 - 420 * bl + ripple(3)} L370 417 L50 417 Z`} fill={WATER} opacity={0.85} />
				<path d="M0 0 C60 -140 360 -140 420 0" stroke="#c9ced6" strokeWidth={6} fill="none" />
				<text x={210} y={490} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={56} fill={C.ink} stroke="rgba(3,7,13,0.9)" strokeWidth={8} paintOrder="stroke">
					≈ 130 GWh
				</text>
				<text x={210} y={540} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={36} fill={C.dim}>
					TO HALVE ONE EVENING'S CLIMB
				</text>
			</g>
		</svg>
	);
};

/** S168–S170: two clocks over the racks, NOON and 7:30 PM, the same power bar under each */
export const TwoClocks: React.FC<{same: number}> = ({same}) => {
	const f = useCurrentFrame();
	const p = useSpring(0, 150, 18);
	const bar = tw(f, same, same + 30, 0, 1, ez.sweep);
	const face = (x: number, h: number, m: number, txt: string) => (
		<g transform={`translate(${x} 360)`}>
			<circle r={130} fill="#efe8da" stroke="#2b2f36" strokeWidth={16} />
			<g transform={`rotate(${((h % 12) + m / 60) * 30})`}>
				<rect x={-6} y={-70} width={12} height={80} rx={4} fill={INK} />
			</g>
			<g transform={`rotate(${m * 6})`}>
				<rect x={-4} y={-108} width={8} height={118} rx={3} fill={INK} />
			</g>
			<text y={200} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={56} fill={C.ink} stroke="rgba(3,7,13,0.9)" strokeWidth={8} paintOrder="stroke">
				{txt}
			</text>
			<rect x={-160} y={250} width={320} height={50} fill="rgba(3,7,13,0.8)" />
			<rect x={-160} y={250} width={320 * bar} height={50} fill={C.cyan} />
		</g>
	);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}} opacity={p}>
			{face(620, 12, 0, 'NOON')}
			{face(1300, 7, 30, '7:30 PM')}
		</svg>
	);
};
