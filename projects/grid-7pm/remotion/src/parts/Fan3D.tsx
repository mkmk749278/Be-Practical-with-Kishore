import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ez, tw} from './kit';

/**
 * R-fan (footage_index gap 3): a white three-blade Indian ceiling fan seen from below, on a whitewashed ceiling, lit by
 * a tube light off frame and the warm evening room. Drawn by us (no AI image), so no label is needed.
 *  start: frame the motor comes on (0 = already running); speed ramps up over 1.5 s with blur from the blade copies.
 */
export const Fan3D: React.FC<{start?: number; push?: [number, number]}> = ({start = -200, push = [0, 1]}) => {
	const frame = useCurrentFrame();
	const {width, height} = useVideoConfig();
	// angular speed: 0 → 5.5 rad/s, eased up (a real ceiling fan takes a few seconds to come to speed)
	const spin = (f: number) => {
		const t = (f - start) / 60;
		if (t <= 0) return 0;
		const ramp = 3.0;
		return t < ramp ? 5.5 * (t * t) / (2 * ramp) : 5.5 * (ramp / 2 + (t - ramp));
	};
	const a = spin(frame);
	const blur = Math.min(1, Math.max(0, (frame - start) / 120));
	const k = tw(frame, push[0], push[1], 0, 1, ez.cam);
	return (
		<AbsoluteFill>
		<ThreeCanvas width={width} height={height} camera={camera(width / height, [0.35 - 0.1 * k, -1.35 + 0.25 * k, 2.5 - 0.2 * k], [0, 0, 0.45])} style={{backgroundColor: '#d8d2c4'}}>
			<color attach="background" args={['#cfc8b8']} />
			<ambientLight intensity={0.55} color="#fff1dc" />
			{/* the tube light off frame: cool and bright from one side, below the ceiling (+z is down into the room) */}
			<directionalLight position={[-3, -1.0, 2.2]} intensity={2.2} color="#eef6ff" />
			{/* the warm room below */}
			<directionalLight position={[2, -3, 3]} intensity={1.1} color="#ffcf96" />
			<Ceiling />
			<group position={[0, 0, 0.55]}>
				<Downrod />
				<group rotation={[0, 0, a]}>
					<Rotor opacity={1} />
				</group>
				{/* motion blur: faint copies trailing the blades, only once it turns fast */}
				{[0.05, 0.1, 0.15, 0.2].map((d, i) => (
					<group key={i} rotation={[0, 0, a - d * blur]}>
						<Rotor opacity={0.18 * blur} bladesOnly />
					</group>
				))}
			</group>
		</ThreeCanvas>
			{/* the evening room: the tube light falls off toward the corners; the fan's soft shadow on the plaster */}
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 34% 30% at 47% 30%, rgba(60,45,30,0.22), transparent 70%)', mixBlendMode: 'multiply'}} />
			<AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 70% at 35% 40%, rgba(255,236,200,0.10), rgba(28,20,12,0.55) 100%)'}} />
		</AbsoluteFill>
	);
};

const white = new THREE.MeshStandardMaterial({color: '#f2efe8', roughness: 0.35, metalness: 0.05});
const steel = new THREE.MeshStandardMaterial({color: '#c9c9c4', roughness: 0.3, metalness: 0.6});

const Ceiling: React.FC = () => {
	// a whitewashed plaster ceiling: a big plane with a soft painted texture made from noise in a canvas
	const tex = useMemo(() => {
		const c = document.createElement('canvas');
		c.width = 512;
		c.height = 512;
		const g = c.getContext('2d') as CanvasRenderingContext2D;
		g.fillStyle = '#e8e2d4';
		g.fillRect(0, 0, 512, 512);
		let s = 7;
		const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
		for (let i = 0; i < 9000; i++) {
			const v = 200 + Math.floor(r() * 40);
			g.fillStyle = `rgba(${v},${v - 6},${v - 18},0.18)`;
			g.fillRect(r() * 512, r() * 512, 2 + r() * 6, 2 + r() * 6);
		}
		const t = new THREE.CanvasTexture(c);
		t.wrapS = t.wrapT = THREE.RepeatWrapping;
		t.repeat.set(4, 4);
		return t;
	}, []);
	return (
		<mesh position={[0, 0, 0]}>
			<planeGeometry args={[30, 30]} />
			<meshStandardMaterial map={tex} roughness={0.95} side={THREE.DoubleSide} />
		</mesh>
	);
};

const Downrod: React.FC = () => (
	<group rotation={[Math.PI / 2, 0, 0]}>
		{/* canopy against the ceiling */}
		<mesh position={[0, -0.51, 0]} material={white}>
			<cylinderGeometry args={[0.07, 0.11, 0.08, 32]} />
		</mesh>
		<mesh position={[0, -0.28, 0]} material={steel}>
			<cylinderGeometry args={[0.018, 0.018, 0.42, 16]} />
		</mesh>
	</group>
);

const Rotor: React.FC<{opacity: number; bladesOnly?: boolean}> = ({opacity, bladesOnly}) => {
	const mat = useMemo(() => {
		const m = white.clone();
		m.transparent = opacity < 1;
		m.opacity = opacity;
		m.depthWrite = opacity >= 1;
		return m;
	}, [opacity]);
	return (
		<group>
			{!bladesOnly ? (
				<group rotation={[Math.PI / 2, 0, 0]}>
					{/* the motor housing: a fat white drum with a trim ring */}
					<mesh material={white}>
						<cylinderGeometry args={[0.17, 0.19, 0.11, 48]} />
					</mesh>
					<mesh position={[0, 0.06, 0]} material={steel}>
						<cylinderGeometry args={[0.2, 0.2, 0.012, 48]} />
					</mesh>
					<mesh position={[0, 0.085, 0]} material={white}>
						<cylinderGeometry args={[0.17, 0.1, 0.05, 48]} />
					</mesh>
				</group>
			) : null}
			{[0, 1, 2].map((i) => (
				<group key={i} rotation={[0, 0, (i * 2 * Math.PI) / 3]}>
					{/* the blade arm and the blade: long, slightly tapered, pitched */}
					{!bladesOnly ? (
						<mesh position={[0.25, 0, 0.02]} material={steel}>
							<boxGeometry args={[0.16, 0.035, 0.012]} />
						</mesh>
					) : null}
					<mesh position={[0.68, 0, 0.03]} rotation={[0.16, 0, 0]} material={mat}>
						<shapeGeometry args={[bladeShape()]} />
					</mesh>
				</group>
			))}
		</group>
	);
};

let BLADE: THREE.Shape | null = null;
const bladeShape = (): THREE.Shape => {
	if (BLADE) return BLADE;
	const s = new THREE.Shape();
	s.moveTo(-0.42, -0.045);
	s.lineTo(0.38, -0.06);
	s.quadraticCurveTo(0.46, 0, 0.38, 0.06);
	s.lineTo(-0.42, 0.045);
	s.closePath();
	BLADE = s;
	return s;
};

// one camera object for the whole render, moved every frame (the ThreeCanvas `camera` prop takes a THREE.Camera)
let CAM: THREE.PerspectiveCamera | null = null;
const camera = (aspect: number, pos: [number, number, number], look: [number, number, number]): THREE.PerspectiveCamera => {
	if (!CAM) {
		CAM = new THREE.PerspectiveCamera(42, aspect, 0.05, 100);
		CAM.up.set(0, 0, -1);
	}
	CAM.aspect = aspect;
	CAM.position.set(...pos);
	CAM.lookAt(...look);
	CAM.updateMatrixWorld();
	CAM.updateProjectionMatrix();
	return CAM;
};
