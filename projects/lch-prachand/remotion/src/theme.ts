// lch-prachand art direction (treatment.md, "thin air"): high-altitude light. Cobalt sky that darkens with height,
// hard white snow, black rock; warmth only from people, the sun's edge and Marina Beach. Colour carries meaning:
//   ice   = what the voice points to, the altitude tape, the air itself
//   sun   = people, sea level, the one warm scene
//   fail  = a loss only (the Stinger, the grounding)
// Nothing sits on a desk or a sheet: everything made is drawn in the air, as on canopy glass.
export const C = {
	night: '#03060c',
	cobalt: '#0b2552',
	sky: '#1d4f9a',
	snow: '#eef3f8',
	rock: '#0a0c10',
	ink: '#f3f6fa',
	dim: '#a8b4c4',
	ice: '#a9dcff',
	sun: '#ffc46b',
	fail: '#ff5a4a',
	glass: 'rgba(8,20,42,0.62)',
} as const;

export const F = {
	serif: "'EB Garamond', Georgia, serif",
	label: "'Inter Tight', 'Helvetica Neue', Arial, sans-serif",
	mono: "'JetBrains Mono', 'Courier New', monospace",
} as const;

export const W = 1920;
export const H = 1080;
export const FPS = 60;

/** air density at height h metres, relative to sea level (ISA troposphere; P09/P26, OUR CALCULATION) */
export const rho = (h: number): number => Math.pow(1 - 2.25577e-5 * Math.max(0, h), 4.2559);
