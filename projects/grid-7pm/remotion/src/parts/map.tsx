import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {IndiaMap, mapCam, project, type LonLat, type MapCamKey} from '../../../../../lib/remotion/map';
import {C, F} from '../theme';
import {ez, tw, useSpring} from './kit';

// India map with the official boundary (lib/remotion/map, India point-of-view file; PLAYBOOK §9.6), lying on the
// control-room desk: dark land, our pins and labels in the film's own type.
export const LL = {
	dadri: [77.61, 28.6] as LonLat, // NTPC Dadri, Uttar Pradesh
	maithon: [86.82, 23.78] as LonLat, // Maithon, Jharkhand
	andal: [87.2, 23.6] as LonLat, // Andal, West Bengal
	ramagundam: [79.46, 18.76] as LonLat, // Telangana
	farakka: [87.9, 24.77] as LonLat, // West Bengal
	jhajjar: [76.66, 28.6] as LonLat, // Haryana
	kurnool: [78.04, 15.83] as LonLat, // Andhra Pradesh
	pinnapuram: [78.26, 15.61] as LonLat,
	tehri: [78.48, 30.38] as LonLat, // Uttarakhand
	delhi: [77.21, 28.61] as LonLat,
	// framing only: the official outline's north and south ends, so an establishing map shows all of India (cut audit r03)
	north: [77.8, 35.6] as LonLat,
	south: [77.54, 8.07] as LonLat,
};

export type Pin = {ll: LonLat; at: number; label: string; sub?: string; side?: 'left' | 'right'; color?: string; gauge?: number};

const PinMark: React.FC<{p: Pin; cam: {x: number; y: number; zoom: number}}> = ({p, cam}) => {
	const f = useCurrentFrame();
	const s = useSpring(p.at, 170, 14);
	if (f < p.at) return null;
	const [mx, my] = project(p.ll);
	const x = 960 + (mx - cam.x) * cam.zoom;
	const y = 540 + (my - cam.y) * cam.zoom;
	const col = p.color ?? C.accent;
	const ring = ((f - p.at) % 90) / 90;
	const left = p.side === 'left';
	const g = p.gauge === undefined ? 0 : tw(f, p.at + 10, p.at + 50, 100, p.gauge, ez.sweep);
	return (
		<>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<circle cx={x} cy={y} r={10 + ring * 40} fill="none" stroke={col} strokeWidth={3} opacity={(1 - ring) * 0.7} />
				<circle cx={x} cy={y - (1 - s) * 40} r={13 * (0.4 + 0.6 * s)} fill={col} stroke="#0b0d10" strokeWidth={4} />
			</svg>
			<div style={{position: 'absolute', left: left ? undefined : x + 34, right: left ? 1920 - x + 34 : undefined, top: y - 34, opacity: s, textAlign: left ? 'right' : 'left'}}>
				<div style={{display: 'inline-block', fontFamily: F.label, fontWeight: 800, fontSize: 48, color: C.ink, background: 'rgba(3,7,13,0.82)', padding: '2px 14px', whiteSpace: 'nowrap'}}>{p.label}</div>
				{p.sub ? (
					<div>
						<span style={{display: 'inline-block', marginTop: 6, fontFamily: F.label, fontWeight: 700, fontSize: 36, color: C.dim, background: 'rgba(3,7,13,0.82)', padding: '2px 12px', whiteSpace: 'nowrap'}}>{p.sub}</span>
					</div>
				) : null}
				{p.gauge !== undefined ? (
					<div style={{marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 12, background: 'rgba(3,7,13,0.82)', padding: '6px 12px'}}>
						<div style={{width: 200, height: 22, background: '#2a2f37', position: 'relative'}}>
							<div style={{position: 'absolute', left: 0, top: 0, height: 22, width: 2 * g, background: col}} />
							<div style={{position: 'absolute', left: 110, top: -6, width: 4, height: 34, background: C.fail}} />
						</div>
						<span style={{fontFamily: F.mono, fontWeight: 700, fontSize: 44, color: col}}>{Math.round(g)}%</span>
					</div>
				) : null}
			</div>
		</>
	);
};

export const MapScene: React.FC<{keys: MapCamKey[]; pins: Pin[]; reveal?: number}> = ({keys, pins, reveal = 0}) => {
	const f = useCurrentFrame();
	const cam = mapCam(keys, f);
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 50% 45%, #121820, ${C.night})`}}>
			<IndiaMap cam={cam} reveal={tw(f, reveal, reveal + 30, 0, 1, ez.arrive)} />
			{pins.map((p, i) => (
				<PinMark key={i} p={p} cam={cam} />
			))}
		</AbsoluteFill>
	);
};
