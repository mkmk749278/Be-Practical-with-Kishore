import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {ez, tw, useSpring} from './kit';

// Drawings on the plant drawing sheet under the work lamp (ch.2, ch.3). Pencil and ink on paper: the lines draw on,
// the numbers are stamped, every mark lands on its word.

const INK = '#1d232b';
const PX0 = 260;
const PX1 = 1660;
const PY0 = 260; // 100 %
const PY1 = 820; // 0 %
const lx = (h: number) => PX0 + ((PX1 - PX0) * h) / 24;
const ly = (pct: number) => PY1 - ((PY1 - PY0) * pct) / 100;

/** a coal unit's output through one day, as % of full power: flat (the old job), or the new job's noon dip and evening climb */
const loadAt = (h: number, bend: number, floor: number): number => {
	// the dip: down from 9 AM to the floor by 11, held to 3 PM, back up hard from 5 to 7 PM
	const down = Math.min(1, Math.max(0, (h - 9) / 2));
	const up = Math.min(1, Math.max(0, (h - 17) / 2));
	const dip = down * (1 - up);
	return 100 - bend * (100 - floor) * dip;
};

const pathFor = (bend: number, floor: number, to = 24): string => {
	let d = '';
	for (let k = 0; k <= 96; k++) {
		const h = (to * k) / 96;
		d += `${k === 0 ? 'M' : 'L'}${lx(h).toFixed(1)} ${ly(loadAt(h, bend, floor)).toFixed(1)}`;
	}
	return d;
};

/**
 * S57–S62: the unit's output line on the sheet. Flat at full power, then (from `bendAt`) it learns the noon dip and the
 * evening climb; the floor gauge lines arrive (dashed 40% "RULES", solid 55% "MOST UNITS") and the dip bottoms out on 55.
 */
