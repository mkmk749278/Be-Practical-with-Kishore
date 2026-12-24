import React from 'react';
import type {Overlay, Shot} from '../Film';
import {Clip, Credit, Honesty, type Grade} from '../parts/kit';

// Shot-list helpers. Every shot starts on its word (timing.ts); tags and credits ride outside the camera move.
const CR: Record<string, string> = {
	au_: 'VIDEO: DEFENCE AUSTRALIA', ng_: 'VIDEO: NAVAL GROUP', nn_: 'VIDEO: NAVAL NEWS', el_: 'VIDEO: ELAN YACHTS', us_: 'VIDEO: US NAVY · DVIDS', gs_: 'VIDEO: GOA SHIPYARD LIMITED',
};
export const ILL = 'OUR ILLUSTRATION';
export const ILLV = 'ILLUSTRATIVE FOOTAGE';
export const KAV = 'FROM OUR TEJAS RADAR FILM · ILLUSTRATION';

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
// Stock clips never show as stock (owner, 24 DEC: "refine visuals rather than using stock images, own creativity, like
// drawing"): each slow, wide sea or harbour view is redrawn as pen and wash by scripts/ink_wash.py (media/drawings.tsv) and plays from its first pen line.
// Everything closer to the story is a drawing of our own (parts/drawn.tsx).
const DRAWN = new Set(['tanker', 'gascarrier', 'goldsea2', 'seaset', 'dusk', 'busan2', 'cranes', 'ocean']);
export const DRAWING = 'DRAWN FROM FOOTAGE';
/** a real place in 3D: a Sentinel-2 photo laid on true land heights (scripts/fetch_terrain.py, fly_over.py; owner, 24 DEC: "3d maps views, to show real like") */
export const fly = (at: number, name: string, o: {tag?: string; startAt?: number; hard?: boolean} = {}): Shot =>
	shot(at, `fly_${name}@${at}`, (dur) => <Clip name={`fly_${name}`} dur={dur} grade="none" rate={1} from={[1, 0, 0]} to={[1, 0, 0]} startAt={o.startAt} />, {tag: o.tag ?? 'REAL SATELLITE PHOTO IN 3D', credit: 'CONTAINS MODIFIED COPERNICUS SENTINEL DATA 2026', hard: o.hard});
/** a clip, credited from its name's prefix; our Blender heroes (hero_*, kv_*) tagged as illustration */
export const ft = (at: number, name: string, o: FtOpts = {}): Shot => {
	if (DRAWN.has(name)) {
		const again = o.startAt !== undefined && name !== 'jalebi'; // a second look at a finished drawing keeps its place and framing
		return shot(at, `dr_${name}@${at}`, (dur) => <div style={{position: 'absolute', inset: 0, filter: 'brightness(0.78)'}}><Clip name={`dr_${name}`} dur={dur} grade="none" from={again ? o.from : [1, 0, 0]} to={again ? o.to : [1.035, 0, 0]} startAt={again ? o.startAt : 0} /></div>, {tag: DRAWING, hard: o.hard});
	}
	const made = name.startsWith('hero_') || name.startsWith('kv_');
	return shot(at, `${name}@${at}`, (dur) => <Clip name={name} dur={dur} grade={o.grade ?? (made ? 'none' : 'factory')} from={o.from ?? (made ? [1, 0, 0] : undefined)} to={o.to ?? (made ? [1.02, 0, 0] : undefined)} startAt={o.startAt} rate={o.rate} then={o.then} />, {
		tag: o.tag ?? (name.startsWith('hero_') ? ILL : name.startsWith('kv_') ? KAV : undefined),
		credit: name.startsWith('us_usv') ? 'VIDEO: US MARINE CORPS · DVIDS' : CR[name.slice(0, 3)],
		hard: o.hard,
	});
};
/** a made shot (our illustration unless said) */
export const mk = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, o: Opts = {}) => shot(at, name, el, {tag: o.tag === undefined ? ILL : o.tag || undefined, credit: o.credit, hard: o.hard});
/** a global frame as a shot's local frame (a shot's sequence starts LEAD frames before its word, for the dissolve) */
export const rel = (x: number, at: number): number => x - at + 12;
