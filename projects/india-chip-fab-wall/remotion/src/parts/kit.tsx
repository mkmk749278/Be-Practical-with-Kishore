import React from 'react';
import {AbsoluteFill, Img, interpolate, OffthreadVideo, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, F} from '../theme';
import LENS from '../../../media/clip_durations.json';

const clipLen = (name: string): number => (LENS as Record<string, number>)[name] ?? 999;
/** Playback rate so a shot never outruns its footage (a slower, never frozen, clip; at least 0.5×). */
export const fitRate = (name: string, durFrames: number, startAt: number): number => {
	const need = durFrames / 60;
	const have = clipLen(name) - startAt - 0.05;
	return need <= have ? 1 : Math.max(0.5, have / need);
};

// The film's small kit: every value is a function of the frame (PLAYBOOK §10.2).

export const ez = {
	cam: Easing.bezier(0.45, 0, 0.2, 1),
	arrive: Easing.bezier(0.16, 1, 0.3, 1),
	leave: Easing.bezier(0.7, 0, 0.84, 0),
	sweep: Easing.bezier(0.65, 0, 0.35, 1),
};

export const tw = (f: number, a: number, b: number, from: number, to: number, e: (t: number) => number = ez.cam): number =>
	interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

/** Spring from frame `at` (0 before), lands without wobble. */
export const useSpring = (at: number, stiffness = 140, damping = 18): number => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: f - at, fps, config: {stiffness, damping}});
};

/** Camera move over a shot: one eased scale/translate move, one way, no drift or return (owner: zero ping-pong). */
export const Cam: React.FC<{
	dur: number;
	from?: [number, number, number]; // scale, x, y
	to?: [number, number, number];
	seed?: string; // kept so callers stay stable; no longer used
	ease?: (t: number) => number; // the move's easing; linear keeps a long shot moving to its last frame
	children: React.ReactNode;
}> = ({dur, from = [1, 0, 0], to = [1.08, 0, 0], ease = ez.cam, children}) => {
	const f = useCurrentFrame();
	const k = tw(f, 0, dur, 0, 1, ease);
	const s = from[0] + (to[0] - from[0]) * k;
	const x = from[1] + (to[1] - from[1]) * k;
	const y = from[2] + (to[2] - from[2]) * k;
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<AbsoluteFill style={{transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: '50% 50%'}}>{children}</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** A footage excerpt prepared by tools (assets/media/clips/<name>.mp4, 1920×1080, 60 fps, used seconds only). */
export const Clip: React.FC<{
	name: string;
	dur: number;
	from?: [number, number, number];
	to?: [number, number, number];
	startAt?: number; // seconds into the prepared clip
	grade?: 'night' | 'day' | 'red' | 'none';
	style?: React.CSSProperties;
	ease?: (t: number) => number;
	rate?: number; // a set speed (slow motion); otherwise only slowed so it never runs out
}> = ({name, dur, from = [1.04, 0, 0], to = [1.12, 0, 0], startAt = 0, grade = 'day', style, ease, rate}) => {
	const filter =
		grade === 'night'
			? 'contrast(1.08) saturate(0.85) brightness(0.92)'
			: grade === 'red'
				? 'contrast(1.1) saturate(1.05)'
				: grade === 'day'
					? 'contrast(1.05) saturate(0.95)'
					: undefined;
	return (
		<Cam dur={dur} from={from} to={to} seed={name} ease={ease}>
			<OffthreadVideo
				src={staticFile(`assets/media/clips/${name}.mp4`)}
				startFrom={Math.round(startAt * 60)}
				playbackRate={rate ?? fitRate(name, dur, startAt)}
				muted
				style={{width: '100%', height: '100%', objectFit: 'cover', filter, ...style}}
			/>
		</Cam>
	);
};

/** Fine film grain that steps once per frame, plus a 30% vignette (atmosphere layer, §9.2). */
export const Atmos: React.FC<{vignette?: number; grain?: number}> = ({vignette = 0.32, grain = 0.06}) => {
	const f = useCurrentFrame();
	const seed = Math.floor(random(`g${f}`) * 1000);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<svg width="100%" height="100%" style={{position: 'absolute', opacity: grain, mixBlendMode: 'overlay'}}>
				<filter id={`gr${f}`}>
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter={`url(#gr${f})`} />
			</svg>
			<AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 48%, transparent 52%, rgba(0,0,0,${vignette}) 78%, rgba(0,0,0,${vignette + 0.25}) 100%)`}} />
		</AbsoluteFill>
	);
};

/** Label: a 2–4 word caption on a dark scrim; arrives on its word with a spring (§9.6: ≥ 44 px when pointed to). */
export const Label: React.FC<{
	at: number;
	text: string;
	x: number;
	y: number;
	size?: number;
	color?: string;
	sub?: string;
	align?: 'left' | 'center' | 'right';
	until?: number;
	mono?: boolean;
}> = ({at, text, x, y, size = 48, color = C.ink, sub, align = 'left', until, mono}) => {
	const f = useCurrentFrame();
	const p = useSpring(at);
	const out = until === undefined ? 1 : tw(f, until - 10, until, 1, 0, ez.leave);
	if (f < at) {
		return null;
	}
	const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(${tx}, ${(1 - p) * 18}px)`,
				opacity: p * out,
				textAlign: align,
			}}
		>
			<div
				style={{
					display: 'inline-block',
					padding: `${size * 0.16}px ${size * 0.34}px`,
					background: 'rgba(3,7,13,0.78)',
					borderLeft: align === 'left' ? `${Math.max(4, size / 9)}px solid ${color}` : undefined,
					borderRight: align === 'right' ? `${Math.max(4, size / 9)}px solid ${color}` : undefined,
					fontFamily: mono ? F.mono : F.label,
					fontWeight: mono ? 700 : 800,
					fontSize: size,
					letterSpacing: mono ? 0 : size * 0.02,
					textTransform: 'uppercase',
					color,
					lineHeight: 1.05,
					whiteSpace: 'nowrap',
				}}
			>
				{text}
			</div>
			{sub ? (
				<div style={{marginTop: 8, fontFamily: F.label, fontWeight: 700, fontSize: 40, color: C.dim, textTransform: 'uppercase', letterSpacing: 1, whiteSpace: 'nowrap'}}>
					<span style={{background: 'rgba(3,7,13,0.78)', padding: '4px 12px'}}>{sub}</span>
				</div>
			) : null}
		</div>
	);
};

