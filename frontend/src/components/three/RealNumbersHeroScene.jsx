import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line, RoundedBox } from '@react-three/drei';
import { PRIME_COLORS } from '../../styles/theme';

const PRIME_NODES = [
  { id: 2, label: '2', desc: 'Smallest prime', pos: [-1.55, 0.95, 0.55], color: PRIME_COLORS[2] },
  { id: 3, label: '3', desc: 'Odd prime block', pos: [1.45, 1.1, 0.35], color: PRIME_COLORS[3] },
  { id: 5, label: '5', desc: 'Makes 10 with 2', pos: [-1.25, -0.55, -0.65], color: PRIME_COLORS[5] },
  { id: 7, label: '7', desc: 'Prime crystal', pos: [1.35, -0.45, -0.55], color: PRIME_COLORS[7] },
];

const NUMBER_LINE_POINTS = [
  { x: -2.4, label: '-2', color: '#94A3B8', type: 'Integer' },
  { x: -1.2, label: '-1', color: '#94A3B8', type: 'Integer' },
  { x: 0, label: '0', color: '#F8FAFC', type: 'Whole' },
  { x: 1.2, label: '1', color: '#22D3EE', type: 'Natural' },
  { x: 1.7, label: '√2', color: '#F43F5E', type: 'Irrational' },
  { x: 2.4, label: '2', color: '#22D3EE', type: 'Natural' },
];

/**
 * Interactive 3D Real Numbers Hero Model:
 * - Outer translucent Real Number ring shell
 * - Floating prime building-block cubes connected to a central "60 = 2²×3×5" core
 * - Animated 3D number line ribbon below with rational & irrational markers
 */
export function RealNumbersHeroScene({ onSelectPrime }) {
  const clusterRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();
  const [hovered, setHovered] = useState(null);

  const connectionLines = useMemo(
    () => PRIME_NODES.map((node) => [[0, 0.35, 0], node.pos]),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (clusterRef.current) {
      clusterRef.current.rotation.y += dt * 0.22;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.14;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= dt * 0.12;
      ringBRef.current.rotation.y += dt * 0.09;
    }
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* Orbiting Real Number Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.55, 0.022, 16, 96]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.45} transparent opacity={0.5} />
      </mesh>

      <mesh ref={ringBRef} rotation={[0.5, 0.4, 0]}>
        <torusGeometry args={[2.25, 0.018, 16, 96]} />
        <meshStandardMaterial color="#6366F1" emissive="#6366F1" emissiveIntensity={0.4} transparent opacity={0.42} />
      </mesh>

      {/* Central Prime Factor Cluster */}
      <group ref={clusterRef}>
        <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.25}>
          {/* Central composite core */}
          <group position={[0, 0.35, 0]}>
            <mesh>
              <icosahedronGeometry args={[0.62, 1]} />
              <meshPhysicalMaterial
                color="#312E81"
                emissive="#4F46E5"
                emissiveIntensity={0.55}
                roughness={0.2}
                metalness={0.15}
                transparent
                opacity={0.92}
              />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[0.74, 0]} />
              <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.28} />
            </mesh>
            <Html center distanceFactor={8} style={{ pointerEvents: 'none' }}>
              <div className="rounded-full border border-cyan-400/40 bg-slate-950/85 px-2.5 py-0.5 text-xs font-bold tracking-wide text-cyan-200 shadow-lg backdrop-blur">
                ℝ
              </div>
            </Html>
          </group>

          {/* Energy lines from center to prime nodes */}
          {connectionLines.map((pts, i) => (
            <Line
              key={PRIME_NODES[i].id}
              points={pts}
              color={PRIME_NODES[i].color}
              lineWidth={hovered === PRIME_NODES[i].id ? 2.5 : 1.4}
              transparent
              opacity={hovered === PRIME_NODES[i].id ? 0.95 : 0.45}
            />
          ))}

          {/* Interactive prime building blocks */}
          {PRIME_NODES.map((node) => {
            const isHovered = hovered === node.id;
            return (
              <group
                key={node.id}
                position={node.pos}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHovered(node.id);
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  setHovered(null);
                  document.body.style.cursor = 'auto';
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPrime?.(node);
                }}
              >
                <RoundedBox
                  args={[isHovered ? 0.64 : 0.52, isHovered ? 0.64 : 0.52, isHovered ? 0.64 : 0.52]}
                  radius={0.1}
                  smoothness={3}
                >
                  <meshStandardMaterial
                    color={node.color}
                    emissive={node.color}
                    emissiveIntensity={isHovered ? 0.75 : 0.3}
                    roughness={0.22}
                    metalness={0.25}
                  />
                </RoundedBox>
                <Html center distanceFactor={8} style={{ pointerEvents: 'none' }}>
                  <div className="flex flex-col items-center">
                    <span className="font-display text-sm font-extrabold text-slate-950 drop-shadow-[0_1px_2px_rgba(255,255,255,0.65)]">
                      {node.label}
                    </span>
                  </div>
                </Html>
              </group>
            );
          })}
        </Float>
      </group>

      {/* 3D Real Number Line below the cluster */}
      <group position={[0, -1.75, 0]}>
        <Line points={[[-2.95, 0, 0], [2.95, 0, 0]]} color="#38BDF8" lineWidth={2.5} transparent opacity={0.8} />
        {/* Arrows */}
        <mesh position={[3.0, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.09, 0.24, 12]} />
          <meshStandardMaterial color="#38BDF8" emissive="#22D3EE" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[-3.0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.09, 0.24, 12]} />
          <meshStandardMaterial color="#38BDF8" emissive="#22D3EE" emissiveIntensity={0.5} />
        </mesh>

        {NUMBER_LINE_POINTS.map((pt) => (
          <group key={pt.label} position={[pt.x, 0, 0]}>
            <mesh>
              <sphereGeometry args={[pt.label === '√2' ? 0.09 : 0.07, 16, 16]} />
              <meshStandardMaterial color={pt.color} emissive={pt.color} emissiveIntensity={0.65} />
            </mesh>
            <Html position={[0, -0.34, 0]} center distanceFactor={8} style={{ pointerEvents: 'none' }}>
              <span
                className="whitespace-nowrap rounded bg-slate-900/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold border border-slate-700/70"
                style={{ color: pt.color }}
              >
                {pt.label}
              </span>
            </Html>
          </group>
        ))}
      </group>
    </group>
  );
}
