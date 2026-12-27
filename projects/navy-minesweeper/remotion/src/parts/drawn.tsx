import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {ez, tw} from './kit';
import {F} from '../theme';

// Our own drawings for the story's home pictures (owner, 24 DEC: "own creativity, like drawing"; Gemini the same day: a filter on a
// stock clip is still a stock idea). Pen line first, then the wash, each on its word; the hand never sits quite still (three wobbles, 8 a second).
const INK = '#1b3038';
const RED = '#c3402c';
const AMBER = '#dd8a2a';
const STEEL = '#9fb4b8';
const TEAL = '#4b8791';
const lin = ez.lin;

export const Sheet: React.FC<{dur: number; from?: [number, number, number]; to?: [number, number, number]; t?: [number, number]; night?: boolean; wood?: boolean; children: React.ReactNode}> = ({dur, from = [1, 0, 0], to = [1.06, 0, 0], t, night, wood, children}) => {
	const f = useCurrentFrame();
	const k = t ? tw(f, t[0], t[1], 0, 1, ez.cam) : tw(f, 0, dur, 0, 1, lin);
	const [z, x, y] = from.map((a, i) => a + (to[i] - a) * k);
	const drift = 1 + 0.025 * (f / dur);
	return (
		<AbsoluteFill style={{background: night ? '#0b2c39' : wood ? '#5b3520' : '#d8cba6', overflow: 'hidden', filter: night ? undefined : `brightness(${wood ? 0.86 : 0.78})`}}>
			<AbsoluteFill style={{transform: `scale(${z * drift}) translate(${x}px, ${y}px)`}}>
				<svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
					<defs>
						<filter id="pen" x="-40%" y="-70%" width="180%" height="240%" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves={2} seed={3 + (Math.floor(f / 8) % 3)} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={7} /></filter>
						<filter id="wash" x="-20%" y="-20%" width="140%" height="140%" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves={3} seed={11} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={26} result="s" /><feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves={3} seed={5} result="m" /><feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 0.12" result="a" /><feComposite in="s" in2="a" operator="in" /></filter>
					</defs>
					{wood ? <Planks /> : <>
					{Array.from({length: 19}, (_, i) => <path key={`v${i}`} d={`M${i * 160 - 480} -500V1600`} stroke={TEAL} strokeOpacity={0.16} strokeWidth={2} />)}
					{Array.from({length: 14}, (_, i) => <path key={`h${i}`} d={`M-500 ${i * 160 - 500}H2500`} stroke={TEAL} strokeOpacity={0.16} strokeWidth={2} />)}
					{Array.from({length: 60}, (_, i) => <text key={i} x={random(`sx${i}`) * 2600 - 340} y={random(`sy${i}`) * 1700 - 300} fontFamily={F.serif} fontStyle="italic" fontSize={26} fill={TEAL} fillOpacity={0.28}>{Math.round(6 + random(`sn${i}`) * 70)}</text>)}
					</>}
					{children}
				</svg>
			</AbsoluteFill>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 1350px 900px at 50% 46%, rgba(0,0,0,0) 45%, rgba(40,26,8,0.42) 100%)'}} />
		</AbsoluteFill>
	);
};

/** the wooden table of the compass scene, drawn from above */
const Planks: React.FC = () => (
	<g>
		{Array.from({length: 9}, (_, i) => <rect key={i} x={-500} y={-330 + i * 210} width={2920} height={210} fill={['#6b4028', '#5f3822', '#734630'][i % 3]} />)}
		{Array.from({length: 9}, (_, i) => <path key={`e${i}`} d={`M-500 ${-330 + i * 210}H2420`} stroke="#2c170c" strokeWidth={7} opacity={0.75} />)}
		{Array.from({length: 70}, (_, i) => {
			const x = random(`gx${i}`) * 2700 - 480;
			const y = random(`gy${i}`) * 1800 - 320;
			const l = 160 + random(`gl${i}`) * 420;
			return <path key={`g${i}`} d={`M${x} ${y}q${l / 4} ${random(`gq${i}`) * 26 - 13} ${l / 2} 0t${l / 2} 0`} fill="none" stroke="#2c170c" strokeWidth={3} opacity={0.32} />;
		})}
	</g>
);
type LnP = {d: string; at?: number; n?: number; w?: number; c?: string; fill?: string; fo?: number; fat?: number; dash?: string; op?: number};
/** one pen stroke, drawn from `at` over `n` frames; `fill` runs in after it */
const Ln: React.FC<LnP> = ({d, at = 0, n = 26, w = 7, c = INK, fill, fo = 0.85, fat, dash, op = 1}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + n, 0, 1, ez.sweep);
	const p = tw(f, fat ?? at + n * 0.6, (fat ?? at + n * 0.6) + 34, 0, 1, ez.arrive);
	if (f < at) return null;
	return (
		<g opacity={op}>
			{fill ? <g filter="url(#wash)" opacity={p * fo}><path d={d} fill={fill} /></g> : null}
			{w ? <g filter="url(#pen)">{dash ? <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" opacity={k} /> : <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1.2" strokeDashoffset={1 - k} />}</g> : null}
		</g>
	);
};
const Hatch: React.FC<{x: number; y: number; w: number; h: number; at?: number; gap?: number; k?: number}> = ({x, y, w, h, at = 0, gap = 17, k = 0.5}) => (
	<Ln at={at} n={30} w={3.5} op={0.55} d={Array.from({length: Math.floor(w / gap)}, (_, i) => `M${x + i * gap} ${y + h}L${x + i * gap + h * k} ${y}`).join('')} />
);
const Steam: React.FC<{x: number; y: number; at: number; out?: number; s?: number; c?: string}> = ({x, y, at, out = 1e9, s = 1, c = INK}) => {
	const f = useCurrentFrame();
	const o = tw(f, at, at + 30, 0, 0.75, lin) * tw(f, out, out + 24, 1, 0, lin);
	return <g opacity={o} filter="url(#pen)">{[-62, 0, 62].map((dx, i) => <path key={i} fill="none" stroke={c} strokeWidth={6 * s} strokeLinecap="round" d={`M${x + dx * s} ${y}${Array.from({length: 22}, (_, j) => `L${(x + dx * s + Math.sin(j * 0.55 - f * 0.09 + i) * (4 + j * 1.2) * s).toFixed(1)} ${(y - j * 9 * s).toFixed(1)}`).join('')}`} />)}</g>;
};
export const Word: React.FC<{x: number; y: number; at: number; t: string; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; rot?: number}> = ({x, y, at, t, s = 62, c = INK, a = 'middle', rot = 0}) => {
	const f = useCurrentFrame();
	return <text transform={`translate(${x} ${y}) rotate(${rot})`} textAnchor={a} fontFamily={F.serif} fontStyle="italic" fontWeight={600} fontSize={s} fill={c} opacity={tw(f, at, at + 18, 0, 1, ez.arrive)}>{t}</text>;
};