/** Honesty tag, top-left, small and constant: ILLUSTRATION / RECONSTRUCTION / OUR CALCULATION. */
export const Honesty: React.FC<{text: string}> = ({text}) => (
	<div style={{position: 'absolute', left: 72, top: 60, fontFamily: F.label, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: C.dim, background: 'rgba(3,7,13,0.7)', padding: '6px 14px'}}>
		{text}
	</div>
);

/** Source credit for third-party footage, top-right (labels live on the left and lower third). */
export const Credit: React.FC<{text: string}> = ({text}) => (
	<div style={{position: 'absolute', right: 72, top: 60, fontFamily: F.label, fontWeight: 700, fontSize: 30, color: C.dim, background: 'rgba(3,7,13,0.66)', padding: '4px 12px', letterSpacing: 1}}>
		{text}
	</div>
);

/** A number that counts on screen and lands on frame `b` (§9.9). */
export const Count: React.FC<{a: number; b: number; from: number; to: number; x: number; y: number; size?: number; unit?: string; color?: string; decimals?: number; align?: 'left' | 'center'; show?: number}> = ({
	show,
	a,
	b,
	from,
	to,
	x,
	y,
	size = 96,
	unit = '',
	color = C.ink,
	decimals = 0,
	align = 'left',
}) => {
	const f = useCurrentFrame();
	const s0 = show ?? a - 6;
	if (f < s0) {
		return null;
	}
	const v = tw(f, a, b, from, to, ez.sweep);
	const p = tw(f, s0, s0 + 12, 0, 1, ez.arrive);
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: align === 'center' ? 'translateX(-50%)' : undefined,
				opacity: p,
				fontFamily: F.mono,
				fontWeight: 700,
				fontSize: size,
				color,
				textShadow: '0 4px 24px rgba(0,0,0,0.8)',
				whiteSpace: 'nowrap',
				// a dark backing so the number reads over bright footage at 480p (cut audit r2, 27 NOV: 962 DAYS on a white wall)
				background: 'rgba(13,17,23,0.82)',
				borderLeft: `6px solid ${color}`,
				padding: `0 ${Math.round(size * 0.18)}px`,
				lineHeight: 1.15,
			}}
		>
			{v.toLocaleString('en-IN', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}
			<span style={{fontSize: size * 0.5, marginLeft: size * 0.12}}>{unit}</span>
		</div>
	);
};

