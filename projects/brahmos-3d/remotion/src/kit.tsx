import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import EDL from './edl.json';
import {ANCHORS} from './anchors';
import {C, F, H, W} from './theme';

// The film's kit: every value is a function of the frame (PLAYBOOK §10.2).

export type EdlClip = {name: string; kind: string; start: number; end: number; hard?: boolean; [k: string]: unknown};
export const CLIPS = (EDL as {clips: EdlClip[]}).clips;
export const clipOf = (name: string): EdlClip => {
	const c = CLIPS.find((k) => k.name === name);
	if (!c) throw new Error(`no clip ${name}`);
	return c;
};

export const ez = {
	cam: Easing.bezier(0.45, 0, 0.2, 1),
	arrive: Easing.bezier(0.16, 1, 0.3, 1),
	leave: Easing.bezier(0.7, 0, 0.84, 0),
	sweep: Easing.bezier(0.65, 0, 0.35, 1),
};
export const tw = (f: number, a: number, b: number, from: number, to: number, e: (t: number) => number = ez.cam): number =>
	interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const useSpring = (at: number, stiffness = 150, damping = 20): number => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: f - at, fps, config: {stiffness, damping}});
};

/** where a named 3D point of a clip falls on screen at film frame f (px), or null if it is behind the camera or
 * the clip has no such anchor; the render gives every second frame, so it is interpolated between them */
export const anchorAt = (clip: string, name: string, f: number): {x: number; y: number} | null => {
	const track = ANCHORS[clip]?.[name];
	if (!track) return null;
	const c = clipOf(clip);
	const rel = Math.max(0, Math.min(c.end - c.start - 1, f - c.start));
	let lo = Math.floor(rel);
	while (lo > 0 && !track[String(lo)]) lo--;
	let hi = Math.ceil(rel);
	const last = c.end - c.start;
	while (hi < last && !track[String(hi)]) hi++;
	const a = track[String(lo)] ?? track[String(hi)];
	const b = track[String(hi)] ?? a;
	if (!a || !b) return null;
	const t = hi > lo ? (rel - lo) / (hi - lo) : 0;
	if (a[2] < 0.5 || b[2] < 0.5) return null;
	const s = driftAt(clip, rel);
	return {x: W / 2 + ((a[0] + (b[0] - a[0]) * t) * W - W / 2) * s, y: H / 2 + ((a[1] + (b[1] - a[1]) * t) * H - H / 2) * s};
};

/** a slow push-in on the diagram clips whose 3D camera holds still for seconds (r01 review: no still over 1.5 s);
 * the clip's picture and its anchors scale together about the frame's centre */
export const DRIFT: Record<string, number> = {c17_radar: 0.06, c19_trade: 0.05};
export const driftAt = (clip: string, rel: number): number => {
	const z = DRIFT[clip];
	if (!z) return 1;
	const c = clipOf(clip);
	return 1 + z * Math.min(1, Math.max(0, rel / (c.end - c.start - 1)));
};

export type Pt = {clip: string; name: string} | {x: number; y: number} | {a: Pt; b: Pt; t: number};
export const ptAt = (p: Pt, f: number): {x: number; y: number} | null => {
	if ('a' in p) {
		const pa = ptAt(p.a, f);
		const pb = ptAt(p.b, f);
		return pa && pb ? {x: pa.x + (pb.x - pa.x) * p.t, y: pa.y + (pb.y - pa.y) * p.t} : null;
	}
	return 'clip' in p ? anchorAt(p.clip, p.name, f) : p;
};

/** the honesty tag, top-left, all film long (every shot is our 3D illustration) */
export const Honesty: React.FC<{text: string; y?: number}> = ({text, y = 52}) => (
	<div style={{position: 'absolute', left: 64, top: y, fontFamily: F.label, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: '#e9edf3', background: C.honesty, padding: '5px 14px'}}>{text}</div>
);

/** a tag on a part, the Telly way: a dot on the part, a thin line out, the name in a saffron box, an optional white
 * second line; it grows from the dot on its word */