/** the pot on the stove, then down the hose to the red cylinder */
export const Kitchen: React.FC<{dur: number; panAt: number}> = ({dur, panAt}) => {
	const f = useCurrentFrame();
	const still = panAt > dur; // alone it pushes in to the blue flame, as the voice asks
	const fl = (i: number) => 58 + 16 * Math.sin(f * 0.5 + i * 2.1) + 8 * Math.sin(f * 0.83 + i);
	return (
		<Sheet dur={dur} from={still ? [1.18, 280, 0] : [1.3, 250, -20]} to={still ? [1.8, 280, -62] : [1.04, -30, 0]} t={still ? [20, dur * 0.8] : [panAt - 10, panAt + 80]}>
			<Ln at={0} d={still ? 'M-500 790H2100' : 'M-300 790H1330'} w={8} />
			<Hatch x={still ? -480 : -280} y={806} w={still ? 2560 : 1560} h={40} at={10} gap={34} />
			{/* the stove */}
			<Ln at={4} n={30} d="M330 790V690Q330 668 352 668H1010Q1032 668 1032 690V790Z" fill={STEEL} />
			<Ln at={16} n={22} d="M430 730m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0M430 730L430 706" fill="#38474d" />
			<Ln at={16} n={22} d="M930 730m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0M930 730L914 712" fill="#38474d" />
			<Ln at={14} n={20} d="M560 668L540 584M800 668L820 584M604 668V640H756V668" />
			{/* the flame */}
			<g filter="url(#pen)" opacity={tw(f, 34, 52, 0, 1, lin)}>{Array.from({length: 9}, (_, i) => <path key={i} d={`M${584 + i * 24} 640Q${572 + i * 24} ${640 - fl(i) * 0.5} ${584 + i * 24} ${640 - fl(i)}Q${597 + i * 24} ${640 - fl(i) * 0.5} ${584 + i * 24} 640Z`} fill="#3f8fc4" fillOpacity={0.75} stroke="#1f5d8c" strokeWidth={3.5} />)}</g>
			{/* the kadhai */}
			<Ln at={0} n={34} w={9} d="M400 420H960Q940 584 680 584Q420 584 400 420Z" fill="#47555a" fo={1} />
			<Ln at={12} n={24} w={8} d="M400 432Q340 420 346 462Q352 496 414 482M960 432Q1020 420 1014 462Q1008 496 946 482" />
			<Ln at={20} n={24} w={6} d="M420 420Q500 372 680 372Q860 372 940 420" fill={AMBER} />
			<Hatch x={470} y={478} w={330} h={80} at={30} />
			<Ln at={26} n={22} w={9} d="M812 398L1010 236" />
			<Steam x={650} y={350} at={36} s={1.1} />
			{/* the hose and the cylinder */}
			<Ln at={panAt} n={46} w={13} c={AMBER} d="M1032 742C1120 742 1080 880 1190 880C1330 880 1250 300 1420 300C1480 300 1500 320 1504 352" />
			<Ln at={panAt + 26} n={34} w={9} d="M1330 470Q1330 420 1400 408H1610Q1680 420 1680 470V800Q1680 850 1620 850H1390Q1330 850 1330 800Z" fill={RED} fo={1} />
			<Ln at={panAt + 40} n={22} w={8} d="M1418 408V330H1592V408M1470 408V362H1540V408M1352 850V884H1658V850" fill="#b13a28" />
			<Ln at={panAt + 44} n={26} w={5} d="M1332 500Q1505 536 1678 500M1332 776Q1505 812 1678 776" />
			<Hatch x={1580} y={560} w={70} h={190} at={panAt + 50} gap={15} k={0.2} />
		</Sheet>
	);
};

/** two plates and a torch: the seam grows, the sparks fly */
export const Weld: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const k = tw(f, 26, dur, 0.06, 0.86, lin);
	const x = 200 + 1500 * k;
	const y = 640 - 150 * k;
	return (
		<Sheet dur={dur} from={[1.02, 0, 0]} to={[1.12, -60, 10]}>
			<Ln at={0} n={30} w={9} d="M-100 670L1980 462V1200H-100Z" fill="#8ea3a7" />
			<Ln at={4} n={30} w={9} d="M-100 648L1980 440L1720 60L60 220Z" fill="#a9bbbd" />
			{[0, 1, 2, 3].map((i) => <Ln key={i} at={16 + i * 5} n={14} w={5} d={`M${180 + i * 430} ${800 - i * 40}m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0`} />)}
			<Hatch x={-60} y={850} w={1900} h={90} at={18} gap={40} />
			<g filter="url(#pen)">{Array.from({length: Math.max(0, Math.floor((x - 60) / 26))}, (_, i) => <path key={i} d={`M${60 + i * 26} ${668 - i * 2.6 - 24}q26 22 4 44`} stroke={INK} strokeWidth={6} fill="none" />)}</g>
			<circle cx={x} cy={y} r={120 + 24 * Math.sin(f * 1.3)} fill="#fff6d8" opacity={0.55 * tw(f, 22, 30, 0, 1, lin)} filter="url(#wash)" />
			<circle cx={x} cy={y} r={34 + 7 * Math.sin(f * 1.9)} fill="#fffdf2" opacity={tw(f, 22, 30, 0, 1, lin)} />
			<g opacity={tw(f, 24, 32, 0, 1, lin)}>{Array.from({length: 34}, (_, i) => {
				const p = ((f + random(`q${i}`) * 40) % 34) / 34;
				const a = -Math.PI * (0.08 + 0.84 * random(`a${i}${Math.floor((f + random(`q${i}`) * 40) / 34)}`));
				const r = 60 + 330 * p * (0.5 + random(`r${i}`));
				const sx = x + Math.cos(a) * r;
				const sy = y + Math.sin(a) * r + 330 * p * p;
				return <path key={i} d={`M${sx} ${sy}l${-Math.cos(a) * 26} ${-Math.sin(a) * 26 - 14 * p}`} stroke={i % 3 ? '#e0701a' : '#c3402c'} strokeWidth={6 * (1 - p) + 2} strokeLinecap="round" opacity={1 - p * 0.7} />;
			})}</g>
			<g transform={`translate(${x} ${y})`}><Ln at={8} n={22} w={9} d="M12 -16L120 -210L170 -184L44 0ZM120 -210L330 -470L396 -420L170 -184" fill="#4d5d62" fo={1} /></g>
		</Sheet>
	);
};