/**
 * The steel inspection plate with its drafting grid: the one physical base every drawing sits on (§9.3).
 * Brushed steel from seeded turbulence, a warm overhead light pool, a slight fixed tilt for the whole film.
 */
export const Plate: React.FC<{children?: React.ReactNode; dur: number; seed?: string; from?: [number, number, number]; to?: [number, number, number]; light?: string; bg?: string}> = ({
	children,
	dur,
	seed = 'plate',
	from = [1.02, 0, 0],
	to = [1.09, -20, 0],
	light = 'rgba(255,181,58,0.16)', // bay amber overhead pool
	bg = 'wafer_macro_real.jpg',
}) => (
	<AbsoluteFill style={{background: '#100e0c'}}>
		<Cam dur={dur} from={from} to={to} seed={seed}>
			<AbsoluteFill style={{transform: 'perspective(2400px) rotateX(8deg) scale(1.0)', transformOrigin: '50% 55%'}}>
				<svg width="1920" height="1080" style={{position: 'absolute'}}>
					<defs>
						<filter id="brush">
							<feTurbulence type="fractalNoise" baseFrequency="0.003 0.22" numOctaves={2} seed={7} />
							<feColorMatrix type="matrix" values="0 0 0 0 0.21  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.28 0" />
						</filter>
						<pattern id="g1" width="40" height="40" patternUnits="userSpaceOnUse">
							<path d="M40 0H0V40" fill="none" stroke="#6b6458" strokeOpacity="0.16" strokeWidth="1" />
						</pattern>
						<pattern id="g2" width="200" height="200" patternUnits="userSpaceOnUse">
							<path d="M200 0H0V200" fill="none" stroke="#8a7f6d" strokeOpacity="0.26" strokeWidth="1.6" />
						</pattern>
					</defs>
					<rect width="1920" height="1080" fill="#1f1c19" />
					<rect width="1920" height="1080" filter="url(#brush)" />
					<rect width="1920" height="1080" fill="url(#g1)" />
					<rect width="1920" height="1080" fill="url(#g2)" />
					{/* bolt heads at the plate's corners */}
					{[
						[60, 60],
						[1860, 60],
						[60, 1020],
						[1860, 1020],
					].map(([x, y], i) => (
						<g key={i}>
							<circle cx={x} cy={y} r={16} fill="#2c333b" stroke="#0a0d10" strokeWidth={3} />
							<path d={`M${x - 8} ${y}H${x + 8}`} stroke="#0a0d10" strokeWidth={3} />
						</g>
					))}
				</svg>
				{bg && bg !== 'none' ? (
					<Img
						src={staticFile(`assets/media/photos/${bg}`)}
						style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12, filter: 'grayscale(1) contrast(1.1) brightness(0.8)'}}
					/>
				) : null}
				{children}
			</AbsoluteFill>
		</Cam>
		<AbsoluteFill style={{background: `radial-gradient(ellipse 60% 55% at 50% 42%, ${light}, transparent 70%)`, mixBlendMode: 'screen'}} />
	</AbsoluteFill>
);




/** A Blender hero clip (Drive renders/, prepared to 60 fps): frame 0 is its sentence's start, so it plays at 1x from
 *  `startAt` seconds; labels come from Remotion on top. */
export const Hero: React.FC<{name: string; dur: number; startAt?: number; from?: [number, number, number]; to?: [number, number, number]; style?: React.CSSProperties; rate?: number}> = ({
	name,
	dur,
	startAt = 0,
	from = [1.0, 0, 0],
	to = [1.04, 0, 0],
	style,
	rate,
}) => <Clip name={name} dur={dur} startAt={startAt} from={from} to={to} grade="none" ease={(t) => t} style={style} rate={rate} />;

