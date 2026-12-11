import React from 'react';
import {AbsoluteFill, Easing, Freeze, Img, interpolate, OffthreadVideo, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../theme';
import LENS from '../../../media/clip_durations.json';
import SPANS from '../hero_spans.json';

// The film's small kit: every value is a function of the frame (PLAYBOOK §10.2).

const clipLen = (name: string): number => (LENS as Record<string, number>)[name] ?? 999;
/** Playback rate so a shot never outruns its footage (slower, never frozen; at least 0.5x). */
export const fitRate = (name: string, durFrames: number, startAt: number): number => {
	const need = durFrames / 60;
	const have = clipLen(name) - startAt - 0.05;
	return need <= have ? 1 : Math.max(0.5, have / need);
};
/** News and company footage: one use shows at most 4.8 s of the source (owner, 1 DEC: excerpts <= 5 s), so a long
 * shot plays its span slower instead of running on. */
export const MAX_SRC = 4.8;
export const capRate = (r: number, durFrames: number): number => Math.min(r, (MAX_SRC * 60) / durFrames);

export const ez = {
	cam: Easing.bezier(0.45, 0, 0.2, 1),
	arrive: Easing.bezier(0.16, 1, 0.3, 1),
	leave: Easing.bezier(0.7, 0, 0.84, 0),
	sweep: Easing.bezier(0.65, 0, 0.35, 1),
	lin: (t: number) => t,
};

export const tw = (f: number, a: number, b: number, from: number, to: number, e: (t: number) => number = ez.cam): number =>
	interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

export const useSpring = (at: number, stiffness = 140, damping = 18): number => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: f - at, fps, config: {stiffness, damping}});
};

/** one eased scale/translate move over a shot, one way (no ping-pong) */
export const Cam: React.FC<{dur: number; from?: [number, number, number]; to?: [number, number, number]; ease?: (t: number) => number; children: React.ReactNode}> = ({
	dur,
	from = [1, 0, 0],
	to = [1.08, 0, 0],
	ease = ez.lin,
	children,
}) => {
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

/** grades: 'factory' (real plants, near neutral), 'warm' (the bench lamp), 'anim' (company animation) */
export type Grade = 'factory' | 'warm' | 'anim' | 'none';
const FILTER: Record<Grade, string | undefined> = {
	// one dark world (owner, 11 DEC): highlights pulled down (the white clean rooms no longer flare), a touch warm like
	// the bench lamp; faces stay readable (our hard line: real Indian people at work, visible)
	factory: 'contrast(1.14) brightness(0.86) saturate(0.9) sepia(0.06)',
	warm: 'contrast(1.04) saturate(1.02) sepia(0.08) brightness(1.02)',
	anim: 'contrast(1.02) saturate(0.95)',
	none: undefined,
};

/** a prepared footage excerpt (assets/media/clips/<name>.mp4, 1920x1080, 60 fps) */
/** One clip's footage for `len` frames: plays at `r` while the source lasts (its last 0.15 s are never used: some
 *  DD spans end on a white transition), then holds its last safe frame while the camera keeps moving (r01: a 1.2 s
 *  factory clip over 6.4 s ran off its end into a white blowout). */
const Footage: React.FC<{name: string; len: number; startAt: number; r: number; grade: Grade; flip?: boolean}> = ({name, len, startAt, r, grade, flip}) => {
	const playable = Math.max(1, Math.floor(((clipLen(name) - startAt - 0.15) * 60) / r));
	const v = (
		<OffthreadVideo
			src={staticFile(`assets/media/clips/${name}.mp4`)}
			startFrom={Math.round(startAt * 60)}
			playbackRate={r}
			muted
			style={{width: '100%', height: '100%', objectFit: 'cover', filter: FILTER[grade], transform: flip ? 'scaleX(-1)' : undefined}}
		/>
	);
	// the factory grade's top and bottom fall into the dark (white clean-room ceilings stop flaring; the middle, where
	// the people are, keeps its light)
	const shade = grade === 'factory' ? <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,8,8,0.42) 0%, rgba(4,8,8,0) 32%, rgba(4,8,8,0) 72%, rgba(4,8,8,0.32) 100%)'}} /> : null;
	if (len <= playable) return <>{v}{shade}</>;
	return (
		<>
			<Sequence durationInFrames={playable} layout="none">{v}</Sequence>
			<Sequence from={playable} layout="none">
				<Freeze frame={playable - 1}>{v}</Freeze>
			</Sequence>
			{shade}
		</>
	);
};

/** footage under a camera move; `then` chains more clips from the same scene, cut hard one after another, so a long
 *  shot never runs out of picture (each clip at its own gentle rate, at most 4.8 s of source per use) */
