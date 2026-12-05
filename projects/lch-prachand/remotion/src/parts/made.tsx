import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, F, rho} from '../theme';
import {ez, tw, useSpring} from './kit';
import {Motes} from './air';

// Our animation (treatment.md M1-M3 and the Kargil set piece), drawn in the air as thin white lines, the way a
// canopy display draws: no paper, no desk. Labelled OUR ILLUSTRATION by the shot list.

/** the sky behind the made shots: cobalt that darkens toward black as the height rises */
export const Sky: React.FC<{h: number; warm?: number}> = ({h, warm = 0}) => {
	const k = Math.min(1, h / 5500);
	const top = `rgb(${Math.round(18 - 14 * k)}, ${Math.round(52 - 40 * k)}, ${Math.round(110 - 80 * k)})`;
	const bot = `rgb(${Math.round(70 - 40 * k + 90 * warm)}, ${Math.round(120 - 60 * k + 40 * warm)}, ${Math.round(180 - 90 * k - 60 * warm)})`;
	return <AbsoluteFill style={{background: `linear-gradient(180deg, ${top} 0%, ${bot} 100%)`}} />;
};

/** a side-on attack helicopter in white line: narrow body, stepped tandem canopy, tail boom, skids (generic, not a model of any type) */
const Airframe: React.FC<{x: number; y: number; s?: number; op?: number}> = ({x, y, s = 1, op = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} fill="none" stroke={C.ink} strokeWidth={3 / s} strokeLinejoin="round">
		<path d="M -230 10 C -230 -20 -200 -38 -150 -40 L -120 -62 L -60 -66 L -40 -46 L 0 -48 L 40 -40 C 70 -36 90 -20 92 0 L 92 18 C 60 30 -150 34 -200 28 C -222 26 -230 20 -230 10 Z" />
		<path d="M -118 -60 L -96 -42 M -62 -64 L -44 -44" opacity={0.6} />
		<path d="M 92 0 L 330 -6 L 336 -40 L 352 -42 L 356 6 L 330 12 L 92 18" />
		<circle cx={346} cy={-22} r={30} opacity={0.5} />
		<path d="M -40 -48 L -30 -70 L 10 -70 L 20 -48" />
		<path d="M -170 32 L -180 64 M 30 30 L 40 64 M -220 64 L 70 64" />
		<path d="M -120 22 L -150 40 L -60 40 L -80 22" opacity={0.7} />
	</g>
);

/** M1, the breath and the blade: a four-blade disc throwing the air down; the air thins with the height h, the
 *  downwash weakens, the blade must bite harder (pitch 0..1) and the power needed rises (power 0..1) */