export const Tag: React.FC<{at: number; on: Pt; text: string; sub?: string; dx?: number; dy?: number; size?: number}> = ({at, on, text, sub, dx = 150, dy = -120, size = 46}) => {
	const f = useCurrentFrame();
	const p = ptAt(on, f);
	// a point that has left the frame takes its tag with it (no line from off screen)
	if (!p || f < at || p.x < 24 || p.x > W - 24 || p.y < 24 || p.y > H - 24) return null;
	const line = tw(f, at, at + 12, 0, 1, ez.arrive);
	const box = tw(f, at + 6, at + 20, 0, 1, ez.arrive);
	const subK = tw(f, at + 14, at + 28, 0, 1, ez.arrive);
	// keep the box inside the frame (owner's phone and TV: nothing cut at an edge) and clear of the honesty label:
	// flip to the other side when the box would leave the frame, and keep its line's end between y 150 and H - 150
	const est = Math.max(text.length * size * 0.6, sub ? sub.length * size * 0.68 * 0.62 : 0) + 40;
	// decided once, at the tag's first frame, so a moving point never makes the tag jump sides
	const p0 = ptAt(on, at) ?? p;
	const sx = (dx < 0 && p0.x + dx - est < 60) || (dx > 0 && p0.x + dx + est > W - 60) ? -dx : dx;
	const sy = Math.min(H - 150, Math.max(150 + size * 0.75, p0.y + dy)) - p0.y;
	const ex = Math.max(sx < 0 ? 60 + est : 60, Math.min(sx < 0 ? W - 60 : W - 60 - est, p.x + sx * line));
	const ey = Math.min(H - 150, Math.max(150 + size * 0.75, p.y + sy * line));
	const left = sx < 0;
	return (
		<AbsoluteFill>
			<svg width={W} height={H} style={{position: 'absolute'}}>
				<line x1={p.x} y1={p.y} x2={ex} y2={ey} stroke="rgba(0,0,0,0.45)" strokeWidth={6} strokeLinecap="round" />
				<line x1={p.x} y1={p.y} x2={ex} y2={ey} stroke={C.line} strokeWidth={3} strokeLinecap="round" />
				<circle cx={p.x} cy={p.y} r={9 * Math.min(1, line * 2)} fill={C.tag} stroke={C.dark} strokeWidth={3} />
			</svg>
			<div style={{position: 'absolute', left: left ? undefined : ex + 6, right: left ? W - ex + 6 : undefined, top: ey - size * 0.75, textAlign: left ? 'right' : 'left', transformOrigin: left ? 'right center' : 'left center', transform: `scale(${0.7 + 0.3 * box})`, opacity: box}}>
				<div style={{display: 'inline-block', fontFamily: F.label, fontWeight: 800, fontSize: size, lineHeight: 1.12, color: C.tagInk, background: C.tag, padding: '2px 14px', letterSpacing: 0.5, whiteSpace: 'nowrap', boxShadow: '0 4px 14px rgba(0,0,0,0.35)'}}>{text}</div>
				{sub ? (
					<div style={{opacity: subK}}>
						<span style={{display: 'inline-block', marginTop: 4, fontFamily: F.label, fontWeight: 700, fontSize: Math.round(size * 0.68), color: C.subInk, background: C.sub, padding: '1px 12px', whiteSpace: 'nowrap', boxShadow: '0 4px 14px rgba(0,0,0,0.3)'}}>{sub}</span>
					</div>
				) : null}
			</div>
		</AbsoluteFill>
	);
};

/** a big number or phrase, top centre: white with a dark edge, an optional saffron second line; it rises and sharpens
 * with its word */
