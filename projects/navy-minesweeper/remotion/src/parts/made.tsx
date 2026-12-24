import React, {useMemo} from 'react';
import {geoMercator, geoPath} from 'd3-geo';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {WORLD} from '../../../../../lib/remotion/map/worldGeo';
import DOCS from '../../../media/docs.json';
import {Clip, ez, tw, useSpring} from './kit';
import {C, F} from '../theme';

// Our made shots (treatment.md: the sea chart). Every value is a function of the local frame; times passed in are local.
const lin = ez.lin;

/** the chart table: deep water, depth lines, soundings, a compass rose; the camera pushes slowly */
export const Sea: React.FC<{dur: number; z?: [number, number]; ox?: string; children?: React.ReactNode; seed?: string}> = ({dur, z = [1, 1.06], ox = '50% 50%', children, seed = 'a'}) => {
	const f = useCurrentFrame();
	const contours = useMemo(() => Array.from({length: 9}, (_, i) => {
		const R = 190 + i * 150;
		return Array.from({length: 41}, (_q, k) => {
			const a = (k / 40) * Math.PI * 2;
			const r = R * (1 + 0.16 * Math.sin(a * 3 + i * 0.7) + 0.09 * Math.sin(a * 5 + i * 1.9));
			return `${k ? 'L' : 'M'}${(1480 + Math.cos(a) * r * 1.35).toFixed(0)} ${(250 + Math.sin(a) * r).toFixed(0)}`;
		}).join('') + 'Z';
	}), []);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 1500px 1000px at 62% 34%, #17566b 0%, #0c3546 48%, #051a24 100%)', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${tw(f, 0, dur, z[0], z[1], lin)})`, transformOrigin: ox}}>
				<svg width={1920} height={1080} style={{position: 'absolute'}}>
					{Array.from({length: 13}, (_, i) => <path key={`v${i}`} d={`M${i * 160} -20V1100`} stroke="#9fd8e6" strokeOpacity={0.07} strokeWidth={2} />)}
					{Array.from({length: 8}, (_, i) => <path key={`h${i}`} d={`M-20 ${i * 154}H1940`} stroke="#9fd8e6" strokeOpacity={0.07} strokeWidth={2} />)}
					{contours.map((d, i) => <path key={i} d={d} fill="none" stroke="#9fd8e6" strokeOpacity={0.15 - i * 0.008} strokeWidth={2.5} />)}
					{Array.from({length: 46}, (_, i) => <text key={i} x={random(`${seed}x${i}`) * 1900} y={random(`${seed}y${i}`) * 1060} fontFamily={F.serif} fontStyle="italic" fontSize={26} fill="#9fd8e6" fillOpacity={0.22}>{Math.round(6 + random(`${seed}n${i}`) * 70)}</text>)}
				</svg>
				{children}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

export const Txt: React.FC<{at: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; hand?: boolean; w?: number; align?: 'left' | 'center' | 'right'; out?: number; ls?: number}> = ({at, x, y, text, size = 60, color = C.ink, hand, w, align = 'left', out = 1e9, ls}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 20, 0, 1, ez.arrive) * tw(f, out, out + 12, 1, 0, ez.leave);
	const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0%';
	return <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translate(${tx}, ${(1 - k) * 14}px)`, opacity: k, textAlign: align, fontFamily: hand ? F.serif : F.label, fontStyle: hand ? 'italic' : 'normal', fontWeight: hand ? 600 : 800, fontSize: size, lineHeight: 1.08, color, letterSpacing: ls, whiteSpace: w ? 'normal' : 'nowrap'}}>{text}</div>;
};

export const Stamp: React.FC<{at: number; text: string; x: number; y: number; size?: number; rot?: number; color?: string; paper?: boolean}> = ({at, text, x, y, size = 84, rot = -7, color = C.redLit, paper}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 10, 0, 1, ez.arrive);
	return f < at ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${1.45 - 0.45 * k})`, opacity: k * 0.96, border: `9px solid ${color}`, borderRadius: 14, padding: '8px 34px', fontFamily: F.label, fontWeight: 800, fontSize: size, letterSpacing: 4, color, whiteSpace: 'nowrap', background: paper ? 'transparent' : 'rgba(3,20,28,0.62)'}}>{text}</div>;
};

