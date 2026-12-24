import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Lightweight GPU-friendly Three.js particle system for combustion sparks / gas bubbles.
 * Uses a single BufferGeometry & Points draw call for smooth laptop & mobile FPS.
 */
export function CombustionSparks3D({ position = [0, 0, 0], active = false, count = 28, color = '#FBBF24' }) {
  const pointsRef = useRef(null);

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = [];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.14;
      vel.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 1.1,
          Math.random() * 0.9 + 0.15,
          (Math.random() - 0.5) * 1.1
        )
      );
    }
    return { positions: pos, velocities: vel };
  }, [count]);

  useFrame((_, delta) => {
    if (!active || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const attr = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      let x = attr.getX(i) + velocities[i].x * dt;
      let y = attr.getY(i) + velocities[i].y * dt;
      let z = attr.getZ(i) + velocities[i].z * dt;
      if (y > 0.65 || Math.abs(x) > 0.55) {
        x = (Math.random() - 0.5) * 0.1;
        y = 0;
        z = (Math.random() - 0.5) * 0.1;
      }
      attr.setXYZ(i, x, y, z);
    }
    attr.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <points ref={pointsRef} position={position}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.075} sizeAttenuation transparent opacity={0.92} />
    </points>
  );
}
