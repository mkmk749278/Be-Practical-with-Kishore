import React from 'react';
import type {Overlay, Shot} from '../Film';
import {Clip, Credit, Hero, Honesty, Photo, type Grade} from '../parts/kit';
import type SPANS from '../hero_spans.json';

// Shot-list helpers. Every shot starts on its word (timing.ts); tags and credits ride outside the camera move.
export const CR = {
	syrma: 'VIDEO: SYRMA SGS',
	ats: 'VIDEO: AT&S',
	murata: 'ANIMATION: MURATA',
	teal: 'VIDEO: TITAN ENGINEERING & AUTOMATION',
	pexels: 'VIDEO: PEXELS',
	pixabay: 'VIDEO: PIXABAY',
};
export const ILL = 'OUR ILLUSTRATION';
export const CALC = 'OUR CALCULATION';
export const ILLV = 'ILLUSTRATIVE FOOTAGE';
export const ANIM = 'COMPANY ANIMATION';

type Opts = {tag?: string; credit?: string; hard?: boolean};
export const shot = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, o: Opts = {}): Shot => ({
	at,
	name,
	hard: o.hard,
	el,
	fixed:
		o.tag || o.credit ? (
			<>
				{o.tag ? <Honesty text={o.tag} /> : null}
				{o.credit ? <Credit text={o.credit} /> : null}
			</>
		) : undefined,
	fixedKey: `${o.tag ?? ''}|${o.credit ?? ''}`,
});

export const lab = (from: number, to: number, name: string, el: React.ReactNode): Overlay => ({from, to, name, el});

const credFor = (name: string): string =>
	name.startsWith('sy_') ? CR.syrma : name.startsWith('at_') ? CR.ats : name.startsWith('mu_') ? CR.murata : name.startsWith('te_') ? CR.teal : name.startsWith('open') || name === 'old_glide' ? CR.pexels : CR.pixabay;
const tagFor = (name: string): string | undefined =>
	name.startsWith('mu_') ? ANIM : ['board_rot', 'board_rot2', 'smd_macro', 'chip_lift'].includes(name) ? ILLV : undefined;

/** a footage clip, credited from its name; illustrative stock and company animation tagged */
export const ft = (
	at: number,
	name: string,
	o: {tag?: string; grade?: Grade; from?: [number, number, number]; to?: [number, number, number]; startAt?: number; hard?: boolean; rate?: number; then?: string[]} = {},
) =>
	shot(at, name, (dur) => <Clip name={name} dur={dur} grade={o.grade ?? (name.startsWith('mu_') ? 'anim' : 'factory')} from={o.from} to={o.to} startAt={o.startAt} rate={o.rate} then={o.then} />, {
		tag: o.tag ?? tagFor(name),
		credit: credFor(name),
		hard: o.hard,
	});

/** a made shot on the bench (our illustration unless said) */
export const mk = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, o: Opts = {}) => shot(at, name, el, {tag: o.tag === undefined ? ILL : o.tag || undefined, credit: o.credit, hard: o.hard});

/** a still photo */
export const ph = (at: number, file: string, credit: string, o: {tag?: string; grade?: Grade; fit?: 'cover' | 'contain'; from?: [number, number, number]; to?: [number, number, number]; hard?: boolean} = {}) =>
	shot(at, file, (dur) => <Photo src={file} dur={dur} grade={o.grade ?? 'warm'} fit={o.fit} from={o.from} to={o.to} />, {tag: o.tag, credit, hard: o.hard});

/** a global frame as a shot's local frame (a shot's sequence starts LEAD frames before its word, for the dissolve) */
export const rel = (x: number, at: number, hard = false): number => x - at + (hard ? 0 : 12);

export const NTS = 'OUR ILLUSTRATION · NOT TO SCALE';
/** a Blender hero shot on the film clock (our illustration unless said) */
export const hero = (at: number, name: keyof typeof SPANS, o: Opts & {from?: [number, number, number]; to?: [number, number, number]} = {}) =>
	shot(at, `hero ${name}`, (_dur, lead) => <Hero name={name} seqStart={at - lead} dur={_dur} from={o.from} to={o.to} />, {
		tag: o.tag === undefined ? ILL : o.tag || undefined,
		credit: o.credit,
		hard: o.hard,
	});
