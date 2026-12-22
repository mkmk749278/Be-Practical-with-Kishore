import React from 'react';
import {AbsoluteFill, Img, random, staticFile, useCurrentFrame} from 'remotion';
import {Clip, ez, tw, useSpring} from './kit';
import {C, F} from '../theme';

// Our made shots (treatment.md: the desk). Every value is a function of the local frame; times passed in are local.

/** the teak desk under one lamp, with a sheet of paper on it. `tilt` in degrees; the camera pushes slowly. */
export const Desk: React.FC<{dur: number; children?: React.ReactNode; tilt?: number; z?: [number, number]; ox?: string; bare?: boolean}> = ({dur, children, tilt = -0.8, z = [1, 1.055], ox = '50% 50%', bare}) => {
	const f = useCurrentFrame();
	const lines = Array.from({length: 46}, (_, i) => ({y: i * 25 + random(`w${i}`) * 14, o: 0.05 + random(`o${i}`) * 0.13, b: (random(`b${i}`) - 0.5) * 26}));
	return (
		<AbsoluteFill style={{background: C.desk, overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${tw(f, 0, dur, z[0], z[1], ez.lin)})`, transformOrigin: ox}}>
				<svg width={1920} height={1080} style={{position: 'absolute'}}>
					{lines.map((l, i) => <path key={i} d={`M0 ${l.y} C 500 ${l.y + l.b}, 1300 ${l.y - l.b}, 1920 ${l.y + l.b * 0.4}`} stroke="#0f0703" strokeOpacity={l.o * 2} strokeWidth={2 + l.o * 12} fill="none" />)}
				</svg>
				{bare ? children : (
					<div style={{position: 'absolute', left: 130, top: 70, width: 1660, height: 940, transform: `rotate(${tilt}deg)`}}>
						<div style={{position: 'absolute', inset: 0, background: '#c9b58d', transform: 'rotate(1.5deg) translate(14px, 12px)', boxShadow: '0 30px 70px rgba(0,0,0,0.6)'}} />
						<div style={{position: 'absolute', inset: 0, background: C.paper, boxShadow: '0 12px 34px rgba(0,0,0,0.45)', backgroundImage: `repeating-linear-gradient(transparent 0 58px, ${C.rule} 58px 60px)`}} />
						<div style={{position: 'absolute', left: -130, top: -70, width: 1920, height: 1080}}>{children}</div>
					</div>
				)}
				<AbsoluteFill style={{background: 'radial-gradient(ellipse 1250px 860px at 46% 40%, rgba(255,214,150,0.16) 0%, rgba(30,14,4,0) 52%, rgba(12,6,2,0.42) 100%)', pointerEvents: 'none'}} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** typed or handwritten line on the paper */
export const Ink: React.FC<{at: number; x: number; y: number; text: React.ReactNode; size?: number; color?: string; hand?: boolean; w?: number; align?: 'left' | 'center' | 'right'}> = ({at, x, y, text, size = 60, color = C.pencil, hand, w, align = 'left'}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 20, 0, 1, ez.arrive);
	const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0%';
	return <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translate(${tx}, ${(1 - k) * 14}px)`, opacity: k, textAlign: align, fontFamily: hand ? F.serif : F.label, fontStyle: hand ? 'italic' : 'normal', fontWeight: hand ? 600 : 800, fontSize: size, lineHeight: 1.08, color, whiteSpace: w ? 'normal' : 'nowrap'}}>{text}</div>;
};

/** a pen stroke drawn on between frames a and b */
export const Stroke: React.FC<{d: string; a: number; b: number; color?: string; w?: number; dash?: string}> = ({d, a, b, color = C.red, w = 9}) => {
	const f = useCurrentFrame();
	const k = tw(f, a, b, 0, 1, ez.sweep);
	return k <= 0 ? null : (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
			<path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - k} />
		</svg>
	);
};