/** THE BET: the walk backwards. One track of years on the chart, footprints between them; the year you stand on is huge. */
const YEARS = [2010, 2014, 2017, 2018, 2019, 2020, 2023, 2026];
const GAP = 900;
const yx = (y: number): number => YEARS.indexOf(y) * GAP;
export const Walk: React.FC<{dur: number; path: [number, number][]; no?: number[]; noAt?: Record<number, number>; here?: number; z?: [number, number]; far?: boolean}> = ({dur, path, no = [], noAt = {}, here, z = [1, 1.05], far}) => {
	const f = useCurrentFrame();
	// path: [frame it has arrived, year]
	let cam = yx(path[0][1]);
	for (let i = 1; i < path.length; i++) {
		const [t1, y1] = path[i];
		const t0 = Math.max(path[i - 1][0], t1 - (far ? 62 : 80));
		cam += (yx(y1) - yx(path[i - 1][1])) * tw(f, t0, t1, 0, 1, ez.cam);
	}
	const S = far ? 0.8 : 1;
	return (
		<Sea dur={dur} z={z} ox="50% 55%">
			<svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
				<path d="M-50 806H1970" stroke={C.oursLit} strokeOpacity={0.55} strokeWidth={6} strokeDasharray="26 20" strokeDashoffset={cam} />
				{Array.from({length: 64}, (_, i) => {
					// bare feet walking back in time (to the left)
					const wx = i * 118 - 300;
					const x = 960 + (wx - cam) * S;
					if (x < -80 || x > 2000) return null;
					const up = i % 2 ? -34 : 34;
					return <g key={i} transform={`translate(${x} ${806 + up}) rotate(-90) scale(1.7)`} fill={C.oursLit} opacity={0.4}><ellipse cx={0} cy={0} rx={11} ry={19} /><ellipse cx={0} cy={26} rx={9} ry={10} />{[-10, -4, 2, 8].map((d, k) => <circle key={k} cx={d} cy={-25 + Math.abs(k - 1) * 2.5} r={4 - k * 0.5} />)}</g>;
				})}
			</svg>
			{YEARS.map((y) => {
				const x = 960 + (yx(y) - cam) * S;
				if (x < -700 || x > 2620) return null;
				const near = Math.max(0, 1 - Math.abs(x - 960) / 700);
				const crossed = no.includes(y) || (noAt[y] !== undefined && f >= noAt[y]);
				const k = noAt[y] !== undefined ? tw(f, noAt[y], noAt[y] + 16, 0, 1, ez.sweep) : 1;
				return (
					<div key={y} style={{position: 'absolute', left: x, top: 250, transform: `translateX(-50%) scale(${(0.55 + 0.45 * near) * (far ? 0.86 : 1)})`, transformOrigin: '50% 100%', textAlign: 'center'}}>
						<div style={{position: 'relative', fontFamily: F.label, fontWeight: 800, fontSize: 380, letterSpacing: -8, lineHeight: 1.1, color: y === here ? C.oursLit : C.ink, opacity: (crossed ? 0.45 : 0.4) + near * 0.55, textShadow: '0 14px 50px rgba(0,0,0,0.5)', whiteSpace: 'nowrap'}}>
							{y}
							{crossed ? <svg width={900} height={420} viewBox="0 0 900 420" style={{position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)', overflow: 'visible'}}><path d="M30 330 C 260 210, 560 260, 880 90" pathLength={1} fill="none" stroke={C.redLit} strokeWidth={20} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - k} /></svg> : null}
						</div>
					</div>
				);
			})}
			<svg width={1920} height={1080} style={{position: 'absolute'}}><circle cx={960} cy={806} r={17} fill={C.oursLit} /><circle cx={960} cy={806} r={17 + ((f * 0.7) % 44)} fill="none" stroke={C.oursLit} strokeWidth={5} opacity={1 - ((f * 0.7) % 44) / 44} /></svg>
		</Sea>
	);
};

/** a ship's side view, bow to the right. L in px; the deck at y=0, keel at `d` */
const Hull: React.FC<{x: number; y: number; L: number; color: string; line?: string; robots?: boolean; op?: number}> = ({x, y, L, color, line, robots, op = 1}) => {
	const u = L / 100;
	return (
		<g transform={`translate(${x} ${y}) scale(${u})`} opacity={op}>
			<path d="M-50 -5 L-49 5 Q-48 8 -42 8 L34 8 Q41 7 50 -8 L36 -6 Z" fill={color} stroke={line} strokeWidth={0.5} />
			<path d="M-14 -5.5 L-13 -13 L10 -13 L14 -10 L20 -10 L23 -6.4 Z" fill={color} stroke={line} strokeWidth={0.5} />
			<path d="M-3 -13 L-1 -24 L1.2 -24 L3 -13 M-3.5 -20 H4" stroke={color} strokeWidth={1.1} fill="none" />
			{Array.from({length: 7}, (_, i) => <rect key={i} x={-9 + i * 3.6} y={-11.4} width={2.2} height={1.6} fill={C.night} opacity={0.6} />)}
			{robots ? <><path d="M-46 -5.4 L-42 -12 L-39 -12" stroke={color} strokeWidth={1.2} fill="none" /><path d="M-38 -5.6 h15 l2.6 -2.8 h-18 z" fill={C.oursLit} /></> : <path d="M-46 -5.4 L-42 -11 L-39 -11" stroke={color} strokeWidth={1.2} fill="none" />}
		</g>
	);
};

/** the mine is a compass: the sea in section. A hull passes; steel bends the lines and turns the needle, plastic does not. */
export const MagMine: React.FC<{dur: number; kind: 'inside' | 'steel' | 'plastic'; boomAt?: number; labelAt?: number; still?: boolean}> = ({dur, kind, boomAt = 1e9, labelAt = 0, still}) => {
	const f = useCurrentFrame();
	const hx = kind === 'inside' ? 2600 : still ? tw(f, 0, dur, 760, 900, lin) : tw(f, 0, dur * 0.92, 250, 1230, ez.sweep);
	const near = kind === 'steel' ? Math.exp(-(((hx - 1000) / 420) ** 2)) : 0;
	const wob = 3 * Math.sin(f / 13);
	const ang = kind === 'inside' ? 4 * Math.sin(f / 22) : near * 76 + wob * (1 - near);
	const hot = near > 0.55 ? (near - 0.55) / 0.45 : 0;
	const steel = kind === 'steel';
	const cam = kind === 'inside' ? tw(f, 0, dur, 2.05, 2.3, lin) : tw(f, 0, dur, 1.06, 1.14, lin);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #1d8aa3 0%, #0d5a70 34%, #06313f 72%, #04202b 100%)', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: kind === 'inside' ? '52% 88%' : '52% 60%'}}>
				<svg width={1920} height={1080}>
					<defs>
						<radialGradient id="mg"><stop offset="0" stopColor="#ff5a43" stopOpacity={0.75} /><stop offset="1" stopColor="#ff5a43" stopOpacity={0} /></radialGradient>
						<linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a7a56" /><stop offset="1" stopColor="#3a3322" /></linearGradient>
					</defs>
					<path d={`M0 ${kind === 'inside' ? 190 : 330} ${Array.from({length: 49}, (_, i) => `L${i * 40} ${(kind === 'inside' ? 190 : 330) + 7 * Math.sin(i * 0.7 + f / 16)}`).join('')} V0 H0 Z`} fill="#bfe6ee" opacity={0.5} />
					{Array.from({length: 7}, (_, i) => <path key={i} d={`M${140 + i * 290 + 20 * Math.sin(f / 60 + i)} 190 l-120 760 h130 l70 -760 z`} fill="#c9f4ff" opacity={0.035} />)}
					<path d={`M0 940 C 300 915, 560 955, 860 938 S 1500 920, 1920 945 V1080 H0 Z`} fill="url(#sd)" />
					{/* field lines from the hull */}
					{kind !== 'inside' ? [1, 2, 3, 4, 5].map((n) => {
						const r = 95 * n + ((f * 0.9) % 95);
						return <path key={n} d={`M${hx - r * 1.5} ${395} C ${hx - r * 1.5} ${395 + r * 1.3}, ${hx + r * 1.5} ${395 + r * 1.3}, ${hx + r * 1.5} 395`} fill="none" stroke={C.oursLit} strokeWidth={6} strokeDasharray="22 16" opacity={steel ? 0.75 * Math.max(0, 1 - r / 640) : 0} />;
					}) : null}
					{hot > 0 ? <circle cx={1000} cy={860} r={210 + 26 * Math.sin(f / 4)} fill="url(#mg)" opacity={hot} /> : null}
					{/* the mine, cut open: a compass needle and the explosive behind it */}
					<g transform="translate(1000 868)">
						<path d="M-245 -78 H190 Q258 -78 258 0 Q258 78 190 78 H-245 Q-272 78 -272 0 Q-272 -78 -245 -78 Z" fill="#46543f" stroke="#1c241a" strokeWidth={8} />
						<path d="M-214 -52 H-14 V52 H-214 Z" fill={kind === 'inside' && f < labelAt ? '#59634c' : '#a23a22'} stroke="#1c241a" strokeWidth={5} />
						{Array.from({length: 6}, (_, i) => <path key={i} d={`M${-196 + i * 32} 52 L${-176 + i * 32} -52`} stroke="#d0714d" strokeWidth={4} opacity={kind === 'inside' ? tw(f, labelAt, labelAt + 20, 0, 0.8) : 0.8} />)}
						<circle cx={96} cy={0} r={64} fill="#ece8d8" stroke="#b98b33" strokeWidth={9} />
						{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -54 V-45" transform={`translate(96 0) rotate(${i * 15})`} stroke={C.pencil} strokeWidth={i % 6 ? 2 : 5} />)}
						<g transform={`translate(96 0) rotate(${ang})`}><path d="M-10 0 L0 -47 L10 0 Z" fill={C.red} /><path d="M-10 0 L0 47 L10 0 Z" fill="#8f979a" /></g>
						<circle cx={96} cy={0} r={6} fill="#b98b33" />
					</g>
					<path d="M640 962 C 800 930, 1240 934, 1380 962 V1000 H640 Z" fill="#6c5f42" />
					{kind !== 'inside' ? <g transform={`rotate(${0.6 * Math.sin(f / 30)} ${hx} 200)`}><Hull x={hx} y={336} L={860} color={steel ? '#4b5a64' : '#d3a045'} line={steel ? '#202a30' : '#7a5414'} /></g> : null}
				</svg>
			</AbsoluteFill>
			{kind === 'inside' ? null : <Txt at={6} x={190} y={715} text={steel ? 'STEEL SHIP' : 'PLASTIC SHIP'} size={86} color={steel ? C.ink : C.oursLit} />}
			{kind === 'inside' ? null : <Txt at={steel ? dur * 0.42 : dur * 0.5} x={190} y={816} text={steel ? 'the needle turns' : 'the needle stays still'} size={58} hand />}
			{boomAt < 1e8 ? <AbsoluteFill style={{background: '#ff6a4a', opacity: 0.32 * tw(f, boomAt, boomAt + 10, 0, 1) * tw(f, boomAt + 10, boomAt + 50, 1, 0)}} /> : null}
		</AbsoluteFill>
	);
};

/** the bucket everyone thinks of */
export const Bucket: React.FC<{dur: number; noAt: number}> = ({dur, noAt}) => {
	const f = useCurrentFrame();
	const s = useSpring(2, 120, 13);
	const no = tw(f, noAt, noAt + 12, 0, 1, ez.sweep);
	return (
		<Sea dur={dur} z={[1.02, 1.12]}>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<ellipse cx={960} cy={905} rx={330} ry={34} fill="#000" opacity={0.35} />
				<g transform={`translate(960 ${540 + (1 - s) * -120}) rotate(${3 * Math.sin(f / 26)} 0 340)`}>
					<path d="M-330 -210 C -330 -560, 330 -560, 330 -210" fill="none" stroke="#dfe6e8" strokeWidth={18} />
					<path d="M-345 -225 L-240 350 Q0 400 240 350 L345 -225 Z" fill="#2f6fd0" />
					<path d="M-345 -225 L-240 350 Q-170 376 -90 384 L-150 -190 Z" fill="#5d95e6" opacity={0.65} />
					<ellipse cx={0} cy={-225} rx={352} ry={76} fill="#1d4d9c" stroke="#6fa3ee" strokeWidth={18} />
				</g>
				{no > 0 ? <g stroke={C.redLit} strokeWidth={34} strokeLinecap="round"><path d="M560 250 L1360 880" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, no * 2)} /><path d="M1360 250 L560 880" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.max(0, no * 2 - 1)} /></g> : null}
			</svg>
		</Sea>
	);
};