export const M1Rotor: React.FC<{h: number; pitch: number; power: number; labelsAt?: {lift?: number; bite?: number; power?: number}}> = ({h, pitch, power, labelsAt = {}}) => {
	const f = useCurrentFrame();
	const r = rho(h);
	const cx = 900;
	const cy = 360;
	const R = 520;
	const th = (f * 0.55) % (Math.PI * 2); // blade angle; 33 rad/s would strobe, so a slow true direction
	const blades = [0, 1, 2, 3].map((i) => {
		const a = th + (i * Math.PI) / 2;
		return <line key={i} x1={cx} y1={cy} x2={cx + R * Math.cos(a)} y2={cy + R * 0.16 * Math.sin(a)} stroke={C.ink} strokeWidth={6} strokeLinecap="round" opacity={0.92} />;
	});
	// downwash: streaks under the disc, as many as there is air, moving down
	const streaks: React.ReactNode[] = [];
	const N = 46;
	for (let i = 0; i < N; i++) {
		const keep = i / N < r ? 1 : 0;
		if (!keep) continue;
		const x = cx - R * 0.9 + (i / (N - 1)) * R * 1.8;
		const len = 80 + 70 * r;
		const sp = 6 + 8 * r;
		const y = cy + 40 + ((f * sp + i * 53) % 560);
		const op = 0.18 + 0.5 * r;
		streaks.push(<line key={i} x1={x} y1={y} x2={x - 6} y2={y + len} stroke={C.ice} strokeWidth={3} opacity={op * tw(y, cy + 40, cy + 140, 0, 1) * tw(y, cy + 460, cy + 600, 1, 0)} strokeLinecap="round" />);
	}
	// the blade section: angle of attack grows as the air thins
	const aoa = 4 + 12 * pitch;
	const lift = useSpring(labelsAt.lift ?? 1e9, 160, 20);
	const bite = useSpring(labelsAt.bite ?? 1e9, 160, 20);
	const pw = useSpring(labelsAt.power ?? 1e9, 160, 20);
	return (
		<AbsoluteFill>
			<Sky h={h} />
			<Motes h={h} opacity={0.7} seed="m1" />
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				{streaks}
				<ellipse cx={cx} cy={cy} rx={R} ry={R * 0.16} fill="rgba(169,220,255,0.06)" stroke={C.ink} strokeOpacity={0.35} strokeWidth={2} />
				{blades}
				<line x1={cx} y1={cy} x2={cx} y2={cy + 70} stroke={C.ink} strokeWidth={6} />
				<Airframe x={cx + 40} y={cy + 140} s={1.05} />
				{/* the blade section, right */}
				<g transform={`translate(1560 300)`} opacity={bite}>
					<circle r={150} fill="rgba(3,10,24,0.6)" stroke={C.ink} strokeOpacity={0.4} strokeWidth={2} />
					<line x1={-130} x2={130} y1={0} y2={0} stroke={C.dim} strokeWidth={2} strokeDasharray="8 8" />
					<g transform={`rotate(${-aoa})`}>
						<path d="M -110 0 C -100 -22 -20 -26 60 -10 C 90 -4 110 -1 118 0 C 90 4 -60 14 -100 8 C -108 6 -112 3 -110 0 Z" fill={C.ink} />
					</g>
					<text y={200} textAnchor="middle" fontFamily={F.label} fontWeight={700} fontSize={40} fill={C.ink}>
						BITES HARDER
					</text>
				</g>
				{/* power needed, right */}
				<g transform="translate(1520 560)" opacity={pw}>
					<rect x={0} y={0} width={80} height={360} fill="rgba(3,10,24,0.6)" stroke={C.ink} strokeOpacity={0.5} strokeWidth={2} />
					<rect x={6} y={354 - 348 * (0.35 + 0.6 * power)} width={68} height={348 * (0.35 + 0.6 * power)} fill={C.ice} />
					<text x={110} y={190} fontFamily={F.label} fontWeight={700} fontSize={40} fill={C.ink}>
						POWER
					</text>
					<text x={110} y={236} fontFamily={F.label} fontWeight={700} fontSize={40} fill={C.ink}>
						NEEDED
					</text>
				</g>
			</svg>
			<div style={{position: 'absolute', left: 300, top: 860, opacity: lift, transform: `translateY(${(1 - lift) * 16}px)`, fontFamily: F.label, fontWeight: 800, fontSize: 48, color: C.ink, background: C.glass, padding: '4px 18px', borderLeft: `5px solid ${C.ice}`}}>
				AIR THROWN DOWN = LIFT
			</div>
		</AbsoluteFill>
	);
};

/** M2, the engine starving: a turboshaft in line; motes flow into the intake (as many as the air holds), the flame
 *  core and the power out shrink with them */
