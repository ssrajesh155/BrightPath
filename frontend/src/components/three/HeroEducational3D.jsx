import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { MathPedestal3D } from './ScenePrimitives';

const HALF_H2O = THREE.MathUtils.degToRad(104.45 / 2);

/**
 * Interactive Bright Studio 3D Hero Educational Scene combining Maths & Science models:
 *  - Science: Polar Water Molecule (H2O, 104.45° bent geometry)
 *  - Maths: Glowing √2 Geometric Diagonal Prism & Prime Factor Spheres (2, 3, 7)
 */
export function HeroEducational3D({ onSelectConcept }) {
  const clusterRef = useRef(null);
  const waterRef = useRef(null);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    if (clusterRef.current) {
      clusterRef.current.rotation.y += dt * 0.18;
    }
    if (waterRef.current) {
      waterRef.current.rotation.z = Math.sin(clock.elapsedTime * 1.1) * 0.08;
    }
  });

  const oPos = [0, 0.15, 0];
  const h1 = [-0.68 * Math.sin(HALF_H2O), 0.15 - 0.68 * Math.cos(HALF_H2O), 0];
  const h2 = [0.68 * Math.sin(HALF_H2O), 0.15 - 0.68 * Math.cos(HALF_H2O), 0];

  return (
    <group position={[0, -0.05, 0]}>
      <MathPedestal3D radius={3.1} y={-1.55} />

      <group ref={clusterRef}>
        {/* SCIENCE SIDE: Accurate 104.45° Water Molecule (H2O) */}
        <Float speed={1.8} floatIntensity={0.22}>
          <group
            ref={waterRef}
            position={[-1.25, 0.35, 0.25]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectConcept?.({
                subject: 'Science · Chapter 1',
                title: 'Water Molecule (H₂O · 104.45°)',
                detail: 'Explore covalent bonding, lone-pair repulsion, and chemical reactions in 3D.',
                to: '/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo',
                badgeColor: '#0D9488',
              });
            }}
          >
            {/* O-H bond tubes */}
            {[h1, h2].map((h, i) => {
              const vO = new THREE.Vector3(...oPos);
              const vH = new THREE.Vector3(...h);
              const mid = vO.clone().add(vH).multiplyScalar(0.5);
              const dir = vH.clone().sub(vO);
              const quat = new THREE.Quaternion().setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                dir.clone().normalize()
              );
              return (
                <mesh key={i} position={[mid.x, mid.y, mid.z]} quaternion={quat} castShadow>
                  <cylinderGeometry args={[0.045, 0.045, dir.length() * 0.75, 16]} />
                  <meshPhysicalMaterial color="#94A3B8" metalness={0.45} roughness={0.24} clearcoat={0.65} />
                </mesh>
              );
            })}

            <mesh position={oPos} castShadow>
              <sphereGeometry args={[0.34, 32, 24]} />
              <meshPhysicalMaterial color="#DC2626" roughness={0.18} clearcoat={0.88} />
            </mesh>
            <mesh position={h1} castShadow>
              <sphereGeometry args={[0.21, 24, 20]} />
              <meshPhysicalMaterial color="#F8FAFC" roughness={0.22} clearcoat={0.8} />
            </mesh>
            <mesh position={h2} castShadow>
              <sphereGeometry args={[0.21, 24, 20]} />
              <meshPhysicalMaterial color="#F8FAFC" roughness={0.22} clearcoat={0.8} />
            </mesh>

            <Html position={[0, -0.78, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
              <span className="whitespace-nowrap rounded-lg bg-teal-700/90 px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow">
                H₂O · Science
              </span>
            </Html>
          </group>
        </Float>

        {/* MATHS SIDE 1: Prime Factor Spheres & Division Cube */}
        <Float speed={1.5} floatIntensity={0.2}>
          <group
            position={[1.25, 0.55, -0.1]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectConcept?.({
                subject: 'Maths · Chapter 1',
                title: 'Prime Factor Tree (84 = 2² × 3 × 7)',
                detail: 'Click composite numbers to see them split into unique primes.',
                to: '/classes/class-10/mathematics/real-numbers/topics/fundamental-theorem-of-arithmetic',
                badgeColor: '#3A6EA5',
              });
            }}
          >
            <Line points={[[0, 0.4, 0], [-0.55, -0.35, 0]]} color="#0284C7" lineWidth={2.5} />
            <Line points={[[0, 0.4, 0], [0.55, -0.35, 0]]} color="#10B981" lineWidth={2.5} />

            <mesh position={[0, 0.4, 0]} castShadow>
              <sphereGeometry args={[0.32, 28, 22]} />
              <meshPhysicalMaterial color="#6D28D9" roughness={0.18} clearcoat={0.88} />
            </mesh>
            <Html position={[0, 0.4, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
              <span className="font-mono text-xs font-extrabold text-white">84</span>
            </Html>

            <mesh position={[-0.55, -0.35, 0]} castShadow>
              <sphereGeometry args={[0.24, 24, 20]} />
              <meshPhysicalMaterial color="#0284C7" roughness={0.18} clearcoat={0.88} />
            </mesh>
            <Html position={[-0.55, -0.35, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
              <span className="font-mono text-[11px] font-extrabold text-white">2</span>
            </Html>

            <mesh position={[0.55, -0.35, 0]} castShadow>
              <sphereGeometry args={[0.26, 24, 20]} />
              <meshPhysicalMaterial color="#059669" roughness={0.18} clearcoat={0.88} />
            </mesh>
            <Html position={[0.55, -0.35, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
              <span className="font-mono text-[11px] font-extrabold text-white">42</span>
            </Html>

            <Html position={[0, -0.92, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
              <span className="whitespace-nowrap rounded-lg bg-[#0F766E] px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow">
                Real Numbers · Maths
              </span>
            </Html>
          </group>
        </Float>

        {/* CENTER BASE: Illuminated √2 Geometric Triangle & Cubes */}
        <group
          position={[0.05, -0.82, 0.55]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectConcept?.({
              subject: 'Maths · Geometry',
              title: 'Euclid Division & Irrational √2',
              detail: 'Visualise numbers on a 3D graduated line with cubes and triangles.',
              to: '/classes/class-10/mathematics/real-numbers/topics/euclids-division-lemma',
              badgeColor: '#2563EB',
            });
          }}
        >
          <RoundedBox args={[0.72, 0.72, 0.2]} position={[-0.45, 0.2, -0.1]} radius={0.05} smoothness={2} castShadow>
            <meshPhysicalMaterial color="#60A5FA" transparent opacity={0.5} roughness={0.15} clearcoat={0.8} />
          </RoundedBox>
          <Line
            points={[
              [-0.81, -0.16, 0.02],
              [-0.09, -0.16, 0.02],
              [-0.09, 0.56, 0.02],
            ]}
            color="#2563EB"
            lineWidth={3}
          />
          <Line points={[[-0.81, -0.16, 0.03], [-0.09, 0.56, 0.03]]} color="#E11D48" lineWidth={3.5} />

          <RoundedBox args={[0.38, 0.38, 0.38]} position={[0.45, -0.02, 0]} radius={0.06} smoothness={2} castShadow>
            <meshPhysicalMaterial color="#2563EB" roughness={0.2} clearcoat={0.75} />
          </RoundedBox>
          <RoundedBox args={[0.38, 0.38, 0.38]} position={[0.92, -0.02, 0]} radius={0.06} smoothness={2} castShadow>
            <meshPhysicalMaterial color="#10B981" roughness={0.2} clearcoat={0.75} />
          </RoundedBox>
        </group>
      </group>
    </group>
  );
}