/** the blast under the water: a ring climbs, the thick skin flexes and holds */
export const Shock: React.FC<{dur: number; at: number}> = ({dur, at}) => {
	const f = useCurrentFrame();
	const t = Math.max(0, f - at);
	const hit = Math.exp(-t / 34) * Math.sin(t / 4.2) * (t > 22 ? 1 : 0);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #1d8aa3 0%, #0d5a70 34%, #06313f 72%, #04202b 100%)'}}>
			<AbsoluteFill style={{transform: `scale(${tw(f, 0, dur, 1.02, 1.1, lin)}) translateY(${hit * -5}px)`}}>
				<svg width={1920} height={1080}>
					<path d={`M0 370 ${Array.from({length: 49}, (_, i) => `L${i * 40} ${370 + (8 + 12 * Math.abs(hit)) * Math.sin(i * 0.8 + f / 13)}`).join('')} V0 H0 Z`} fill="#bfe6ee" opacity={0.5} />
					{f >= at ? [0, 1, 2].map((n) => {
						const r = Math.max(0, t - n * 9) * 13;
						return <circle key={n} cx={980} cy={1010} r={r} fill="none" stroke="#e9fbff" strokeWidth={26 - n * 7} opacity={Math.max(0, 0.75 - r / 1150)} />;
					}) : null}
					{f >= at ? <circle cx={980} cy={1010} r={Math.min(190, 60 + t * 5)} fill="#fff3d6" opacity={Math.max(0, 0.9 - t / 46)} /> : null}
					<g transform={`translate(0 ${hit * -16}) rotate(${hit * 0.9} 960 300)`}><Hull x={960} y={382} L={1330} color="#d3a045" line="#7a5414" /></g>
				</svg>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** a real page, laid on the chart, the exact words lit by a highlighter. cam: page point (0..1) and zoom at start and end */
type DocKey = keyof typeof DOCS;
export const Doc: React.FC<{dur: number; k: DocKey; ats: number[]; from: [number, number, number]; to: [number, number, number]; rot?: number; move?: [number, number]}> = ({dur, k, ats, from, to, rot = -1.2, move}) => {
	const f = useCurrentFrame();
	const d = DOCS[k];
	const [m0, m1] = move ?? [0, Math.min(dur, 110)];
	const t = tw(f, m0, m1, 0, 1, ez.cam);
	const drift = 1 + 0.00022 * f;
	const px = from[0] + (to[0] - from[0]) * t;
	const py = from[1] + (to[1] - from[1]) * t;
	const w = (from[2] + (to[2] - from[2]) * t) * drift; // the page's width on screen
	const h = (w * d.h) / d.w;
	return (
		<Sea dur={dur} z={[1, 1]}>
			<div style={{position: 'absolute', left: 960 - px * w, top: 540 - py * h, width: w, height: h, transform: `rotate(${rot}deg)`, transformOrigin: `${px * 100}% ${py * 100}%`, boxShadow: '0 40px 110px rgba(0,0,0,0.6)', background: '#fff'}}>
				<Img src={staticFile(`assets/media/stills/doc_${k}.png`)} style={{width: '100%', height: '100%'}} />
				{d.hl.map((ls, i) => ls.map((l, j) => {
					const a = (ats[i] ?? 0) + j * 22;
					const g = tw(f, a, a + 24, 0, 1, ez.sweep);
					return <div key={`${i}-${j}`} style={{position: 'absolute', left: `${(l[0] - 0.006) * 100}%`, top: `${(l[1] - 0.002) * 100}%`, width: `${(l[2] + 0.012) * 100 * g}%`, height: `${(l[3] + 0.004) * 100}%`, background: 'rgba(255,196,40,0.62)', mixBlendMode: 'multiply'}} />;
				}))}
				<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(120,90,40,0.10), rgba(20,50,60,0.16))', mixBlendMode: 'multiply'}} />
			</div>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 1050px 640px at 50% 50%, transparent 50%, rgba(2,14,20,0.62) 100%), linear-gradient(rgba(5,26,36,0.97) 0, rgba(5,26,36,0.97) 118px, rgba(5,26,36,0) 178px)'}} />
		</Sea>
	);
};

