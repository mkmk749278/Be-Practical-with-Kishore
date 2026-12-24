// Frames from vo/timing.json: provisional (scripts/vo_provisional.py, from vo.txt at 172 wpm) until the owner's take
// is locked with vo_lock.py, then vo_words_refine.py puts each word on the heard word. Sentence ids are 1-based, as in vo/sentences.md. Scenes never type a frame by hand (PLAYBOOK §10.2).
import T from '../../vo/timing.json';

type Word = {s: number; w: string; start: number; end: number; startFrame: number; endFrame: number};
type Sent = {id: number; text: string; chapter: string; start: number; end: number; startFrame: number; endFrame: number};
const sentences = T.sentences as Sent[];
const words = T.words as Word[];

export const FPS = T.fps;
export const AUDIO = T.audio;
export const VO_FRAMES = T.voDurationInFrames;
// the film runs 20 s past the sign-off for the watch-next bridge (owner, 11 DEC: a closing TV bridge to an earlier film;
// the YouTube end screen sits over it); FILM_END is where the sign-off ends
export const BRIDGE = 1200;
export const PROVISIONAL = Boolean((T as {provisional?: boolean}).provisional);
export const FILM_END = T.durationInFrames;
export const DURATION = T.durationInFrames + BRIDGE;
export const N_SENT = sentences.length;

const norm = (t: string): string => t.toLowerCase().replace(/[^a-z0-9]+/g, '');
const sent = (id: number): Sent => {
	const s = sentences[id - 1];
	if (!s) throw new Error(`timing: no sentence ${id}`);
	return s;
};
const byS: Word[][] = [];
words.forEach((w) => {
	(byS[w.s] = byS[w.s] ?? []).push(w);
});

export const s0 = (id: number): number => sent(id).startFrame;
export const s1 = (id: number): number => sent(id).endFrame;
export const sText = (id: number): string => sent(id).text;

const find = (id: number, word: string, nth: number): {f0: number; f1: number} => {
	const ws = byS[id - 1] ?? [];
	const q = word.split(' ').map(norm);
	let seen = 0;
	for (let i = 0; i + q.length <= ws.length; i++) {
		if (q.every((p, k) => norm(ws[i + k].w).startsWith(p))) {
			if (seen === nth) return {f0: ws[i].startFrame, f1: ws[i + q.length - 1].endFrame};
			seen++;
		}
	}
	throw new Error(`timing: no "${word}" (#${nth}) in S${id} "${sent(id).text}"`);
};
/** start frame of `word` (or a phrase; matches by word start) in sentence `id` */
export const w0 = (id: number, word: string, nth = 0): number => find(id, word, nth).f0;
export const w1 = (id: number, word: string, nth = 0): number => find(id, word, nth).f1;
