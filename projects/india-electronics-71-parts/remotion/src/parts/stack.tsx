import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {C, F} from '../theme';
import {ez, tw} from './kit';

// The bare board as a stack of rotis (S82-S89), drawn as a cut sample standing on the mat: copper sheets with
// insulation between, built sheet by sheet; a laser bores a hole down, copper fills it; one sheet off and the sheets
// above go red (scrap). OUR ILLUSTRATION: not to scale (a phone board's sheets are far thinner).

export type StackT = {
	build: number; // first sheet lands
	buildEnd: number; // last sheet lands
	laser?: number; // the laser fires
	fill?: number; // copper fills the holes
	more?: number; // hole after hole along the stack
	miss?: number; // one sheet slides off line
	scrap?: number; // the sheets above go red
};

const N = 10;
const X0 = 560;
const WID = 800;
const BASE = 860;
const TH = 22; // copper + insulation pair

export const BoardStack: React.FC<{t: StackT; one?: boolean}> = ({t, one}) => {
	const f = useCurrentFrame();
	const n = one ? 1 : N;
	const holes = [0.3, 0.5, 0.7, 0.15, 0.85, 0.42, 0.6];
	const missK = t.miss !== undefined ? tw(f, t.miss, t.miss + 20, 0, 1, ez.cam) : 0;
	const scrapK = t.scrap !== undefined ? tw(f, t.scrap, t.scrap + 24, 0, 1, ez.arrive) : 0;
	const MISS = 4; // the sheet that slips
	return (
		<svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
			<defs>
				<linearGradient id="cu" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#f2a774" />
					<stop offset="1" stopColor="#b8622f" />
				</linearGradient>
				<linearGradient id="fr4" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#3f9a5c" />
					<stop offset="1" stopColor="#25703f" />
				</linearGradient>
			</defs>
			<ellipse cx={X0 + WID / 2 + 30} cy={BASE + 16} rx={WID * 0.56} ry={26} fill="rgba(0,10,10,0.4)" />
			{Array.from({length: n}, (_, i) => {
				const at = t.build + ((t.buildEnd - t.build) * i) / Math.max(1, n - 1);
				const k = tw(f, at, at + 16, 0, 1, ez.arrive);
				if (k <= 0) return null;
				const y = BASE - (i + 1) * TH - (1 - k) * 60;
				const dx = i === MISS ? missK * 26 : i > MISS ? missK * 26 : 0;
				const red = i >= MISS ? scrapK : 0;
				return (
					<g key={i} opacity={k} transform={`translate(${dx} 0)`}>
						<rect x={X0} y={y + 7} width={WID} height={TH - 7} fill="url(#fr4)" />
						<rect x={X0} y={y} width={WID} height={7} fill="url(#cu)" />
						{/* wiring inside every sheet: gaps in the copper */}
						{Array.from({length: 7}, (_, j) => (
							<rect key={j} x={X0 + 40 + random(`g${i}${j}`) * (WID - 120)} y={y} width={14 + random(`h${i}${j}`) * 30} height={7} fill="#25703f" />
						))}
						{red > 0 ? <rect x={X0} y={y} width={WID} height={TH} fill={C.fail} opacity={0.62 * red} /> : null}
					</g>
				);
			})}
			{/* laser and copper-filled holes */}
			{!one && t.laser !== undefined
				? holes.map((hx, j) => {
						const start = j === 0 ? t.laser! : (t.more ?? t.laser! + 9999) + (j - 1) * 14;
						const bore = tw(f, start, start + 22, 0, 1, ez.sweep);
						if (bore <= 0) return null;
						const x = X0 + hx * WID;
						const depth = N * TH * bore;
						const fillStart = j === 0 ? (t.fill ?? 99999) : start + 26;
						const fk = tw(f, fillStart, fillStart + 24, 0, 1, ez.sweep);
						const firing = f >= start && f < start + 24;
						return (
							<g key={j}>
								<rect x={x - 5} y={BASE - N * TH} width={10} height={depth} fill="#0b1a14" />
								<rect x={x - 5} y={BASE - N * TH * fk} width={10} height={N * TH * fk} fill="url(#cu)" />
								{firing ? (
									<>
										<rect x={x - 2} y={140} width={4} height={BASE - N * TH - 140 + depth} fill="#ff4030" opacity={0.85} />
										<circle cx={x} cy={BASE - N * TH + depth} r={10} fill="#ffb0a0" opacity={0.9} />
									</>
								) : null}
							</g>
						);
					})
				: null}
			{one ? null : (
				<text x={X0 + WID + 40} y={BASE - N * TH / 2} fontFamily={F.label} fontWeight={800} fontSize={40} fill={C.dim} dominantBaseline="middle">
					{N} SHEETS
				</text>
			)}
		</svg>
	);
};

/** the radio board in cross-section: one copper sheet on one board (S78) */
export const OneSheet: React.FC<{at: number}> = ({at}) => <BoardStack t={{build: at, buildEnd: at}} one />;
