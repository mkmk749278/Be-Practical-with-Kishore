import React from 'react';
import {AbsoluteFill, getInputProps, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {ez, tw, useSpring} from './kit';

// The repair bench (treatment.md): one teal mat under a warm lamp, seen from above. Every made object lies on the mat
// with a contact shadow; lifting it grows and softens the shadow. All values are functions of the frame.

/** the mat: teal rubber with a faint grid and a ruler edge, a warm lamp pool, a slow camera drift (never still) */
const MEASURE_FIT = Boolean((getInputProps() as {measure?: boolean}).measure);

export const Mat: React.FC<{children?: React.ReactNode; drift?: number; lamp?: [number, number]; zoom?: [number, number]; dur?: number; ox?: string}> = ({
	children,
	drift = 1,
	lamp = [620, 360],
	zoom = [1, 1.05],
	dur = 600,
	ox = '50% 50%',
}) => {
	const f = useCurrentFrame();
	const z = tw(f, 0, dur, zoom[0], zoom[1], ez.lin);
	// no sway (handoff 11 DEC: one-way camera moves only); `drift` is kept for old call sites and ignored
	void drift;
	const dx = 0;
	const dy = 0;
	if (MEASURE_FIT) {
		// fit measurement: a flat key colour, so everything not the mat is the subject
		return (
			<AbsoluteFill style={{background: '#00ff00', overflow: 'hidden'}}>
				<AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: ox}}>{children}</AbsoluteFill>
			</AbsoluteFill>
		);
	}
	return (
		<AbsoluteFill style={{background: C.matDark, overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) scale(${z})`, transformOrigin: ox}}>
				<svg width={1920} height={1080} style={{position: 'absolute'}}>
					<defs>
						<radialGradient id="matlamp" cx={lamp[0]} cy={lamp[1]} r={1300} gradientUnits="userSpaceOnUse">
							<stop offset="0" stopColor={C.matLamp} />
							<stop offset="0.45" stopColor={C.mat} />
							<stop offset="1" stopColor={C.matDark} />
						</radialGradient>
						<pattern id="matgrid" width={60} height={60} patternUnits="userSpaceOnUse">
							<path d="M60 0H0V60" fill="none" stroke={C.grid} strokeWidth={1.5} />
						</pattern>
						<filter id="matnoise">
							<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} />
							<feColorMatrix type="saturate" values="0" />
							<feComponentTransfer>
								<feFuncA type="linear" slope="0.08" />
							</feComponentTransfer>
						</filter>
					</defs>
					<rect x={-200} y={-200} width={2320} height={1480} fill="url(#matlamp)" />
					<rect x={-200} y={-200} width={2320} height={1480} fill="url(#matgrid)" />
					<rect x={-200} y={-200} width={2320} height={1480} filter="url(#matnoise)" />
					{/* ruler along the bottom edge of the mat */}
					{Array.from({length: 70}, (_, i) => (
						<line key={i} x1={i * 30} y1={1080} x2={i * 30} y2={1080 - (i % 10 === 0 ? 26 : i % 5 === 0 ? 18 : 10)} stroke="rgba(230,250,245,0.22)" strokeWidth={2} />
					))}
				</svg>
				{children}
			</AbsoluteFill>
			<AbsoluteFill style={{background: `radial-gradient(ellipse 900px 640px at ${lamp[0]}px ${lamp[1]}px, rgba(255,214,150,0.16), transparent 70%)`, pointerEvents: 'none', mixBlendMode: 'screen'}} />
		</AbsoluteFill>
	);
};

/** an object lying on the mat at (x, y), rotated, lifted by `lift` (0 on the mat, 1 held up): its shadow grows */
export const OnMat: React.FC<{x: number; y: number; w: number; h: number; rot?: number; lift?: number; scale?: number; children: React.ReactNode; op?: number}> = ({
	x,
	y,
	w,
	h,
	rot = 0,
	lift = 0,
	scale = 1,
	children,
	op = 1,
}) => {
	const s = scale * (1 + lift * 0.06);
	const sh = 8 + lift * 46;
	return (
		<div
			style={{
				position: 'absolute',
				left: x - w / 2,
				top: y - h / 2,
				width: w,
				height: h,
				opacity: op,
				transform: `rotate(${rot}deg) scale(${s})`,
				filter: `drop-shadow(${sh * 0.55}px ${sh * 0.8}px ${sh * 0.9}px rgba(0,10,10,${0.55 - lift * 0.15}))`,
			}}
		>
			{children}
		</div>
	);
};

// The phone's parts are our Blender Cycles renders, seen straight from above on transparency
// (scripts/blender/electronics_hero.py sprite_*; Gemini cut audit r01: the flat drawings read as a slide deck).
// The old drawings' box sizes are kept, so every shot that lays them on the mat is unchanged.
const sprite = (n: string) => staticFile(`assets/media/sprites/${n}.png`);
const SpriteImg: React.FC<{n: string; w: number; h: number; op?: number; glow?: string}> = ({n, w, h, op = 1, glow}) => (
	<Img
		src={sprite(n)}
		style={{position: 'absolute', left: 0, top: 0, width: w, height: h, objectFit: 'contain', opacity: op, filter: glow ? `drop-shadow(0 0 5px ${glow}) drop-shadow(0 0 2px ${glow})` : undefined}}
	/>
);

/** any rendered part by name, at a box size (S111: the capacitor kinds) */
export const Sprite: React.FC<{n: string; w: number; h: number; op?: number}> = ({n, w, h, op}) => (
	<div style={{position: 'relative', width: w, height: h}}>
		<SpriteImg n={n} w={w} h={h} op={op} />
	</div>
);

/** the phone's back cover, from above (generic: no brand); `sticker` fades in its Made in India label */
export const PhoneBack: React.FC<{w?: number; h?: number; sticker?: number}> = ({w = 380, h = 780, sticker = 0}) => (
	<div style={{position: 'relative', width: w, height: h}}>
		<SpriteImg n="back" w={w} h={h} />
		{sticker > 0 ? <SpriteImg n="back_sticker" w={w} h={h} op={sticker} /> : null}
	</div>
);

/** the aluminium mid-frame with the battery and board bays empty (what you hold) */
export const MidFrame: React.FC<{w?: number; h?: number; tone?: 'brass' | 'steel' | 'plain'}> = ({w = 380, h = 780, tone = 'plain'}) => (
	<div style={{position: 'relative', width: w, height: h}}>
		<SpriteImg n="case" w={w} h={h} glow={tone === 'brass' ? C.brass : tone === 'steel' ? C.steel : undefined} />
	</div>
);

/** the battery (a plain pouch) */
export const Battery: React.FC<{w?: number; h?: number}> = ({w = 296, h = 412}) => (
	<div style={{position: 'relative', width: w, height: h}}>
		<SpriteImg n="battery" w={w} h={h} />
	</div>
);

/** the stuffed board (motherboard): chips and hundreds of grain-sized capacitors.
 *  `parts` 0..1 lets the parts land (pick and place) or be stripped; `bare` shows only copper and holes;
 *  `glowCaps` lights the capacitors; `tone` rims the board (amber = half ours). */
export const Board: React.FC<{w?: number; h?: number; parts?: number; bare?: number; glowCaps?: number; seed?: string; tone?: 'amber' | 'steel' | 'none'}> = ({
	w = 300,
	h = 240,
	parts = 1,
	bare = 0,
	glowCaps = 0,
	tone = 'none',
}) => {
	const full = Math.min(1, Math.max(0, parts)) * (1 - bare);
	const rim = tone === 'amber' ? C.amber : tone === 'steel' ? C.steel : undefined;
	return (
		<div style={{position: 'relative', width: w, height: h, filter: rim ? `drop-shadow(0 0 4px ${rim}) drop-shadow(0 0 2px ${rim})` : undefined}}>
			<SpriteImg n="bare" w={w} h={h} />
			{full > 0 ? (
				<div style={{position: 'absolute', inset: 0, opacity: full, transform: `translateY(${(1 - full) * -10}px) scale(${1 + (1 - full) * 0.02})`}}>
					<SpriteImg n="board" w={w} h={h} />
					{glowCaps > 0 ? <SpriteImg n="board_glow" w={w} h={h} op={glowCaps} /> : null}
				</div>
			) : null}
		</div>
	);
};

/** a paper tag lying on the mat (a label that belongs to the bench, >= 44 px when spoken) */
export const Tag: React.FC<{at: number; x: number; y: number; text: string; sub?: string; size?: number; rot?: number; color?: string}> = ({at, x, y, text, sub, size = 48, rot = -2, color}) => {
	const f = useCurrentFrame();
	const s = useSpring(at, 160, 18);
	if (f < at - 2) return null;
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(-50%, ${(1 - s) * -24}px) rotate(${rot}deg) scale(${0.9 + 0.1 * s})`,
				opacity: Math.min(1, s * 1.5),
				background: C.paper,
				padding: `${size * 0.16}px ${size * 0.42}px`,
				boxShadow: '6px 10px 18px rgba(0,10,10,0.45)',
				borderLeft: `${Math.round(size * 0.14)}px solid ${color ?? C.brass}`,
				textAlign: 'center',
				whiteSpace: 'nowrap',
			}}
		>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: size, color: '#26292b', letterSpacing: 0.5, lineHeight: 1.1}}>{text}</div>
			{sub ? <div style={{fontFamily: F.label, fontWeight: 700, fontSize: Math.max(size * 0.8, 36), color: '#4a4f52', marginTop: 4}}>{sub}</div> : null}
		</div>
	);
};