/** a warship's bow on the slip, a little from the side: steel plates, the anchor, the red below her waterline */
export const Prow: React.FC<{dur: number}> = ({dur}) => (
	<Sheet dur={dur} from={[1, -260, 0]} to={[1.1, -200, 20]}>
		<Ln at={0} n={36} w={10} d="M2100 300L1500 286L760 196Q800 420 880 610Q920 720 990 800H2100Z" fill="#93a8ad" fo={1} />
		<Ln at={10} n={30} w={8} d="M880 610Q920 720 990 800H2100V600Q1400 640 880 610Z" fill="#a8432f" fo={1} />
		<Ln at={8} n={30} w={9} d="M760 196L790 150L1500 236L2100 250" />
		<Ln at={16} n={26} w={5} d="M800 330Q1400 420 2100 410M836 470Q1400 540 2100 510M1080 244V606M1360 276V622M1640 292V612M1900 300V606" />
		<Ln at={22} n={20} w={9} d="M930 330V420M894 392Q930 452 966 392M912 346H948" />
		<Ln at={14} n={28} w={9} d="M1560 236V90H1720L1760 20H1960V246M1600 130H1700M1800 70H1940M1850 20V-120M1800 -60H1900" fill="#b4c5c8" fo={1} />
		<Hatch x={1130} y={330} w={190} h={210} at={26} gap={18} k={0.25} />
		<Ln at={18} n={28} w={9} d="M300 930H2100M1100 930V800M1330 930V800M1560 930V800M1790 930V800M1060 860H2100" fill="#8a6a43" fo={0.6} />
		<Ln at={22} n={24} w={8} d="M560 930L850 470M660 930L884 620" />
	</Sheet>
);

/** a pocket compass on the kitchen table, before the kadhai comes */
export const Compass: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const a = 34 * Math.exp(-f / 46) * Math.cos(f * 0.13);
	return (
		<Sheet dur={dur} from={[1, 0, 0]} to={[1.1, 0, 10]}>
			<Ln at={0} n={30} w={10} d="M960 480m-330 0a330 330 0 1 0 660 0a330 330 0 1 0 -660 0" fill="#d2a24c" />
			<Ln at={6} n={28} w={6} d="M960 480m-272 0a272 272 0 1 0 544 0a272 272 0 1 0 -544 0" fill="#efe6cb" fo={1} />
			<Ln at={14} n={22} w={6} d={Array.from({length: 24}, (_, i) => {const q = (i * Math.PI) / 12; const r = i % 6 ? 236 : 210; return `M${960 + Math.cos(q) * r} ${480 + Math.sin(q) * r}L${960 + Math.cos(q) * 258} ${480 + Math.sin(q) * 258}`;}).join('')} />
			<Word x={960} y={326} at={12} t="N" s={76} />
			<g transform={`rotate(${a} 960 480)`} opacity={tw(f, 8, 20, 0, 1, lin)} filter="url(#pen)"><path d="M960 362L992 480H928Z" fill={RED} stroke={INK} strokeWidth={6} /><path d="M960 640L992 480H928Z" fill="#7c9297" stroke={INK} strokeWidth={6} /><circle cx={960} cy={480} r={16} fill={INK} /></g>
			<Ln at={10} n={20} w={9} d="M960 150V112M960 112m-34 -34a34 34 0 1 0 68 0a34 34 0 1 0 -68 0" />
		</Sheet>
	);
};

/** the bucket, and not the bucket */
export const BucketSketch: React.FC<{dur: number; noAt: number}> = ({dur, noAt}) => (
	<Sheet dur={dur} from={[1, 0, 0]} to={[1.08, 0, 0]}>
		<Ln at={0} n={30} w={10} d="M660 300L740 800Q960 850 1180 800L1260 300" fill="#d98b8b" fo={0.95} />
		<Ln at={4} n={30} w={10} d="M660 300Q960 210 1260 300Q960 390 660 300Z" fill="#b86a6a" />
		<Ln at={12} n={26} w={8} d="M668 316C700 30 1220 30 1252 316M676 420Q960 500 1244 420" />
		<Hatch x={1080} y={470} w={90} h={290} at={18} gap={18} k={0.12} />
		<Ln at={noAt} n={12} w={26} c={RED} d="M520 850L1400 170" />
	</Sheet>
);

const Key: React.FC<{x: number; at: number; c: string; r?: number}> = ({x, at, c, r = 0}) => (
	<g transform={`rotate(${r} ${x} 330)`}><Ln at={at} n={20} w={8} d={`M${x} 330V392M${x} 452m-56 0a56 56 0 1 0 112 0a56 56 0 1 0 -112 0M${x} 452m-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M${x - 15} 508V710H${x + 15}V676H${x + 44}V642H${x + 15}V612H${x + 36}V582H${x + 15}V508`} fill={c} /></g>
);
/** the key board by the door: one hook is empty */
export const KeyBoard: React.FC<{dur: number; at: number}> = ({dur, at}) => {
	const f = useCurrentFrame();
	const sw = (i: number) => 5 * Math.sin(f * 0.07 + i) * Math.exp(-f / 160);
	return (
		<Sheet dur={dur} from={[1, 0, 0]} to={[1.24, -170, 20]} t={[at - 10, at + 70]}>
			<Ln at={0} n={30} w={10} d="M400 200H1520V318H400Z" fill="#a87843" fo={0.95} />
			<Hatch x={430} y={214} w={1010} h={84} at={14} gap={52} k={0.8} />
			{[540, 820, 1100, 1380].map((x, i) => <Ln key={i} at={10 + i * 4} n={14} w={9} d={`M${x} 262V316Q${x} 344 ${x + 24} 334`} />)}
			<Key x={540} at={12} c="#c9a14a" r={sw(0)} />
			<Key x={820} at={17} c="#8fa5aa" r={sw(1)} />
			<Key x={1380} at={22} c="#b5803c" r={sw(2)} />
			<Ln at={at} n={20} w={7} c={RED} dash="16 20" d="M1100 330V392M1100 452m-56 0a56 56 0 1 0 112 0a56 56 0 1 0 -112 0M1085 508V710H1115V676H1144V642H1115V612H1136V582H1115V508" />
			<Word x={1100} y={830} at={at + 6} t="?" s={130} c={RED} />
		</Sheet>
	);
};