export const Stamp: React.FC<{at: number; text: string; x: number; y: number; size?: number; rot?: number; color?: string}> = ({at, text, x, y, size = 84, rot = -7, color = C.red}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 9, 0, 1, ez.arrive);
	return f < at ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${1.5 - 0.5 * k})`, opacity: k * 0.92, border: `9px solid ${color}`, borderRadius: 14, padding: '8px 34px', fontFamily: F.label, fontWeight: 800, fontSize: size, letterSpacing: 4, color, whiteSpace: 'nowrap', mixBlendMode: 'multiply'}}>{text}</div>;
};

/** a small Tejas from above (our drawing), nose up */
export const Jet: React.FC<{w: number; color: string; stroke?: string; op?: number; nose?: string}> = ({w, color, stroke, op = 1, nose}) => (
	<svg width={w} height={w * 1.25} viewBox="0 0 80 100" style={{opacity: op, display: 'block', overflow: 'visible'}}>
		<path d="M40 2 L44 26 L45 44 L76 74 L76 82 L46 76 L45 86 L54 94 L54 98 L40 95 L26 98 L26 94 L35 86 L34 76 L4 82 L4 74 L35 44 L36 26 Z" fill={color} stroke={stroke ?? 'none'} strokeWidth={stroke ? 3 : 0} strokeLinejoin="round" />
		{nose ? <path d="M40 0 L45 28 L35 28 Z" fill={nose} /> : null}
	</svg>
);

/** 83 jets on the file: the first 40 planned with the Israeli radar, the other 43 with ours; at `allAt` the 43 turn */
export const Order: React.FC<{dur: number; half1: number; half2: number; q?: number; allAt?: number; head: string}> = ({dur, half1, half2, q = 1e9, allAt = 1e9, head}) => {
	const f = useCurrentFrame();
	return (
		<Desk dur={dur}>
			<Ink at={0} x={220} y={128} text={head} size={64} />
			{Array.from({length: 83}, (_, i) => {
				const mine = i >= 40;
				const col = mine ? (i - 40) % 10 + 11 : i % 10;
				const row = Math.floor((mine ? i - 40 : i) / 10);
				const t = mine ? half2 + (i - 40) * 0.7 : half1 + i * 0.7;
				const k = tw(f, t, t + 14, 0, 1, ez.arrive);
				const turn = mine ? tw(f, allAt + (i - 40) * 0.9, allAt + (i - 40) * 0.9 + 10, 0, 1, ez.arrive) : 1;
				const glow = mine && f > q ? 0.82 + 0.18 * Math.sin((f - q) / 9) : 1;
				return (
					<div key={i} style={{position: 'absolute', left: 215 + col * 71, top: 268 + row * 104}}>
						<div style={{opacity: (1 - k * 0.8) * tw(f, 6 + i * 1.1, 16 + i * 1.1, 0, 0.8, ez.arrive), transform: `translateY(${tw(f, 6 + i * 1.1, 20 + i * 1.1, 26, 0, ez.arrive)}px)`}}><Jet w={62} color="#4a4638" /></div>
						<div style={{position: 'absolute', inset: 0, opacity: k * glow}}><Jet w={62} color={mine ? C.ours : C.theirs} /></div>
						{mine && turn > 0 ? <div style={{position: 'absolute', inset: 0, opacity: turn}}><Jet w={62} color={C.theirs} /></div> : null}
					</div>
				);
			})}
			<Ink at={half1 + 6} x={215} y={836} text="40 · ISRAELI RADAR" size={58} color={C.theirs} />
			{allAt < 1e8 ? null : <Ink at={half2 + 6} x={996} y={836} text="43 · MEANT FOR OURS" size={58} color={C.ours} />}
			{allAt < 1e8 ? <Ink at={allAt + 30} x={996} y={836} text="43 MORE · ISRAELI RADAR" size={58} color={C.theirs} /> : null}
		</Desk>
	);
};

const Pen: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 34}) => (
	<svg width={620} height={90} style={{position: 'absolute', left: x, top: y - 45, transform: `rotate(${-r}deg)`, transformOrigin: '0px 45px', filter: 'drop-shadow(18px 26px 14px rgba(0,0,0,0.45))', overflow: 'visible'}}>
		<path d="M0 45 L62 26 L62 64 Z" fill="#d8b25a" /><path d="M0 45 L40 44" stroke="#4a3510" strokeWidth={2} />
		<rect x={62} y={20} width={46} height={50} fill="#111" /><rect x={104} y={14} width={390} height={62} rx={12} fill="#161a22" />
		<rect x={104} y={20} width={390} height={12} rx={6} fill="rgba(255,255,255,0.22)" /><rect x={300} y={12} width={14} height={66} fill="#d8b25a" /><rect x={330} y={4} width={170} height={10} rx={5} fill="#d8b25a" />
	</svg>
);

// an invented scribble, nobody's signature
const SIG = 'M0 60 C 20 -40, 60 -50, 50 30 S 20 110, 70 50 S 120 0, 128 50 S 150 80, 170 40 S 200 20, 206 56 S 240 70, 262 36 S 320 20, 420 44';

/** the two lines on the file: ISRAELI RADAR and OUR RADAR. The pen hovers between them; at `signAt` it signs the
 *  first (`which` 0) or stays (which -1). */
export const TwoLines: React.FC<{dur: number; signAt?: number; which?: 0 | -1; a?: number; b?: number; foot?: string; footAt?: number; hover?: boolean}> = ({dur, signAt = 1e9, which = -1, a = 0, b = 0, foot, footAt = 0, hover = true}) => {
	const f = useCurrentFrame();
	const sign = which === 0 ? tw(f, signAt, signAt + 62, 0, 1, ez.sweep) : 0;
	const hx = 1010 + 70 * Math.sin(f / 46);
	const hy = 520 + 170 * Math.sin(f / 62);
	const go = which === 0 ? tw(f, signAt - 26, signAt, 0, 1, ez.sweep) : 0;
	const lift = which === 0 ? tw(f, signAt + 64, signAt + 100, 0, 1, ez.leave) : 0;
	const px = hx * (1 - go) + (900 + 420 * sign) * go + lift * 520;
	const py = hy * (1 - go) + (392 + 26 * Math.sin(sign * 26)) * go - lift * 360;
	const row = (y: number, text: string, col: string, at: number) => (
		<>
			<Ink at={at} x={230} y={y - 84} text={text} size={80} color={col} />
			<div style={{position: 'absolute', left: 860, top: y + 8, width: 780 * tw(f, at, at + 26, 0, 1, ez.arrive), height: 5, background: C.pencil}} />
		</>
	);
	return (
		<Desk dur={dur} tilt={0.7} z={[1.02, 1.09]} ox="60% 48%">
			{row(410, 'ISRAELI RADAR', C.theirs, a)}
			{row(720, 'OUR RADAR', C.ours, b)}
			{which === 0 ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={SIG} transform="translate(900 350)" pathLength={1} fill="none" stroke={C.pen} strokeWidth={8} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - sign} /></svg> : null}
			{foot ? <Ink at={footAt} x={960} y={840} align="center" text={foot} size={66} hand /> : null}
			{hover ? <Pen x={px} y={py} /> : null}
		</Desk>
	);
};

/** what each side asked: a note pinned on the desk, its lines arriving on their words */
export const Note: React.FC<{dur: number; who: string; color: string; lines: {at: number; text: string; strike?: number}[]; foot?: string; photo: string; photoAt?: number}> = ({dur, who, color, lines, foot, photo, photoAt = 0}) => (
	<Desk dur={dur} tilt={color === C.ours ? -1.4 : 1.2}>
		<div style={{position: 'absolute', left: 130, top: 70, width: 26, height: 940, background: color}} />
		<Ink at={0} x={230} y={140} text={who} size={56} color={color} />
		{lines.map((l, i) => <Ink key={i} at={l.at} x={230} y={310 + i * 160} text={l.text} size={76} />)}
		<div style={{position: 'absolute', left: 1180, top: 330, width: 560, height: 420, background: '#fffaf0', padding: 16, boxSizing: 'border-box', transform: 'rotate(2.4deg)', boxShadow: '0 22px 44px rgba(40,20,5,0.45)'}}>
			<div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}><Clip name={photo} dur={dur} startAt={photoAt} /></div>
			<div style={{position: 'absolute', left: 240, top: -34, width: 46, height: 96, border: '7px solid #8b8f95', borderRadius: 24}} />
		</div>
		{foot ? <Ink at={10} x={230} y={900} text={foot} size={36} color={C.pencilDim} /> : null}
	</Desk>
);

/** three years of dates, each crossed out */
export const Slips: React.FC<{dur: number; xs: number[]}> = ({dur, xs}) => {
	const f = useCurrentFrame();
	return (
		<Desk dur={dur} bare z={[1.02, 1.1]}>
			{xs.map((at, i) => {
				const k = tw(f, i * 7, i * 7 + 24, 0, 1, ez.arrive);
				const x = 170 + i * 550;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: 240 + (1 - k) * 60, width: 480, height: 600, opacity: k, background: C.paper, transform: `rotate(${[-3, 1.5, -1.2][i]}deg)`, boxShadow: '0 26px 50px rgba(0,0,0,0.55)'}}>
						<div style={{height: 120, background: C.red, color: C.ink, fontFamily: F.label, fontWeight: 800, fontSize: 58, letterSpacing: 6, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>YEAR {i + 1}</div>
						<div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontFamily: F.serif, fontWeight: 600, fontSize: 84, lineHeight: 1.1, color: C.pencil}}>Ready<br />this year</div>
						<svg width={480} height={600} style={{position: 'absolute', left: 0, top: 0}}>
							<path d="M70 480 L410 180" pathLength={1} stroke={C.red} strokeWidth={18} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - tw(f, at, at + 12, 0, 1)} opacity={f < at ? 0 : 1} />
							<path d="M80 190 L400 470" pathLength={1} stroke={C.red} strokeWidth={18} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - tw(f, at + 10, at + 22, 0, 1)} opacity={f < at + 10 ? 0 : 1} />
						</svg>
					</div>
				);
			})}
		</Desk>
	);
};

/** 42 squadrons sanctioned, 29 there (claims T22) */
export const Squadrons: React.FC<{dur: number; gapAt: number}> = ({dur, gapAt}) => {
	const f = useCurrentFrame();
	return (
		<Desk dur={dur}>
			<Ink at={0} x={220} y={128} text="FIGHTER SQUADRONS, INDIAN AIR FORCE" size={56} />
			{Array.from({length: 42}, (_, i) => {
				const gone = i >= 29;
				const g = gone ? tw(f, gapAt + (i - 29) * 3, gapAt + (i - 29) * 3 + 12, 0, 1) : 0;
				return (
					<div key={i} style={{position: 'absolute', left: 225 + (i % 14) * 104, top: 258 + Math.floor(i / 14) * 150}}>
						<div style={{opacity: 1 - g}}><Jet w={86} color={C.pencil} /></div>
						{gone ? <div style={{position: 'absolute', inset: 0, opacity: g}}><Jet w={86} color="rgba(184,38,27,0.08)" stroke={C.red} /></div> : null}
					</div>
				);
			})}
			<Ink at={4} x={225} y={760} text="42 SANCTIONED" size={84} />
			<Ink at={gapAt} x={1010} y={760} text="13 MISSING" size={104} color={C.red} />
		</Desk>
	);
};

/** the shield: missiles bend away from the jet only when the shield is there; here it is dashed, not ready */
export const Shield: React.FC<{dur: number; at: number; stampAt: number}> = ({dur, at, stampAt}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 30, 0, 1, ez.arrive);
	const m = ((f + 80) % 110) / 110;
	return (
		<Desk dur={dur}>
			<div style={{position: 'absolute', left: 860, top: 380}}><Jet w={220} color={C.pencil} nose={C.ours} /></div>
			<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
				<circle cx={970} cy={520} r={300} fill="none" stroke={C.ours} strokeWidth={12} strokeDasharray="34 26" opacity={k} transform={`rotate(${f * 0.25} 970 520)`} />
				{f > 0 ? [[260, 250], [1680, 280], [300, 860]].map(([x, y], i) => {
					const d = 1 - 0.52 * ez.lin(m);
					const X = 970 + (x - 970) * d;
					const Y = 520 + (y - 520) * d;
					const a = (Math.atan2(520 - y, 970 - x) * 180) / Math.PI;
					return <g key={i} transform={`translate(${X} ${Y}) rotate(${a})`} opacity={Math.min(1, m * 5) * Math.min(1, (1 - m) * 5)}><path d="M44 0 L20 -11 L-46 -11 L-46 11 L20 11 Z" fill={C.red} /><path d="M-46 0 L-190 0" stroke={C.red} strokeOpacity={0.35} strokeWidth={7} /></g>;
				}) : null}
			</svg>
			<Ink at={at} x={225} y={140} text="ITS SHIELD" size={84} color={C.ours} />
			<Stamp at={stampAt} text="NOT READY" x={1430} y={800} size={96} />
		</Desk>
	);
};

/** a station board: the early train is the late one */
export const TrainBoard: React.FC<{dur: number; lateAt: number}> = ({dur, lateAt}) => {
	const f = useCurrentFrame();
	const late = f >= lateAt;
	const flip = tw(f, lateAt, lateAt + 14, 90, 0, ez.arrive);
	const cell = (t: string, w: number, col: string, r = 0) => <div style={{width: w, transform: `rotateX(${r}deg)`, color: col}}>{t}</div>;
	const rows: [string, string, string][] = [['05:10', 'EARLY TRAIN', 'ON TIME'], ['07:40', 'MORNING EXPRESS', 'ON TIME'], ['09:15', 'PASSENGER', 'ON TIME']];
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg, #0c1118 0%, #1a1712 70%, #0d0a07 100%)'}}>
			<AbsoluteFill style={{transform: `scale(${tw(f, 0, dur, 1, 1.09, ez.lin)})`, transformOrigin: '50% 40%'}}>
				{[430, 1490].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 0, width: 16, height: 190, background: '#33302a'}} />)}
				<div style={{position: 'absolute', left: 170, top: 190, width: 1580, height: 660, background: '#0a0a0a', border: '14px solid #3a3730', borderRadius: 14, boxShadow: '0 40px 120px rgba(255,150,40,0.12)', fontFamily: F.mono, fontWeight: 700}}>
					<div style={{display: 'flex', padding: '26px 50px', background: '#17324d', color: C.ink, fontSize: 44, letterSpacing: 4}}><div style={{width: 260}}>TIME</div><div style={{width: 760}}>TRAIN</div><div style={{width: 330}}>STATUS</div><div style={{color: '#ffb347'}}>{`05:${String(Math.min(13, 7 + Math.floor(f / Math.max(1, lateAt / 5)))).padStart(2, '0')}`}</div></div>
					{rows.map((r, i) => (
						<div key={i} style={{display: 'flex', padding: '34px 50px', fontSize: 68, background: i === 0 ? 'rgba(255,169,61,0.13)' : undefined}}>
							{cell(r[0], 260, '#ffb347')}{cell(r[1], 760, '#ffb347')}{i === 0 && late ? cell('LATE', 360, '#ff5a43', flip) : cell(r[2], 360, '#7fd08f')}
						</div>
					))}
				</div>
				<div style={{position: 'absolute', left: 0, top: 960, width: 1920, height: 10, background: 'rgba(255,190,110,0.35)'}} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** how a still plate steers: each radio speaks a moment after its neighbour, and the combined wave tilts. Side view. */
export const Phase: React.FC<{dur: number; tiltAt: number; missAt?: number}> = ({dur, tiltAt, missAt = 1e9}) => {
	const f = useCurrentFrame();
	const N = 13;
	const amp = tw(f, tiltAt, tiltAt + 60, 0, 1, ez.cam);
	const off = missAt < 1e8 ? tw(f, missAt, missAt + 40, 0, 1, ez.cam) : 0;
	const ang = missAt < 1e8 ? -0.3 : 0.5 * Math.sin((f - tiltAt) / 50) * amp;
	const cx = 960;
	const y0 = 850;
	const speed = 3.2;
	const L = 150;
	const xs = Array.from({length: N}, (_, i) => cx + (i - (N - 1) / 2) * 66);
	const tgt: [number, number] = [cx + Math.sin(0.3) * 640, y0 - Math.cos(0.3) * 640];
	return (
		<AbsoluteFill style={{background: 'radial-gradient(ellipse 1300px 900px at 50% 78%, #2a1c12 0%, #120c08 70%)', overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `scale(${tw(f, 0, dur, 1, 1.06, ez.lin)})`, transformOrigin: '50% 70%'}}>
				<svg width={1920} height={1080}>
					<defs><linearGradient id="bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={C.theirsLit} stopOpacity={0.5} /><stop offset="1" stopColor={C.theirsLit} stopOpacity={0} /></linearGradient></defs>
					{(() => {
						const d = -ang + off * -0.42;
						const [ux, uy] = [Math.sin(d), -Math.cos(d)];
						const far = 1000;
						const e = xs[0] - 22, g = xs[N - 1] + 22;
						const spread = 0.94;
						const P = (x: number, t: number): [number, number] => [cx + (x - cx) * spread + ux * t, y0 + uy * t];
						const [a0, b0, b1, a1] = [P(e, 0), P(e, far), P(g, far), P(g, 0)];
						return (
							<>
								<path d={`M${a0} L${b0} L${b1} L${a1} Z`} fill="url(#bm)" />
								{Array.from({length: 8}, (_, n) => {
									const t = ((f * speed) % L) + n * L;
									// a front stands square to the way the beam points
									const w = (g - e) * spread * Math.cos(d) * 0.5;
									const [mx, my] = [cx + ux * t, y0 + uy * t];
									return <path key={n} d={`M${mx + uy * w} ${my - ux * w} L${mx - uy * w} ${my + ux * w}`} stroke={C.theirsLit} strokeWidth={8} strokeLinecap="round" opacity={0.75 * Math.min(1, t / 160) * Math.max(0, 1 - t / 1000)} />;
								})}
							</>
						);
					})()}
					{xs.map((x, i) => {
						// the radio's delay in pixels of travel; its rings leave later than its neighbour's
						const delay = Math.sin(ang) * (x - cx);
						const t = f * speed + delay;
						return [0, 1, 2, 3].map((n) => {
							const r = (((t % L) + L) % L) + n * L;
							return <path key={`${i}-${n}`} d={`M${x - r} ${y0} A${r} ${r} 0 0 1 ${x + r} ${y0}`} fill="none" stroke={C.theirsLit} strokeWidth={2.4} opacity={0.3 * Math.max(0, 1 - r / (L * 4))} />;
						});
					})}
					<rect x={xs[0] - 60} y={y0 + 18} width={xs[N - 1] - xs[0] + 120} height={44} rx={8} fill="#8b8f95" />
					{xs.map((x, i) => {
						const t = ((((f * speed + Math.sin(ang) * (x - cx)) % L) + L) % L) / L;
						return <rect key={i} x={x - 22} y={y0 - 22} width={44} height={40} rx={6} fill={C.theirsLit} opacity={0.35 + 0.65 * Math.exp(-t * 5)} />;
					})}
					{missAt < 1e8 ? <g opacity={tw(f, missAt - 30, missAt - 10, 0, 1)}><g transform={`translate(${tgt[0]} ${tgt[1]}) scale(1.3)`}><path d="M-60 0 L-14 -8 L20 -34 L28 -30 L12 -4 L60 0 L12 6 L28 32 L20 36 L-14 9 Z" fill={C.red} /></g>
						{(() => {const k = tw(f, missAt, missAt + 90, 0, 1, ez.sweep); const d = -ang + off * -0.42; const mx = cx + Math.sin(d) * 760 * k; const my = y0 - 40 - Math.cos(d) * 760 * k; return <><path d={`M${cx} ${y0 - 40} L${mx} ${my}`} fill="none" stroke={C.oursLit} strokeWidth={7} strokeDasharray="16 14" /><circle cx={mx} cy={my} r={16} fill={C.oursLit} opacity={k > 0.02 ? 1 : 0} /></>;})()}</g> : null}
				</svg>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** fly, test, fault, software, and round again */
export const Loop: React.FC<{dur: number; ats: [number, number, number, number]; bg: string}> = ({dur, ats, bg}) => {
	const f = useCurrentFrame();
	const names = ['FLY', 'TEST', 'FIND A FAULT', 'NEW SOFTWARE'];
	const pos = [[960, 190], [1500, 540], [960, 880], [420, 540]];
	const turn = f < ats[3] ? [0, 1, 2, 3].reduce((s, i) => s + (i > 0 ? tw(f, ats[i] - 16, ats[i] + 6, 0, 1, ez.sweep) : 0), 0) : 3 + (f - ats[3]) / 46;
	const a = (turn * Math.PI) / 2 - Math.PI / 2;
	return (
		<AbsoluteFill>
			<Clip name={bg} dur={dur} grade="none" />
			<AbsoluteFill style={{background: 'rgba(14,8,4,0.66)'}} />
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<ellipse cx={960} cy={540} rx={470} ry={300} fill="none" stroke={C.dim} strokeOpacity={0.35} strokeWidth={8} strokeDasharray="20 18" strokeDashoffset={-f * 1.2} />
				<circle cx={960 + 470 * Math.cos(a)} cy={540 + 300 * Math.sin(a)} r={24} fill={C.oursLit} />
			</svg>
			{names.map((n, i) => {
				const on = f >= ats[i] ? 1 : 0;
				const now = Math.round(turn) % 4 === i;
				return <div key={n} style={{position: 'absolute', left: pos[i][0], top: pos[i][1], transform: `translate(-50%, -50%) scale(${now && on ? 1.06 : 1})`, opacity: on ? 1 : 0.25, fontFamily: F.label, fontWeight: 800, fontSize: 66, color: now && on ? '#1a0f07' : C.ink, background: now && on ? C.oursLit : 'rgba(20,12,7,0.9)', padding: '14px 34px', borderRadius: 10, whiteSpace: 'nowrap'}}>{n}</div>;
			})}
		</AbsoluteFill>
	);
};

export type Part = {name: string; sub: string; col: 0 | 1 | 2; at: number; from?: 0 | 1 | 2; moveAt?: number; crossAt?: number; color?: string};
/** THE BET: the list. A ledger page with three columns; each part's slip lands in its column. A slip with `from`
 *  starts there, is crossed out at `crossAt` and moves at `moveAt`. `call`: the last column calls for the slip. */
export const Ledger: React.FC<{dur: number; heads: [number, number, number]; parts: Part[]; call?: number; titleAt?: number; z?: [number, number]; ox?: string; photos?: {at: number; out: number; items: {clip: string; startAt?: number; from?: [number, number, number]}[]}}> = ({dur, heads, parts, call = 1e9, titleAt = 0, z, ox, photos}) => {
	const f = useCurrentFrame();
	const X = [205, 725, 1245];
	const names = ['CAN’T MAKE YET', 'MADE, BUT WAITING', 'WORKING'];
	const cols = [C.red, C.ours, C.green];
	const used = [0, 0, 0];
	return (
		<Desk dur={dur} tilt={-0.5} z={z} ox={ox}>
			<Ink at={titleAt} x={960} y={112} align="center" text="India’s missing parts" size={92} hand />
			{names.map((n, i) => {
				const k = tw(f, heads[i], heads[i] + 20, 0, 1, ez.arrive);
				const pulse = i === 2 && f > call ? 0.5 + 0.5 * Math.sin((f - call) / 14) : 0;
				return (
					<React.Fragment key={n}>
						<div style={{position: 'absolute', left: X[i], top: 256, width: 490, opacity: k, borderBottom: `8px solid ${cols[i]}`, paddingBottom: 12, fontFamily: F.label, fontWeight: 800, fontSize: 46, color: cols[i], textAlign: 'center', whiteSpace: 'nowrap'}}>{n}</div>
						{i ? <div style={{position: 'absolute', left: X[i] - 17, top: 260, width: 4, height: 690 * k, background: C.rule}} /> : null}
						{i === 2 && f > call ? <div style={{position: 'absolute', left: X[2] + 10, top: 360, width: 470, height: 170, border: `6px dashed ${C.green}`, borderRadius: 10, opacity: 0.35 + pulse * 0.6}} /> : null}
					</React.Fragment>
				);
			})}
			{photos?.items.map((p, i) => {
				const t = photos.at + i * 26;
				const k = tw(f, t, t + 22, 0, 1, ez.arrive);
				// after "three columns" they slide into one loose pile across the lines: parts not yet sorted
				const m = tw(f, photos.out + i * 5, photos.out + i * 5 + 34, 0, 1, ez.sweep);
				const x = X[i] + 5 + ([590, 725, 860][i] - X[i] - 5) * m;
				const y = 330 + (1 - k) * 60 + (430 - 330 + [18, -8, 12][i]) * m;
				return f < t ? null : (
					<div key={p.clip} style={{position: 'absolute', left: x, top: y, width: 480, height: 400, opacity: k, background: '#fffaf0', padding: 14, boxSizing: 'border-box', transform: `rotate(${[-2.2, 1.2, -1.4][i] + [-5, 1, 6][i] * m}deg)`, boxShadow: '0 20px 40px rgba(40,20,5,0.45)'}}>
						<div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}><Clip name={p.clip} dur={dur} grade="none" startAt={p.startAt} from={p.from ?? [1, 0, 0]} to={p.from ?? [1.06, 0, 0]} /></div>
					</div>
				);
			})}
			{parts.map((p, i) => {
				const slot = used[p.col]++;
				const k = tw(f, p.at, p.at + 16, 0, 1, ez.arrive);
				const m = p.moveAt === undefined ? 1 : tw(f, p.moveAt, p.moveAt + 34, 0, 1, ez.sweep);
				const sx = p.from === undefined ? X[p.col] : X[p.from];
				const sy = p.from === undefined ? 0 : 1;
				const x = sx + (X[p.col] - sx) * m + 10;
				const y = 360 + (sy + (slot - sy) * m) * 196 - Math.sin(m * Math.PI) * (p.from === undefined ? 0 : 60);
				const cross = p.crossAt === undefined ? 0 : tw(f, p.crossAt, p.crossAt + 14, 0, 1);
				return f < p.at ? null : (
					<React.Fragment key={i}>
						{p.from !== undefined && m > 0 ? <div style={{position: 'absolute', left: X[p.from] + 10, top: 360 + 196, width: 470, height: 170, opacity: 0.35}}><div style={{position: 'absolute', left: 30, top: 34, fontFamily: F.label, fontWeight: 800, fontSize: 58, color: C.pencilDim, textDecoration: 'line-through'}}>{p.name}</div></div> : null}
						<div style={{position: 'absolute', left: x, top: y - (1 - k) * 70, width: 470, height: 170, opacity: k, background: '#fffaf0', borderLeft: `14px solid ${p.color ?? C.pencil}`, boxShadow: `0 ${10 + 26 * Math.sin(m * Math.PI)}px ${22 + 30 * Math.sin(m * Math.PI)}px rgba(40,20,5,0.4)`, transform: `rotate(${[-1.2, 0.9, 1.1][i % 3]}deg)`}}>
							<div style={{position: 'absolute', left: 26, top: 20, fontFamily: F.label, fontWeight: 800, fontSize: 56, color: C.pencil, whiteSpace: 'nowrap'}}>{p.name}</div>
							<div style={{position: 'absolute', left: 28, top: 98, fontFamily: F.label, fontWeight: 700, fontSize: 37, color: C.pencilDim, whiteSpace: 'nowrap'}}>{p.sub}</div>
							{cross > 0 && m < 0.5 ? <svg width={470} height={170} style={{position: 'absolute', left: 0, top: 0}}><path d="M20 130 C 150 20, 250 150, 440 30" pathLength={1} fill="none" stroke={C.red} strokeWidth={13} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - cross} /></svg> : null}
						</div>
					</React.Fragment>
				);
			})}
		</Desk>
	);
};

/** spoken words on a clip, big, for a question put to the viewer or a quote */
export const Words: React.FC<{at: number; text: string; sub?: string; size?: number; y?: number; quote?: boolean}> = ({at, text, sub, size = 96, y = 760, quote}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + 20, 0, 1, ez.arrive);
	return (
		<>
			<AbsoluteFill style={{opacity: k, background: 'linear-gradient(0deg, rgba(14,8,4,0.86) 0%, rgba(14,8,4,0.5) 26%, transparent 46%)'}} />
			<div style={{position: 'absolute', left: 190, top: y, width: 1540, opacity: k, transform: `translateY(${(1 - k) * 18}px)`, fontFamily: F.serif, fontWeight: 600, fontStyle: quote ? 'italic' : 'normal', fontSize: size, lineHeight: 1.05, color: C.ink, textShadow: '0 3px 22px rgba(0,0,0,0.9)'}}>
				{text}
				{sub ? <div style={{fontFamily: F.label, fontStyle: 'normal', fontWeight: 700, fontSize: 40, color: C.sun, letterSpacing: 2, marginTop: 12}}>{sub}</div> : null}
			</div>
		</>
	);
};

export const SubscribePill: React.FC<{at: number; press: number}> = ({at, press}) => {
	const p = useSpring(at);
	const pr = useSpring(press, 260, 16);
	return (
		<div style={{position: 'absolute', left: 190, bottom: 130, transform: `translateY(${(1 - p) * 32}px)`, opacity: p, display: 'flex', alignItems: 'center', gap: 16, padding: '10px 14px 10px 12px', borderRadius: 999, background: 'rgba(20,12,7,0.92)', border: '2px solid rgba(238,243,248,0.16)'}}>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 52, height: 52, borderRadius: 999}} />
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 30, color: C.ink, letterSpacing: 0.8, whiteSpace: 'nowrap'}}>BE PRACTICAL WITH KISHORE</div>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, padding: '10px 22px', borderRadius: 999, color: pr > 0.5 ? C.ink : '#0d1117', background: pr > 0.5 ? '#ff3b3b' : C.ink}}>SUBSCRIBE</div>
		</div>
	);
};

/** sign-off, then the end card: the Kaveri film on the left (the YouTube video element sits over it) */
export const EndCard: React.FC<{dur: number; cardAt: number}> = ({dur, cardAt}) => {
	const f = useCurrentFrame();
	const k = tw(f, 4, 34, 0, 1, ez.arrive);
	const c = tw(f, cardAt, cardAt + 40, 0, 1, ez.sweep);
	return (
		<Desk dur={dur} bare z={[1.0, 1.05]}>
			<div style={{position: 'absolute', left: 0, top: 250, width: 1920, textAlign: 'center', opacity: k * (1 - c)}}>
				<Img src={staticFile('brand/logo_square.png')} style={{width: 190, height: 190, borderRadius: 999}} />
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 118, color: C.ink, letterSpacing: 2, marginTop: 24}}>Be Practical with Kishore</div>
				<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 54, color: C.oursLit, letterSpacing: 10, marginTop: 12, opacity: tw(f, 134, 150, 0, 1)}}>STAY PRACTICAL</div>
			</div>
			<div style={{position: 'absolute', left: 150, top: 200, width: 1010, height: 600, background: '#fffaf0', padding: 16, boxSizing: 'border-box', transform: `rotate(-1deg) translateY(${(1 - c) * 60}px)`, opacity: c, boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
				<div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden'}}><Clip name="kv_swap" dur={dur} grade="none" startAt={4} from={[1, 0, 0]} to={[1.05, 0, 0]} /></div>
			</div>
			<div style={{position: 'absolute', left: 1235, top: 250, width: 580, opacity: c}}>
				<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 40, letterSpacing: 5, color: C.oursLit}}>ALSO ON THE LIST</div>
				<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 84, lineHeight: 1.05, color: C.ink, marginTop: 22}}>Kaveri, our own engine, gets its turn in a Tejas</div>
			</div>
		</Desk>
	);
};