/** a real photograph as a print on the chart */
export const Print: React.FC<{dur: number; src: string; w?: number; ar: number; rot?: number; z?: [number, number]; cap?: string; grey?: [number, number]; ox?: string}> = ({dur, src, w = 1500, ar, rot = -1.4, z = [1, 1.09], cap, grey, ox}) => {
	const f = useCurrentFrame();
	const s = useSpring(0, 120, 20);
	const g = grey ? tw(f, grey[0], grey[1], 0, 1, ez.cam) : 0;
	const h = w / ar;
	return (
		<Sea dur={dur} z={z} ox={ox}>
			<div style={{position: 'absolute', left: 960 - w / 2 - 18, top: 540 - h / 2 - 18 - (cap ? 26 : 0) + (1 - s) * 40, padding: 18, paddingBottom: cap ? 78 : 18, background: '#f5f2e6', transform: `rotate(${rot}deg)`, boxShadow: '0 40px 100px rgba(0,0,0,0.6)'}}>
				<Img src={staticFile(`assets/media/stills/${src}`)} style={{width: w, height: h, objectFit: 'cover', display: 'block', filter: `saturate(${1 - 0.9 * g}) brightness(${1 - 0.22 * g}) contrast(1.05)`}} />
				{cap ? <div style={{position: 'absolute', left: 26, bottom: 14, fontFamily: F.serif, fontStyle: 'italic', fontWeight: 600, fontSize: 46, color: C.pencil}}>{cap}</div> : null}
			</div>
		</Sea>
	);
};