export type Verdict = 'tick' | 'half' | 'coming' | 'not' | 'start' | '';
const VERDICT_TEXT: Record<Verdict, string> = {tick: 'OURS', half: 'HALF OURS', coming: 'COMING', not: 'NOT YET', start: 'JUST STARTING', '': ''};
const VERDICT_COL: Record<Verdict, string> = {tick: C.brass, half: C.amber, coming: '#b9c46a', not: C.steel, start: '#d9a0ff', '': C.dim};

/** the five-slot magnetic parts tray: each layer laid in its slot, each verdict pencilled under it as the voice
 *  gives it. `marks[i]` = [verdict, frame]; `held[i]` = frame the slot's part lands (-1: never; a negative frame: already there). */
export const Tray: React.FC<{x: number; y: number; scale?: number; labels?: string[]; marks: [Verdict, number][]; held: number[]; hilite?: number}> = ({
	x,
	y,
	scale = 1,
	labels = ['CASE', 'JOINED BOARD', 'BARE BOARD', 'CAPACITORS', 'MACHINES'],
	marks,
	held,
	hilite = -1,
}) => {
	const f = useCurrentFrame();
	const SW = 300;
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `scale(${scale})`, transformOrigin: '0 0', filter: 'drop-shadow(10px 16px 18px rgba(0,10,10,0.5))'}}>
			<svg width={SW * 5 + 40} height={330}>
				<rect x={0} y={0} width={SW * 5 + 40} height={330} rx={26} fill="#2a2f33" stroke="#4f585e" strokeWidth={3} />
				{labels.map((l, i) => {
					const on = held[i] !== -1 && f >= held[i];
					const k = held[i] !== -1 ? tw(f, held[i], held[i] + 24, 0, 1, ez.arrive) : 0;
					const [v, at] = marks[i] ?? ['', -1];
					const mk = v && at !== -1 ? tw(f, at, at + 26, 0, 1, ez.sweep) : 0;
					const hl = hilite === i ? tw(f, 6, 30, 0, 1, ez.arrive) : 0; // lights once and stays (no blinking)
					return (
						<g key={i} transform={`translate(${20 + i * SW} 20)`}>
							<rect x={6} y={0} width={SW - 12} height={200} rx={16} fill="#1b1f22" stroke={hl ? C.brass : '#3d4549'} strokeWidth={hl ? 4 : 2} />
							{on ? <SlotPart i={i} k={k} /> : null}
							<text x={SW / 2} y={244} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={30} fill={C.dim} letterSpacing={1}>
								{l}
							</text>
							{mk > 0 ? (
								<g opacity={Math.min(1, mk * 1.6)}>
									<text x={SW / 2} y={292} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={34} fill={VERDICT_COL[v]} letterSpacing={1}>
										{VERDICT_TEXT[v]}
									</text>
									<path d={`M${SW / 2 - 110} 304 L${SW / 2 - 110 + 220 * mk} 302`} stroke={VERDICT_COL[v]} strokeWidth={3} strokeLinecap="round" />
								</g>
							) : null}
						</g>
					);
				})}
			</svg>
		</div>
	);
};

