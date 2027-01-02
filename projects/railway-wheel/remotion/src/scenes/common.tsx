import React from 'react';
import type {Overlay, Shot} from '../Film';
import {Clip, Credit, Honesty, Photo, type Grade} from '../parts/kit';

// Shot-list helpers. Every shot starts on its word (timing.ts); tags and credits ride outside the camera move.
const CR: Record<string, string> = {
	pd_: 'VIDEO: TECHNICAL SEARCH 2000 · RAEBARELI', qm_: 'VIDEO: MINISTRY OF RAILWAYS', vb_: 'VIDEO: MINISTRY OF RAILWAYS', rb_: 'VIDEO: VIZAG STEEL FAMILY',
	bl_: 'VIDEO: MR INFORMATIVE', kt_: 'VIDEO: NISHA THAJU', hb_: 'VIDEO: HEBBARS KITCHEN', sj_: 'VIDEO: CENTRAL RAILWAYS RAILFAN', bo_: 'VIDEO: TRAINSET ENGINEERS', px_: 'VIDEO: PIXABAY', st_: 'VIDEO: PIXABAY', ic_: 'VIDEO: MINISTRY OF RAILWAYS', dg_: 'VIDEO: ARIYEN TECHNICAL WORLD',
	ns_: 'VIDEO: NEWS STATION', fw_: 'VIDEO: GROWING KNOWLEDGE', ok_: 'VIDEO: OKONDT GROUP',
};
export const ILL = 'OUR ILLUSTRATION';
export const ILLV = 'ILLUSTRATIVE FOOTAGE';
const TAG: Record<string, string> = {rb_: "VIZAG STEEL'S PLANT AT RAEBARELI", st_: ILLV, he_: ILL, fw_: ILLV, ok_: ILLV, dg_: 'DURGAPUR STEEL PLANT', ns_: 'THE SITE NEAR CHENNAI, JANUARY 2025', ic_: 'INTEGRAL COACH FACTORY, CHENNAI'};

type Move = [number, number, number];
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

type FtOpts = {tag?: string; grade?: Grade; from?: Move; to?: Move; startAt?: number; hard?: boolean; rate?: number; then?: string[]};
/** a clip, credited and tagged from its name's prefix */
export const ft = (at: number, name: string, o: FtOpts = {}): Shot =>
	shot(at, `${name}@${at}`, (dur) => <Clip name={name} dur={dur} grade={o.grade ?? (name.startsWith('st_fan') ? 'none' : 'factory')} from={o.from} to={o.to} startAt={o.startAt} rate={o.rate} then={o.then} />, {tag: o.tag ?? TAG[name.slice(0, 3)], credit: CR[name.slice(0, 3)], hard: o.hard});
/** our Blender films of the wheel and the two steels: real time, only a breath of a push */
export const hero = (at: number, name: string, startAt = 0, o: FtOpts = {}): Shot =>
	shot(at, `hero_${name}@${at}`, (dur) => <Clip name={`hero_${name}`} dur={dur} grade="none" rate={1} startAt={startAt} from={o.from ?? [1, 0, 0]} to={o.to ?? [1.015, 0, 0]} />, {tag: o.tag ?? ILL, hard: o.hard});
export const photo = (at: number, src: string, from: Move, to: Move, o: Opts & {pos?: string} = {}): Shot =>
	shot(at, `${src}@${at}`, (dur) => <Photo src={src} dur={dur} from={from} to={to} grade="factory" pos={o.pos} />, o);
export const mk = (at: number, name: string, el: (dur: number, lead: number) => React.ReactNode, o: Opts = {}) => shot(at, name, el, {tag: o.tag === undefined ? ILL : o.tag || undefined, credit: o.credit, hard: o.hard});
/** a global frame as a shot's local frame (a shot's sequence starts LEAD frames before its word, for the dissolve) */
export const rel = (x: number, at: number): number => x - at + 12;