export const Clip: React.FC<{name: string; dur: number; from?: [number, number, number]; to?: [number, number, number]; startAt?: number; grade?: Grade; rate?: number; flip?: boolean; then?: string[]}> = ({
	name,
	dur,
	from = [1.03, 0, 0],
	to = [1.1, 0, 0],
	startAt = 0,
	grade = 'factory',
	rate,
	flip,
	then = [],
}) => {
	if (!then.length) {
		return (
			<Cam dur={dur} from={from} to={to}>
				<Footage name={name} len={dur} startAt={startAt} r={capRate(rate ?? fitRate(name, dur, startAt), dur)} grade={grade} flip={flip} />
			</Cam>
		);
	}
	const list = [{n: name, s: startAt}, ...then.map((n) => ({n, s: 0}))];
	const nat = list.map((c) => Math.max(30, Math.floor((clipLen(c.n) - c.s - 0.15) * 60)));
	const total = nat.reduce((a, b) => a + b, 0);
	const k = Math.min(1, Math.max(0.5, total / dur)); // one shared rate: real time if the clips cover the shot, else up to 2x slower
	let at = 0;
	return (
		<Cam dur={dur} from={from} to={to}>
			{list.map((c, i) => {
				const len = i === list.length - 1 ? dur - at : Math.min(Math.round(nat[i] / k), dur - at);
				if (len <= 0) return null;
				const el = (
					<Sequence key={i} from={at} durationInFrames={len} layout="none">
						<AbsoluteFill>
							<Footage name={c.n} len={len} startAt={c.s} r={capRate(k, len)} grade={grade} flip={flip} />
						</AbsoluteFill>
					</Sequence>
				);
				at += len;
				return el;
			})}
		</Cam>
	);
};

/** a Blender hero (scripts/blender/electronics_hero.py), rendered on the film's own frames: clip frame 0 is film frame
 *  SPANS[name][0], so its events land on their words wherever the edit cuts in. `seqStart` is the film frame the
 *  shot's sequence starts on. Past the clip's end the last frame holds under a gentle push (never a dead hold: the
 *  spans run 12 frames past their last sentence). */
export const Hero: React.FC<{name: keyof typeof SPANS; seqStart: number; dur: number; from?: [number, number, number]; to?: [number, number, number]}> = ({
	name,
	seqStart,
	dur,
	from = [1.0, 0, 0],
	to = [1.025, 0, 0],
}) => {
	const [a, b] = SPANS[name];
	const off = Math.max(0, seqStart - a);
	const playable = Math.max(1, b - a - off);
	// these clips were lit on the old bright teal desk: graded down into the dark desk of the 2.5D plates (11 DEC)
	const v = <OffthreadVideo src={staticFile(`assets/media/clips/hero_${name}.mp4`)} startFrom={off} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.62) saturate(0.62) contrast(1.12)'}} />;
	return (
		<Cam dur={dur} from={from} to={to}>
			{dur <= playable ? (
				v
			) : (
				<>
					<Sequence durationInFrames={playable} layout="none">{v}</Sequence>
					<Sequence from={playable} layout="none">
						<Freeze frame={playable - 1}>{v}</Freeze>
					</Sequence>
				</>
			)}
		</Cam>
	);
};

/** a still with a slow push (never static over 1.5 s); 'contain' frames an odd-shaped photo over its own blur */
export const Photo: React.FC<{src: string; dur: number; from?: [number, number, number]; to?: [number, number, number]; fit?: 'cover' | 'contain'; grade?: Grade; pos?: string}> = ({
	src,
	dur,
	from = [1.02, 0, 0],
	to = [1.12, -20, 0],
	fit = 'cover',
	grade = 'factory',
	pos = '50% 50%',
}) => {
	const url = staticFile(`assets/media/stills/${src}`);
	if (fit === 'cover') {
		return (
			<Cam dur={dur} from={from} to={to}>
				<Img src={url} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: FILTER[grade]}} />
			</Cam>
		);
	}
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<Img src={url} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(0.45) saturate(0.7)', transform: 'scale(1.15)'}} />
			<Cam dur={dur} from={from} to={to}>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
					<Img src={url} style={{height: '84%', maxWidth: '88%', objectFit: 'contain', filter: FILTER[grade], boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}} />
				</AbsoluteFill>
			</Cam>
		</AbsoluteFill>
	);
};

/** grain stepping once a frame, a vignette, and the sky darkening with height (treatment: the grade follows the tape) */
export const Atmos: React.FC = () => {
	const f = useCurrentFrame();
	const seed = Math.floor(random(`g${f}`) * 1000);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<svg width="100%" height="100%" style={{position: 'absolute', opacity: 0.06, mixBlendMode: 'overlay'}}>
				<filter id={`gr${f}`}>
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} />
					<feColorMatrix type="saturate" values="0" />
				</filter>
				<rect width="100%" height="100%" filter={`url(#gr${f})`} />
			</svg>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(0,0,0,0.26) 82%, rgba(0,0,0,0.5) 100%)'}} />
		</AbsoluteFill>
	);
};

/** honesty tag, top-left: OUR ILLUSTRATION / OUR CALCULATION / FILE FOOTAGE */
export const Honesty: React.FC<{text: string}> = ({text}) => (
	<div style={{position: 'absolute', left: 190, top: 56, fontFamily: F.label, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: C.dim, background: 'rgba(6,24,23,0.74)', padding: '6px 14px'}}>{text}</div>
);