/** what lies in each tray slot, small: the same Blender parts (the case, the joined board, the bare board, a few
 *  capacitors), so the tray reads as the real bench */
const SLOT: Record<number, [string, number, number, number, number]> = {
	0: ['case', 104, 16, 92, 176],
	1: ['board', 50, 20, 188, 164],
	2: ['bare', 50, 20, 188, 164],
	3: ['caps', 54, 22, 180, 156],
};
const SlotPart: React.FC<{i: number; k: number}> = ({i, k}) => {
	const t = `translate(0 ${(1 - k) * -40}) `;
	const sl = SLOT[i];
	if (sl)
		return (
			<g transform={t} opacity={k}>
				{/* an <Img> (not an SVG <image>), so the render waits for the picture to load */}
				<foreignObject x={sl[1]} y={sl[2]} width={sl[3]} height={sl[4]}>
					<Img src={sprite(sl[0])} style={{width: sl[3], height: sl[4], objectFit: 'contain'}} />
				</foreignObject>
			</g>
		);
	return (
		<g transform={t + 'translate(110 50)'} opacity={k}>
			<rect width={70} height={90} rx={6} fill="#3a4045" stroke="#d9a0ff" strokeWidth={3} />
			<circle cx={35} cy={30} r={14} fill="#111" stroke="#888" strokeWidth={3} />
			<rect x={14} y={58} width={42} height={18} rx={3} fill="#555" />
		</g>
	);
};

