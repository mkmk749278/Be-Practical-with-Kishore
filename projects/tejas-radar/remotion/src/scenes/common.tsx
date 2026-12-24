import React from 'react';
import type {Overlay, Shot} from '../Film';
import {Clip, Credit, Honesty, type Grade} from '../parts/kit';

// Shot-list helpers. Every shot starts on its word (timing.ts); tags and credits ride outside the camera move.
const CR: Record<string, string> = {
	nk: 'VIDEO: DD INDIA', dn: 'VIDEO: DOORDARSHAN', mj: 'VIDEO: DD INDIA', as: 'VIDEO: ASTRA MICROWAVE', sn: 'VIDEO: PTI', bh: 'VIDEO: NDTV', rk: 'VIDEO: NEWS9', ds: 'VIDEO: TARMAK MEDIA HOUSE', dx: 'VIDEO: BUSINESS TODAY', a4: 'VIDEO: ASTRA MICROWAVE', pm: 'VIDEO: NARENDRA MODI · YOUTUBE', pi: 'VIDEO: PIB INDIA', ha: 'VIDEO: DD INDIA',
};
export const ILL = 'OUR ILLUSTRATION';
export const ILLV = 'ILLUSTRATIVE FOOTAGE';
export const KAV = 'FROM OUR KAVERI FILM · ILLUSTRATION';

type Opts = {tag?: string; credit?: string; hard?: boolean};
export const shot = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, o: Opts = {}): Shot => ({
	at,
	name,
	hard: o.hard,
	el,
	fixed: o.tag || o.credit ? <>{o.tag ? <Honesty text={o.tag} /> : null}{o.credit ? <Credit text={o.credit} /> : null}</> : undefined,
	fixedKey: `${o.tag ?? ''}|${o.credit ?? ''}`,
});
export const lab = (from: number, to: number, name: string, el: React.ReactNode): Overlay => ({from, to, name, el});

type FtOpts = {tag?: string; grade?: Grade; from?: [number, number, number]; to?: [number, number, number]; startAt?: number; hard?: boolean; rate?: number; then?: string[]};
/** a clip, credited from its name's prefix; our Blender heroes (hero_*, kv_*) tagged as illustration */
export const ft = (at: number, name: string, o: FtOpts = {}) => {
	const made = name.startsWith('hero_') || name.startsWith('kv_');
	return shot(at, `${name}@${at}`, (dur) => <Clip name={name} dur={dur} grade={o.grade ?? (made ? 'none' : 'factory')} from={o.from ?? (made ? [1, 0, 0] : undefined)} to={o.to ?? (made ? [1.02, 0, 0] : undefined)} startAt={o.startAt} rate={o.rate} then={o.then} />, {
		tag: o.tag ?? (name.startsWith('hero_') ? ILL : name.startsWith('kv_') ? KAV : undefined),
		credit: CR[name.slice(0, 2)],
		hard: o.hard,
	});
};
/** a made shot (our illustration unless said) */
export const mk = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, o: Opts = {}) => shot(at, name, el, {tag: o.tag === undefined ? ILL : o.tag || undefined, credit: o.credit, hard: o.hard});
/** a global frame as a shot's local frame (a shot's sequence starts LEAD frames before its word, for the dissolve) */
export const rel = (x: number, at: number): number => x - at + 12;