/** the Gulf to India: gas ships through one narrow gap */
export const Gulf: React.FC<{dur: number; pctAt: number; ringAt: number; out?: number}> = ({dur, pctAt, ringAt}) => {
	const f = useCurrentFrame();
	const push = tw(f, ringAt - 40, ringAt + 30, 0, 1, ez.cam);
	const {land, india, P} = useMemo(() => {
		const pr = geoMercator().center([64, 22.4]).scale(2650).translate([960, 540]);
		const gp = geoPath(pr);
		const keep = ['IRN', 'OMN', 'ARE', 'SAU', 'QAT', 'BHR', 'KWT', 'IRQ', 'YEM', 'AFG', 'PAK', 'TKM', 'NPL', 'CHN', 'UZB', 'TJK', 'BGD', 'LKA'];
		return {
			land: WORLD.features.filter((g) => keep.includes(g.properties.iso)).map((g) => gp(g) ?? ''),
			india: WORLD.features.filter((g) => g.properties.iso === 'IND').map((g) => gp(g) ?? ''),
			P: (ll: [number, number]) => pr(ll) as [number, number],
		};
	}, []);
	const route: [number, number][] = ([[50.4, 27.2], [52.4, 26.3], [54.6, 25.9], [55.9, 26.35], [56.45, 26.55], [56.9, 26.0], [57.6, 25.1], [60, 24], [64, 22.4], [68, 20.8], [71.4, 19.6]] as [number, number][]).map(P);
	const seg = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
	const tot = seg.reduce((a, b) => a + b, 0);
	const pos = (t: number): [number, number, number] => {
		let d = Math.min(0.999, Math.max(0, t)) * tot;
		for (let i = 0; i < seg.length; i++) {
			if (d <= seg[i]) {
				const k = d / seg[i];
				return [route[i][0] + (route[i + 1][0] - route[i][0]) * k, route[i][1] + (route[i + 1][1] - route[i][1]) * k, (Math.atan2(route[i + 1][1] - route[i][1], route[i + 1][0] - route[i][0]) * 180) / Math.PI];
			}
			d -= seg[i];
		}
		return [route[route.length - 1][0], route[route.length - 1][1], 0];
	};
	const dl = tw(f, 0, 90, 0, 1, ez.sweep);
	const [sx, sy] = P([56.45, 26.5]);
	const z = 1.03 + 0.62 * push;
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 1400px 900px at 50% 45%, #14607a 0%, #0a3a4c 60%, #052029 100%)', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${(960 - sx) * 0.62 * push}px, ${(470 - sy) * 0.62 * push}px) scale(${z * (1 + 0.0002 * f)})`, transformOrigin: `${sx}px ${sy}px`}}>
				<svg width={1920} height={1080} style={{overflow: 'visible'}}>
					{land.map((d, i) => <path key={i} d={d} fill="#7f7a5f" stroke="#c6bf9c" strokeOpacity={0.5} strokeWidth={1.6} />)}
					{india.map((d, i) => <path key={i} d={d} fill="#c9812c" stroke="#ffd99b" strokeWidth={3} />)}
					<path d={'M' + route.map((p) => p.join(' ')).join('L')} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-f * 0.7} strokeLinejoin="round" opacity={dl} />
					{Array.from({length: 7}, (_, i) => {
						const [x, y, a] = pos(((i / 7 + f / 1300) % 1));
						return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${0.9 - 0.25 * push})`} opacity={dl}><path d="M-34 -10 H20 L36 0 L20 10 H-34 Z" fill="#f3f6f1" stroke="#0a2a36" strokeWidth={2.5} />{[-20, -4, 12].map((q) => <circle key={q} cx={q} cy={0} r={6.4} fill={C.oursLit} stroke="#0a2a36" strokeWidth={1.6} />)}</g>;
					})}
					{f > ringAt - 20 ? <><circle cx={sx} cy={sy} r={tw(f, ringAt - 20, ringAt + 14, 150, 46, ez.arrive)} fill="none" stroke={C.redLit} strokeWidth={7} opacity={tw(f, ringAt - 20, ringAt, 0, 1)} /><circle cx={sx} cy={sy} r={46 + ((f * 0.6) % 40)} fill="none" stroke={C.redLit} strokeWidth={3} opacity={(1 - ((f * 0.6) % 40) / 40) * tw(f, ringAt, ringAt + 10, 0, 1)} /></> : null}
				</svg>
			</AbsoluteFill>
			<div style={{opacity: 1 - push}}>
				<Txt at={10} x={P([57.2, 29.6])[0]} y={P([57.2, 29.6])[1]} text="IRAN" size={50} color="#efe9cf" ls={8} />
				<Txt at={10} x={P([74.6, 23.2])[0]} y={P([74.6, 23.2])[1]} text="INDIA" size={56} color="#fff" ls={8} />
			</div>
			<div style={{opacity: tw(f, pctAt - 46, pctAt - 26, 0, 1, ez.arrive), position: 'absolute', left: 190, top: 570}}>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 190, lineHeight: 0.95, color: C.oursLit, textShadow: '0 8px 40px rgba(0,0,0,0.7)'}}>{Math.round(tw(f, pctAt - 46, pctAt + 6, 40, 90, ez.sweep))}%</div>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 46, color: C.ink, background: C.glass, padding: '4px 16px', whiteSpace: 'nowrap'}}>OF INDIA’S IMPORTED COOKING GAS</div>
				<div style={{display: 'inline-block', marginTop: 6, fontFamily: F.label, fontWeight: 700, fontSize: 36, color: C.dim, background: C.glass, padding: '2px 16px', whiteSpace: 'nowrap'}}>before this year’s trouble</div>
			</div>
			<Txt at={ringAt} x={1010} y={300} text="STRAIT OF HORMUZ" size={76} color="#fff" />
		</AbsoluteFill>
	);
};

/** the opening by video call: the hall in one window, empty chairs of light in the others */
/** where she joined the Navy: the Baltic, today's borders, one pin on Riga */
export const Riga: React.FC<{dur: number; at: number}> = ({dur, at}) => {
	const f = useCurrentFrame();
	const {land, lva, x, y} = useMemo(() => {
		const pr = geoMercator().center([25, 57.6]).scale(2900).translate([960, 540]);
		const gp = geoPath(pr);
		const keep = ['SWE', 'FIN', 'EST', 'LTU', 'RUS', 'BLR', 'POL', 'NOR', 'DNK', 'DEU', 'ALD'];
		const [px, py] = pr([24.1, 56.95]) as [number, number];
		return {land: WORLD.features.filter((g) => keep.includes(g.properties.iso)).map((g) => gp(g) ?? ''), lva: WORLD.features.filter((g) => g.properties.iso === 'LVA').map((g) => gp(g) ?? ''), x: px, y: py};
	}, []);
	const k = tw(f, at, at + 26, 0, 1, ez.arrive);
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 1400px 900px at 50% 45%, #14607a 0%, #0a3a4c 60%, #052029 100%)', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${tw(f, 0, dur, 1.02, 1.2, ez.lin)})`, transformOrigin: `${x}px ${y}px`}}>
				<svg width={1920} height={1080} style={{overflow: 'visible'}}>
					{land.map((d, i) => <path key={i} d={d} fill="#7f7a5f" stroke="#c6bf9c" strokeOpacity={0.5} strokeWidth={1.6} />)}
					{lva.map((d, i) => <path key={i} d={d} fill="#a59c74" stroke="#efe9cf" strokeWidth={2.5} />)}
					<circle cx={x} cy={y} r={17 * k} fill={C.oursLit} stroke="#0a2a36" strokeWidth={4} />
					<circle cx={x} cy={y} r={17 + ((f * 0.7) % 50)} fill="none" stroke={C.oursLit} strokeWidth={5} opacity={k * (1 - ((f * 0.7) % 50) / 50)} />
				</svg>
			</AbsoluteFill>
			<div style={{position: 'absolute', left: x + 60, top: y - 130, opacity: k}}>
				<div style={{display: 'inline-block', fontFamily: F.label, fontWeight: 800, fontSize: 110, lineHeight: 1.1, color: C.oursLit, background: C.glass, padding: '0 24px'}}>RIGA, 1988</div>
				<div><span style={{display: 'inline-block', marginTop: 8, fontFamily: F.label, fontWeight: 700, fontSize: 44, color: C.ink, background: C.glass, padding: '4px 18px', whiteSpace: 'nowrap'}}>INS Kozhikode joins the Navy</span></div>
				<div><span style={{display: 'inline-block', marginTop: 6, fontFamily: F.label, fontWeight: 700, fontSize: 34, color: C.dim, background: C.glass, padding: '2px 18px', whiteSpace: 'nowrap'}}>then in the Soviet Union, today in Latvia</span></div>
			</div>
		</AbsoluteFill>
	);
};
export const Call: React.FC<{dur: number; clip: string}> = ({dur, clip}) => {
	const f = useCurrentFrame();
	const s = useSpring(0, 110, 18);
	return (
		<Sea dur={dur} z={[1, 1.12]} ox="42% 50%">
			<div style={{position: 'absolute', left: 170, top: 90, width: 1580, height: 900, borderRadius: 26, background: '#0a0d10', border: '18px solid #23292e', boxSizing: 'border-box', boxShadow: '0 50px 140px rgba(0,0,0,0.7)', opacity: s, transform: `translateY(${(1 - s) * 50}px)`, overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 24, top: 24, width: 1130, height: 760, borderRadius: 14, overflow: 'hidden', border: `6px solid ${C.oursLit}`, boxSizing: 'border-box'}}>
					<Clip name={clip} dur={dur} grade="none" startAt={0.2} from={[1.02, 0, 0]} to={[1.1, 0, 0]} />
					<div style={{position: 'absolute', left: 18, bottom: 16, fontFamily: F.label, fontWeight: 700, fontSize: 42, color: '#fff', background: 'rgba(0,0,0,0.65)', padding: '6px 18px', borderRadius: 8}}>GOA SHIPYARD</div>
				</div>
				{[0, 1, 2].map((i) => (
					<div key={i} style={{position: 'absolute', left: 1178, top: 24 + i * 256, width: 340, height: 240, borderRadius: 14, background: ['#24414c', '#3b3550', '#4a3a2b'][i], opacity: tw(f, 10 + i * 9, 24 + i * 9, 0, 1), overflow: 'hidden'}}>
						<svg width={340} height={240}><circle cx={170} cy={98} r={42} fill="rgba(255,255,255,0.62)" /><path d="M88 240 C 92 160, 248 160, 252 240 Z" fill="rgba(255,255,255,0.62)" />{i === 0 ? <path d={`M24 ${206} v${-10 - 14 * Math.abs(Math.sin(f / 5))} M38 206 v${-10 - 20 * Math.abs(Math.sin(f / 4 + 1))} M52 206 v${-10 - 12 * Math.abs(Math.sin(f / 6 + 2))}`} stroke={C.oursLit} strokeWidth={8} strokeLinecap="round" /> : null}</svg>
					</div>
				))}
				<div style={{position: 'absolute', left: 0, bottom: 14, width: '100%', display: 'flex', justifyContent: 'center', gap: 28}}>{['#39434a', '#39434a', '#39434a', '#c02a1c'].map((c, i) => <div key={i} style={{width: 52, height: 52, borderRadius: 60, background: c}} />)}</div>
			</div>
		</Sea>
	);
};