/** coins on the mat: `n` coins in a grid, the first `lit` turn brass (India's), the rest stay steel */
export const CoinGrid: React.FC<{x: number; y: number; n: number; cols: number; lit: number; litAt: number; r?: number; gap?: number; inAt?: number}> = ({
	x,
	y,
	n,
	cols,
	lit,
	litAt,
	r = 26,
	gap = 8,
	inAt = 0,
}) => {
	const f = useCurrentFrame();
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			<defs>
				<radialGradient id="cbr" cx="0.35" cy="0.3" r="0.8">
					<stop offset="0" stopColor="#ffe6a6" />
					<stop offset="0.6" stopColor={C.brass} />
					<stop offset="1" stopColor={C.brassDeep} />
				</radialGradient>
				<radialGradient id="cst" cx="0.35" cy="0.3" r="0.8">
					<stop offset="0" stopColor="#eef2f4" />
					<stop offset="0.6" stopColor={C.steel} />
					<stop offset="1" stopColor={C.steelDeep} />
				</radialGradient>
			</defs>
			{Array.from({length: n}, (_, i) => {
				const cx = x + (i % cols) * (2 * r + gap);
				const cy = y + Math.floor(i / cols) * (2 * r + gap);
				const ink = tw(f, inAt + i * 0.6, inAt + i * 0.6 + 14, 0, 1, ez.arrive);
				const isLit = i < lit;
				const lk = isLit ? tw(f, litAt + i * 1.2, litAt + i * 1.2 + 12, 0, 1, ez.arrive) : 0;
				const dy = -lk * 10;
				return (
					<g key={i} opacity={ink} transform={`translate(0 ${(1 - ink) * -20 + dy})`}>
						<circle cx={cx + 3} cy={cy + 5 - dy} r={r} fill="rgba(0,10,10,0.35)" />
						<circle cx={cx} cy={cy} r={r} fill="url(#cst)" />
						<circle cx={cx} cy={cy} r={r} fill="url(#cbr)" opacity={lk} />
						<circle cx={cx} cy={cy} r={r * 0.78} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth={2} />
						<text x={cx} y={cy + r * 0.32} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={r * 0.9} fill="rgba(40,30,10,0.55)">
							₹1
						</text>
					</g>
				);
			})}
		</svg>
	);
};

/** a tower of coins seen at a slight angle: grows to `n` coins between frames a and b */
export const CoinTower: React.FC<{x: number; base: number; n: number; a: number; b: number; brass?: boolean; label?: string; w?: number; step?: number}> = ({
	x,
	base,
	n,
	a,
	b,
	brass = true,
	label,
	w = 92,
	step = 13,
}) => {
	const f = useCurrentFrame();
	const k = Math.round(tw(f, a, b, Math.min(1, n), n, ez.sweep));
	const top = brass ? '#ffe2a0' : '#e8edf0';
	const side = brass ? C.brassDeep : C.steelDeep;
	const mid = brass ? C.brass : C.steel;
	if (f < a - 4) return null;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			<ellipse cx={x + 10} cy={base + 10} rx={w * 0.62} ry={w * 0.22} fill="rgba(0,10,10,0.35)" />
			{Array.from({length: k}, (_, i) => {
				const y = base - i * step;
				return (
					<g key={i}>
						<rect x={x - w / 2} y={y - step} width={w} height={step} fill={i % 2 ? side : mid} />
						<ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.16} fill={side} />
						<ellipse cx={x} cy={y - step} rx={w / 2} ry={w * 0.16} fill={top} stroke={side} strokeWidth={1.5} />
					</g>
				);
			})}
			{label ? (
				<text x={x} y={base + 66} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={44} fill={C.ink}>
					{label}
				</text>
			) : null}
		</svg>
	);
};