export const M2Engine: React.FC<{h: number; inAt: number; outAt: number}> = ({h, inAt, outAt}) => {
	const f = useCurrentFrame();
	const r = rho(h);
	const y = 520;
	const flow: React.ReactNode[] = [];
	const N = 90;
	for (let i = 0; i < N; i++) {
		if (i / N >= r) continue;
		const lane = ((i * 37) % 17) / 16 - 0.5;
		const x = 160 + ((f * 9 + i * 41) % 900);
		const narrow = tw(x, 300, 700, 1, 0.35);
		const yy = y + lane * 260 * narrow;
		flow.push(<circle key={i} cx={x} cy={yy} r={4} fill="#fff" opacity={tw(x, 160, 240, 0, 0.9) * tw(x, 980, 1060, 0.9, 0)} />);
	}
	const flame = 0.45 + 0.55 * r;
	const inK = tw(f, inAt, inAt + 20, 0, 1, ez.arrive);
	const outK = tw(f, outAt, outAt + 20, 0, 1, ez.arrive);
	const flick = 1 + 0.04 * Math.sin(f * 0.9) + 0.03 * Math.sin(f * 2.3);
	return (
		<AbsoluteFill>
			<Sky h={h} />
			<Motes h={h} opacity={0.45} seed="m2" />
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<g fill="none" stroke={C.ink} strokeWidth={3} strokeLinejoin="round">
					<path d={`M 300 ${y - 150} L 700 ${y - 90} L 1060 ${y - 100} L 1300 ${y - 70} L 1500 ${y - 90} L 1500 ${y + 90} L 1300 ${y + 70} L 1060 ${y + 100} L 700 ${y + 90} L 300 ${y + 150}`} />
					{[720, 760, 800, 840, 880].map((x, i) => (
						<line key={x} x1={x} x2={x + 8} y1={y - 80 + i * 2} y2={y + 80 - i * 2} opacity={0.75} />
					))}
					{[1240, 1270].map((x) => (
						<line key={x} x1={x} x2={x + 8} y1={y - 72} y2={y + 72} opacity={0.75} />
					))}
					<line x1={600} x2={1560} y1={y} y2={y} strokeDasharray="10 8" opacity={0.4} />
				</g>
				{flow}
				<ellipse cx={1120} cy={y} rx={110 * flame * flick} ry={44 * flame * flick} fill={C.sun} opacity={0.85} style={{filter: 'blur(6px)'}} />
				<ellipse cx={1120} cy={y} rx={60 * flame * flick} ry={22 * flame} fill="#fff8e6" opacity={0.95} style={{filter: 'blur(3px)'}} />
				{/* power out: the shaft arrow, as thick as the power */}
				<g opacity={outK}>
					<line x1={1520} x2={1520 + 230} y1={y} y2={y} stroke={C.ice} strokeWidth={10 + 46 * r} strokeLinecap="butt" />
					<path d={`M ${1750} ${y - 30 - 40 * r} L ${1820} ${y} L ${1750} ${y + 30 + 40 * r} Z`} fill={C.ice} />
				</g>
			</svg>
			<div style={{position: 'absolute', left: 170, top: 250, opacity: inK, fontFamily: F.label, fontWeight: 800, fontSize: 50, color: C.ink, background: C.glass, padding: '4px 18px', borderLeft: `5px solid ${C.ice}`}}>LESS AIR IN</div>
			<div style={{position: 'absolute', left: 1470, top: 700, opacity: outK, fontFamily: F.label, fontWeight: 800, fontSize: 50, color: C.ink, background: C.glass, padding: '4px 18px', borderLeft: `5px solid ${C.ice}`}}>LESS POWER OUT</div>
		</AbsoluteFill>
	);
};

/** M3, the cruelty of height: power needed rising, power available falling, the crossing as the ceiling; the load
 *  (fuel, gun, rockets) lands on the needed curve and drags the crossing lower. No scale: illustration only. */
