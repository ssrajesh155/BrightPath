import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { Html, Line, RoundedBox } from '@react-three/drei';

/**
 * Bright Sky-Blue Studio Pedestal Disc matching the BrightPath Light 3D Aesthetic.
 */
export function MathPedestal3D({ radius = 2.85, y = -1.62 }) {
  return (
    <group position={[0, y, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[radius, radius * 1.06, 0.14, 48]} />
        <meshPhysicalMaterial
          color="#BAE6FD"
          roughness={0.22}
          metalness={0.18}
          clearcoat={0.75}
          clearcoatRoughness={0.15}
        />
      </mesh>
      <mesh position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.025, 12, 64]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.35} roughness={0.2} />
      </mesh>
    </group>
  );
}

/**
 * Reusable GSAP-animated 3D mathematical block with crisp PBR clearcoat material.
 */
export function AnimatedBlock({
  position = [0, 0, 0],
  size = [0.6, 0.6, 0.6],
  color = '#2563EB',
  emissiveIntensity = 0.14,
  label = '',
  labelClass = 'text-white',
  opacity = 1,
  delay = 0,
  onClick,
}) {
  const groupRef = useRef(null);

  useEffect(() => {
    const g = groupRef.current;
    if (!g) return;
    const tween = gsap.to(g.position, {
      x: position[0],
      y: position[1],
      z: position[2],
      duration: 0.55,
      delay,
      ease: 'power3.out',
    });
    return () => tween.kill();
  }, [position[0], position[1], position[2], delay]);

  useEffect(() => {
    const g = groupRef.current;
    if (!g) return;
    g.scale.set(0.12, 0.12, 0.12);
    const tween = gsap.to(g.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.45,
      delay,
      ease: 'back.out(1.6)',
    });
    return () => tween.kill();
  }, [delay]);

  return (
    <group ref={groupRef} position={position} onClick={onClick}>
      <RoundedBox args={size} radius={0.09} smoothness={3} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          roughness={0.22}
          metalness={0.12}
          clearcoat={0.72}
          clearcoatRoughness={0.16}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </RoundedBox>
      {label !== '' && (
        <Html center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className={`whitespace-nowrap font-mono text-xs font-extrabold drop-shadow-sm ${labelClass}`}>
            {label}
          </span>
        </Html>
      )}
    </group>
  );
}

/**
 * Glossy 3D Sphere / Gem node for factor trees & mathematical structures.
 */
export function GemNode3D({
  position = [0, 0, 0],
  color = '#0284C7',
  label = '',
  isPrime = true,
  scale = 1,
  delay = 0,
  selected = false,
  onClick,
}) {
  const groupRef = useRef(null);
  const meshRef = useRef(null);

  useEffect(() => {
    const g = groupRef.current;
    if (!g) return;
    g.scale.set(0.08, 0.08, 0.08);
    const tween = gsap.to(g.scale, {
      x: scale,
      y: scale,
      z: scale,
      duration: 0.55,
      delay,
      ease: 'back.out(1.7)',
    });
    return () => tween.kill();
  }, [scale, delay]);

  useFrame((_, delta) => {
    if (meshRef.current && selected) {
      meshRef.current.rotation.y += Math.min(delta, 0.05) * 1.2;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={onClick}
      onPointerOver={() => {
        if (onClick) document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        if (onClick) document.body.style.cursor = 'auto';
      }}
    >
      <mesh ref={meshRef} castShadow receiveShadow>
        <sphereGeometry args={[isPrime ? 0.36 : 0.44, 32, 24]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={selected ? 0.35 : 0.14}
          roughness={0.16}
          metalness={0.08}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {selected && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.52, 0.03, 12, 36]} />
          <meshStandardMaterial color="#FACC15" emissive="#FACC15" emissiveIntensity={0.6} />
        </mesh>
      )}

      <Html center distanceFactor={8.5} style={{ pointerEvents: 'none' }}>
        <span className="rounded-md px-1.5 py-0.5 font-display text-sm font-extrabold tracking-tight text-white drop-shadow-[0_1px_4px_rgba(15,23,42,0.85)]">
          {label}
        </span>
      </Html>
    </group>
  );
}

/**
 * Connecting tube/beam with an animated pulse sphere travelling from parent to child.
 */
export function EnergyBeam3D({ start = [0, 0, 0], end = [0, -1, 0], color = '#0284C7', speed = 0.75 }) {
  const orbRef = useRef(null);
  const progressRef = useRef(Math.random());

  useFrame((_, delta) => {
    progressRef.current = (progressRef.current + Math.min(delta, 0.05) * speed) % 1;
    const t = progressRef.current;
    if (orbRef.current) {
      orbRef.current.position.set(
        start[0] + (end[0] - start[0]) * t,
        start[1] + (end[1] - start[1]) * t,
        start[2] + (end[2] - start[2]) * t
      );
    }
  });

  return (
    <group>
      <Line points={[start, end]} color={color} lineWidth={3} transparent opacity={0.85} />
      <mesh ref={orbRef}>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}