const Foot: React.FC<{x: number; y: number; at: number; c: string; s?: number}> = ({x, y, at, c, s = 1}) => {
	const f = useCurrentFrame();
	return <g transform={`translate(${x} ${y}) rotate(-90) scale(${2.5 * s})`} opacity={tw(f, at, at + 8, 0, 0.9, lin)} filter="url(#pen)"><g fill={c}><path d="M-10 -14Q0 -24 12 -14Q16 4 8 18Q12 34 2 38Q-12 38 -9 20Q-15 2 -10 -14Z" />{[-11, -5, 2, 8, 13].map((d, k) => <circle key={k} cx={d} cy={-27 + Math.abs(k - 1) * 2.6} r={4.6 - k * 0.5} />)}</g></g>;
};
/** "you and I": two pairs of footprints going back together */
export const TwoWalk: React.FC<{dur: number}> = ({dur}) => (
	<Sheet night dur={dur} from={[1.08, -70, 0]} to={[1.08, 70, 0]}>
		<Ln at={0} n={30} w={5} c={TEAL} dash="22 20" d="M-200 510H2100" />
		{Array.from({length: 12}, (_, i) => <Foot key={i} x={1840 - i * 156} y={(i % 2 ? 330 : 420)} at={6 + i * 8} c="#f0a03c" />)}
		{Array.from({length: 12}, (_, i) => <Foot key={`b${i}`} x={1780 - i * 156} y={(i % 2 ? 610 : 700)} at={10 + i * 8} c="#8fc7d4" s={0.9} />)}
	</Sheet>
);

/** the berth where the next ship should be */
export const EmptyBerth: React.FC<{dur: number; at: number}> = ({dur, at}) => {
	const f = useCurrentFrame();
	return (
		<Sheet dur={dur} from={[1.06, 0, 0]} to={[1, 0, 0]}>
			<Ln at={0} n={40} w={0} d="M-300 620H2300V1300H-300Z" fill={TEAL} fo={0.9} />
			<g filter="url(#pen)" stroke={INK} strokeWidth={5} fill="none" opacity={0.6}>{Array.from({length: 16}, (_, i) => <path key={i} d={`M${((i * 397 + f * 0.8) % 2300) - 200} ${660 + (i % 5) * 64}q40 -20 80 0t80 0`} />)}</g>
			<g opacity={tw(f, at, at + 70, 0.85, 0.12, lin)}><Ln at={8} n={30} w={7} dash="24 20" d="M480 480L520 640H1420Q1500 600 1560 450L1380 480H1200L1160 380H820L800 480ZM960 380L980 210M940 280H1020M860 420H1120" /></g>
			<Ln at={2} n={30} w={10} d="M-200 700H420V640H-200M60 700V1000M240 700V1000" fill="#a98d62" fo={1} />
			<Ln at={12} n={22} w={9} d="M300 640V590M270 590H330Q340 566 300 566Q260 566 270 590Z" fill="#38474d" fo={1} />
			<Ln at={24} n={34} w={8} c="#7a5a30" d="M300 604C400 640 440 760 420 860C410 930 470 930 480 880" />
			<Ln at={18} n={22} w={6} d="M1560 230q34 -34 60 0q26 -34 60 0M1700 310q26 -26 46 0q20 -26 46 0" />
		</Sheet>
	);
};

/** a folder with the company's name, and nothing in it */
export const EmptyFolder: React.FC<{dur: number; at: number}> = ({dur, at}) => {
	const f = useCurrentFrame();
	const lx = 760 + 380 * (0.5 + 0.5 * Math.sin(f * 0.045 - 1.2));
	const ly = 500 + 90 * Math.sin(f * 0.07);
	return (
		<Sheet dur={dur} from={[1, 0, 0]} to={[1.08, 0, 0]}>
			<Ln at={0} n={34} w={10} d="M420 250H760L820 180H1160L1200 250H1500V830H420Z" fill="#c79b52" fo={1} />
			<Ln at={14} n={30} w={7} d="M520 300H1400V800H520Z" fill="#f4eedb" fo={1} />
			<Word x={990} y={238} at={12} t="Kangnam’s side" s={54} />
			<Ln at={at} n={24} w={5} c={TEAL} dash="4 22" d="M600 400H1320M600 480H1320M600 560H1320M600 640H1320" op={0.7} />
			<g transform={`translate(${lx} ${ly})`} opacity={tw(f, 20, 34, 0, 1, lin)} filter="url(#pen)"><circle r={118} fill="#dfeef0" fillOpacity={0.5} stroke={INK} strokeWidth={12} /><path d="M84 84L220 224" stroke="#7a5a30" strokeWidth={30} strokeLinecap="round" /></g>
		</Sheet>
	);
};

/** the pen that waits over the line */
export const PenWaits: React.FC<{dur: number}> = ({dur}) => {
	const f = useCurrentFrame();
	const dx = 26 * Math.sin(f * 0.06);
	const dy = -46 + 30 * Math.sin(f * 0.1);
	return (
		<Sheet dur={dur} from={[1.04, 0, 0]} to={[1.14, 0, -10]}>
			<Ln at={0} n={30} w={8} d="M330 60L1640 130L1600 1180H290Z" fill="#f4eedb" fo={1} />
			<Ln at={8} n={24} w={5} c={TEAL} d="M480 230L1440 280M476 310L1436 360M472 390L1180 428" />
			<Ln at={14} n={24} w={8} d="M640 700L1360 736" />
			<Word x={640} y={810} at={16} t="signed" s={60} a="start" rot={3} />
			<g transform={`translate(${860 + dx} ${694 + dy})`} opacity={tw(f, 10, 22, 0, 1, lin)} filter="url(#pen)"><path d="M0 0L34 -88L84 -58Z" fill="#d2a24c" stroke={INK} strokeWidth={7} /><path d="M34 -88L300 -560L352 -530L84 -58Z" fill="#1d3c5f" stroke={INK} strokeWidth={8} /><path d="M150 -294L202 -264" stroke="#d2a24c" strokeWidth={12} /></g>
			<ellipse cx={880 + dx} cy={716} rx={60} ry={9} fill={INK} opacity={0.18} />
		</Sheet>
	);
};