/** a small-parts organiser on the mat: `n` drawers, the first `lit` light steel-blue (most imports from China) */
export const Drawers: React.FC<{x: number; y: number; cols: number; n: number; lit: number; litAt: number; dur?: number; cw?: number; ch?: number}> = ({
	x,
	y,
	cols,
	n,
	lit,
	litAt,
	dur = 60,
	cw = 70,
	ch = 40,
}) => {
	const f = useCurrentFrame();
	const rows = Math.ceil(n / cols);
	const shown = Math.round(tw(f, litAt, litAt + dur, 0, lit, ez.sweep));
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			<rect x={x - 18 + 14} y={y - 18 + 22} width={cols * (cw + 6) + 30} height={rows * (ch + 6) + 30} rx={14} fill="rgba(0,10,10,0.4)" />
			<rect x={x - 18} y={y - 18} width={cols * (cw + 6) + 30} height={rows * (ch + 6) + 30} rx={14} fill="#c9cdd0" stroke="#8e969b" strokeWidth={3} />
			{Array.from({length: n}, (_, i) => {
				const cx = x + (i % cols) * (cw + 6);
				const cy = y + Math.floor(i / cols) * (ch + 6);
				const on = i < shown;
				return (
					<g key={i}>
						<rect x={cx} y={cy} width={cw} height={ch} rx={4} fill={on ? '#4f8fc0' : '#e9ecee'} stroke={on ? '#2d5f86' : '#a7aeb3'} strokeWidth={2} />
						<rect x={cx + cw / 2 - 12} y={cy + ch - 12} width={24} height={6} rx={3} fill={on ? '#cfe6f7' : '#9aa2a7'} />
					</g>
				);
			})}
		</svg>
	);
};

/** brass washers for approved projects: `n` laid out, the first `lit` stand up and shine (producing) */
export const Washers: React.FC<{x: number; y: number; n: number; cols: number; lit: number; inAt: number; litAt: number; r?: number}> = ({x, y, n, cols, lit, inAt, litAt, r = 22}) => {
	const f = useCurrentFrame();
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			{Array.from({length: n}, (_, i) => {
				const cx = x + (i % cols) * (2 * r + 10);
				const cy = y + Math.floor(i / cols) * (2 * r + 10);
				const ink = tw(f, inAt + i * 0.35, inAt + i * 0.35 + 12, 0, 1, ez.arrive);
				const on = i < lit ? tw(f, litAt + i * 0.8, litAt + i * 0.8 + 12, 0, 1, ez.arrive) : 0;
				return (
					<g key={i} opacity={ink}>
						<circle cx={cx + 3} cy={cy + 4} r={r} fill="rgba(0,10,10,0.3)" />
						<circle cx={cx} cy={cy} r={r} fill={on > 0.5 ? C.brass : '#56656b'} stroke={on > 0.5 ? '#ffe2a0' : '#7d8a90'} strokeWidth={3} />
						<circle cx={cx} cy={cy} r={r * 0.42} fill={C.matDark} />
						{on > 0 ? <circle cx={cx} cy={cy} r={r + 6 * on} fill="none" stroke={C.lamp} strokeWidth={2} opacity={0.5 * (1 - on) + 0.15} /> : null}
					</g>
				);
			})}
		</svg>
	);
};

/** a pencil line drawn across the mat (verdict ticks, crossings) */
export const Pencil: React.FC<{d: string; at: number; dur?: number; color?: string; w?: number; len?: number}> = ({d, at, dur = 24, color = C.paper, w = 7, len = 600}) => {
	const f = useCurrentFrame();
	const k = tw(f, at, at + dur, 0, 1, ez.sweep);
	if (k <= 0) return null;
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			<path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${len * k} ${len}`} opacity={0.92} />
		</svg>
	);
};

/** a big number set on the mat in the serif (for counts the voice says) */
export const MatNumber: React.FC<{at: number; x: number; y: number; text: string; sub?: string; size?: number; color?: string; align?: 'left' | 'center' | 'right'; bold?: boolean}> = ({
	at,
	bold = false,
	x,
	y,
	text,
	sub,
	size = 150,
	color = C.ink,
	align = 'center',
}) => {
	const f = useCurrentFrame();
	const s = useSpring(at, 150, 20);
	if (f < at - 2) return null;
	const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(${tx}, ${(1 - s) * 30}px)`, opacity: Math.min(1, s * 1.4), textAlign: align, textShadow: '0 6px 30px rgba(0,10,10,0.6)'}}>
			<div style={{fontFamily: bold ? F.label : F.serif, fontWeight: bold ? 800 : 600, fontSize: size, color, lineHeight: 1, letterSpacing: bold ? -size * 0.02 : 0, whiteSpace: 'nowrap'}}>{text}</div>
			{sub ? <div style={{fontFamily: F.label, fontWeight: 800, fontSize: Math.min(56, Math.max(44, size * 0.3)), color: C.dim, letterSpacing: 2, marginTop: 10, whiteSpace: 'nowrap'}}>{sub}</div> : null}
		</div>
	);
};