/** two sides of one table */
export const Deal: React.FC<{dur: number; rows: {side: 0 | 1; at: number; big: string; sub?: string; color?: string}[]; endAt?: number; penAt?: number}> = ({dur, rows, endAt = 1e9, penAt = 1e9}) => {
	const f = useCurrentFrame();
	const apart = tw(f, endAt, endAt + 40, 0, 1, ez.cam) * 60;
	const heads = ['INDIA WANTS', 'KANGNAM, SOUTH KOREA'];
	return (
		<Sea dur={dur} z={[1, 1.06]}>
			{[0, 1].map((s) => {
				const n = [0, 0];
				return (
					<div key={s} style={{position: 'absolute', left: (s ? 985 : 95) + (s ? apart : -apart), top: 150, width: 840, height: 810, background: C.paper, transform: `rotate(${(s ? 1.1 : -1.1) + (s ? apart : -apart) * 0.03}deg)`, boxShadow: '0 36px 90px rgba(0,0,0,0.55)', backgroundImage: `repeating-linear-gradient(transparent 0 58px, ${C.rule} 58px 60px)`}}>
						<div style={{background: s ? C.theirs : C.ours, color: '#fff', fontFamily: F.label, fontWeight: 800, fontSize: 52, padding: '18px 40px', whiteSpace: 'nowrap'}}>{heads[s]}</div>
						{rows.filter((r) => r.side === s).map((r, i) => {
							n[s]++;
							const k = tw(f, r.at, r.at + 18, 0, 1, ez.arrive);
							return <div key={i} style={{position: 'absolute', left: 44, top: 130 + i * 262, width: 760, opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}><div style={{fontFamily: F.label, fontWeight: 800, fontSize: r.big.length > 11 ? 92 : 130, lineHeight: 1.02, color: r.color ?? C.pencil}}>{r.big}</div>{r.sub ? <div style={{fontFamily: F.serif, fontStyle: 'italic', fontWeight: 600, fontSize: 58, lineHeight: 1.08, color: C.pencil, marginTop: 10}}>{r.sub}</div> : null}</div>;
						})}
					</div>
				);
			})}
			<Stamp at={endAt} text="TALKS END" x={960} y={880} size={104} color={C.red} paper />
			{penAt < 1e8 ? <svg width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(${tw(f, penAt, penAt + 40, 1200, 330, ez.cam)} ${tw(f, penAt, penAt + 40, 1180, 925, ez.cam) + 7 * Math.sin(f / 16)}) rotate(64)`}><path d="M0 0 L16 -44 L16 -420 H-16 V-44 Z" fill="#16324a" stroke="#0a1720" strokeWidth={4} /><path d="M0 0 L16 -44 H-16 Z" fill="#c9a24a" /><rect x={-19} y={-300} width={38} height={14} fill="#c9a24a" /></g></svg> : null}
		</Sea>
	);
};

/** a dated paper slip on the chart */
export const Slip: React.FC<{dur: number; date: string; lines: {at: number; t: string; hand?: boolean; size?: number; color?: string}[]; tilt?: number}> = ({dur, date, lines, tilt = -1}) => {
	const s = useSpring(0, 120, 20);
	let y = 215;
	return (
		<Sea dur={dur} z={[1.01, 1.09]}>
			<div style={{position: 'absolute', left: 250, top: 130, width: 1420, height: 810, background: C.paper, transform: `rotate(${tilt}deg) translateY(${(1 - s) * 40}px)`, boxShadow: '0 36px 90px rgba(0,0,0,0.55)', backgroundImage: `repeating-linear-gradient(transparent 0 58px, ${C.rule} 58px 60px)`}}>
				<div style={{background: C.pencil, color: C.ink, fontFamily: F.label, fontWeight: 800, fontSize: 60, padding: '20px 60px', letterSpacing: 3}}>{date}</div>
				{lines.map((l, i) => {
					const sz = l.size ?? 92;
					const el = <Txt key={i} at={l.at} x={60} y={y} w={1300} text={l.t} size={sz} hand={l.hand} color={l.color ?? C.pencil} />;
					y += Math.ceil((l.t.length * sz * (l.hand ? 0.42 : 0.56)) / 1300) * sz * 1.1 + 36;
					return el;
				})}
			</div>
		</Sea>
	);
};

/** OCT 2010: the money goes to the hall; the ship's paper stays unsigned */
export const HallShip: React.FC<{dur: number; hallAt: number; shipAt: number; hall: string; ship: string; hallSub: string; shipSub: string; noAt?: number}> = ({dur, hallAt, shipAt, hall, ship, hallSub, shipSub, noAt = 1e9}) => {
	const f = useCurrentFrame();
	const a = tw(f, hallAt, hallAt + 30, 0, 1, ez.arrive);
	const b = tw(f, shipAt, shipAt + 40, 0, 1, ez.sweep);
	return (
		<Sea dur={dur} z={[1, 1.07]}>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<g opacity={0.25 + 0.75 * a} transform="translate(490 560)">
					<path d={`M-330 210 V-110 L0 -260 L330 -110 V210 Z`} fill={C.ours} opacity={a} />
					<path d="M-330 210 V-110 L0 -260 L330 -110 V210 Z" fill="none" stroke={C.oursLit} strokeWidth={10} strokeLinejoin="round" />
					{[-240, -120, 0, 120, 240].map((x) => <path key={x} d={`M${x} ${-248 + Math.abs(x) * 0.455} V210`} stroke={C.oursLit} strokeWidth={5} opacity={0.6} />)}
					<rect x={-150} y={-30} width={300} height={240} fill={C.night} opacity={0.85} />
				</g>
				<g transform="translate(1420 620)" opacity={0.2 + 0.8 * b}>
					<g transform="scale(6.9)"><path d="M-50 -5 L-49 5 Q-48 8 -42 8 L34 8 Q41 7 50 -8 L36 -6 Z M-14 -5.5 L-13 -13 L10 -13 L14 -10 L20 -10 L23 -6.4 M-3 -13 L-1 -24 L1.2 -24 L3 -13" fill="none" stroke={C.ink} strokeWidth={0.9} strokeDasharray="2.6 1.8" strokeDashoffset={-f * 0.03} strokeLinejoin="round" /></g>
					<path d={`M-330 96 q 60 -26 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} stroke={C.theirsLit} strokeWidth={6} fill="none" opacity={0.7} />
				</g>
			</svg>
			<Txt at={hallAt} x={490} y={800} align="center" text={hall} size={84} color={C.oursLit} />
			<Txt at={hallAt + 14} x={490} y={898} align="center" text={hallSub} size={50} hand />
			<Txt at={shipAt} x={1420} y={800} align="center" text={ship} size={84} />
			<Txt at={shipAt + 14} x={1420} y={898} align="center" text={shipSub} size={50} hand />
			<Stamp at={noAt} text="NOT SIGNED" x={1420} y={590} size={100} />
		</Sea>
	);
};

/** old plan against the 2023 paper, drawn to one scale */
export const Compare: React.FC<{dur: number; lenAt: number; wtAt: number}> = ({dur, lenAt, wtAt}) => {
	const f = useCurrentFrame();
	const s = 14.6; // px per metre
	const g = tw(f, lenAt, lenAt + 40, 0, 1, ez.arrive);
	const w = tw(f, wtAt, wtAt + 45, 0, 1, ez.sweep);
	const bar = (x: number, y: number, L: number, col: string, k: number) => <g opacity={k}><path d={`M${x} ${y} H${x + L * k}`} stroke={col} strokeWidth={6} /><path d={`M${x} ${y - 16} V${y + 16} M${x + L * k} ${y - 16} V${y + 16}`} stroke={col} strokeWidth={6} /></g>;
	return (
		<Sea dur={dur} z={[1, 1.05]}>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<Hull x={190 + 30 * s} y={330} L={60 * s} color={C.oursLit} line="#7a4a08" />
				{bar(190, 440, 60 * s, C.oursLit, tw(f, 4, 30, 0, 1, ez.arrive))}
				<g opacity={g} transform={`translate(${(1 - g) * 90} 0)`}><Hull x={190 + 43.5 * s} y={760} L={87 * s} color="#5fb6da" line="#174a63" robots /></g>
				{bar(190, 905, 87 * s, C.theirsLit, g)}
				<rect x={1600} y={470 - 62} width={120} height={62} fill={C.oursLit} opacity={w} />
				<rect x={1600} y={930 - 217 * w} width={120} height={217 * w} fill="#5fb6da" />
			</svg>
			<Txt at={4} x={190 + 60 * s + 34} y={402} text="60 m" size={76} color={C.oursLit} />
			<Txt at={lenAt} x={190 + 87 * s - 10} y={918} align="right" text="87 m" size={100} color={C.theirsLit} />
			<Txt at={6} x={190 + 60 * s + 34} y={330} text="GOA’S PLAN" size={50} color={C.oursLit} />
			<Txt at={lenAt} x={890} y={520} text="THE NAVY’S 2023 PAPER" size={50} color={C.theirsLit} />
			<Txt at={wtAt} x={1660} y={318} align="center" text="800 t" size={64} color={C.oursLit} />
			<Txt at={wtAt + 20} x={1660} y={610} align="center" text="2,800 t" size={64} color={C.theirsLit} />
		</Sea>
	);
};

/** from above: the ship stops at the line, the robots go in */
export const Outside: React.FC<{dur: number; stopAt: number; goAt: number; subAt?: number}> = ({dur, stopAt, goAt, subAt = 1e9}) => {
	const f = useCurrentFrame();
	const sx = tw(f, 0, stopAt + 30, 120, 520, ez.cam);
	const mines = [[1130, 300], [1390, 220], [1330, 520], [1620, 400], [1180, 740], [1500, 720], [1720, 640], [1700, 210]];
	const go = Math.max(0, f - goAt);
	const boat = (i: number): [number, number] => [560 + Math.min(1220, go * 5.2), [330, 700][i] + 46 * Math.sin(go / 26 + i * 2)];
	const sub = Math.max(0, f - subAt);
	const uw: [number, number] = [560 + Math.min(1100, sub * 5), 520 + 34 * Math.sin(sub / 30)];
	return (
		<Sea dur={dur} z={[1, 1.08]} ox="60% 50%" seed="o">
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<rect x={930} y={110} width={920} height={780} rx={30} fill="rgba(192,42,28,0.16)" stroke={C.redLit} strokeWidth={8} strokeDasharray="34 22" strokeDashoffset={-f * 0.5} />
				{mines.map(([x, y], i) => {
					const seen = [0, 1].some((b) => go > 0 && boat(b)[0] > x - 30) || (sub > 0 && uw[0] > x);
					return <g key={i} transform={`translate(${x} ${y})`}><circle r={26} fill={seen ? 'none' : '#1b2a2f'} stroke={seen ? '#7fe0a8' : C.redLit} strokeWidth={6} /><circle r={26 + ((f + i * 13) % 50) * 0.6} fill="none" stroke={C.redLit} strokeWidth={3} opacity={seen ? 0 : 0.6 - ((f + i * 13) % 50) / 90} />{seen ? <path d="M-11 0 L-3 9 L12 -9" stroke="#7fe0a8" strokeWidth={7} fill="none" /> : null}</g>;
				})}
				{f >= goAt ? [0, 1].map((i) => {
					const [x, y] = boat(i);
					return <g key={i}><path d={`M560 ${[330, 700][i]} L${x} ${y}`} stroke={C.oursLit} strokeWidth={4} strokeDasharray="6 12" opacity={0.6} /><path d={`M${x} ${y} l150 -70 v140 z`} fill={C.oursLit} opacity={0.18} /><path d={`M${x - 40} ${y - 15} h56 l26 15 l-26 15 h-56 z`} fill={C.oursLit} stroke="#3a2404" strokeWidth={3} /></g>;
				}) : null}
				{f >= subAt ? <g transform={`translate(${uw[0]} ${uw[1]})`}><rect x={-44} y={-12} width={84} height={24} rx={12} fill="#ffe14d" stroke="#3a3404" strokeWidth={3} /><path d="M-44 0 l-16 -14 v28 z" fill="#ffe14d" /></g> : null}
				<g transform={`translate(${sx} 520)`}><path d="M-300 -62 H130 Q230 -40 268 0 Q230 40 130 62 H-300 Q-318 0 -300 -62 Z" fill="#5fb6da" stroke="#174a63" strokeWidth={7} /><rect x={-90} y={-38} width={170} height={76} rx={10} fill="#d8eef6" stroke="#174a63" strokeWidth={5} /><rect x={-275} y={-40} width={110} height={80} rx={8} fill="#2d7a9a" /></g>
			</svg>
			<Txt at={6} x={1390} y={908} align="center" text="MINES" size={64} color={C.redLit} ls={10} />
			<Txt at={stopAt} x={420} y={655} align="center" text="STAYS OUTSIDE" size={76} />
		</Sea>
	);
};

/** the one line to look for on the day the order comes */
export const Form: React.FC<{dur: number; at: number}> = ({dur, at}) => {
	const f = useCurrentFrame();
	const on = f >= at ? 0.55 + 0.45 * Math.sin((f - at) / 10) : 0;
	return (
		<Sea dur={dur} z={[1.02, 1.14]} ox="50% 62%">
			<div style={{position: 'absolute', left: 300, top: 126, width: 1320, height: 880, background: C.paper, transform: 'rotate(-0.8deg)', boxShadow: '0 40px 100px rgba(0,0,0,0.6)'}}>
				<Txt at={4} x={660} y={56} align="center" text="ORDER FOR 12 SHIPS" size={78} color={C.pencil} />
				{[['Builder', 0], ['Price', 1], ['Delivery', 2]].map(([n, i]) => <div key={n as string} style={{position: 'absolute', left: 90, top: 220 + (i as number) * 110, width: 1140, borderBottom: `4px solid ${C.pencilDim}`, height: 86, fontFamily: F.serif, fontStyle: 'italic', fontWeight: 600, fontSize: 58, color: C.pencilDim}}>{n}</div>)}
				<div style={{position: 'absolute', left: 60, top: 590, width: 1200, height: 240, border: `10px solid ${C.ours}`, borderRadius: 16, opacity: f >= at ? 1 : 0.25, background: `rgba(255,171,56,${0.10 + on * 0.18})`}}>
					<div style={{position: 'absolute', left: 40, top: 26, fontFamily: F.label, fontWeight: 800, fontSize: 88, color: C.pencil}}>HULL MADE OF:</div>
					<div style={{position: 'absolute', left: 40, top: 142, width: 1100, height: 6, background: C.pencil}} />
					<div style={{position: 'absolute', left: 60 + tw(f, at, at + 6, 0, 0), top: 128 - 60, width: 7, height: 0, background: C.pen}} />
				</div>
			</div>
		</Sea>
	);
};

export type LP = {name: string; sub: string; col: 0 | 1 | 2; at: number; color?: string; flash?: number};
/** India's missing parts: the ledger that grows from film to film */
export const Ledger: React.FC<{dur: number; heads: [number, number, number]; parts: LP[]; z?: [number, number]; ox?: string}> = ({dur, heads, parts, z, ox}) => {
	const f = useCurrentFrame();
	const X = [205, 725, 1245];
	const names = ['CAN’T MAKE YET', 'MADE, BUT WAITING', 'WORKING'];
	const cols = [C.red, C.ours, C.green];
	const used = [0, 0, 0];
	return (
		<Sea dur={dur} z={z} ox={ox}>
			<div style={{position: 'absolute', left: 130, top: 60, width: 1660, height: 960, background: '#beb69c', transform: 'rotate(-0.5deg)', boxShadow: '0 36px 90px rgba(0,0,0,0.6)', backgroundImage: `repeating-linear-gradient(transparent 0 58px, ${C.rule} 58px 60px)`}} />
			<Txt at={0} x={960} y={104} align="center" text="India’s missing parts" size={96} hand color={C.pencil} />
			{names.map((n, i) => {
				const k = tw(f, heads[i], heads[i] + 20, 0, 1, ez.arrive);
				return (
					<React.Fragment key={n}>
						<div style={{position: 'absolute', left: X[i], top: 256, width: 490, opacity: k, borderBottom: `8px solid ${cols[i]}`, paddingBottom: 12, fontFamily: F.label, fontWeight: 800, fontSize: 46, color: cols[i], textAlign: 'center', whiteSpace: 'nowrap'}}>{n}</div>
						{i ? <div style={{position: 'absolute', left: X[i] - 17, top: 260, width: 4, height: 690 * k, background: C.rule}} /> : null}
					</React.Fragment>
				);
			})}
			{used.length && !parts.some((p) => p.col === 2) ? <div style={{position: 'absolute', left: X[2] + 14, top: 362, width: 456, height: 168, boxSizing: 'border-box', border: `6px dashed ${C.green}`, borderRadius: 12, opacity: 0.75 * tw(f, heads[2] + 10, heads[2] + 40, 0, 1, ez.arrive), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontStyle: 'italic', fontWeight: 600, fontSize: 54, color: C.green}}>who’ll be first?</div> : null}
			{parts.map((p, i) => {
				const slot = used[p.col]++;
				const k = tw(f, p.at, p.at + 16, 0, 1, ez.arrive);
				const fl = p.flash !== undefined && f > p.flash ? 0.5 + 0.5 * Math.sin((f - p.flash) / 11) : 0;
				return f < p.at ? null : (
					<div key={i} style={{position: 'absolute', left: X[p.col] + 10, top: 360 + slot * 200 - (1 - k) * 70, width: 470, height: 176, opacity: k, background: '#ebe4cd', borderLeft: `14px solid ${p.color ?? cols[p.col]}`, boxShadow: `0 10px 22px rgba(10,30,40,0.4)${fl ? `, 0 0 0 ${8 * fl}px ${C.red}` : ''}`, transform: `rotate(${[-1.2, 0.9, 1.1][i % 3]}deg)`}}>
						<div style={{position: 'absolute', left: 24, top: 22, fontFamily: F.label, fontWeight: 800, fontSize: p.name.length > 12 ? 48 : 56, color: C.pencil, whiteSpace: 'nowrap'}}>{p.name}</div>
						<div style={{position: 'absolute', left: 26, top: 102, fontFamily: F.label, fontWeight: 700, fontSize: 37, color: C.pencilDim, whiteSpace: 'nowrap'}}>{p.sub}</div>
					</div>
				);
			})}
		</Sea>
	);
};

/** spoken words on a clip, big */
export const Words: React.FC<{at: number; text: string; sub?: string; size?: number; y?: number; quote?: boolean; color?: string}> = ({at, text, sub, size = 96, y = 700, quote, color = C.ink}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 20, 0, 1, ez.arrive);
	return (
		<>
			<AbsoluteFill style={{opacity: k, background: 'linear-gradient(0deg, rgba(2,16,22,0.88) 0%, rgba(2,16,22,0.5) 28%, transparent 48%)'}} />
			<div style={{position: 'absolute', left: 190, top: y, width: 1540, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, fontFamily: F.serif, fontWeight: 600, fontStyle: quote ? 'italic' : 'normal', fontSize: size, lineHeight: 1.05, color, textShadow: '0 3px 22px rgba(0,0,0,0.9)'}}>
				{text}
				{sub ? <div style={{fontFamily: F.label, fontStyle: 'normal', fontWeight: 700, fontSize: 42, color: C.sun, letterSpacing: 2, marginTop: 12}}>{sub}</div> : null}
			</div>
		</>
	);
};

