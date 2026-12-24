import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ATOM_PALETTE } from '../metadata';

/**
 * High-end glossy PBR 3D Atom sphere with CPK element colouring & label badge.
 */
export function Atom3D({ element = 'O', position = [0, 0, 0], scale = 1, showLabel = true, highlight = false }) {
  const spec = ATOM_PALETTE[element] || { symbol: element, color: '#94A3B8', radius: 0.34 };
  const meshRef = useRef(null);

  return (
    <group position={position} scale={scale}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <sphereGeometry args={[spec.radius, 28, 28]} />
        <meshPhysicalMaterial
          color={spec.color}
          emissive={highlight ? spec.color : '#000000'}
          emissiveIntensity={highlight ? 0.55 : 0}
          roughness={spec.metal ? 0.22 : 0.16}
          metalness={spec.metal ? 0.72 : 0.12}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
        />
      </mesh>
      {showLabel && (
        <Html center distanceFactor={8} style={{ pointerEvents: 'none' }}>
          <span
            className={`rounded px-1 text-[10px] font-extrabold drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] ${
              element === 'H' ? 'text-slate-950' : 'text-white'
            }`}
          >
            {spec.symbol}
          </span>
        </Html>
      )}
    </group>
  );
}

/**
 * Crisp 3D cylindrical chemical bond connecting two 3D atom positions.
 */
export function Bond3D({ start = [0, 0, 0], end = [1, 0, 0], double = false, color = '#CBD5E1' }) {
  const { mid, length, quaternion } = useMemo(() => {
    const vStart = new THREE.Vector3(...start);
    const vEnd = new THREE.Vector3(...end);
    const dir = new THREE.Vector3().subVectors(vEnd, vStart);
    const len = Math.max(dir.length(), 0.001);
    const midpoint = new THREE.Vector3().addVectors(vStart, vEnd).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { mid: [midpoint.x, midpoint.y, midpoint.z], length: len, quaternion: quat };
  }, [start, end]);

  if (double) {
    return (
      <group position={mid} quaternion={quaternion}>
        <mesh position={[0.06, 0, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.038, length, 14]} />
          <meshStandardMaterial color={color} roughness={0.25} metalness={0.35} />
        </mesh>
        <mesh position={[-0.06, 0, 0]} castShadow>
          <cylinderGeometry args={[0.038, 0.038, length, 14]} />
          <meshStandardMaterial color={color} roughness={0.25} metalness={0.35} />
        </mesh>
      </group>
    );
  }

  return (
    <mesh position={mid} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[0.052, 0.052, length, 16]} />
      <meshStandardMaterial color={color} roughness={0.25} metalness={0.35} />
    </mesh>
  );
}

/**
 * Reusable GSAP-animated 3D Molecule built from real ball-and-stick geometries.
 */
const MOLECULE_SHAPES = {
  H2: {
    atoms: [
      { el: 'H', pos: [-0.24, 0, 0] },
      { el: 'H', pos: [0.24, 0, 0] },
    ],
    bonds: [[0, 1, false]],
  },
  O2: {
    atoms: [
      { el: 'O', pos: [-0.34, 0, 0] },
      { el: 'O', pos: [0.34, 0, 0] },
    ],
    bonds: [[0, 1, true]],
  },
  H2O: {
    atoms: [
      { el: 'O', pos: [0, 0.21, 0] },
      { el: 'H', pos: [-0.41, -0.11, 0] },
      { el: 'H', pos: [0.41, -0.11, 0] },
    ],
    bonds: [
      [0, 1, false],
      [0, 2, false],
    ],
  },
  Mg: {
    atoms: [{ el: 'Mg', pos: [0, 0, 0] }],
    bonds: [],
  },
  MgO: {
    atoms: [
      { el: 'Mg', pos: [-0.36, 0, 0] },
      { el: 'O', pos: [0.36, 0, 0] },
    ],
    bonds: [[0, 1, true]],
  },
  C: {
    atoms: [{ el: 'C', pos: [0, 0, 0] }],
    bonds: [],
  },
  Pb: {
    atoms: [{ el: 'Pb', pos: [0, 0, 0] }],
    bonds: [],
  },
  PbO: {
    atoms: [
      { el: 'Pb', pos: [-0.38, 0, 0] },
      { el: 'O', pos: [0.38, 0, 0] },
    ],
    bonds: [[0, 1, true]],
  },
  CO2: {
    atoms: [
      { el: 'C', pos: [0, 0, 0] },
      { el: 'O', pos: [-0.66, 0, 0] },
      { el: 'O', pos: [0.66, 0, 0] },
    ],
    bonds: [
      [0, 1, true],
      [0, 2, true],
    ],
  },
};

export function Molecule3D({
  formula = 'H2O',
  position = [0, 0, 0],
  scale = 1,
  spin = true,
  highlight = false,
  delay = 0,
}) {
  const groupRef = useRef(null);
  const shape = MOLECULE_SHAPES[formula] || MOLECULE_SHAPES.H2O;

  useEffect(() => {
    const g = groupRef.current;
    if (!g) return;
    const tween = gsap.to(g.position, {
      x: position[0],
      y: position[1],
      z: position[2],
      duration: 0.7,
      delay,
      ease: 'power3.out',
    });
    return () => tween.kill();
  }, [position[0], position[1], position[2], delay]);

  useFrame((_, delta) => {
    if (spin && groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.45;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {shape.bonds.map(([i, j, dbl], idx) => (
        <Bond3D
          key={idx}
          start={shape.atoms[i].pos}
          end={shape.atoms[j].pos}
          double={dbl}
        />
      ))}
      {shape.atoms.map((a, idx) => (
        <Atom3D key={idx} element={a.el} position={a.pos} highlight={highlight} />
      ))}
    </group>
  );
}

/**
 * 3D Bunsen Burner / Heating Flame & Reaction Crucible for Thermal Reactions.
 */
export function BunsenBurner3D({ position = [0, -1.35, 0], lit = true }) {
  const flameRef = useRef(null);

  useFrame(({ clock }) => {
    if (flameRef.current && lit) {
      const s = 1 + Math.sin(clock.elapsedTime * 14) * 0.08;
      flameRef.current.scale.set(1, s, 1);
    }
  });

  return (
    <group position={position}>
      {/* Base & Brass Tube */}
      <mesh position={[0, -0.35, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.52, 0.14, 24]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.12, 0.7, 18]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Animated Flame */}
      {lit && (
        <group ref={flameRef} position={[0, 0.52, 0]}>
          <mesh>
            <coneGeometry args={[0.14, 0.42, 16]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.85} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <coneGeometry args={[0.09, 0.28, 16]} />
            <meshBasicMaterial color="#FACC15" transparent opacity={0.9} />
          </mesh>
        </group>
      )}
    </group>
  );
}