/** hot milk in a steel tumbler; then the cool buttermilk, still being blown on */
export const Milk: React.FC<{dur: number; hotAt: number; coolAt: number; blowAt: number}> = ({dur, hotAt, coolAt, blowAt}) => {
	const f = useCurrentFrame();
	const blow = (a: number, x: number, y: number, k: string) => <g key={k} opacity={tw(f, a, a + 14, 0, 0.85, lin)} filter="url(#pen)">{[0, 1, 2, 3].map((i) => <path key={i} fill="none" stroke={TEAL} strokeWidth={9} strokeLinecap="round" strokeDasharray="120 70" strokeDashoffset={-f * 7 - i * 40} d={`M${x - 330} ${y + i * 44}Q${x - 180} ${y - 34 + i * 44} ${x - 30} ${y + i * 40 - 8}T${x + 170} ${y + i * 30}`} />)}</g>;
	return (
		<Sheet dur={dur} from={[1.24, 330, 0]} to={[1.24, -330, 0]} t={[coolAt - 34, coolAt + 40]}>
			<Ln at={0} n={30} w={8} d="M-300 800H2300" />
			<Hatch x={-280} y={814} w={2300} h={44} at={12} gap={40} />
			{/* the tumbler in its davara */}
			<Ln at={2} n={28} w={9} d="M350 640H910Q900 790 820 796H440Q360 790 350 640Z" fill={STEEL} fo={1} />
			<Ln at={0} n={30} w={9} d="M460 330H800L768 660H492Z" fill="#b4c5c8" fo={1} />
			<Ln at={8} n={24} w={8} d="M446 330Q630 280 814 330Q630 380 446 330Z" fill="#fbf6e8" fo={1} />
			<Hatch x={690} y={390} w={60} h={230} at={18} gap={16} k={0.1} />
			<Steam x={630} y={286} at={20} s={1.2} c={RED} />
			<g opacity={tw(f, hotAt, hotAt + 8, 0, 1, lin) * tw(f, coolAt - 20, coolAt, 1, 0, lin)}><Ln at={hotAt} n={10} w={13} c={RED} d="M860 250L930 180M890 330L990 310M800 190L820 100" /></g>
			<Word x={630} y={740} at={14} t="hot milk" s={64} />
			{/* the glass of buttermilk */}
			<Ln at={coolAt - 20} n={28} w={9} d="M1130 300H1450L1416 796H1164Z" fill="#f3f0dd" fo={1} />
			<Ln at={coolAt - 10} n={22} w={7} d="M1138 400Q1290 440 1442 400M1130 300Q1290 262 1450 300" />
			<Ln at={coolAt} n={20} w={6} c="#3f7a45" d="M1240 372q30 -56 64 -14q-20 42 -64 14M1310 392q44 -40 66 4q-30 30 -66 -4" fill="#5f9a55" />
			<Hatch x={1360} y={470} w={56} h={280} at={coolAt + 6} gap={16} k={0.08} />
			<Word x={1290} y={650} at={coolAt + 4} t="buttermilk" s={58} />
			{blow(coolAt + 22, 1130, 190, 'a')}
			{blow(blowAt, 1080, 330, 'b')}
		</Sheet>
	);
};

/** the marriage hall is booked; one family has said yes */
export const Mandap: React.FC<{dur: number; cardAt: number; notYet: number}> = ({dur, cardAt, notYet}) => {
	const f = useCurrentFrame();
	return (
		<Sheet dur={dur} from={[1.22, 240, 20]} to={[1.02, 0, 0]} t={[cardAt - 24, cardAt + 44]}>
			<Ln at={0} n={30} w={10} d="M150 800H1090" />
			<Ln at={0} n={34} w={10} d="M210 800V400H1030V800" fill="#e2c58f" />
			<Ln at={6} n={30} w={10} d="M160 400L620 170L1080 400Z" fill="#b8543c" fo={0.95} />
			{[250, 430, 760, 940].map((x, i) => <Ln key={x} at={10 + i * 3} n={20} w={8} d={`M${x} 410H${x + 54}V800H${x}Z`} fill="#f4eedb" fo={1} />)}
			<Ln at={14} n={22} w={9} d="M520 800V560Q620 460 720 560V800" fill="#6d3b2c" fo={0.95} />
			{/* marigold strings */}
			<g filter="url(#pen)">{Array.from({length: 48}, (_, i) => {
				const s = Math.floor(i / 12);
				const u = (i % 12) / 11;
				const x = 220 + s * 200 + u * 200;
				const y = 420 + 96 * 4 * u * (1 - u) * 0.72;
				return <circle key={i} cx={x} cy={y} r={15 * tw(f, 18 + i, 28 + i, 0, 1, ez.arrive)} fill={i % 2 ? '#e8902a' : '#f0b53a'} stroke="#9b5312" strokeWidth={3} />;
			})}</g>
			{/* the card with two families */}
			<Ln at={cardAt} n={26} w={9} d="M1200 270H1740V800H1200Z" fill="#f6efda" fo={1} />
			<Ln at={cardAt + 8} n={20} w={4} c={AMBER} d="M1226 296H1714V774H1226Z" />
			<Word x={1262} y={430} at={cardAt + 10} t="Our family" s={62} a="start" />
			<Ln at={cardAt + 22} n={16} w={13} c="#2f7d4d" d="M1590 410L1620 446L1680 366" />
			<Word x={1262} y={600} at={cardAt + 24} t="Their family" s={62} a="start" />
			<Ln at={cardAt + 36} n={24} w={7} c={RED} dash="14 16" d="M1266 716H1676" />
			<Word x={1270} y={694} at={notYet} t="no “yes” yet" s={74} c={RED} a="start" />
		</Sheet>
	);
};

/** the villain's chair: nobody in it */
export const EmptyChair: React.FC<{dur: number}> = ({dur}) => (
	<Sheet night dur={dur} from={[1, 0, 0]} to={[1.1, 0, 10]}>
		<Ln c="#e9dcb8" at={0} n={30} w={0} d="M900 90H1020L1420 860H500Z" fill="#f3d98a" fo={0.34} />
		<Ln c="#e9dcb8" at={0} n={18} w={9} d="M960 -60V40M880 100Q890 40 960 40Q1030 40 1040 100Z" fill="#5d747b" fo={1} />
		<Ln c="#e9dcb8" at={2} n={26} w={11} d="M800 300H1120V600H800Z" fill="#a87843" />
		<Ln c="#e9dcb8" at={8} n={26} w={11} d="M770 600H1150L1190 660H730ZM750 660V860M1170 660V860M820 660V800M1100 660V800" fill="#a87843" />
		<Hatch x={830} y={330} w={210} h={240} at={14} gap={24} k={0.2} />
		<Ln c="#e9dcb8" at={10} n={24} w={6} d="M560 862H1360" />
	</Sheet>
);