/** A still with a slow, eased push (never static over 1.5 s); `contain` frames a small or odd-shaped photo over a
 *  blurred copy of itself so it never floats in a void (§9.3). */
export const Photo: React.FC<{
	src: string;
	dur: number;
	from?: [number, number, number];
	to?: [number, number, number];
	fit?: 'cover' | 'contain';
	filter?: string;
}> = ({src, dur, from = [1.02, 0, 0], to = [1.12, -20, 0], fit = 'cover', filter = 'contrast(1.05) saturate(0.95)'}) => {
	const url = staticFile(`assets/media/photos/${src}`);
	if (fit === 'cover') {
		return (
			<Cam dur={dur} from={from} to={to} seed={src} ease={(t) => t}>
				<Img src={url} style={{width: '100%', height: '100%', objectFit: 'cover', filter}} />
			</Cam>
		);
	}
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Img src={url} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(0.45) saturate(0.8)', transform: 'scale(1.15)'}} />
			<Cam dur={dur} from={from} to={to} seed={src} ease={(t) => t}>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
					<Img src={url} style={{height: '82%', maxWidth: '86%', objectFit: 'contain', filter, boxShadow: '0 30px 80px rgba(0,0,0,0.7)', border: '2px solid rgba(238,243,248,0.12)'}} />
				</AbsoluteFill>
			</Cam>
		</AbsoluteFill>
	);
};

/** A real photograph laid on the steel bench as a print (r05, owner 1 DEC: "that phone looks generic"): sized so a
 *  1280 px stock photo stays sharp in the 4K master, a slight one-way settle, a soft contact shadow on the plate. */
export const Print: React.FC<{src: string; at?: number; width?: number; tilt?: number; x?: number; y?: number}> = ({src, at = 0, width = 1180, tilt = -2.5, x = 960, y = 540}) => {
	const f = useCurrentFrame();
	const p = tw(f, at, at + 30, 0, 1, ez.arrive);
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', left: x, top: y, width, transform: `translate(-50%, -50%) translateY(${(1 - p) * 40}px) rotate(${tilt + (1 - p) * 2}deg)`, opacity: Math.min(1, p * 1.6), boxShadow: '0 40px 90px rgba(0,0,0,0.75), 0 6px 18px rgba(0,0,0,0.6)', border: '10px solid #e9e3d6', background: '#e9e3d6'}}>
				<Img src={staticFile(`assets/media/photos/${src}`)} style={{display: 'block', width: '100%', filter: 'contrast(1.06) saturate(1.02)'}} />
			</div>
		</AbsoluteFill>
	);
};

