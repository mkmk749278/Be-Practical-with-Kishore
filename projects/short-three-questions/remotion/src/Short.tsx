import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {loadFont} from '@remotion/fonts';
import words from './words.json';
import shots from './shots.json';

// The promotion Short (projects/short-three-questions/narration.md v4). Everything is a pure function of the frame.
export const FPS = 60;
const VO_END = 40.672;
export const DURATION = Math.round((VO_END + 1.2) * FPS);
const GOLD = '#F2C230';
const SANS = "'Inter Tight', 'Helvetica Neue', Arial, sans-serif";

loadFont({family: 'Inter Tight', url: staticFile('fonts/inter-tight-latin-800-normal.woff2'), weight: '800'});
loadFont({family: 'Inter Tight', url: staticFile('fonts/inter-tight-latin-ext-800-normal.woff2'), weight: '800', unicodeRange: 'U+0100-024F, U+20A0-20CF'});

type Shot = {src: string; at: number; from: number; dur: number; x?: number; y?: number; z0?: number; z1?: number; credit?: string; still?: boolean};
type Word = {w: string; s: number; e: number; line: number};
const W = words as Word[];
const S = shots as Shot[];

// Words the eye should catch: gold.
const KEY = new Set(['moon', 'jet', 'engine', 'medicines', 'china', 'carrier', 'catapult', 'hurt', 'answer', 'noise', 'reason',
	'machine', 'politics', 'hype', 'truth', 'respect', 'india', 'subscribe', 'miss']);

const ShotView: React.FC<{s: Shot}> = ({s}) => {
	const f = useCurrentFrame();
	const n = s.dur * FPS;
	const t = f / n;
	// a gentle push through every shot, plus a small punch on the cut so nothing sits still
	const z = interpolate(t, [0, 1], [s.z0 ?? 1.06, s.z1 ?? 1.16], {easing: Easing.inOut(Easing.quad)});
	const punch = interpolate(f, [0, 6], [1.04, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const style: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${(s.x ?? 0.5) * 100}% ${(s.y ?? 0.5) * 100}%`,
		transform: `scale(${z * punch})`, filter: 'contrast(1.12) saturate(1.2)', transformOrigin: `${(s.x ?? 0.5) * 100}% ${(s.y ?? 0.5) * 100}%`};
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			{s.still ? <Img src={staticFile(`media/${s.src}`)} style={style} /> :
				<OffthreadVideo src={staticFile(`media/${s.src}`)} startFrom={Math.round(s.from * FPS)} muted style={style} />}
			{s.credit ? <div style={{position: 'absolute', top: 150, left: 48, fontFamily: SANS, fontWeight: 800, fontSize: 26, color: 'rgba(255,255,255,0.75)',
				letterSpacing: 1, textShadow: '0 2px 6px #000'}}>{s.credit}</div> : null}
		</AbsoluteFill>
	);
};

// Captions: 1–3 words at a time, the spoken word lit; big enough for a 65-year-old on a phone.
const chunks = (() => {
	const out: Word[][] = [];
	let cur: Word[] = [];
	W.forEach((w, i) => {
		cur.push(w);
		const next = W[i + 1];
		const end = /[,.?!]$/.test(w.w) || !next || next.line !== w.line || (cur.length >= 3 && !(cur.length === 3 && next && /[,.?!]$/.test(next.w) && next.line === w.line)) || (next && next.s - w.e > 0.25);
		if (end) { out.push(cur); cur = []; }
	});
	return out;
})();

const Captions: React.FC = () => {
	const f = useCurrentFrame();
	const t = f / FPS;
	const c = chunks.find((ch, i) => t >= ch[0].s - 0.05 && t < (chunks[i + 1] ? chunks[i + 1][0].s - 0.05 : ch[ch.length - 1].e + 0.4));
	if (!c || t > 37.3) return null;
	const age = t - (c[0].s - 0.05);
	const pop = interpolate(age, [0, 0.12], [0.86, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))});
	return (
		<AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 1180}}>
			<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 26px', maxWidth: 940, transform: `scale(${pop})`}}>
				{c.map((w, i) => {
					const clean = w.w.replace(/[^\w']/g, '').toLowerCase();
					const said = t >= w.s - 0.03;
					const key = KEY.has(clean);
					return (
						<span key={i} style={{fontFamily: SANS, fontWeight: 800, fontSize: key ? 108 : 96, lineHeight: 1.08, textTransform: 'uppercase',
							color: said ? (key ? GOLD : '#FFFFFF') : 'rgba(255,255,255,0.55)', WebkitTextStroke: '10px #000', paintOrder: 'stroke fill',
							textShadow: '0 6px 18px rgba(0,0,0,0.85)'}}>{w.w.replace(/[,.]$/, '')}</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

const Grade: React.FC = () => (
	<AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)'}}>
		<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.6) 78%, rgba(0,0,0,0.75) 100%)'}} />
	</AbsoluteFill>
);

// "hit subscribe now": the red button grows on the word and gets a tap.
const SUB_AT = (W.find((w) => w.w.toLowerCase().startsWith('subscribe'))?.s ?? 32) - 0.15;
const Subscribe: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = f / fps;
	if (t < SUB_AT - 0.1 || t > 37.4) return null;
	const grow = spring({frame: f - SUB_AT * fps, fps, config: {damping: 12, stiffness: 160}});
	const tap = interpolate(t - SUB_AT, [0.55, 0.65, 0.8], [1, 0.9, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const done = t - SUB_AT > 0.65;
	const ring = interpolate(t - SUB_AT, [0.62, 1.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 860}}>
			<div style={{position: 'relative', transform: `scale(${grow * tap})`}}>
				<div style={{position: 'absolute', inset: -20, borderRadius: 999, border: `6px solid ${done ? '#fff' : '#FF0000'}`, opacity: 1 - ring, transform: `scale(${1 + ring * 0.35})`}} />
				<div style={{background: done ? '#3A3A3A' : '#FF0000', color: '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 72, padding: '28px 64px', borderRadius: 999,
					letterSpacing: 2, boxShadow: '0 14px 40px rgba(0,0,0,0.6)'}}>{done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>
			</div>
		</AbsoluteFill>
	);
};

const EndCard: React.FC = () => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const a = spring({frame: f, fps, config: {damping: 16}});
	const drift = interpolate(f, [0, 4.5 * fps], [1, 1.08]);
	const glow = 0.35 + 0.25 * Math.sin(f / 18);
	return (
		<AbsoluteFill style={{background: '#0D0E11', justifyContent: 'center', alignItems: 'center', opacity: interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp'})}}>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 520, height: 520, transform: `scale(${(0.9 + a * 0.1) * drift})`, filter: `drop-shadow(0 0 ${30 + glow * 40}px rgba(242,194,48,${glow}))`}} />
			<div style={{marginTop: 50, fontFamily: SANS, fontWeight: 800, fontSize: 64, color: GOLD, letterSpacing: 3, opacity: a, transform: `translateY(${(1 - a) * 30}px) scale(${drift})`}}>STAY PRACTICAL.</div>
		</AbsoluteFill>
	);
};

export const Short: React.FC = () => {
	const END_AT = 37.35;
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			{S.map((s, i) => (
				<Sequence key={i} from={Math.round(s.at * FPS)} durationInFrames={Math.round(s.dur * FPS)}>
					<ShotView s={s} />
				</Sequence>
			))}
			<Grade />
			<Captions />
			<Subscribe />
			<Sequence from={Math.round(END_AT * FPS)}><EndCard /></Sequence>
			<Audio src={staticFile('media/mix.wav')} />
		</AbsoluteFill>
	);
};
