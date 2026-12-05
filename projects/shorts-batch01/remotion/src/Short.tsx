import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {loadFont} from '@remotion/fonts';
import data from './shorts.json';

// Shorts Batch 01 (projects/shorts-batch01/plan.md). 1080×1920, 60 fps; everything a pure function of the frame.
// Spec: no logo outro (end 0.3 s after the last word); a framing change every 2.5–3.5 s; captions of 1–3 words,
// Inter Tight 800, ≥ 68 px, inside Y 62–74 % and X 8–82 % (clear of YouTube's title bar and the right-hand buttons);
// the SUBSCRIBE pill grows on the word "subscribe".
export const FPS = 60;
const AMBER = '#d29922';
const RED = '#f85149';
const SANS = "'Inter Tight', 'Helvetica Neue', Arial, sans-serif";

loadFont({family: 'Inter Tight', url: staticFile('fonts/inter-tight-latin-800-normal.woff2'), weight: '800'});
loadFont({family: 'Inter Tight', url: staticFile('fonts/inter-tight-latin-ext-800-normal.woff2'), weight: '800', unicodeRange: 'U+0100-024F, U+20A0-20CF'});

export type Shot = {src: string; at: number; from: number; dur: number; x?: number; y?: number; z0?: number; z1?: number;
	pan?: number; credit?: string; label?: string; still?: boolean; shade?: boolean};
export type Word = {w: string; s: number; e: number; line: number};
export type ShortData = {id: string; mix: string; voEnd: number; key: string[]; words: Word[]; shots: Shot[]; cap?: Record<string, string>};
export const SHORTS = data as unknown as ShortData[];
export const durationOf = (d: ShortData) => Math.round((d.voEnd + 0.3) * FPS);

