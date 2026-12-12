import React from 'react';
import {geoGraticule10, geoInterpolate, geoOrthographic, geoPath} from 'd3-geo';
import {useCurrentFrame} from 'remotion';
import {ez, tw} from './kit';
import {C, F} from '../theme';
import {WORLD} from './worldGeo';

type LL = [number, number];
const GRAT = geoGraticule10();

/** one turn of the globe (engine v2 spec, owner 12 DEC): from the engine's maker to the Tejas's home, the route drawn
 * as the planet turns; India in its official boundary (Natural Earth India view). Monotonic, a pure function of the frame. */
export const Globe: React.FC<{
	dur: number;
	from: LL;
	to: LL;
	fromLabel: string;
	toLabel: string;
	turnAt: number;
	turnLen: number;
	toAt: number;
}> = ({dur, from, to, fromLabel, toLabel, turnAt, turnLen, toAt}) => {
	const f = useCurrentFrame();
	const k = tw(f, turnAt, turnAt + turnLen, 0, 1, ez.sweep);
	const centre = geoInterpolate(from, to)(k) as LL;
	const zoom = tw(f, 0, dur, 1.0, 1.08, ez.lin);
	const R = 470 * zoom;
	const proj = geoOrthographic().scale(R).translate([960, 560]).rotate([-centre[0], -centre[1]]).clipAngle(90);
	const path = geoPath(proj);
	const draw = tw(f, turnAt, turnAt + turnLen * 1.05, 0, 1, ez.sweep);
	const line = {type: 'LineString' as const, coordinates: Array.from({length: 65}, (_, i) => geoInterpolate(from, to)((i / 64) * draw))};
	const pin = (ll: LL, label: string, at: number, color: string, side: 1 | -1) => {
		const p = proj(ll);
		const vis = geoPath(proj)({type: 'Point', coordinates: ll});
		if (!p || !vis) return null;
		const o = tw(f, at, at + 24, 0, 1, ez.arrive);
		return (
			<div style={{position: 'absolute', left: p[0], top: p[1], opacity: o}}>
				<div style={{position: 'absolute', left: -13, top: -13, width: 26, height: 26, borderRadius: 13, background: color, boxShadow: `0 0 0 8px ${color}33`}} />
				<div style={{position: 'absolute', top: -34, ...(side > 0 ? {left: 30} : {right: 30}), whiteSpace: 'nowrap', fontFamily: F.label, fontWeight: 800, fontSize: 46, color: C.ink, background: 'rgba(8,12,16,0.72)', padding: '6px 16px', borderRadius: 6}}>{label}</div>
			</div>
		);
	};
	return (
		<div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 52%, ${C.slateLift} 0%, ${C.night} 70%)`}}>
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<circle cx={960} cy={560} r={R} fill="#0f1a26" stroke="rgba(225,236,245,0.25)" strokeWidth={2} />
				<path d={path(GRAT) ?? ''} fill="none" stroke="rgba(225,236,245,0.07)" strokeWidth={1.5} />
				{WORLD.features.map((c, i) => {
					const d = path(c);
					if (!d) return null;
					const ind = c.properties.iso === 'IND';
					const usa = c.properties.iso === 'USA';
					return <path key={i} d={d} fill={ind ? 'rgba(255,162,58,0.55)' : usa ? 'rgba(159,176,192,0.55)' : '#2a3a4a'} stroke={ind ? C.amber : usa ? C.steel : 'rgba(225,236,245,0.18)'} strokeWidth={ind || usa ? 2.5 : 1} />;
				})}
				<path d={path(line) ?? ''} fill="none" stroke={C.steel} strokeWidth={7} strokeLinecap="round" />
			</svg>
			{pin(from, fromLabel, 0, C.steel, -1)}
			{pin(to, toLabel, toAt, C.amber, 1)}
		</div>
	);
};
