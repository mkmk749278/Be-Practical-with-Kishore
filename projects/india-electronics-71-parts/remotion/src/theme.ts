// india-electronics-71-parts art direction (treatment.md, "the repair bench"): one teal repair mat under one warm
// work lamp. Colour carries meaning:
//   brass = made in India      steel = shipped in      amber = half      graphite = the pencil verdict
//   fail  = a failure only (a scrapped stack, a shorted capacitor)
export const C = {
	night: '#071312',
	// the dark desk (owner, 11 DEC: one dark cinematic world; the teal ESD mat kept only as a deep tint)
	matLamp: '#21403d',
	mat: '#122725',
	matDark: '#060d0d',
	grid: 'rgba(210,245,238,0.045)',
	lamp: '#ffd9a0',
	ink: '#f6f3ec',
	dim: '#c9d6d2',
	paper: '#f3ead8',
	graphite: '#3a3a3c',
	brass: '#e0b25a',
	brassDeep: '#a87a2a',
	steel: '#9aa7b0',
	steelDeep: '#5c6870',
	amber: '#f08a24',
	copper: '#d27a46',
	board: '#1f7a43',
	fail: '#ff5a4a',
	// label system (kit.tsx): the accent bar is brass, the glass a dark teal
	ice: '#e0b25a',
	glass: 'rgba(6,24,23,0.78)',
	sun: '#ffd9a0',
} as const;

export const F = {
	serif: "'EB Garamond', Georgia, serif",
	label: "'Inter Tight', 'Helvetica Neue', Arial, sans-serif",
	mono: "'JetBrains Mono', 'Courier New', monospace",
} as const;

export const W = 1920;
export const H = 1080;
export const FPS = 60;