const ShotView: React.FC<{s: Shot}> = ({s}) => {
	// the first shot opens at full strength: its first frame is what the Shorts feed shows before anyone taps
	const f = useCurrentFrame();
	const n = s.dur * FPS;
	const t = Math.min(1, f / n);
	// a steady push (and an optional sideways drift) through every shot, so nothing ever sits still
	const z = interpolate(t, [0, 1], [s.z0 ?? 1.04, s.z1 ?? 1.12], {easing: Easing.inOut(Easing.quad)});
	const px = (s.x ?? 0.5) + (s.pan ?? 0) * (t - 0.5);
	const style: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${px * 100}% ${(s.y ?? 0.5) * 100}%`,
		transform: `scale(${z})`, transformOrigin: `${px * 100}% ${(s.y ?? 0.5) * 100}%`, filter: 'contrast(1.06) saturate(1.1)'};
	const fadeIn = s.at === 0 ? 1 : interpolate(f, [0, 5], [0.0, 1], {extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{backgroundColor: '#000', opacity: fadeIn < 1 ? 0.6 + 0.4 * fadeIn : 1}}>
			{s.still ? <Img src={staticFile(`media/${s.src}`)} style={style} /> :
				<OffthreadVideo src={staticFile(`media/${s.src}`)} startFrom={Math.round(s.from * FPS)} muted style={style} />}
			{s.shade ? <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 54%, rgba(0,0,0,1) 62%, #000 100%)'}} /> : null}
			{s.label ? <div style={{position: 'absolute', top: 300, left: 86, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: 'rgba(255,255,255,0.85)',
				letterSpacing: 2, textShadow: '0 2px 8px #000'}}>{s.label}</div> : null}
			{s.credit ? <div style={{position: 'absolute', top: 250, left: 86, fontFamily: SANS, fontWeight: 800, fontSize: 30, color: 'rgba(255,255,255,0.8)',
				letterSpacing: 1.5, textShadow: '0 2px 8px #000'}}>{s.credit}</div> : null}
		</AbsoluteFill>
	);
};

// Captions: 1–3 words at a time, each word lit as it is said; numbers and key nouns in amber.
const makeChunks = (W: Word[]) => {
	const out: Word[][] = [];
	let cur: Word[] = [];
	W.forEach((w, i) => {
		cur.push(w);
		const next = W[i + 1];
		const end = /[,.?!]$/.test(w.w) || !next || cur.length >= 3 || (next && next.s - w.e > 0.25);
		if (end) { out.push(cur); cur = []; }
	});
	return out;
};

const Captions: React.FC<{d: ShortData}> = ({d}) => {
	const chunks = React.useMemo(() => makeChunks(d.words), [d]);
	const key = React.useMemo(() => new Set(d.key), [d]);
	const f = useCurrentFrame();
	const t = f / FPS;
	const c = chunks.find((ch, i) => t >= ch[0].s - 0.05 && t < (chunks[i + 1] ? chunks[i + 1][0].s - 0.05 : ch[ch.length - 1].e + 0.3));
	if (!c) return null;
	const age = t - (c[0].s - 0.05);
	const grow = interpolate(age, [0, 0.12], [0.9, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	// safe zone: X 8–82 % (86–886 px), Y 62–74 % (1190–1421 px); the block is centred in it
	return (
		<div style={{position: 'absolute', left: 86, width: 800, top: 1190, height: 231, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignContent: 'center', gap: '0 22px', transform: `scale(${grow})`}}>
				{c.map((w, i) => {
					const clean = w.w.replace(/[^\w'-]/g, '').toLowerCase();
					const said = t >= w.s - 0.03;
					const isKey = key.has(clean);
					const shown = (d.cap && d.cap[clean]) || w.w.replace(/[,.]$/, '');
					return (
						<span key={i} style={{fontFamily: SANS, fontWeight: 800, fontSize: 84, lineHeight: 1.06, textTransform: 'uppercase',
							color: said ? (isKey ? AMBER : '#FFFFFF') : 'rgba(255,255,255,0.55)', WebkitTextStroke: '9px #000', paintOrder: 'stroke fill',
							textShadow: '0 5px 16px rgba(0,0,0,0.8)'}}>{shown}</span>
					);
				})}
			</div>
		</div>
	);
};

const Grade: React.FC = () => (
	<AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.45) 100%)'}}>
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 72%, rgba(0,0,0,0.6) 100%)'}} />
	</AbsoluteFill>
);

// The SUBSCRIBE pill: grows on the word, gets one tap, then holds to the end (there is no outro after it).
const Subscribe: React.FC<{d: ShortData}> = ({d}) => {
	const at = (d.words.find((w) => w.w.toLowerCase().startsWith('subscribe'))?.s ?? d.voEnd - 2) - 0.1;
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = f / fps;
	if (t < at) return null;
	const grow = spring({frame: f - at * fps, fps, config: {damping: 13, stiffness: 170}});
	const tap = interpolate(t - at, [0.55, 0.65, 0.8], [1, 0.92, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const done = t - at > 0.65;
	return (
		<div style={{position: 'absolute', left: 86, width: 800, top: 960, display: 'flex', justifyContent: 'center'}}>
			<div style={{transform: `scale(${grow * tap})`, background: done ? '#30363d' : RED, color: '#e6edf3', fontFamily: SANS, fontWeight: 800,
				fontSize: 68, padding: '24px 60px', borderRadius: 999, letterSpacing: 2, boxShadow: '0 14px 40px rgba(0,0,0,0.6)'}}>{done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>
		</div>
	);
};

export const Short: React.FC<{id: string}> = ({id}) => {
	const d = SHORTS.find((x) => x.id === id) ?? SHORTS[0];
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			{d.shots.map((s, i) => (
				<Sequence key={i} from={Math.round(s.at * FPS)} durationInFrames={Math.round(s.dur * FPS)}>
					<ShotView s={s} />
				</Sequence>
			))}
			<Grade />
			<Captions d={d} />
			<Subscribe d={d} />
			<Audio src={staticFile(d.mix)} />
		</AbsoluteFill>
	);
};
