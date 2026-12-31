// Frames from the approved take with its opened pauses (vo/timing_film.json; f0/f1 are film frames, startFrame is the raw
// take's). Sentence ids are 1-based, the same numbers as word_map.md. Scenes never type a frame by hand (PLAYBOOK §10.2).
import T from '../../vo/timing_film.json';

type Word = {s: number; w: string; f0: number; f1: number};
type Sent = {id: number; text: string; f0: number; f1: number};
const sentences = T.sentences as Sent[];
const words = T.words as Word[];

export const FPS = T.fps;
export const AUDIO = 'rare-earth-magnet-2_film.wav';
export const VO_FRAMES = Math.ceil(T.duration * FPS);
/** 5 s past the last word: the YouTube end screen sits over the silver block */
export const DURATION = VO_FRAMES + T.outro * FPS;
export const N_SENT = sentences.length;

const norm = (t: string): string => t.toLowerCase().replace(/[^a-z0-9]+/g, '');
const sent = (id: number): Sent => {
	const s = sentences[id - 1];
	if (!s) throw new Error(`timing: no sentence ${id}`);
	return s;
};
const byS: Word[][] = [];
words.forEach((w) => {
	(byS[w.s + 1] = byS[w.s + 1] ?? []).push(w);
});

export const s0 = (id: number): number => sent(id).f0;
export const s1 = (id: number): number => sent(id).f1;
export const sText = (id: number): string => sent(id).text;

const find = (id: number, word: string, nth: number): {f0: number; f1: number} => {
	const ws = byS[id] ?? [];
	const q = word.split(' ').map(norm);
	let seen = 0;
	for (let i = 0; i + q.length <= ws.length; i++) {
		if (q.every((p, k) => norm(ws[i + k].w).startsWith(p))) {
			if (seen === nth) return {f0: ws[i].f0, f1: ws[i + q.length - 1].f1};
			seen++;
		}
	}
	throw new Error(`timing: no "${word}" (#${nth}) in S${id} "${sent(id).text}"`);
};
/** start frame of `word` (or a phrase; matches by word start) in sentence `id` */
export const w0 = (id: number, word: string, nth = 0): number => find(id, word, nth).f0;
export const w1 = (id: number, word: string, nth = 0): number => find(id, word, nth).f1;
