// Frames from the approved audio (vo/timing.json from tools/word_times.py on vo/enhanced/grid7pm_take01_enh.wav, 4 DEC).
// Sentence ids are 1-based, the same numbers as word_map.md. Scenes never type a frame by hand (PLAYBOOK §10.2).
import T from '../../vo/timing.json';

type Word = {i: number; w: string; sent: number; start: number; end: number; f0: number; f1: number};
type Sent = {i: number; text: string; w0: number; w1: number; start: number; end: number; f0: number; f1: number};
const sentences = T.sentences as Sent[];
const words = T.words as Word[];

export const FPS = T.fps;
export const AUDIO = 'grid7pm_take01_enh.wav';
export const VO_FRAMES = Math.ceil(T.duration * FPS);
/** the film runs 2 s past the last word for the sign-off's tail */
export const DURATION = VO_FRAMES + 2 * FPS;
export const N_SENT = sentences.length;

const norm = (t: string): string => t.toLowerCase().replace(/[^a-z0-9]+/g, '');
const sent = (id: number): Sent => {
	const s = sentences[id - 1];
	if (!s) {
		throw new Error(`timing: no sentence ${id}`);
	}
	return s;
};

/** first frame of sentence `id` (1-based, as in word_map.md) */
export const s0 = (id: number): number => sent(id).f0;
/** last frame of sentence `id` */
export const s1 = (id: number): number => sent(id).f1;
/** the sentence's text (checks in the shot list) */
export const sText = (id: number): string => sent(id).text;

const find = (id: number, word: string, nth: number): {f0: number; f1: number} => {
	const s = sent(id);
	const q = word.split(' ').map(norm);
	const ws = words.slice(s.w0, s.w1 + 1);
	let seen = 0;
	for (let i = 0; i + q.length <= ws.length; i++) {
		if (q.every((p, k) => norm(ws[i + k].w).startsWith(p))) {
			if (seen === nth) {
				return {f0: ws[i].f0, f1: ws[i + q.length - 1].f1};
			}
			seen++;
		}
	}
	throw new Error(`timing: no "${word}" (#${nth}) in S${id} "${s.text}"`);
};
/** start frame of `word` (or a phrase; a word matches by its start, so "fifty" finds "fifty-five") in sentence `id` */
export const w0 = (id: number, word: string, nth = 0): number => find(id, word, nth).f0;
/** end frame of `word` (or a phrase) in sentence `id` */
export const w1 = (id: number, word: string, nth = 0): number => find(id, word, nth).f1;