export const M3Curves: React.FC<{draw: number; cross: number; loads: number[]; h: number}> = ({draw, cross, loads, h}) => {
	const f = useCurrentFrame();
	const X0 = 300;
	const X1 = 1620;
	const Y0 = 900;
	const Y1 = 200;
	const px = (t: number) => X0 + t * (X1 - X0);
	const py = (v: number) => Y0 - v * (Y0 - Y1);
	const loadK = loads.map((a) => tw(f, a, a + 26, 0, 1, ez.arrive));
	const extra = 0.07 * loadK.reduce((s, k) => s + k, 0);
	const need = (t: number) => 0.28 + 0.42 * t * t + extra;
	const avail = (t: number) => 0.9 - 0.5 * t;
	const k = tw(f, draw, draw + 70, 0, 1, ez.sweep);
	const pts = (fn: (t: number) => number) =>
		Array.from({length: 61}, (_, i) => i / 60)
			.filter((t) => t <= k)
			.map((t) => `${px(t)},${py(fn(t))}`)
			.join(' ');
	// the crossing
	let tc = 1;
	for (let t = 0; t <= 1; t += 0.002) {
		if (need(t) >= avail(t)) {
			tc = t;
			break;
		}
	}
	const cK = tw(f, cross, cross + 24, 0, 1, ez.arrive);
	const names = ['FUEL', 'GUN', 'ROCKETS'];
	const tNow = Math.min(1, h / 6000);
	return (
		<AbsoluteFill>
			<Sky h={h} />
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<line x1={X0} x2={X1 + 40} y1={Y0} y2={Y0} stroke={C.ink} strokeWidth={3} opacity={0.6} />
				<line x1={X0} x2={X0} y1={Y0} y2={Y1 - 40} stroke={C.ink} strokeWidth={3} opacity={0.6} />
				<text x={X1 + 40} y={Y0 + 56} textAnchor="end" fontFamily={F.label} fontWeight={700} fontSize={38} fill={C.dim}>
					HIGHER →
				</text>
				<text x={X0 - 20} y={Y1 - 60} fontFamily={F.label} fontWeight={700} fontSize={38} fill={C.dim}>
					POWER
				</text>
				<polyline points={pts(avail)} fill="none" stroke={C.sun} strokeWidth={7} strokeLinecap="round" />
				<polyline points={pts(need)} fill="none" stroke={C.ice} strokeWidth={7} strokeLinecap="round" />
				{k > 0.98 ? (
					<>
						<text x={px(0.02)} y={py(avail(0.02)) - 24} fontFamily={F.label} fontWeight={800} fontSize={44} fill={C.sun}>
							POWER YOU HAVE
						</text>
						<text x={px(0.02)} y={py(need(0.02)) + 60} fontFamily={F.label} fontWeight={800} fontSize={44} fill={C.ice}>
							POWER YOU NEED
						</text>
					</>
				) : null}
				<g opacity={cK}>
					<line x1={px(tc)} x2={px(tc)} y1={py(avail(tc))} y2={Y0} stroke={C.fail} strokeWidth={4} strokeDasharray="12 10" />
					<circle cx={px(tc)} cy={py(avail(tc))} r={16} fill={C.fail} />
					<text x={px(tc) + 26} y={py(avail(tc)) - 26} fontFamily={F.label} fontWeight={800} fontSize={44} fill={C.ink}>
						NO MORE CLIMB
					</text>
				</g>
				{loadK.map((lk, i) =>
					lk > 0 ? (
						<g key={i} transform={`translate(${px(0.55) + (i - 1) * 190} ${py(need(0.55)) - 70 - (1 - lk) * 260})`} opacity={Math.min(1, lk * 2)}>
							<rect x={-80} y={-34} width={160} height={58} rx={6} fill="rgba(3,10,24,0.85)" stroke={C.ice} strokeWidth={3} />
							<text y={10} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={36} fill={C.ink}>
								{names[i]}
							</text>
						</g>
					) : null,
				)}
				<line x1={px(tNow)} x2={px(tNow)} y1={Y0 - 10} y2={Y0 + 10} stroke={C.ink} strokeWidth={6} />
			</svg>
		</AbsoluteFill>
	);
};

/** Kargil, 28 May 1999: four helicopters in trail over the ridge; three drop flares, the last has none; the strike;
 *  a missile rises to the last one, which is simply gone. Told with dignity: no fireball. */
export const FourInTrail: React.FC<{start: number; noFlare: number; three: number; hit: number; stinger: number; gone: number}> = ({start, noFlare, three, hit, stinger, gone}) => {
	const f = useCurrentFrame();
	const t = f - start;
	const ridge = 'M 0 900 L 180 820 L 340 860 L 520 700 L 700 760 L 860 560 L 980 610 L 1120 470 L 1240 540 L 1400 640 L 1560 600 L 1760 720 L 1920 690 L 1920 1080 L 0 1080 Z';
	const peak = {x: 1120, y: 470};
	const heli = (i: number) => {
		const x = -200 + t * 2.2 - i * 210;
		const y = 260 + i * 30 + Math.sin((t + i * 30) / 40) * 6;
		return {x, y};
	};
	const flareOn = (i: number) => i < 3 && f >= three + i * 6;
	const goneK = tw(f, gone, gone + 40, 1, 0, ez.cam);
	const hitK = tw(f, hit, hit + 12, 0, 1, ez.arrive) * tw(f, hit + 20, hit + 70, 1, 0, ez.leave);
	const lastAt = heli(3);
	const st = tw(f, stinger, gone, 0, 1, ez.sweep);
	const sx = 1500 + (lastAt.x - 1500) * st;
	const sy = 680 + (lastAt.y - 680) * st;
	const noK = useSpring(noFlare, 160, 20);
	return (
		<AbsoluteFill>
			<Sky h={5140} warm={0.15} />
			<svg width={1920} height={1080} style={{position: 'absolute'}}>
				<path d={ridge} fill="#05070c" stroke={C.ink} strokeOpacity={0.6} strokeWidth={3} />
				<circle cx={peak.x} cy={peak.y} r={8} fill={C.ink} />
				<text x={peak.x + 24} y={peak.y + 110} fontFamily={F.label} fontWeight={800} fontSize={44} fill={C.ink}>
					POINT 5140
				</text>
				<circle cx={peak.x} cy={peak.y} r={40 + 120 * hitK} fill={C.sun} opacity={0.5 * hitK} style={{filter: 'blur(10px)'}} />
				{[0, 1, 2, 3].map((i) => {
					const p = heli(i);
					const op = i === 3 ? goneK : 1;
					return (
						<g key={i} opacity={op}>
							<g transform={`translate(${p.x} ${p.y}) scale(0.32)`}>
								<path d="M -230 10 C -230 -20 -200 -38 -150 -40 L -60 -60 L 40 -40 C 70 -36 92 -20 92 0 L 92 18 C 60 30 -150 34 -200 28 Z M 92 0 L 330 -6 L 336 -40 L 356 6 L 92 18 Z" fill={C.ink} />
								<line x1={-320} x2={260} y1={-70} y2={-70} stroke={C.ink} strokeWidth={8} />
							</g>
							{flareOn(i)
								? [0, 1, 2].map((j) => {
										const age = (f - three - i * 6 - j * 16 + 600) % 48;
										return <circle key={j} cx={p.x - 60 - age * 2.2} cy={p.y + 30 + age * 2.6} r={7 - age * 0.1} fill={C.sun} opacity={1 - age / 48} />;
									})
								: null}
						</g>
					);
				})}
				{f >= noFlare && f < gone ? (
					<g opacity={noK}>
						<line x1={lastAt.x} y1={lastAt.y + 26} x2={lastAt.x} y2={lastAt.y + 110} stroke={C.ink} strokeWidth={2} />
						<text x={lastAt.x} y={lastAt.y + 156} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={40} fill={C.ink}>
							NO FLARES
						</text>
					</g>
				) : null}
				{f >= stinger && f < gone + 30 ? (
					<line x1={1500} y1={680} x2={sx} y2={sy} stroke={C.fail} strokeWidth={3} opacity={tw(f, gone, gone + 30, 0.9, 0)} strokeDasharray="4 6" />
				) : null}
			</svg>
		</AbsoluteFill>
	);
};

