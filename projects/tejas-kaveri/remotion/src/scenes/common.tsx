import React from 'react';
import type {Overlay, Shot} from '../Film';
import {Clip, Credit, Honesty, type Grade} from '../parts/kit';

// Shot-list helpers. Every shot starts on its word (timing.ts); tags and credits ride outside the camera move.
export const CR = {
	pib: 'VIDEO: PIB INDIA',
	dd: 'VIDEO: DD INDIA',
	pm: 'VIDEO: NARENDRA MODI · YOUTUBE',
	drdo: 'VIDEO: DRDO',
};
export const ILL = 'OUR ILLUSTRATION';
export const CALC = 'OUR CALCULATION';
export const ILLV = 'ILLUSTRATIVE FOOTAGE';
export const TODAY = 'A TEJAS TODAY, AMERICAN ENGINE';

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

const credFor = (name: string): string | undefined =>
	name.startsWith('pib_') ? CR.pib : name.startsWith('hal_') ? CR.dd : name.startsWith('pm_') ? CR.pm : name.startsWith('swift_') ? CR.drdo : undefined;

type FtOpts = {tag?: string; grade?: Grade; from?: [number, number, number]; to?: [number, number, number]; startAt?: number; hard?: boolean; rate?: number; then?: string[]};
/** a footage clip, credited from its name; our Blender heroes (hero_*) tagged OUR ILLUSTRATION */
export const ft = (at: number, name: string, o: FtOpts = {}) =>
	shot(at, `${name}@${at}`, (dur) => <Clip name={name} dur={dur} grade={o.grade ?? (name.startsWith('hero_') ? 'none' : 'factory')} from={o.from} to={o.to} startAt={o.startAt} rate={o.rate} then={o.then} />, {
		tag: o.tag ?? (name.startsWith('hero_') ? ILL : undefined),
		credit: credFor(name),
		hard: o.hard,
	});

/** a made shot (our illustration unless said) */
export const mk = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, o: Opts = {}) => shot(at, name, el, {tag: o.tag === undefined ? ILL : o.tag || undefined, credit: o.credit, hard: o.hard});

/** a global frame as a shot's local frame (a shot's sequence starts LEAD frames before its word, for the dissolve) */
export const rel = (x: number, at: number, hard = false): number => x - at + (hard ? 0 : 12);