export const Big: React.FC<{at: number; text: string; sub?: string; y?: number; size?: number; x?: number; scrim?: boolean}> = ({at, text, sub, y = 110, size = 112, x = W / 2, scrim = false}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const k = tw(f, at, at + 16, 0, 1, ez.arrive);
	const s2 = tw(f, at + 10, at + 26, 0, 1, ez.arrive);
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - k) * 24}px) scale(${0.92 + 0.08 * k})`, opacity: k, textAlign: 'center', filter: `blur(${(1 - k) * 6}px)`}}>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: size, color: C.ink, letterSpacing: 1, whiteSpace: 'nowrap', textShadow: '0 0 2px #000, 0 3px 0 rgba(0,0,0,0.55), 0 8px 30px rgba(0,0,0,0.55)', WebkitTextStroke: '2px rgba(0,0,0,0.55)', ...(scrim ? {background: 'rgba(13,17,23,0.45)', borderRadius: 14, padding: '0 28px', boxShadow: '0 0 40px 18px rgba(13,17,23,0.3)'} : {})}}>{text}</div>
			{sub ? (
				<div style={{opacity: s2, marginTop: 6}}>
					<span style={{display: 'inline-block', fontFamily: F.label, fontWeight: 800, fontSize: Math.round(size * 0.42), color: C.tagInk, background: C.tag, padding: '2px 16px', letterSpacing: 1, whiteSpace: 'nowrap'}}>{sub}</span>
				</div>
			) : null}
		</div>
	);
};

/** a dimension line between two points, ticks at the ends, its words above the middle; it draws out from the middle */
export const Dim: React.FC<{at: number; a: Pt; b: Pt; text: string; sub?: string; lift?: number}> = ({at, a, b, text, sub, lift = 0}) => {
	const f = useCurrentFrame();
	const pa0 = ptAt(a, f);
	const pb0 = ptAt(b, f);
	if (!pa0 || !pb0 || f < at) return null;
	const pa = {x: pa0.x, y: pa0.y - lift};
	const pb = {x: pb0.x, y: pb0.y - lift};
	const k = tw(f, at, at + 22, 0, 1, ez.sweep);
	const mx = (pa.x + pb.x) / 2;
	const my = (pa.y + pb.y) / 2;
	const ax = mx + (pa.x - mx) * k;
	const ay = my + (pa.y - my) * k;
	const bx = mx + (pb.x - mx) * k;
	const by = my + (pb.y - my) * k;
	const ang = Math.atan2(pb.y - pa.y, pb.x - pa.x);
	const nx = -Math.sin(ang) * 18;
	const ny = Math.cos(ang) * 18;
	const t = tw(f, at + 14, at + 30, 0, 1, ez.arrive);
	return (
		<AbsoluteFill>
			<svg width={W} height={H} style={{position: 'absolute'}}>
				{[[ax, ay, bx, by], [ax - nx, ay - ny, ax + nx, ay + ny], [bx - nx, by - ny, bx + nx, by + ny]].map(([x1, y1, x2, y2], i) => (
					<g key={i} opacity={i === 0 ? 1 : k}>
						<line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(0,0,0,0.45)" strokeWidth={7} strokeLinecap="round" />
						<line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.line} strokeWidth={4} strokeLinecap="round" />
					</g>
				))}
			</svg>
			<div style={{position: 'absolute', left: mx, top: my - 96, transform: 'translateX(-50%)', opacity: t, textAlign: 'center'}}>
				<div style={{display: 'inline-block', fontFamily: F.label, fontWeight: 800, fontSize: 54, color: C.tagInk, background: C.tag, padding: '0 16px', whiteSpace: 'nowrap'}}>{text}</div>
				{sub ? (
					<div>
						<span style={{display: 'inline-block', marginTop: 4, fontFamily: F.label, fontWeight: 700, fontSize: 34, color: C.subInk, background: C.sub, padding: '1px 12px', whiteSpace: 'nowrap'}}>{sub}</span>
					</div>
				) : null}
			</div>
		</AbsoluteFill>
	);
};

/** one second counted, and the distance flown in it (B14, OUR CALCULATION): two numbers that run together */
export const SecondCount: React.FC<{a: number; b: number}> = ({a, b}) => {
	const f = useCurrentFrame();
	if (f < a - 8) return null;
	const k = tw(f, a, b, 0, 1, (t) => t);
	const p = tw(f, a - 8, a + 8, 0, 1, ez.arrive);
	const box = (big: string, small: string) => (
		<div style={{display: 'inline-flex', alignItems: 'baseline', gap: 14, fontFamily: F.mono, fontWeight: 700, fontSize: 120, color: C.ink, background: 'rgba(8,10,14,0.72)', padding: '0 26px', borderLeft: `8px solid ${C.tag}`}}>
			{big}
			<span style={{fontFamily: F.label, fontWeight: 800, fontSize: 52}}>{small}</span>
		</div>
	);
	return (
		<div style={{position: 'absolute', left: 120, top: 640, opacity: p, display: 'flex', flexDirection: 'column', gap: 18}}>
			{box((k * 1.0).toFixed(1), 'SECOND')}
			{box((k * 0.95).toFixed(2), 'KM')}
		</div>
	);
};

/** the silent subscribe pill over moving footage (3.5 s; CLAUDE.md: no mid-film slate or pause) */
export const SubscribePill: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const p = useSpring(at);
	const pr = useSpring(at + 40, 260, 16);
	if (f < at) return null;
	return (
		<div style={{position: 'absolute', left: 64, bottom: 90, transform: `translateY(${(1 - p) * 32}px)`, opacity: p, display: 'flex', alignItems: 'center', gap: 16, padding: '10px 14px 10px 12px', borderRadius: 999, background: 'rgba(8,10,14,0.88)', border: '2px solid rgba(255,255,255,0.16)'}}>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 52, height: 52, borderRadius: 999}} />
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, color: C.ink, letterSpacing: 0.8, whiteSpace: 'nowrap'}}>BE PRACTICAL WITH KISHORE</div>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, padding: '10px 22px', borderRadius: 999, color: pr > 0.5 ? C.ink : C.dark, background: pr > 0.5 ? C.red : C.ink}}>SUBSCRIBE</div>
		</div>
	);
};

/** the sign-off: the channel's name over the last shot */
export const SignOff: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	if (f < at) return null;
	const k = tw(f, at, at + 36, 0, 1, ez.arrive);
	return (
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: k, background: `rgba(6,8,12,${0.55 * k})`}}>
			<Img src={staticFile('brand/logo_square.png')} style={{width: 120, height: 120, borderRadius: 999, marginBottom: 26}} />
			<div style={{fontFamily: F.serif, fontWeight: 600, fontSize: 92, color: C.ink, letterSpacing: 3}}>Be Practical with Kishore</div>
			<div style={{fontFamily: F.label, fontWeight: 800, fontSize: 42, color: C.tag, letterSpacing: 8, marginTop: 10}}>STAY PRACTICAL</div>
		</AbsoluteFill>
	);
};
