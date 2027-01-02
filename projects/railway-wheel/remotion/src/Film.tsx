import React from 'react';
import {AbsoluteFill, Audio, getInputProps, Sequence, staticFile, useCurrentFrame} from 'remotion';
import FIT from './fit.json';
import {loadFont} from '@remotion/fonts';
import {continueRender, delayRender} from 'remotion';
import {Atmos, ez, tw} from './parts/kit';
import {C} from './theme';
import {AUDIO, DURATION} from './timing';

// The film as one list of shots (each runs until the next one starts) plus overlays (labels, counters) on their own
// frames. A shot fades in over LEAD frames (0.2 s dissolve, §9.3) unless it is a designed hard cut.
export type Shot = {
	at: number; // the frame the shot is fully on (its word or sentence)
	name: string;
	hard?: boolean;
	el: (dur: number, lead: number) => React.ReactNode; // dur includes the lead-in
	fixed?: React.ReactNode; // honesty tag and credit, drawn outside the reframing
	fixedKey?: string; // their text: two shots in a row with different text never show both (cut audit r03, 4 DEC)
};
export type Overlay = {from: number; to: number; name: string; el: React.ReactNode};
export type Part = {shots: Shot[]; overlays: Overlay[]};

export const LEAD = 12;

// "Fill the screen" (PLAYBOOK §9.2, owner 11 DEC): each made shot's subject, measured with the labels hidden
// (scripts: fit_measure), is scaled to about three-quarters of the screen height and centred. {s, x, y}: scale and
// the subject's centre in film pixels. A pure function of the shot, not of the frame.
const FITS = FIT as Record<string, {s: number; x: number; y: number}>;
const MEASURE = Boolean((getInputProps() as {measure?: boolean}).measure);
const Fit: React.FC<{name: string; children: React.ReactNode}> = ({name, children}) => {
	const k = FITS[name];
	if (!k || MEASURE) return <>{children}</>;
	// translate so the subject centre lands at the screen centre, clamped so the 1920×1080 canvas still covers it
	const tx = Math.min(0, Math.max(1920 - 1920 * k.s, 960 - k.x * k.s));
	const ty = Math.min(0, Math.max(1080 - 1080 * k.s, 540 - k.y * k.s));
	return <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${k.s})`, transformOrigin: '0 0'}}>{children}</AbsoluteFill>;
};

let fontsStarted = false;
const loadFonts = () => {
	if (fontsStarted) {
		return;
	}
	fontsStarted = true;
	const h = delayRender('fonts');
	Promise.all([
		...['600', '700', '800'].map((w) => loadFont({family: 'Inter Tight', url: staticFile(`fonts/inter-tight-latin-${w}-normal.woff2`), weight: w})),
		loadFont({family: 'Inter Tight', url: staticFile('fonts/inter-tight-latin-ext-800-normal.woff2'), weight: '800', unicodeRange: 'U+0100-024F, U+20A0-20CF'}),
		...['500', '600'].flatMap((w) => ['normal', 'italic'].map((st) => loadFont({family: 'EB Garamond', url: staticFile(`fonts/eb-garamond-latin-${w}-${st}.woff2`), weight: w, style: st}))),
		loadFont({family: 'EB Garamond', url: staticFile('fonts/eb-garamond-latin-ext-600-normal.woff2'), weight: '600', unicodeRange: 'U+0100-024F, U+20A0-20CF'}),
		loadFont({family: 'Caveat', url: staticFile('fonts/caveat-latin-700-normal.woff2'), weight: '700'}),
		loadFont({family: 'JetBrains Mono', url: staticFile('fonts/jetbrains-mono-latin-700-normal.woff2'), weight: '700'}),
	]).then(() => continueRender(h));
};

const FadeIn: React.FC<{lead: number; children: React.ReactNode}> = ({lead, children}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: lead > 0 ? tw(f, 0, lead, 0, 1, ez.sweep) : 1}}>{children}</AbsoluteFill>;
};

/** the tag and credit: never cross-dissolved, so two credits never stack ("VIDEOVIDEO: NTPC", cut audit r03).
 *  The outgoing one leaves over the first 6 frames of the next shot's lead, the incoming one arrives once that lead
 *  is done; the same text carries straight across. */
const FixedFade: React.FC<{lead: number; dur: number; nextLead: number; prevSame: boolean; nextSame: boolean; children: React.ReactNode}> = ({lead, dur, nextLead, prevSame, nextSame, children}) => {
	const f = useCurrentFrame();
	const inn = prevSame ? (f >= lead ? 1 : 0) : tw(f, lead, lead + 8, 0, 1, ez.arrive);
	const out = nextSame || nextLead === 0 ? 1 : tw(f, dur - nextLead, dur - nextLead + 6, 1, 0, ez.leave);
	return <AbsoluteFill style={{opacity: inn * out}}>{children}</AbsoluteFill>;
};

const OverlayWin: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
	const f = useCurrentFrame();
	if (f < a || f >= b) return null;
	return <AbsoluteFill style={{opacity: tw(f, b - 10, b, 1, 0, ez.leave)}}>{children}</AbsoluteFill>;
};

const OverlayFade: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
	const f = useCurrentFrame();
	return <AbsoluteFill style={{opacity: tw(f, dur - 10, dur, 1, 0, ez.leave)}}>{children}</AbsoluteFill>;
};

export const Film: React.FC<{parts: Part[]; from?: number; to?: number; audio?: boolean}> = ({parts, from = 0, to = DURATION, audio = true}) => {
	loadFonts();
	const shots = parts.flatMap((p) => p.shots).sort((a, b) => a.at - b.at);
	// a label never hangs over the next picture: it is gone when that picture's dissolve begins (Gemini's cut audit r03, 24 DEC)
	const overlays = parts.flatMap((p) => p.overlays).map((o) => {
		const n = shots.find((s) => o.from < s.at - LEAD - 20 && o.to > s.at - LEAD && o.to <= s.at + 40);
		return n ? {...o, to: n.at - (n.hard ? 0 : LEAD) + 2} : o;
	});
	return (
		<AbsoluteFill style={{background: C.night}}>
			{shots.map((s, i) => {
				const lead = i === 0 || s.hard ? 0 : LEAD;
				const start = s.at - lead;
				const end = i + 1 < shots.length ? shots[i + 1].at : DURATION;
				if (end <= from || start >= to) {
					return null;
				}
				const dur = end - start;
				return (
					<Sequence key={s.name + i} from={start - from} durationInFrames={dur} name={s.name}>
						<FadeIn lead={lead}><Fit name={s.name}>{s.el(dur, lead)}</Fit></FadeIn>
						<FixedFade
							lead={lead}
							dur={dur}
							nextLead={i + 1 < shots.length && !shots[i + 1].hard ? LEAD : 0}
							prevSame={i > 0 && shots[i - 1].fixedKey === s.fixedKey}
							nextSame={i + 1 < shots.length && shots[i + 1].fixedKey === s.fixedKey}
						>
							{MEASURE ? null : s.fixed}
						</FixedFade>
					</Sequence>
				);
			})}
			{overlays.map((o, i) =>
				MEASURE || o.to <= from || o.from >= to ? null : (
					// overlays read the film's own frame numbers (their words' frames), so they sit in a film-long sequence
					<Sequence key={o.name + i} from={-from} durationInFrames={DURATION} name={o.name} layout="none">
						<OverlayWin a={o.from} b={o.to}>{o.el}</OverlayWin>
					</Sequence>
				),
			)}
			{MEASURE ? null : <Atmos />}
			{audio && AUDIO ? <Audio src={staticFile('assets/vo/' + AUDIO)} startFrom={from} /> : null}
		</AbsoluteFill>
	);
};
