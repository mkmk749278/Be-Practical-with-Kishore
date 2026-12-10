import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {IndiaMap, mapCam, project, type LonLat, type MapCamKey} from '../../../../../lib/remotion/map';
import {C, F} from '../theme';
import {Drift, ez, tw, useSpring} from './kit';

// India with the official boundary (lib/remotion/map, India point-of-view file; PLAYBOOK §9.6) in the shared map's
// own gold edge, which already reads as the film's brass, on a deep teal ground.
export const LL = {
	bengaluru: [77.59, 12.97] as LonLat,
	noida: [77.39, 28.54] as LonLat,
	nanjangud: [76.68, 12.12] as LonLat,
	mysuru: [76.64, 12.3] as LonLat,
	dholera: [72.19, 22.25] as LonLat,
	tamilnadu: [78.4, 11.1] as LonLat,
	delhi: [77.21, 28.61] as LonLat,
};

export type Pin = {ll: LonLat; at: number; label: string; sub?: string; side?: 'left' | 'right'; color?: string};
export type Route = {pts: LonLat[]; at: number; dur?: number};

const toScreen = (ll: LonLat, cam: {x: number; y: number; zoom: number}) => {
	const [mx, my] = project(ll);
	return [960 + (mx - cam.x) * cam.zoom, 540 + (my - cam.y) * cam.zoom];
};

const PinMark: React.FC<{p: Pin; cam: {x: number; y: number; zoom: number}}> = ({p, cam}) => {
	const f = useCurrentFrame();
	const s = useSpring(p.at, 170, 16);
	if (f < p.at) return null;
	const [x, y] = toScreen(p.ll, cam);
	const col = p.color ?? C.ice;
	const ring = ((f - p.at) % 90) / 90;
	const left = p.side === 'left';
	return (
		<>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<circle cx={x} cy={y} r={10 + ring * 40} fill="none" stroke={col} strokeWidth={3} opacity={(1 - ring) * 0.7} />
				<circle cx={x} cy={y - (1 - s) * 40} r={12 * (0.4 + 0.6 * s)} fill={col} stroke="#061817" strokeWidth={4} />
			</svg>
			<div style={{position: 'absolute', left: left ? undefined : x + 32, right: left ? 1920 - x + 32 : undefined, top: y - 36, opacity: s, textAlign: left ? 'right' : 'left'}}>
				<div style={{display: 'inline-block', fontFamily: F.serif, fontWeight: 600, fontSize: 60, color: C.ink, background: 'rgba(6,24,23,0.82)', padding: '0 16px', whiteSpace: 'nowrap'}}>{p.label}</div>
				{p.sub ? (
					<div>
						<span style={{display: 'inline-block', marginTop: 6, fontFamily: F.label, fontWeight: 700, fontSize: 36, color: C.ice, background: 'rgba(6,24,23,0.82)', padding: '2px 12px', whiteSpace: 'nowrap', letterSpacing: 2}}>{p.sub}</span>
					</div>
				) : null}
			</div>
		</>
	);
};

export const MapScene: React.FC<{keys: MapCamKey[]; pins: Pin[]; routes?: Route[]}> = ({keys, pins, routes = []}) => {
	const f = useCurrentFrame();
	const cam = mapCam(keys, f);
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 45% 40%, #1d5753, ${C.night})`}}>
			<Drift rate={0.00025}>
			<AbsoluteFill style={{filter: 'none'}}>
				<IndiaMap cam={cam} reveal={tw(f, 0, 30, 0.3, 1, ez.arrive)} />
			</AbsoluteFill>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				{routes.map((r, i) => {
					const pts = r.pts.map((p) => toScreen(p, cam));
					const d = pts.map((p, j) => `${j ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');
					let len = 0;
					for (let j = 1; j < pts.length; j++) len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
					const k = tw(f, r.at, r.at + (r.dur ?? 50), 0, 1, ez.sweep);
					return <path key={i} d={d} fill="none" stroke={C.ink} strokeWidth={5} strokeDasharray={`${len * k} ${len}`} strokeLinecap="round" opacity={0.9} />;
				})}
			</svg>
			{pins.map((p, i) => (
				<PinMark key={i} p={p} cam={cam} />
			))}
			</Drift>
		</AbsoluteFill>
	);
};
