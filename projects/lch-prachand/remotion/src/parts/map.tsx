import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {IndiaMap, mapCam, project, type LonLat, type MapCamKey} from '../../../../../lib/remotion/map';
import {C, F} from '../theme';
import {Drift, ez, tw, useSpring} from './kit';

// India with the official boundary (lib/remotion/map, India point-of-view file; PLAYBOOK §9.6), recoloured to the
// film's cobalt and white: the shared map's gold edge turned to ice by a hue rotation on the map layer only.
export const LL = {
	drass: [75.75, 34.43] as LonLat,
	kargil: [76.13, 34.56] as LonLat,
	banihal: [75.2, 33.43] as LonLat,
	srinagar: [74.8, 34.08] as LonLat,
	jammu: [74.86, 32.73] as LonLat,
	leh: [77.58, 34.16] as LonLat,
	siachen: [77.1, 35.4] as LonLat,
	chennai: [80.28, 13.05] as LonLat,
	bengaluru: [77.59, 12.97] as LonLat,
	jodhpur: [73.02, 26.24] as LonLat,
	tumakuru: [77.1, 13.34] as LonLat,
	porbandar: [69.61, 21.64] as LonLat,
	north: [77.8, 35.6] as LonLat,
	south: [77.54, 8.07] as LonLat,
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
				<circle cx={x} cy={y - (1 - s) * 40} r={12 * (0.4 + 0.6 * s)} fill={col} stroke="#02060e" strokeWidth={4} />
			</svg>
			<div style={{position: 'absolute', left: left ? undefined : x + 32, right: left ? 1920 - x + 32 : undefined, top: y - 36, opacity: s, textAlign: left ? 'right' : 'left'}}>
				<div style={{display: 'inline-block', fontFamily: F.serif, fontWeight: 600, fontSize: 60, color: C.ink, background: 'rgba(2,8,20,0.8)', padding: '0 16px', whiteSpace: 'nowrap'}}>{p.label}</div>
				{p.sub ? (
					<div>
						<span style={{display: 'inline-block', marginTop: 6, fontFamily: F.label, fontWeight: 700, fontSize: 36, color: C.ice, background: 'rgba(2,8,20,0.8)', padding: '2px 12px', whiteSpace: 'nowrap', letterSpacing: 2}}>{p.sub}</span>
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
		<AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 50% 45%, #0b1a33, ${C.night})`}}>
			<Drift rate={0.00025}>
			<AbsoluteFill style={{filter: 'hue-rotate(170deg) saturate(1.7) brightness(2.3)'}}>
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