/** source credit, top-right */
export const Credit: React.FC<{text: string}> = ({text}) => (
	<div style={{position: 'absolute', right: 64, top: 56, maxWidth: 900, textAlign: 'right', fontFamily: F.label, fontWeight: 700, fontSize: 28, color: C.dim, background: 'rgba(6,24,23,0.7)', padding: '4px 12px', letterSpacing: 1}}>
		{text}
	</div>
);

/** a place and date, spoken: set low-left in the serif, the way a film titles a location (no card, no box) */
export const Place: React.FC<{at: number; text: string; sub?: string; x?: number; y?: number; warm?: boolean; scrim?: boolean}> = ({at, text, sub, x = 190, y = 820, warm, scrim}) => {
	const f = useCurrentFrame();
	const o = tw(f, at, at + 18, 0, 1, ez.arrive);
	const ls = tw(f, at, at + 60, 14, 6, ez.arrive);
	return (
		<>
			{scrim ? (
				<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o, background: `radial-gradient(ellipse 1100px 520px at ${x + 300}px ${y + 70}px, rgba(10,15,24,0.68), rgba(10,15,24,0.35) 45%, transparent 75%)`}} />
			) : null}
		<div style={{position: 'absolute', left: x, top: y, opacity: o, textShadow: '0 3px 24px rgba(0,0,0,0.85)'}}>
			<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 76, color: warm ? '#fff3df' : C.ink, letterSpacing: ls}}>{text}</div>
			{sub ? <div style={{fontFamily: F.label, fontWeight: 700, fontSize: 38, color: warm ? C.sun : C.ice, letterSpacing: 4, marginTop: 2}}>{sub}</div> : null}
		</div>
		</>
	);
};

/** a short label that grows with its word (>= 44 px when the voice points at it) */
export const Label: React.FC<{at: number; text: string; x: number; y: number; size?: number; color?: string; sub?: string; align?: 'left' | 'center' | 'right'}> = ({
	at,
	text,
	x,
	y,
	size = 52,
	color = C.ink,
	sub,
	align = 'left',
}) => {
	const f = useCurrentFrame();
	const s = useSpring(at, 170, 20);
	if (f < at - 2) return null;
	const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(${tx}, ${(1 - s) * 18}px)`, opacity: Math.min(1, s * 1.4), textAlign: align}}>
			<div style={{display: 'inline-block', fontFamily: F.label, fontWeight: 800, fontSize: size, color, background: C.glass, padding: '4px 18px', letterSpacing: 1, whiteSpace: 'nowrap', borderLeft: `5px solid ${C.ice}`}}>{text}</div>
			{sub ? (
				<div>
					<span style={{display: 'inline-block', marginTop: 6, fontFamily: F.label, fontWeight: 700, fontSize: 34, color: C.dim, background: C.glass, padding: '2px 14px', whiteSpace: 'nowrap'}}>{sub}</span>
				</div>
			) : null}
		</div>
	);
};

/** a number that counts and lands on frame b */
export const Count: React.FC<{a: number; b: number; from: number; to: number; x: number; y: number; size?: number; unit?: string; prefix?: string; color?: string; sub?: string; align?: 'left' | 'center'; raw?: boolean}> = ({
	raw,
	a,
	b,
	from,
	to,
	x,
	y,
	size = 110,
	unit = '',
	prefix = '',
	color = C.ink,
	sub,
	align = 'left',
}) => {
	const f = useCurrentFrame();
	if (f < a - 6) return null;
	const v = tw(f, a, b, from, to, ez.sweep);
	const p = tw(f, a - 6, a + 8, 0, 1, ez.arrive);
	return (
		<div style={{position: 'absolute', left: x, top: y, opacity: p, transform: align === 'center' ? 'translateX(-50%)' : undefined, textAlign: align}}>
			<div style={{display: 'inline-block', fontFamily: F.mono, fontWeight: 700, fontSize: size, color, background: 'rgba(6,24,23,0.8)', borderLeft: `6px solid ${C.ice}`, padding: `0 ${Math.round(size * 0.2)}px`, lineHeight: 1.15, whiteSpace: 'nowrap'}}>
				{prefix ? <span style={{fontSize: size * 0.55, marginRight: size * 0.1}}>{prefix}</span> : null}
				{raw ? String(Math.round(v)) : Math.round(v).toLocaleString('en-IN')}
				{unit ? <span style={{fontSize: size * 0.45, marginLeft: size * 0.14}}>{unit}</span> : null}
			</div>
			{sub ? (
				<div>
					<span style={{display: 'inline-block', marginTop: 8, fontFamily: F.label, fontWeight: 700, fontSize: 40, color: C.dim, background: 'rgba(6,24,23,0.8)', padding: '2px 14px', whiteSpace: 'nowrap'}}>{sub}</span>
				</div>
			) : null}
		</div>
	);
};

/** a made shot never holds still: a steady push of about 1.2% a second (r01 freeze scan: maps and diagrams held 2-4 s) */
export const Drift: React.FC<{children: React.ReactNode; rate?: number; ox?: string}> = ({children, rate = 0.0002, ox = '50% 50%'}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{transform: `scale(${1 + rate * f})`, transformOrigin: ox}}>{children}</AbsoluteFill>;
};