/** the dates laid side by side on one line of years, each on its word; the long first gap is what the voice weighs */
export const Dates: React.FC<{items: {at: number; year: number; text: string}[]; gapAt: number}> = ({items, gapAt}) => {
	const f = useCurrentFrame();
	const Y0 = 1999;
	const Y1 = 2027;
	const x = (y: number) => 220 + ((y - Y0) / (Y1 - Y0)) * 1480;
	const line = tw(f, items[0].at - 40, items[0].at, 0, 1, ez.sweep);
	const g = tw(f, gapAt, gapAt + 40, 0, 1, ez.sweep);
	return (
		<svg width={1920} height={1080} style={{position: 'absolute'}}>
			<line x1={x(Y0)} x2={x(Y0) + (x(Y1) - x(Y0)) * line} y1={600} y2={600} stroke={C.ink} strokeWidth={4} opacity={0.8} />
			<circle cx={x(Y0)} cy={600} r={12} fill={C.dim} />
			<text x={x(Y0)} y={560} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={44} fill={C.dim}>
				1999
			</text>
			<text x={x(Y0)} y={660} textAnchor="middle" fontFamily={F.label} fontWeight={700} fontSize={36} fill={C.dim}>
				KARGIL
			</text>
			{items.map((it, i) => {
				const k = tw(f, it.at - 4, it.at + 16, 0, 1, ez.arrive);
				const up = i % 2 === 0;
				return (
					<g key={i} opacity={k} transform={`translate(0 ${(1 - k) * (up ? -20 : 20)})`}>
						<circle cx={x(it.year)} cy={600} r={14} fill={C.ice} />
						<text x={x(it.year)} y={up ? 540 : 700} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={52} fill={C.ink}>
							{it.year}
						</text>
						<text x={x(it.year)} y={up ? 488 : 750} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={38} fill={C.ice}>
							{it.text}
						</text>
					</g>
				);
			})}
			<g opacity={g}>
				<path d={`M ${x(Y0) + 10} 820 L ${x(Y0) + 10} 840 L ${x(2010) - 10} 840 L ${x(2010) - 10} 820`} fill="none" stroke={C.fail} strokeWidth={4} />
				<text x={(x(Y0) + x(2010)) / 2} y={900} textAnchor="middle" fontFamily={F.label} fontWeight={800} fontSize={44} fill={C.ink}>
					11 YEARS TO FIRST FLIGHT
				</text>
			</g>
		</svg>
	);
};