export const LoadLine: React.FC<{drawAt: number; bendAt?: number; climbAt?: number; rules?: number; most?: number}> = ({drawAt, bendAt, climbAt, rules, most}) => {
	const f = useCurrentFrame();
	const draw = tw(f, drawAt, drawAt + 50, 0, 1, ez.sweep);
	const bendDown = bendAt === undefined ? 0 : tw(f, bendAt, bendAt + 40, 0, 1, ez.sweep);
	const floor = most !== undefined && f >= most ? tw(f, most, most + 30, 40, 55, ez.arrive) : 40;
	const climbGlow = climbAt === undefined ? 0 : tw(f, climbAt, climbAt + 20, 0, 1, ez.arrive);
	const rp = rules === undefined ? 0 : tw(f, rules, rules + 24, 0, 1, ez.arrive);
	const mp = most === undefined ? 0 : tw(f, most, most + 24, 0, 1, ez.arrive);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* axes in pencil */}
			<path d={`M${PX0} ${PY0 - 30}V${PY1}H${PX1 + 20}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.7} />
			{[0, 6, 12, 18, 24].map((h) => (
				<text key={h} x={lx(h)} y={PY1 + 50} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={34} fill={INK} opacity={0.8}>
					{h === 0 || h === 24 ? '12 AM' : h === 12 ? 'NOON' : h === 6 ? '6 AM' : '6 PM'}
				</text>
			))}
			<text x={PX0 - 24} y={ly(100) + 12} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={34} fill={INK}>
				100%
			</text>
			{/* the floors */}
			{rp > 0 ? (
				<g opacity={rp}>
					<line x1={PX0} y1={ly(40)} x2={PX0 + (PX1 - PX0) * rp} y2={ly(40)} stroke="#2a6db0" strokeWidth={4} strokeDasharray="18 12" />
					<text x={PX1} y={ly(40) - 18} textAnchor="end" fontFamily={F.label} fontWeight={800} fontSize={40} fill="#2a6db0">
						40% RULES
					</text>
				</g>
			) : null}
			{mp > 0 ? (
				<g opacity={mp}>
					<line x1={PX0} y1={ly(55)} x2={PX0 + (PX1 - PX0) * mp} y2={ly(55)} stroke="#b0402a" strokeWidth={6} />
					<text x={PX1} y={ly(55) - 18} textAnchor="end" fontFamily={F.label} fontWeight={800} fontSize={40} fill="#b0402a">
						55% MOST UNITS
					</text>
				</g>
			) : null}
			{/* the line itself: ink, drawn on */}
			<path d={pathFor(bendDown, floor, 24 * draw)} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
			{climbGlow > 0 ? (
				<path
					d={(() => {
						let d = '';
						for (let k = 0; k <= 24; k++) {
							const h = 17 + (2.2 * k) / 24;
							d += `${k === 0 ? 'M' : 'L'}${lx(h).toFixed(1)} ${ly(loadAt(h, bendDown, floor)).toFixed(1)}`;
						}
						return d;
					})()}
					stroke={C.sodium}
					strokeWidth={14}
					opacity={climbGlow}
					fill="none"
					strokeLinecap="round"
				/>
			) : null}
		</svg>
	);
};

/** S53–S56: the four rules of the old job, one per beat, laid on the still water */
export const OldJob: React.FC<{beats: number[]}> = ({beats}) => {
	const f = useCurrentFrame();
	const words = ['RUN STEADY', 'DAY AND NIGHT', 'FULL POWER', 'NEVER MOVE'];
	return (
		<AbsoluteFill>
			{words.map((w, i) => {
				const p = tw(f, beats[i], beats[i] + 14, 0, 1, ez.arrive);
				if (p <= 0) return null;
				return (
					<div key={w} style={{position: 'absolute', left: 140, top: 150 + i * 120, opacity: p, transform: `translateX(${(1 - p) * -24}px)`, fontFamily: F.label, fontWeight: 800, fontSize: 84, color: i === 3 ? C.accent : C.ink, letterSpacing: 4, textShadow: '0 6px 30px rgba(0,0,0,0.85)', background: 'rgba(3,7,13,0.5)', padding: '0 18px'}}>
						{w}
					</div>
				);
			})}
		</AbsoluteFill>
	);
};

/** S68: flame bars climbing over the DCS boiler mimic (drawn overlay, bottom right) */
export const FlameBars: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<rect x={1380} y={520} width={420} height={330} fill="rgba(3,7,13,0.78)" />
			{Array.from({length: 8}, (_, i) => {
				const target = 0.55 + 0.45 * random(`fb${i}`);
				const h = tw(f, at + i * 4, at + 40 + i * 4, 0.15, target, ez.arrive) * (0.94 + 0.06 * Math.sin(f / 3 + i));
				return <rect key={i} x={1410 + i * 49} y={820 - 270 * h} width={34} height={270 * h} fill={i % 2 ? C.sodium : C.accent} />;
			})}
			<text x={1590} y={575} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={40} fill={C.ink}>
				FIRING RATE
			</text>
		</svg>
	);
};

/** S69–S70 over the H1 hero: the fire's heat (amber) races ahead; the steam (cyan) lags behind it */
export const Lag: React.FC<{steamAt: number; hotAt: number}> = ({steamAt, hotAt}) => {
	const f = useCurrentFrame();
	const fire = tw(f, steamAt - 30, hotAt + 60, 0, 1, ez.sweep);
	const steam = tw(f, steamAt, hotAt + 160, 0, 0.62, ez.sweep);
	const bar = (y: number, v: number, col: string, txt: string) => (
		<g>
			<rect x={140} y={y} width={900} height={34} fill="rgba(3,7,13,0.78)" />
			<rect x={140} y={y} width={900 * v} height={34} fill={col} />
			<text x={140} y={y - 14} fontFamily={F.label} fontWeight={800} fontSize={44} fill={col}>
				{txt}
			</text>
		</g>
	);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{bar(190, fire, C.sodium, 'FIRE')}
			{bar(330, steam, C.cyan, 'STEAM')}
		</svg>
	);
};

/**
 * S73–S76: the IGEF test run, three indicators drawn on the sheet: the flame stutters; the flue-gas thermometer drops
 * below the "ACID DEW POINT" line; a bearing's vibration trace grows.
 */
export const LowLoadSigns: React.FC<{flame: number; acid: number; shake: number}> = ({flame, acid, shake}) => {
	const f = useCurrentFrame();
	const fp = useSpring(flame, 160, 18);
	const ap = useSpring(acid, 160, 18);
	const sp = useSpring(shake, 160, 18);
	const flick = f > flame ? 0.55 + 0.45 * Math.abs(Math.sin(f / 2.3) * Math.sin(f / 5.1)) : 1;
	const merc = tw(f, acid + 6, acid + 70, 0.72, 0.36, ez.sweep);
	const amp = tw(f, shake + 6, shake + 80, 6, 46, ez.sweep);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{/* flame */}
			<g opacity={fp} transform="translate(420 560)">
				<path d={`M0 ${120} C-70 40 -40 -40 0 ${-120 * flick} C40 -40 70 40 0 120Z`} fill={C.sodium} opacity={0.9 * flick} />
				<path d={`M0 ${110} C-34 50 -20 0 0 ${-60 * flick} C20 0 34 50 0 110Z`} fill={C.noon} opacity={flick} />
				<text y={210} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={44} fill={INK}>
					FLAME FLICKERS
				</text>
			</g>
			{/* thermometer */}
			<g opacity={ap} transform="translate(960 300)">
				<rect x={-30} y={0} width={60} height={440} rx={30} fill="#f7f3ea" stroke={INK} strokeWidth={5} />
				<rect x={-16} y={440 - 420 * merc} width={32} height={420 * merc} fill="#b0402a" />
				<line x1={-150} y1={440 - 420 * 0.48} x2={90} y2={440 - 420 * 0.48} stroke="#2a6db0" strokeWidth={5} strokeDasharray="14 10" />
				<text x={-160} textAnchor="end" y={440 - 420 * 0.48 + 14} fontFamily={F.label} fontWeight={800} fontSize={40} fill="#2a6db0">
					ACID DEW POINT
				</text>
				<text y={510} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={44} fill={INK}>
					EXHAUST GAS
				</text>
			</g>
			{/* vibration */}
			<g opacity={sp} transform="translate(1340 560)">
				<path
					d={Array.from({length: 61}, (_, i) => `${i === 0 ? 'M' : 'L'}${i * 6} ${Math.sin(i * 1.3 + f / 2) * amp * (0.6 + 0.4 * random(`v${i}`))}`).join(' ')}
					stroke={INK}
					strokeWidth={5}
					fill="none"
				/>
				<text x={180} y={150} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={44} fill={INK}>
					BEARING SHAKES
				</text>
			</g>
		</svg>
	);
};

/** S78: a big plant switch flips OFF on "off", ON on "six" */
export const Switch: React.FC<{off: number; on: number}> = ({off, on}) => {
	const f = useCurrentFrame();
	const a = f < on ? tw(f, off, off + 10, 0, 1, ez.arrive) : 1 - tw(f, on, on + 10, 0, 1, ez.arrive);
	const ang = -35 + 70 * a;
	const isOn = a < 0.5;
	return (
		<div style={{position: 'absolute', left: 1360, top: 220}}>
			<div style={{position: 'relative', width: 320, height: 460, background: 'linear-gradient(180deg,#3b4049,#23272e)', border: '6px solid #15181c', borderRadius: 18, boxShadow: '0 30px 70px rgba(0,0,0,0.7)'}}>
				<div style={{position: 'absolute', left: 145, top: 140, width: 30, height: 180, background: '#c9c9c4', borderRadius: 14, transformOrigin: '50% 100%', transform: `rotate(${ang}deg)`, boxShadow: '0 6px 14px rgba(0,0,0,0.6)'}} />
				<div style={{position: 'absolute', left: 120, top: 290, width: 80, height: 80, borderRadius: 40, background: '#15181c'}} />
				<div style={{position: 'absolute', left: 0, width: 320, top: 380, textAlign: 'center', fontFamily: F.label, fontWeight: 800, fontSize: 56, color: isOn ? C.green : C.fail}}>{isOn ? 'ON' : 'OFF'}</div>
			</div>
		</div>
	);
};

/** S80–S81: tick marks flash on the weld, one per thermal cycle (up to 16, G28) */
export const Ticks: React.FC<{at: number; n?: number}> = ({at, n = 16}) => {
	const f = useCurrentFrame();
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			{Array.from({length: n}, (_, i) => {
				const t = at + i * 5;
				const p = tw(f, t, t + 6, 0, 1, ez.arrive);
				const flash = tw(f, t, t + 4, 1, 0, (x) => x);
				return p > 0 ? <rect key={i} x={1240 + (i % 8) * 64} y={180 + Math.floor(i / 8) * 110} width={34} height={86} fill={flash > 0.2 ? C.noon : C.sodium} opacity={0.95} /> : null;
			})}
			{f >= at + n * 5 ? (
				<text x={1240} y={460} fontFamily={F.mono} fontWeight={700} fontSize={64} fill={C.ink} stroke="rgba(3,7,13,0.9)" strokeWidth={10} paintOrder="stroke">
					UP TO 16 CYCLES
				</text>
			) : null}
		</svg>
	);
};

/** S89–S90: a dial gauge "FATIGUE" on the header, the needle creeping (drawn) */
export const FatigueDial: React.FC<{at: number}> = ({at}) => {
	const f = useCurrentFrame();
	const p = useSpring(at, 140, 18);
	const needle = tw(f, at + 10, at + 300, -120, -30, (t) => t);
	return (
		<div style={{position: 'absolute', left: 1300, top: 170, opacity: p, transform: `scale(${0.85 + 0.15 * p})`}}>
			<svg width={440} height={440} viewBox="-120 -120 240 240">
				<circle r={112} fill="#2b2f36" />
				<circle r={102} fill="#f2ede2" />
				<path d="M-84 48 A97 97 0 1 1 84 48" stroke="#d8c6a4" strokeWidth={14} fill="none" />
				<path d="M40 -86 A97 97 0 0 1 84 48" stroke="#b0402a" strokeWidth={14} fill="none" />
				{Array.from({length: 11}, (_, i) => {
					const a = ((-120 + i * 24) * Math.PI) / 180;
					return <line key={i} x1={Math.sin(a) * 74} y1={-Math.cos(a) * 74} x2={Math.sin(a) * 88} y2={-Math.cos(a) * 88} stroke={INK} strokeWidth={3} />;
				})}
				<g transform={`rotate(${needle})`}>
					<rect x={-3} y={-86} width={6} height={96} fill={INK} />
				</g>
				<circle r={9} fill={C.amber} />
				<text y={62} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={26} fill={INK}>
					FATIGUE
				</text>
			</svg>
		</div>
	);
};
