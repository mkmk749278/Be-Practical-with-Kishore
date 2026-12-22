import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import HL from '../../../media/doc_highlights.json';
import {C, F} from '../theme';
import {Cam, ez, tw} from './kit';

type Doc = {w: number; h: number; boxes: number[][][]};
const docs = HL as Record<string, Doc>;

/**
 * A real source page lying on the desk under the lamp (tools/doc_pages.py renders it and finds the quoted words).
 * The camera eases from the whole page into the highlighted line; each phrase's highlight sweeps left to right on its
 * frame, line by line, as the voice reads it (§8). `focus` picks the phrase the camera ends on.
 */
export const DocPage: React.FC<{
	id: string;
	dur: number;
	sweeps: number[]; // one frame per phrase (same order as docs.tsv); -1 = not highlighted in this shot
	focus?: number; // phrase index the camera pushes into
	label?: string; // e.g. CEA COMMITTEE · DRAFT REPORT
	tilt?: number;
	pageW?: number; // page width on screen at scale 1
}> = ({id, dur, sweeps, focus, label, tilt = -2.5, pageW = 980}) => {
	const f = useCurrentFrame();
	const d = docs[id];
	if (!d) {
		throw new Error(`no document ${id} in media/doc_highlights.json`);
	}
	const k = pageW / d.w;
	const pageH = d.h * k;
	// camera: start on the whole page, end centred on the focus phrase at about 1.8x
	let to: [number, number, number] = [1.06, 0, 0];
	if (focus !== undefined && d.boxes[focus]?.length) {
		const b = d.boxes[focus];
		const cx = (Math.min(...b.map((x) => x[0])) + Math.max(...b.map((x) => x[0] + x[2]))) / 2;
		const cy = (Math.min(...b.map((x) => x[1])) + Math.max(...b.map((x) => x[1] + x[3]))) / 2;
		const s = 1.8;
		const px = (960 - pageW / 2 + cx * k - 960) * s;
		const py = (540 - pageH / 2 + cy * k - 540) * s;
		to = [s, -px, -py];
	}
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse 70% 65% at 50% 42%, #2a241c, #0a0806)`}}>
			<Cam dur={dur} from={[0.92, 0, 40]} to={to}>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
					<div style={{position: 'relative', width: pageW, height: pageH, transform: `rotate(${tilt}deg)`, boxShadow: '0 40px 90px rgba(0,0,0,0.75), 0 6px 16px rgba(0,0,0,0.5)'}}>
						<Img src={staticFile(`assets/media/photos/docs/${id}.png`)} style={{width: pageW, height: pageH, display: 'block', filter: 'sepia(0.08) contrast(1.04)'}} />
						{d.boxes.map((lines, pi) => {
							const a = sweeps[pi];
							if (a === undefined || a < 0 || f < a) {
								return null;
							}
							const total = lines.reduce((s, b) => s + b[2], 0);
							let acc = 0;
							return lines.map((b, li) => {
								const t0 = a + (acc / total) * 36;
								const t1 = a + ((acc + b[2]) / total) * 36;
								acc += b[2];
								const p = tw(f, t0, t1, 0, 1, (t) => t);
								return (
									<div
										key={`${pi}-${li}`}
										style={{
											position: 'absolute',
											left: (b[0] - 3) * k,
											top: (b[1] - 3) * k,
											width: (b[2] + 6) * k * p,
											height: (b[3] + 6) * k,
											background: 'rgba(255,181,58,0.45)',
											mixBlendMode: 'multiply',
										}}
									/>
								);
							});
						})}
					</div>
				</AbsoluteFill>
			</Cam>
			{/* the lamp's pool */}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 50% 46% at 50% 40%, rgba(255,214,150,0.08), rgba(0,0,0,0.5) 85%)'}} />
			{label ? (
				<div style={{position: 'absolute', left: 72, top: 130, fontFamily: F.label, fontWeight: 800, fontSize: 44, color: C.ink, background: 'rgba(3,7,13,0.82)', padding: '6px 18px', borderLeft: `8px solid ${C.accent}`, letterSpacing: 1, opacity: tw(f, 6, 24, 0, 1, ez.arrive)}}>
					{label}
				</div>
			) : null}
		</AbsoluteFill>
	);
};
