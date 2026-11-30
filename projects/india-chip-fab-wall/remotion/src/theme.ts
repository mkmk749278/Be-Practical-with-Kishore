// india-chip-fab-wall art direction (plan §5, word_map.md): the fab's own colours. Lithography bays are lit amber so the
// light does not expose the resist; that amber is our base and our accent. Violet appears ONLY for the scanner light,
// labelled as our depiction of a colour the eye cannot see. Steel, glass, water, Dholera's salt flat. Colour means
// something: no violet on any label, chart or text that is not the light itself.
export const C = {
	night: '#07070a', // behind everything
	plate: '#1d1b19', // the steel cleanroom bench
	grid: '#6b6458',
	ink: '#f4efe6', // text, warm white under amber light
	dim: '#b5ab9b',
	accent: '#ffb53a', // bay amber: what the voice points to, the counters, the motif's colour
	amber: '#f29b2e', // deeper bay amber (fills, the chips the thick beam prints)
	violet: '#8b6dff', // the scanner's light (193 nm, 13.5 nm), depicted; nothing else
	fire: '#e0462e', // the red sky of 7 FEB 1989 only
	fail: '#ff4636', // a FAILED or missing outcome only
	salt: '#d8d0bf', // Dholera's flat saline land
	silicon: '#2b2f37', // the bare wafer
	steel: '#8f949a',
	water: '#9cc9e0', // the ultrapure water film under the lens
	green: '#3fd27a', // verified, running
	paper: '#ece5d3', // documents
	pencil: '#2a2620',
} as const;

export const F = {
	label: "'Inter Tight', 'Helvetica Neue', Arial, sans-serif",
	mono: "'JetBrains Mono', 'Courier New', monospace",
} as const;

export const W = 1920;
export const H = 1080;
export const FPS = 60;
