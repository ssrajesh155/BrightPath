import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line, RoundedBox } from '@react-three/drei';
import { MathPedestal3D } from '../../../components/three/ScenePrimitives';

const SHELLS = [
  { key: 'N', label: 'Natural (N)', radius: 0.74, color: '#0284C7', example: '1, 2, 3…' },
  { key: 'W', label: 'Whole (W)', radius: 1.2, color: '#0D9488', example: '0, 1, 2…' },
  { key: 'Z', label: 'Integers (Z)', radius: 1.68, color: '#4F46E5', example: '−2, −1, 0, 1…' },
  { key: 'Q', label: 'Rational (Q)', radius: 2.18, color: '#7C3AED', example: '1/2, −3/4, 0.25' },
];

const LINE_MARKERS = [
  { x: -2.2, label: '-2', color: '#4F46E5' },
  { x: -1.1, label: '-1', color: '#4F46E5' },
  { x: 0, label: '0', color: '#0D9488' },
  { x: 0.55, label: '1/2', color: '#7C3AED' },
  { x: 1.1, label: '1', color: '#0284C7' },
  { x: 1.56, label: '√2', color: '#E11D48' },
  { x: 2.2, label: '2', color: '#0284C7' },
  { x: 2.86, label: 'π', color: '#E11D48' },
];

/**
 * Interactive 3D Nested Number Universe (Topic 1.1) rendered in Bright Studio Light Mode.
 */
export function NumberUniverseScene({ activeGroup = null, onSelectGroup }) {
  const orbitRef = useRef();
  const [hovered, setHovered] = useState(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (orbitRef.current) {
      orbitRef.current.rotation.y += dt * 0.14;
    }
  });

  const focusKey = hovered || activeGroup;

  return (
    <group position={[0, 0.25, 0]}>
      <MathPedestal3D radius={3.25} y={-1.85} />

      <group ref={orbitRef}>
        {SHELLS.map((shell, idx) => {
          const isActive = focusKey === shell.key;
          return (
            <group
              key={shell.key}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHovered(shell.key);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHovered(null);
                document.body.style.cursor = 'auto';
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectGroup?.(shell);
              }}
            >
              <mesh rotation={[Math.PI / 2, 0, idx * 0.25]} castShadow>
                <torusGeometry args={[shell.radius, isActive ? 0.065 : 0.036, 16, 80]} />
                <meshPhysicalMaterial
                  color={shell.color}
                  emissive={shell.color}
                  emissiveIntensity={isActive ? 0.45 : 0.12}
                  roughness={0.2}
                  clearcoat={0.75}
                  transparent
                  opacity={focusKey && !isActive ? 0.28 : 0.94}
                />
              </mesh>
              <Html
                position={[shell.radius, 0.26 + (idx % 2) * 0.14, 0]}
                center
                distanceFactor={9}
                style={{ pointerEvents: 'none' }}
              >
                <div
                  className="whitespace-nowrap rounded-lg border px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm"
                  style={{
                    borderColor: '#FFFFFF',
                    backgroundColor: shell.color,
                    opacity: focusKey && !isActive ? 0.45 : 1,
                  }}
                >
                  {shell.key}
                </div>
              </Html>
            </group>
          );
        })}

        {[
          { pos: [-2.65, 0.78, 0.6], label: '√2' },
          { pos: [2.6, 0.92, -0.4], label: '√5' },
          { pos: [-1.85, 1.38, -1.1], label: 'π' },
        ].map((node) => (
          <Float key={node.label} speed={2} floatIntensity={0.25}>
            <group
              position={node.pos}
              onClick={(e) => {
                e.stopPropagation();
                onSelectGroup?.({
                  key: 'I',
                  label: 'Irrational',
                  color: '#E11D48',
                  example: '√2, √5, π',
                });
              }}
            >
              <mesh castShadow>
                <octahedronGeometry args={[0.24, 0]} />
                <meshPhysicalMaterial color="#E11D48" roughness={0.18} clearcoat={0.85} />
              </mesh>
              <Html position={[0, 0.42, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
                <span className="rounded-md bg-rose-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white shadow">
                  {node.label}
                </span>
              </Html>
            </group>
          </Float>
        ))}

        <mesh rotation={[0.35, 0, 0]}>
          <torusGeometry args={[2.95, 0.025, 16, 100]} />
          <meshStandardMaterial color="#64748B" transparent opacity={0.35} />
        </mesh>
      </group>

      {/* 3D Number Line */}
      <group position={[0, -1.45, 0]}>
        <Line points={[[-3.15, 0, 0], [3.25, 0, 0]]} color="#0284C7" lineWidth={3} />
        {LINE_MARKERS.map((m) => (
          <group key={m.label} position={[m.x, 0, 0]}>
            <RoundedBox args={[0.17, 0.17, 0.17]} radius={0.04} smoothness={2} castShadow>
              <meshPhysicalMaterial color={m.color} roughness={0.22} clearcoat={0.7} />
            </RoundedBox>
            <Html position={[0, -0.34, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
              <span className="rounded bg-white/90 px-1 font-mono text-[10px] font-extrabold shadow-xs" style={{ color: m.color }}>
                {m.label}
              </span>
            </Html>
          </group>
        ))}
      </group>
    </group>
  );
}