const Y0 = 1988;
const Y1 = 2019.28; // 13 April 2019, her last evening
const ang = (y: number): number => -150 + (300 * (y - Y0)) / (Y1 - Y0);
const pt = (deg: number, r: number): [number, number] => [960 + Math.sin((deg * Math.PI) / 180) * r, 450 - Math.cos((deg * Math.PI) / 180) * r];
const arc = (a: number, b: number, r: number): string => {
	const [x0, y0] = pt(a, r);
	const [x1, y1] = pt(b, r);
	return `M${x0} ${y0}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
/** INS Kozhikode as the film's clock: her thirty years round a brass dial, the amber part is what she has left (24 DEC, narration v5: "She's our clock").
 *  path: [frame it has arrived, year]; at stopAt the seconds hand stops for good */
export const ShipClock: React.FC<{dur: number; path: [number, number][]; left?: string; leftAt?: number; stopAt?: number; close?: boolean}> = ({dur, path, left, leftAt = 0, stopAt = 1e9, close}) => {
	const f = useCurrentFrame();
	let y = path[0][1];
	for (let i = 1; i < path.length; i++) y += (path[i][1] - path[i - 1][1]) * tw(f, Math.max(path[i - 1][0], path[i][0] - 80), path[i][0], 0, 1, ez.cam);
	const a = ang(y);
	const end = ang(Y1);
	const t = Math.min(f, stopAt);
	const sec = (Math.floor(t / 30) + tw(t % 30, 0, 6, 0, 1, ez.arrive)) * 12; // two ticks a second
	const stopped = tw(f, stopAt, stopAt + 40, 0, 1, lin);
	const [sx, sy] = pt(a, 372);
	const brass = '#d2a24c';
	return (
		<Sheet night dur={dur} from={[close ? 0.94 : 0.88, 0, -10]} to={[close ? 1.0 : 0.93, 0, -10]}>
			<g filter="url(#pen)" fill="none">
				<circle cx={960} cy={450} r={420} stroke={brass} strokeWidth={20} fill="#0a2430" />
				<circle cx={960} cy={450} r={318} stroke={brass} strokeWidth={6} opacity={0.7} />
				<path d={arc(ang(Y0), Math.max(ang(Y0) + 0.5, a), 372)} stroke="#6d8a92" strokeWidth={30} opacity={0.55} />
				{end - a > 0.6 ? <path d={arc(a, end, 372)} stroke="#ffab38" strokeWidth={44} /> : null}
				{Array.from({length: 32}, (_, i) => {
					const [x0, y0] = pt(ang(Y0 + i), 344);
					const [x1, y1] = pt(ang(Y0 + i), 400);
					return <path key={i} d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#e9dcb8" strokeWidth={i % 10 === 2 ? 7 : 3} opacity={0.6} />;
				})}
				<path d={`M${pt(end, 334).join(' ')}L${pt(end, 424).join(' ')}`} stroke="#ff7a66" strokeWidth={14} />
			</g>
			{/* the seconds hand: it ticks until her last evening */}
			<g transform={`rotate(${sec} 960 450)`} opacity={0.8 - 0.45 * stopped}><path d="M960 124V34" stroke="#f3e8c8" strokeWidth={8} strokeLinecap="round" /></g>
			{/* she sails round the dial */}
			<g transform={`translate(${sx} ${sy}) scale(2.3)`} filter="url(#pen)"><path d="M-50 -5L-49 5Q-48 8 -42 8L34 8Q41 7 50 -8L36 -6ZM-14 -5.5L-13 -13L10 -13L14 -10L20 -10L23 -6.4M-3 -13L-1 -26L1.2 -26L3 -13" fill="#e9dcb8" stroke={INK} strokeWidth={2} /></g>
			<text x={960} y={488} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={214} letterSpacing={-4} fill="#f3f6f1">{Math.floor(y + 0.02)}</text>
			<text x={960} y={286} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={52} letterSpacing={4} fill="#d2a24c">INS KOZHIKODE</text>
			{left ? <text x={960} y={594} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={58} fill="#ffab38" opacity={tw(f, leftAt, leftAt + 14, 0, 1, ez.arrive)}>{left}</text> : null}
		</Sheet>
	);
};

/** her clock kept small in the corner while the papers go by; it swells for a moment when the voice names it */
export const ClockPill: React.FC<{at: number; text: string; beat?: number}> = ({at, text, beat = 1e9}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const b = tw(f, beat, beat + 14, 0, 1, ez.arrive) * tw(f, beat + 70, beat + 100, 1, 0, ez.cam);
	return (
		<div style={{position: 'absolute', left: 190, top: 122, opacity: tw(f, at, at + 14, 0, 1, ez.arrive), transform: `scale(${1 + 0.22 * b})`, transformOrigin: '0 0', display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(3,20,28,0.9)', padding: '8px 22px 8px 14px', borderLeft: '6px solid #ffab38'}}>
			<svg width={84} height={50} viewBox="-54 -30 108 42"><path d="M-50 -5L-49 5Q-48 8 -42 8L34 8Q41 7 50 -8L36 -6ZM-14 -5.5L-13 -13L10 -13L14 -10L20 -10L23 -6.4M-3 -13L-1 -26L1.2 -26L3 -13" fill="#e9dcb8" stroke="#e9dcb8" strokeWidth={1.5} /></svg>
			<span style={{fontFamily: F.label, fontWeight: 800, fontSize: 46, color: '#ffab38', whiteSpace: 'nowrap'}}>{text}</span>
		</div>
	);
};

/** years of waiting for a landline: the pole comes up the street, and by then everybody has a mobile */
export const Landline: React.FC<{dur: number; poleAt: number; mobAt: number}> = ({dur, poleAt, mobAt}) => {
	const f = useCurrentFrame();
	const ring = f > mobAt ? 7 * Math.sin(f * 0.9) * (Math.sin(f * 0.11) > 0 ? 1 : 0) : 0;
	const px = tw(f, poleAt, poleAt + 90, 700, 0, ez.cam);
	const person = (x: number, i: number, c: string) => (
		<g key={i} transform={`translate(${x} 0)`}>
			<Ln at={mobAt + i * 7} n={18} w={8} d="M0 520m-34 0a34 34 0 1 0 68 0a34 34 0 1 0 -68 0M-52 790Q-60 580 0 566Q60 580 52 790Z" fill={c} fo={1} />
			<Ln at={mobAt + 8 + i * 7} n={14} w={9} d="M46 610L84 566L50 528" />
			<g transform={`rotate(${ring} 48 520)`}><Ln at={mobAt + 10 + i * 7} n={12} w={6} d="M34 494H58V546H34Z" fill="#1d3c5f" fo={1} /></g>
		</g>
	);
	return (
		<Sheet dur={dur} from={[1.34, 300, -60]} to={[1, 0, 0]} t={[poleAt - 6, poleAt + 80]}>
			<Ln at={0} n={30} w={9} d="M-300 800H2300" />
			<Hatch x={-280} y={816} w={2400} h={44} at={10} gap={42} />
			{/* the table by the door, and the old telephone nobody has connected */}
			<Ln at={2} n={26} w={9} d="M330 640H830V668H330ZM370 668V800M790 668V800" fill="#a87843" fo={1} />
			<Ln at={8} n={28} w={9} d="M450 640Q452 540 500 512H660Q708 540 710 640Z" fill="#38474d" fo={1} />
			<Ln at={14} n={24} w={9} d="M410 486Q400 436 460 440L488 470H672L700 440Q760 436 750 486L716 506L690 486H470L444 506Z" fill="#2a363b" fo={1} />
			<Ln at={20} n={22} w={7} c="#efe6cb" d="M580 580m-46 0a46 46 0 1 0 92 0a46 46 0 1 0 -92 0M580 580m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0" />
			<Ln at={26} n={24} w={7} c={RED} dash="14 16" d="M712 620Q860 600 890 720Q910 790 980 780" />
			<Word x={580} y={394} at={18} t="applied" s={62} />
			{/* the pole arrives */}
			<g transform={`translate(${px} 0)`} opacity={tw(f, poleAt, poleAt + 14, 0, 1, lin)}>
				<Ln at={poleAt} n={24} w={10} d="M1010 800V150H1044V800ZM900 220H1154V246H900ZM930 300H1124V324H930Z" fill="#7a5a30" fo={1} />
				<Ln at={poleAt + 16} n={30} w={6} d="M912 220V196M976 220V196M1078 220V196M1142 220V196M1142 196Q1560 330 2300 230M912 196Q1500 400 2300 300" />
			</g>
			{[1270, 1450, 1630, 1790].map((x, i) => person(x, i, [AMBER, TEAL, '#b8543c', '#5f9a55'][i]))}
		</Sheet>
	);
};

/** a loose paper on the table, with its own shadow; it slides in from (dx,dy) */
const Paper: React.FC<{x: number; y: number; w: number; h: number; rot?: number; at?: number; dx?: number; dy?: number; out?: number; ox?: number; fill?: string; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, at = -99, dx = 0, dy = 0, out = 1e9, ox = 0, fill = '#efe6cd', children}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 34, 1, 0, ez.arrive);
	const q = tw(f, out, out + 50, 0, 1, ez.cam);
	return f < at ? null : (
		<g transform={`translate(${x + dx * k + ox * q} ${y + dy * k}) rotate(${rot + 5 * k + 3 * q} ${w / 2} ${h / 2})`}>
			<path d={`M12 18H${w + 14}V${h + 20}H12Z`} fill="#1a0d06" opacity={0.42} />
			<g filter="url(#pen)"><path d={`M0 0H${w}V${h}H0Z`} fill={fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
			{children}
		</g>
	);
};
const Big: React.FC<{x: number; y: number; at?: number; t: string; s?: number; c?: string; a?: 'start' | 'middle'}> = ({x, y, at = -99, t, s = 100, c = INK, a = 'middle'}) => {
	const f = useCurrentFrame();
	return <text x={x} y={y} textAnchor={a} fontFamily={F.label} fontWeight={800} fontSize={s} fill={c} opacity={tw(f, at, at + 14, 0, 1, ez.arrive)}>{t}</text>;
};
const InkStamp: React.FC<{x: number; y: number; at: number; t: string; s?: number; rot?: number}> = ({x, y, at, t, s = 100, rot = -8}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 9, 0, 1, ez.arrive);
	const w = t.length * s * 0.7 + 90;
	return f < at ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1.5 - 0.5 * k})`} opacity={k}><rect x={-w / 2} y={-s * 0.78} width={w} height={s * 1.5} rx={14} fill="rgba(244,238,219,0.88)" stroke={RED} strokeWidth={11} /><text y={s * 0.34} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={s} letterSpacing={4} fill={RED}>{t}</text></g>;
};
const SHIP = 'M-50 -5L-49 5Q-48 8 -42 8L34 8Q41 7 50 -8L36 -6ZM-14 -5.5L-13 -13L10 -13L14 -10L20 -10L23 -6.4M-3 -13L-1 -24';

