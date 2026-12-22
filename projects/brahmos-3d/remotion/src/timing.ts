// Frames from the approved take (vo/timing.json, lock 4b39c439e317). Sentence numbers are 0-based, the same as
// scripts/brahmos_edl.py's S() and W(). Scenes never type a frame by hand (PLAYBOOK §10.2).
import T from '../../vo/timing.json';

type Word = {s: number; w: string; startFrame: number; endFrame: number};
type Sent = {id: number; text: string; startFrame: number; endFrame: number};
const sentences = T.sentences as unknown as Sent[];
const words = T.words as unknown as Word[];

export const FPS: number = T.fps;
export const DURATION: number = T.durationInFrames;

const norm = (t: string): string => t.toLowerCase().replace(/[^a-z0-9]+/g, '');
const sent = (i: number): Sent => {
	const s = sentences[i];
	if (!s) throw new Error(`timing: no sentence ${i}`);
	return s;
};

/** first frame of sentence i */
export const S = (i: number): number => sent(i).startFrame;
/** last frame of sentence i */
export const SE = (i: number): number => sent(i).endFrame;

const find = (i: number, word: string, nth: number): Word => {
	const ws = words.filter((w) => w.s === i);
	let seen = 0;
	for (const w of ws) {
		if (norm(w.w).startsWith(norm(word))) {
			if (seen === nth) return w;
			seen++;
		}
	}
	throw new Error(`timing: no "${word}" (#${nth}) in S${i} "${sent(i).text}"`);
};
/** start frame of `word` in sentence i (a word matches by its start) */
export const W0 = (i: number, word: string, nth = 0): number => find(i, word, nth).startFrame;
/** end frame of `word` in sentence i */
export const W1 = (i: number, word: string, nth = 0): number => find(i, word, nth).endFrame;
