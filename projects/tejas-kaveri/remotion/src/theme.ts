// tejas-kaveri art direction (treatment.md): one hangar in morning light, then the airfield. Our own graphics are drawn
// as if on the hangar's blueprint wall: deep slate, chalk lines, one burner amber that means "the Kaveri" and one
// steel that means "the American engine".
export const C = {
	night: '#0b1016',
	slate: '#121a23',
	slateLift: '#1a2531',
	chalk: 'rgba(225,236,245,0.14)',
	ink: '#f4f1ea',
	dim: '#c3ced8',
	amber: '#ffa23a', // the Kaveri, India's own
	amberDeep: '#c46a12',
	steel: '#9fb0c0', // the American engine
	steelDeep: '#5d6d7c',
	green: '#58c27d', // a step done
	fail: '#ff5a4a',
	ice: '#ffa23a',
	glass: 'rgba(10,16,22,0.8)',
	sun: '#ffd9a0',
	brass: '#ffa23a',
} as const;

export const F = {
	serif: "'EB Garamond', Georgia, serif",
	label: "'Inter Tight', 'Helvetica Neue', Arial, sans-serif",
	mono: "'JetBrains Mono', 'Courier New', monospace",
} as const;

export const W = 1920;
export const H = 1080;
export const FPS = 60;
