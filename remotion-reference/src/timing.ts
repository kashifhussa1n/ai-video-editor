import T from './timing.json';

export const FPS = 25;
export const TOTAL = 16643; // frames in renders/Training_Take2_CUT.mp4 (v2 cut: repeats + slate removed)
export const CUTS: number[] = T.cuts;

type Word = {w: string; t: string; f: number; e: number};
const W: Word[] = (T.words as Word[]).filter((w) => w.t);
const norm = (p: string) =>
	p.toLowerCase().split(/\s+/).map((x) => x.replace(/[^a-z0-9]/g, '')).filter(Boolean);

function findIdx(phrase: string, after: number): [number, number] {
	const p = norm(phrase);
	for (let i = 0; i < W.length; i++) {
		if (W[i].f < after) continue;
		let ok = true;
		for (let j = 0; j < p.length; j++) {
			if (!W[i + j] || W[i + j].t !== p[j]) {
				ok = false;
				break;
			}
		}
		if (ok) return [i, i + p.length - 1];
	}
	throw new Error(`timing: phrase not found after ${after}: "${phrase}"`);
}

/** frame where the phrase's first word starts (searching from `after`) */
export const at = (phrase: string, after = 0) => W[findIdx(phrase, after)[0]].f;
/** frame where the phrase's last word ends */
export const endOf = (phrase: string, after = 0) => W[findIdx(phrase, after)[1]].e;
/** the spoken words of the phrase as {text,t}; `acc` lists words (case-insensitive) to colour */
export const line = (phrase: string, after = 0, acc: string[] = [], upper = true) => {
	const [a, b] = findIdx(phrase, after);
	const A = acc.map((x) => x.toLowerCase());
	return W.slice(a, b + 1).map((w) => ({
		text: upper ? w.w.toUpperCase() : w.w,
		t: w.f,
		acc: A.includes(w.t),
	}));
};
/** start frame of every word of the phrase */
export const wordsOf = (phrase: string, after = 0) => {
	const [a, b] = findIdx(phrase, after);
	return W.slice(a, b + 1).map((w) => w.f);
};