export const SubscribePill: React.FC<{at: number; press: number}> = ({at, press}) => {
	const p = useSpring(at);
	const pr = useSpring(press, 260, 16);
	return (
		<div style={{position: 'absolute', left: 190, bottom: 232, transform: `translateY(${(1 - p) * 32}px)`, opacity: p, display: 'flex', alignItems: 'center', gap: 16, padding: '10px 14px 10px 12px', borderRadius: 999, background: 'rgba(3,20,28,0.92)', border: '2px solid rgba(238,243,248,0.16)'}}>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 52, height: 52, borderRadius: 999}} />
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 30, color: C.ink, letterSpacing: 0.8, whiteSpace: 'nowrap'}}>BE PRACTICAL WITH KISHORE</div>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, padding: '10px 22px', borderRadius: 999, color: pr > 0.5 ? C.ink : '#0d1117', background: pr > 0.5 ? '#ff3b3b' : C.ink}}>SUBSCRIBE</div>
		</div>
	);
};

/** sign-off, then the end card: the Tejas radar film on the left (the YouTube video element sits over it) */
export const EndCard: React.FC<{dur: number; cardAt: number; sayAt: number}> = ({dur, cardAt, sayAt}) => {
	const f = useCurrentFrame();
	const k = tw(f, 4, 34, 0, 1, ez.arrive);
	const c = tw(f, cardAt, cardAt + 40, 0, 1, ez.sweep);
	return (
		<Sea dur={dur} z={[1.0, 1.05]}>
			<div style={{position: 'absolute', left: 0, top: 250, width: 1920, textAlign: 'center', opacity: k * (1 - c)}}>
				<Img src={staticFile('brand/logo_square.png')} style={{width: 190, height: 190, borderRadius: 999}} />
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 118, color: C.ink, letterSpacing: 2, marginTop: 24}}>Be Practical with Kishore</div>
				<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 54, color: C.oursLit, letterSpacing: 10, marginTop: 12, opacity: tw(f, sayAt, sayAt + 16, 0, 1)}}>STAY PRACTICAL</div>
			</div>
			<div style={{position: 'absolute', left: 150, top: 200, width: 1010, height: 600, background: '#ebe4cd', padding: 16, boxSizing: 'border-box', transform: `rotate(-1deg) translateY(${(1 - c) * 60}px)`, opacity: c, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
				<div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}><Clip name="kv_radar" dur={dur} grade="none" from={[1, 0, 0]} to={[1.05, 0, 0]} /></div>
			</div>
			<div style={{position: 'absolute', left: 1235, top: 250, width: 580, opacity: c}}>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: C.oursLit}}>ALSO ON THE LIST</div>
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 84, lineHeight: 1.05, color: C.ink, marginTop: 22}}>The Tejas radar that was made, and left waiting</div>
			</div>
		</Sea>
	);
};