/** the 2018 talks as one table: our drawing of twelve ships, their slip of paper, a pen nobody picks up. All times are local frames. */
export const Table: React.FC<{dur: number; cam: [[number, number, number], [number, number, number]]; ships?: number; learn?: number; bill?: number; no?: number; pen?: number; end?: number}> = ({dur, cam, ships = -99, learn = -99, bill = 1e9, no = 1e9, pen = 1e9, end = 1e9}) => {
	const f = useCurrentFrame();
	return (
		<Sheet wood dur={dur} from={cam[0]} to={cam[1]}>
			<Paper x={150} y={170} w={740} h={470} rot={-2.2} fill="#2b6379">
				{Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${115 + (i % 4) * 170} ${215 + Math.floor(i / 4) * 95}) scale(1.35)`} opacity={tw(f, ships + i * 3, ships + 10 + i * 3, 0, 1, ez.arrive)}><path d={SHIP} fill="none" stroke="#eaf3ee" strokeWidth={2.6} strokeLinejoin="round" /></g>)}
				<Big x={370} y={118} at={ships} t="12 SHIPS" s={100} c="#f6efda" />
			</Paper>
			<Paper x={210} y={680} w={640} h={132} rot={1.4} at={learn} dy={420}><Word x={320} y={86} at={learn + 6} t="how to make them" s={72} /></Paper>
			<Paper x={1060} y={200} w={690} h={330} rot={2} at={bill} dx={1000} out={end} ox={330}>
				<Big x={345} y={166} at={bill + 8} t="$1 billion+" s={122} />
				<Word x={345} y={262} at={bill + 16} t="for design and know-how" s={58} />
			</Paper>
			<Paper x={1130} y={600} w={590} h={150} rot={-1.6} at={no} dx={900} out={end + 6} ox={330}><Word x={295} y={96} at={no + 6} t="No to the rights terms" s={60} c={RED} /></Paper>
			{f >= pen ? <g transform={`translate(${tw(f, pen, pen + 36, 1500, 975, ez.arrive)} ${tw(f, pen, pen + 36, 1300, 830, ez.arrive)}) rotate(${tw(f, pen, pen + 36, 60, -1, ez.arrive)})`} filter="url(#pen)"><path d="M14 -470L56 -470L56 -70L14 -70Z" fill="#1a0d06" opacity={0.35} /><path d="M0 0L-20 -84H20Z" fill="#d2a24c" stroke={INK} strokeWidth={5} /><path d="M-20 -84V-500H20V-84Z" fill="#1d3c5f" stroke={INK} strokeWidth={6} /><path d="M-22 -300H22" stroke="#d2a24c" strokeWidth={12} /></g> : null}
			<InkStamp x={960} y={560} at={end} t="TALKS END" s={104} />
		</Sheet>
	);
};

/** 2014: the ministry file on the table, tied with its red tape */
export const MinistryFile: React.FC<{dur: number; off: number; agents: number; rules: number}> = ({dur, off, agents, rules}) => (
	<Sheet wood dur={dur} from={[1.12, 60, 0]} to={[1.02, -20, 0]}>
		<Paper x={250} y={170} w={860} h={640} rot={-2} fill="#c79b52">
			<path d="M50 70H680V210H50Z" fill="#f4eedb" stroke={INK} strokeWidth={5} />
			<Big x={365} y={130} t="THE DEFENCE MINISTER" s={48} />
			<Word x={365} y={192} at={-99} t="2014" s={58} />
			<g filter="url(#pen)"><path d="M0 330H860M750 0V640" stroke={RED} strokeWidth={24} fill="none" /><path d="M750 330q-90 -84 -120 -20q0 60 120 20q90 -84 120 -20q0 60 -120 20l-60 130m60 -130l70 120" stroke={RED} strokeWidth={15} fill="none" /></g>
		</Paper>
		<InkStamp x={620} y={660} at={off} t="CALLED OFF" s={100} />
		<Paper x={1190} y={250} w={560} h={150} rot={2} at={agents} dx={900}><Word x={280} y={96} at={agents + 6} t="agents named in it" s={64} /></Paper>
		<Paper x={1170} y={500} w={600} h={150} rot={-1.4} at={rules} dx={900}><Word x={300} y={96} at={rules + 6} t="our rules: no agents" s={64} /></Paper>
	</Sheet>
);

/** December 2026: one newspaper's news, and the paper itself we could not find */
export const NewsOnTable: React.FC<{dur: number; news: number; look: number}> = ({dur, news, look}) => {
	const f = useCurrentFrame();
	const sway = 60 * Math.sin((f - look) * 0.05);
	return (
		<Sheet wood dur={dur} from={[1.2, 170, -20]} to={[1.02, -10, 0]} t={[look - 40, look + 40]}>
			<Paper x={190} y={130} w={880} h={760} rot={-1.8}>
				<Big x={440} y={78} t="DECEMBER 2026 · ONE NEWSPAPER" s={44} />
				<path d="M40 104H840M40 114H840" stroke={INK} strokeWidth={4} />
				<Big x={440} y={226} at={news} t="Real tender" s={112} />
				<Big x={440} y={342} at={news + 8} t="has gone out" s={112} />
				<g transform="translate(250 520) scale(3.6)"><path d={SHIP} fill="none" stroke={INK} strokeWidth={1.6} strokeDasharray="4 3" /></g>
				<path d={Array.from({length: 9}, (_, i) => `M480 ${420 + i * 34}H${i % 4 === 3 ? 740 : 836}`).join('')} stroke={INK} strokeWidth={7} opacity={0.3} />
				<path d={Array.from({length: 4}, (_, i) => `M44 ${590 + i * 34}H${i === 3 ? 360 : 440}`).join('')} stroke={INK} strokeWidth={7} opacity={0.3} />
			</Paper>
			<Paper x={1180} y={210} w={560} h={600} rot={2.4} at={look - 24} dx={900}>
				<Word x={280} y={92} at={look - 10} t="what’s in it?" s={66} />
				<path d="M60 170H500M60 250H500M60 330H500" stroke={TEAL} strokeWidth={5} strokeDasharray="4 20" />
				<Word x={280} y={530} at={look + 20} t="I couldn’t find it" s={66} c={RED} />
			</Paper>
			<g transform={`translate(${1440 + sway} 470)`} opacity={tw(f, look, look + 14, 0, 1, lin)} filter="url(#pen)"><circle r={92} fill="#dfeef0" fillOpacity={0.45} stroke={INK} strokeWidth={12} /><path d="M66 66L160 160" stroke="#c79b52" strokeWidth={28} strokeLinecap="round" /></g>
		</Sheet>
	);
};

/** her own drawing: the solid ink empties from the stern as her years run out; at the end only the dashes stay (EmptyBerth) */
export const ShipFades: React.FC<{dur: number; keep: [number, number]}> = ({dur, keep}) => {
	const f = useCurrentFrame();
	const k = tw(f, 24, dur - 10, keep[0], keep[1], ez.cam);
	const x = 1570 - 1100 * k;
	const hull = 'M480 480L520 640H1420Q1500 600 1560 450L1380 480H1200L1160 380H820L800 480Z';
	const top = 'M960 380L980 210M940 280H1020M860 420H1120M560 480V430H640V480M1290 480V440H1350V470';
	return (
		<Sheet dur={dur} from={[1.12, 0, 0]} to={[1.2, -20, 0]}>
			<defs><clipPath id="keep" clipPathUnits="userSpaceOnUse"><rect x={x} y={100} width={1300} height={640} /></clipPath></defs>
			<g opacity={0.75}><Ln at={-99} w={7} dash="24 20" d={hull + top} /></g>
			<g clipPath="url(#keep)"><path d={hull} fill="#dcd8c4" /><Ln at={-99} w={9} d={hull} fill={STEEL} fo={1} /><Ln at={-99} w={8} d={top} /><path d="M512 610H1450Q1430 640 1420 640H520Z" fill={RED} opacity={0.75} /><Word x={1390} y={572} at={-99} t="M71" s={64} /></g>
			<Ln at={-99} n={40} w={0} d="M-300 628H2300V1300H-300Z" fill={TEAL} fo={0.9} />
			<g filter="url(#pen)" stroke={INK} strokeWidth={5} fill="none" opacity={0.6}>{Array.from({length: 16}, (_, i) => <path key={i} d={`M${((i * 397 + f * 0.8) % 2300) - 200} ${668 + (i % 5) * 64}q40 -20 80 0t80 0`} />)}</g>
		</Sheet>
	);
};
