// grid-7pm art direction (plan §5): the dusk palette. Sodium orange and amber against deep blue; noon is white and flat,
// night warm and heavy. Colour carries meaning, and no colour is used for anything else:
//   amber  = what the voice points to, the counters, hot steel and thermal power
//   cyan   = what the sun can't cover (the evening gap), steam, and water pumped uphill
//   noon   = solar power and the noon light
//   fail   = a short or a shortfall only
// Drawings sit on a control-room desk (the grid) or on a plant drawing sheet under a work lamp (the boiler).
export const C = {
	night: '#06080d', // behind everything
	dusk: '#0d1626', // the deep blue of 7 PM
	desk: '#15181d', // the control-room desk, dark laminate
	sheet: '#e9e2cf', // the plant drawing sheet under the lamp
	pencil: '#2a2620', // lines on the sheet
	grid: '#5f6670',
	ink: '#f4efe6', // text, warm white
	dim: '#a9a396',
	accent: '#ffb53a', // amber: the voice's pointer, counters, the clock hand
	amber: '#f29b2e',
	sodium: '#ff8a2b', // sodium street-light orange, hot steel
	cyan: '#4fd3e6', // the evening gap, steam, water up
	noon: '#fff3c8', // solar, noon light
	solar: '#f6c945', // the solar wedge
	steel: '#8f949a',
	fail: '#ff4636', // a short, a shortfall
	green: '#3fd27a', // running, verified
	paper: '#ece5d3', // documents
} as const;

export const F = {
	label: "'Inter Tight', 'Helvetica Neue', Arial, sans-serif",
	mono: "'JetBrains Mono', 'Courier New', monospace",
} as const;

export const W = 1920;
export const H = 1080;
export const FPS = 60;
