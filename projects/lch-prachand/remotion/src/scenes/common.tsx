import React from 'react';
import type {Overlay, Shot} from '../Film';
import {Clip, Credit, Honesty, Photo, type Grade} from '../parts/kit';
import MAN from '../../../media/commons_manifest.json';

// Shot-list helpers. Every shot starts on its word (timing.ts); tags and credits ride outside the camera move.
export const CR = {
	dd: 'VIDEO: DD INDIA',
	ani: 'VIDEO: DD INDIA / ANI',
	otv: 'VIDEO: ODISHA TV',
	drdo: 'VIDEO: DRDO',
};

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

/** a DD India clip (credited); tag for file footage that isn't the thing named */
export const dd = (at: number, name: string, o: {tag?: string; grade?: Grade; from?: [number, number, number]; to?: [number, number, number]; startAt?: number; hard?: boolean; credit?: string; rate?: number; then?: string[]} = {}) =>
	shot(at, name, (dur) => <Clip name={name} dur={dur} grade={o.grade} from={o.from} to={o.to} startAt={o.startAt} rate={o.rate} then={o.then} />, {tag: o.tag, credit: o.credit ?? CR.dd, hard: o.hard});

export const credOf = (file: string): string => {
	const m = (MAN as {file: string; author?: string; licence?: string}[]).find((x) => x.file === file);
	return m ? `PHOTO: ${(m.author ?? '').replace(/<[^>]+>/g, '').slice(0, 40)} · ${m.licence} · WIKIMEDIA COMMONS` : 'PHOTO: WIKIMEDIA COMMONS';
};

/** a Commons still, credited from the manifest */
export const ph = (at: number, file: string, o: {tag?: string; grade?: Grade; fit?: 'cover' | 'contain'; from?: [number, number, number]; to?: [number, number, number]; pos?: string; hard?: boolean} = {}) =>
	shot(at, file, (dur) => <Photo src={file} dur={dur} grade={o.grade} fit={o.fit} from={o.from} to={o.to} pos={o.pos} />, {tag: o.tag, credit: credOf(file), hard: o.hard});

export const ILL = 'OUR ILLUSTRATION';
export const CALC = 'OUR CALCULATION';
export const FILE = 'FILE FOOTAGE';

/** a global frame as a shot's local frame (a shot's sequence starts LEAD frames before its word, for the dissolve) */
export const rel = (x: number, at: number, hard = false): number => x - at + (hard ? 0 : 12);