/** A low-resolution or square clip as a framed insert over its own blurred copy (F03 480p, F06 square). */
export const Insert: React.FC<{name: string; dur: number; startAt?: number; aspect?: number; height?: number}> = ({name, dur, startAt = 0, aspect = 16 / 9, height = 760}) => {
	const src = staticFile(`assets/media/clips/${name}.mp4`);
	const rate = fitRate(name, dur, startAt);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<OffthreadVideo src={src} startFrom={Math.round(startAt * 60)} playbackRate={rate} muted
				style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(0.45) saturate(1.1)', transform: `scale(${Math.max(1.2, (1.15 * 16) / 9 / aspect)})`}} />
			<Cam dur={dur} from={[1.0, 0, 0]} to={[1.06, 0, -10]} seed={name} ease={(t) => t}>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
					<div style={{width: height * aspect, height, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', border: '2px solid rgba(238,243,248,0.12)'}}>
						<OffthreadVideo src={src} startFrom={Math.round(startAt * 60)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
					</div>
				</AbsoluteFill>
			</Cam>
		</AbsoluteFill>
	);
};

/**
 * Archive on the drafting table (art direction): a 4:3 archive clip (prepared 1440×1080) as a warm monochrome print
 * lying on the steel table, a small title tab beside it (year · maker). `mono` false keeps the source's colour.
 */
/** The unbuilt part of a photo drawn as a blueprint sheet: a drafting grid, a pencil line sweeping across, "HALF BUILT"
 *  (cut audit r2, 27 NOV: the plain grey hatch read as a broken image). */
const Unbuilt: React.FC<{f: number; mask: number}> = ({f, mask}) => {
	const sweep = tw(f, 0, 70, 0, 1, ez.sweep);
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${50 * mask}%`, overflow: 'hidden', background: '#1d3550', borderBottom: '4px dashed #9fc3e6'}}>
			<div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(159,195,230,0.22) 2px, transparent 2px), linear-gradient(90deg, rgba(159,195,230,0.22) 2px, transparent 2px)', backgroundSize: '48px 48px'}} />
			<div style={{position: 'absolute', left: 0, bottom: 0, width: `${100 * sweep}%`, height: 4, background: '#e6edf3'}} />
			<div style={{position: 'absolute', left: 40, top: 36, opacity: tw(f, 10, 30, 0, 1), fontFamily: F.label, fontWeight: 800, fontSize: 52, letterSpacing: 6, color: '#e6edf3'}}>HALF BUILT</div>
		</div>
	);
};

export const Archive: React.FC<{name: string; dur: number; startAt?: number; year?: string; maker?: string; mono?: boolean; aspect?: number; tilt?: number; mask?: number; punch?: boolean}> = ({
	name,
	dur,
	startAt = 0,
	year,
	maker,
	mono = true,
	aspect = 4 / 3,
	tilt = -2.5,
	mask = 0,
	punch = false,
}) => {
	const f = useCurrentFrame();
	const h = 860;
	const rate = fitRate(name, dur, startAt);
	const tab = tw(f, 8, 26, 0, 1, ez.arrive);
	return (
		<Plate dur={dur} seed={name} from={[1.0, 0, 0]} to={[1.07, -16, -6]}>
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				<div style={{position: 'relative', width: h * aspect, height: h, transform: `rotate(${tilt}deg)`, padding: 0, background: '#e9e2d0', boxShadow: '0 40px 90px rgba(0,0,0,0.75)', border: '14px solid #e9e2d0'}}>
					<div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
						<OffthreadVideo
							src={staticFile(`assets/media/clips/${name}.mp4`)}
							startFrom={Math.round(startAt * 60)}
							playbackRate={rate}
							muted
							style={{width: '100%', height: '100%', objectFit: 'cover', filter: mono ? `grayscale(1) sepia(0.35) contrast(${punch ? 2.2 : 1.08}) brightness(${punch ? 1.05 : 0.95})` : 'contrast(1.04) saturate(0.9)'}}
						/>
						{mask > 0 ? <Unbuilt f={f} mask={mask} /> : null}
					</div>
					{year || maker ? (
						<div style={{position: 'absolute', left: -14, bottom: -78, opacity: tab, transform: `translateY(${(1 - tab) * 12}px)`, display: 'flex', gap: 14, fontFamily: F.label, fontWeight: 800, fontSize: 40, whiteSpace: 'nowrap'}}>
							{year ? <span style={{background: C.accent, color: '#0d1117', padding: '6px 16px', letterSpacing: 2}}>{year}</span> : null}
							{maker ? <span style={{background: 'rgba(3,7,13,0.82)', color: C.ink, padding: '6px 16px', letterSpacing: 2}}>{maker}</span> : null}
						</div>
					) : null}
				</div>
			</AbsoluteFill>
		</Plate>
	);
};

/** The chapter card: one line, caution-yellow rule, lower left; arrives with its chapter's first words. */
export const ChapterCard: React.FC<{text: string; n: number}> = ({text, n}) => {
	const p = useSpring(0, 120, 18);
	return (
		<div style={{position: 'absolute', left: 140, top: 150, opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
			<div style={{fontFamily: F.label, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: C.accent, textShadow: '0 2px 12px rgba(0,0,0,0.9)'}}>CHAPTER {n}</div>
			<div style={{width: 120 * p, height: 6, background: C.accent, margin: '12px 0 16px'}} />
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 78, letterSpacing: 2, color: C.ink, textShadow: '0 4px 24px rgba(0,0,0,0.9)', whiteSpace: 'nowrap'}}>{text}</div>
		</div>
	);
};
