import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const BOND_ANGLE_DEG = 104.45;
const HALF_ANGLE = THREE.MathUtils.degToRad(BOND_ANGLE_DEG / 2);
const BOND_DIST = 1.28; // Scaled representation of 0.958 A
const O_Y = 0.18;

const O_POS = [0, O_Y, 0];
const H1_BONDED = [-BOND_DIST * Math.sin(HALF_ANGLE), O_Y - BOND_DIST * Math.cos(HALF_ANGLE), 0];
const H2_BONDED = [BOND_DIST * Math.sin(HALF_ANGLE), O_Y - BOND_DIST * Math.cos(HALF_ANGLE), 0];
const H1_APART = [-2.05, -0.32, 0];
const H2_APART = [2.05, -0.32, 0];

/**
 * Generates an in-memory procedural roughness/bump micro-texture for PBR shaders
 * without writing any image files to disk.
 */
function createOrbitalNoiseTexture() {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const wave =
        0.5 +
        0.25 * Math.sin(u * Math.PI * 10) * Math.cos(v * Math.PI * 10) +
        0.15 * Math.cos((u + v) * Math.PI * 14);
      const val = Math.max(0, Math.min(255, Math.round(110 + wave * 120)));
      const idx = (y * size + x) * 4;
      img.data[idx] = val;
      img.data[idx + 1] = val;
      img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Sculpted covalent bond connector with flared orbital collar rings via LatheGeometry.
 */
function SculptedCovalentBond({ start, end, wireframe = false, onSelectPart }) {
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

  const bondGeo = useMemo(() => {
    const half = length * 0.36;
    const pts = [
      new THREE.Vector2(0.095, -half),
      new THREE.Vector2(0.112, -half * 0.72),
      new THREE.Vector2(0.068, -half * 0.42),
      new THREE.Vector2(0.056, 0),
      new THREE.Vector2(0.068, half * 0.42),
      new THREE.Vector2(0.112, half * 0.72),
      new THREE.Vector2(0.095, half),
    ];
    return new THREE.LatheGeometry(pts, 28);
  }, [length]);

  useEffect(() => {
    return () => bondGeo.dispose();
  }, [bondGeo]);

  return (
    <group
      position={mid}
      quaternion={quaternion}
      onClick={(e) => {
        e.stopPropagation();
        onSelectPart?.('bond');
      }}
    >
      <mesh geometry={bondGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#94A3B8"
          metalness={0.48}
          roughness={0.24}
          clearcoat={0.65}
          wireframe={wireframe}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.112, 0.02, 14, 32]} />
        <meshStandardMaterial color="#0D9488" metalness={0.35} roughness={0.28} wireframe={wireframe} />
      </mesh>
    </group>
  );
}

/**
 * Translucent teardrop lone-pair electron orbital created procedurally with LatheGeometry.
 */
function LonePairOrbital({ position, rotation, wireframe = false, onSelectPart }) {
  const lobeGeo = useMemo(() => {
    const pts = [];
    const steps = 20;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = t * 0.86;
      const r = Math.sin(t * Math.PI) * Math.pow(t, 0.55) * 0.28;
      pts.push(new THREE.Vector2(Math.max(r, 0.002), y));
    }
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  useEffect(() => {
    return () => lobeGeo.dispose();
  }, [lobeGeo]);

  return (
    <mesh
      geometry={lobeGeo}
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onSelectPart?.('lonepair');
      }}
    >
      <meshPhysicalMaterial
        color="#F59E0B"
        transparent
        opacity={wireframe ? 0.85 : 0.36}
        roughness={0.2}
        clearcoat={0.6}
        wireframe={wireframe}
      />
    </mesh>
  );
}

/**
 * Animated Shared Electron Pair Beads travelling between Oxygen & Hydrogen.
 */
function SharedElectronPair({ start, end, visible }) {
  const beadARef = useRef(null);
  const beadBRef = useRef(null);

  useFrame(({ clock }) => {
    if (!visible) return;
    const t = clock.elapsedTime * 2.5;
    const mid = new THREE.Vector3(...start).lerp(new THREE.Vector3(...end), 0.5);
    const dir = new THREE.Vector3(...end).sub(new THREE.Vector3(...start)).normalize();
    const perp = new THREE.Vector3(-dir.y, dir.x, 0.25).normalize();

    if (beadARef.current) {
      beadARef.current.position.set(
        mid.x + Math.cos(t) * 0.145 * perp.x,
        mid.y + Math.cos(t) * 0.145 * perp.y,
        mid.z + Math.sin(t) * 0.145
      );
    }
    if (beadBRef.current) {
      beadBRef.current.position.set(
        mid.x - Math.cos(t) * 0.145 * perp.x,
        mid.y - Math.cos(t) * 0.145 * perp.y,
        mid.z - Math.sin(t) * 0.145
      );
    }
  });

  if (!visible) return null;
  return (
    <group>
      <mesh ref={beadARef}>
        <sphereGeometry args={[0.056, 16, 16]} />
        <meshStandardMaterial color="#0284C7" emissive="#38BDF8" emissiveIntensity={1.1} roughness={0.15} />
      </mesh>
      <mesh ref={beadBRef}>
        <sphereGeometry args={[0.056, 16, 16]} />
        <meshStandardMaterial color="#0D9488" emissive="#2DD4BF" emissiveIntensity={1.1} roughness={0.15} />
      </mesh>
    </group>
  );
}

/**
 * 3D Polarity Dipole Vector pointing from delta+ Hydrogens toward delta- Oxygen.
 */
function PolarityDipoleArrow({ visible, onSelectPart }) {
  const arrowRef = useRef(null);

  useEffect(() => {
    if (!arrowRef.current) return;
    gsap.to(arrowRef.current.scale, {
      x: visible ? 1 : 0.001,
      y: visible ? 1 : 0.001,
      z: visible ? 1 : 0.001,
      duration: 0.55,
      ease: 'back.out(1.6)',
    });
  }, [visible]);

  if (!visible) return null;
  return (
    <group
      ref={arrowRef}
      position={[0, -0.05, 0.65]}
      onClick={(e) => {
        e.stopPropagation();
        onSelectPart?.('dipole');
      }}
    >
      <mesh position={[0, -0.58, 0]}>
        <boxGeometry args={[0.22, 0.045, 0.045]} />
        <meshStandardMaterial color="#0284C7" emissive="#0EA5E9" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 1.15, 14]} />
        <meshStandardMaterial color="#0284C7" emissive="#0EA5E9" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 0.62, 0]}>
        <coneGeometry args={[0.095, 0.24, 16]} />
        <meshStandardMaterial color="#DC2626" emissive="#EF4444" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

/**
 * Water Molecule (H2O) 100% Procedural React Three Fiber + Three.js + GSAP Simulation.
 * Exact geometry: 1 Oxygen + 2 Hydrogen atoms, 104.45 deg H-O-H bond angle,
 * proportional 0.958 A covalent spacing, tetrahedral lone-pair clouds, and polarity dipole.
 */
export function WaterMoleculeDemo3D({
  currentStep = 0,
  wireframe = false,
  showLonePairs = true,
  showAngleArc = true,
  showPolarity = true,
  showValenceRings = true,
  showLabels = true,
  onSelectPart,
}) {
  const rootRef = useRef(null);
  const h1GroupRef = useRef(null);
  const h2GroupRef = useRef(null);
  const lonePairsRef = useRef(null);
  const valenceRingRef = useRef(null);

  const orbitalTex = useMemo(() => createOrbitalNoiseTexture(), []);
  useEffect(() => {
    return () => orbitalTex?.dispose();
  }, [orbitalTex]);

  const bonded = currentStep >= 1;
  const lonePairsActive = currentStep >= 2 && showLonePairs;
  const angleVisible = currentStep >= 2 && showAngleArc;
  const polarityVisible = currentStep >= 3 && showPolarity;

  // GSAP step transition: separated atoms (Step 0) -> bonded 104.45 deg H2O (Step 1+)
  useEffect(() => {
    const h1 = h1GroupRef.current;
    const h2 = h2GroupRef.current;
    if (!h1 || !h2) return;

    const target1 = bonded ? H1_BONDED : H1_APART;
    const target2 = bonded ? H2_BONDED : H2_APART;

    const t1 = gsap.to(h1.position, {
      x: target1[0],
      y: target1[1],
      z: target1[2],
      duration: 0.9,
      ease: 'power3.inOut',
    });
    const t2 = gsap.to(h2.position, {
      x: target2[0],
      y: target2[1],
      z: target2[2],
      duration: 0.9,
      ease: 'power3.inOut',
    });
    return () => {
      t1.kill();
      t2.kill();
    };
  }, [bonded]);

  useEffect(() => {
    if (!lonePairsRef.current) return;
    const tween = gsap.to(lonePairsRef.current.scale, {
      x: lonePairsActive ? 1 : 0.001,
      y: lonePairsActive ? 1 : 0.001,
      z: lonePairsActive ? 1 : 0.001,
      duration: 0.6,
      ease: 'back.out(1.4)',
    });
    return () => tween.kill();
  }, [lonePairsActive]);

  useFrame(({ clock }, delta) => {
    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.45) * 0.24;
      rootRef.current.position.y = Math.sin(clock.elapsedTime * 1.1) * 0.04;
    }
    if (valenceRingRef.current && showValenceRings) {
      valenceRingRef.current.rotation.z += Math.min(delta, 0.05) * 0.7;
    }
  });

  // 104.45° bond-angle arc points centered on Oxygen
  const arcPoints = useMemo(() => {
    const pts = [];
    const r = 0.66;
    const segments = 24;
    for (let i = 0; i <= segments; i++) {
      const a = -HALF_ANGLE + (i / segments) * (HALF_ANGLE * 2);
      pts.push([r * Math.sin(a), O_Y - r * Math.cos(a), 0.04]);
    }
    return pts;
  }, []);

  return (
    <group ref={rootRef} position={[0, 0.12, 0]}>
      {/* Oxygen Atom (PBR Clearcoat + In-Memory Orbital Bump) */}
      <group
        position={O_POS}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart?.('oxygen');
        }}
      >
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.48, 44, 32]} />
          <meshPhysicalMaterial
            color="#DC2626"
            roughness={0.2}
            metalness={0.1}
            clearcoat={0.88}
            clearcoatRoughness={0.12}
            bumpMap={orbitalTex}
            bumpScale={0.015}
            wireframe={wireframe}
          />
        </mesh>

        {/* Outer Valence Electron Orbit Ring */}
        {showValenceRings && (
          <group ref={valenceRingRef}>
            <mesh rotation={[Math.PI / 3, 0.2, 0]}>
              <torusGeometry args={[0.64, 0.012, 12, 48]} />
              <meshStandardMaterial color="#F87171" transparent opacity={0.55} />
            </mesh>
          </group>
        )}
      </group>

      {/* Hydrogen Atom 1 (Left) */}
      <group
        ref={h1GroupRef}
        position={H1_APART}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart?.('hydrogen');
        }}
      >
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.3, 36, 28]} />
          <meshPhysicalMaterial
            color="#F8FAFC"
            roughness={0.22}
            metalness={0.06}
            clearcoat={0.8}
            clearcoatRoughness={0.16}
            roughnessMap={orbitalTex}
            wireframe={wireframe}
          />
        </mesh>
        {showValenceRings && !bonded && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.01, 10, 36]} />
            <meshStandardMaterial color="#38BDF8" transparent opacity={0.65} />
          </mesh>
        )}
      </group>

      {/* Hydrogen Atom 2 (Right) */}
      <group
        ref={h2GroupRef}
        position={H2_APART}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart?.('hydrogen');
        }}
      >
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.3, 36, 28]} />
          <meshPhysicalMaterial
            color="#F8FAFC"
            roughness={0.22}
            metalness={0.06}
            clearcoat={0.8}
            clearcoatRoughness={0.16}
            roughnessMap={orbitalTex}
            wireframe={wireframe}
          />
        </mesh>
        {showValenceRings && !bonded && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.01, 10, 36]} />
            <meshStandardMaterial color="#38BDF8" transparent opacity={0.65} />
          </mesh>
        )}
      </group>

      {/* Sculpted Covalent O-H Bonds + Shared Electron Pairs */}
      {bonded && (
        <group>
          <SculptedCovalentBond
            start={O_POS}
            end={H1_BONDED}
            wireframe={wireframe}
            onSelectPart={onSelectPart}
          />
          <SculptedCovalentBond
            start={O_POS}
            end={H2_BONDED}
            wireframe={wireframe}
            onSelectPart={onSelectPart}
          />
          <SharedElectronPair start={O_POS} end={H1_BONDED} visible={showValenceRings} />
          <SharedElectronPair start={O_POS} end={H2_BONDED} visible={showValenceRings} />
        </group>
      )}

      {/* Two Tetrahedral Oxygen Lone-Pair Orbitals */}
      <group ref={lonePairsRef} scale={0.001}>
        <LonePairOrbital
          position={[0, O_Y + 0.28, 0.24]}
          rotation={[0.74, 0, 0]}
          wireframe={wireframe}
          onSelectPart={onSelectPart}
        />
        <LonePairOrbital
          position={[0, O_Y + 0.28, -0.24]}
          rotation={[-0.74, 0, 0]}
          wireframe={wireframe}
          onSelectPart={onSelectPart}
        />
      </group>

      {/* 104.45° Bond Angle Guide Arc */}
      {angleVisible && (
        <group>
          <Line points={arcPoints} color="#0F766E" lineWidth={3} />
          <Line points={[O_POS, H1_BONDED]} color="#14B8A6" lineWidth={1.2} dashed dashSize={0.08} gapSize={0.05} />
          <Line points={[O_POS, H2_BONDED]} color="#14B8A6" lineWidth={1.2} dashed dashSize={0.08} gapSize={0.05} />
          {showLabels && (
            <Html position={[0, O_Y - 0.82, 0.1]} center distanceFactor={8} style={{ pointerEvents: 'none' }}>
              <span className="whitespace-nowrap rounded-full border border-teal-400 bg-white/95 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-teal-900 shadow-sm">
                104.45° Bent Angle
              </span>
            </Html>
          )}
        </group>
      )}

      {/* 3D Polarity Dipole Arrow */}
      <PolarityDipoleArrow visible={polarityVisible} onSelectPart={onSelectPart} />

      {/* Clean External Educational Labels with Golden Leader Pointers */}
      {showLabels && (
        <group>
          <Line points={[[-0.36, O_Y + 0.34, 0], [-1.32, 1.08, 0]]} color="#FACC15" lineWidth={2.2} />
          <Html position={[-1.48, 1.18, 0]} center distanceFactor={8}>
            <button
              type="button"
              onClick={() => onSelectPart?.('oxygen')}
              className="whitespace-nowrap rounded-lg bg-slate-900/65 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm hover:bg-slate-900/85"
            >
              Oxygen (O) {polarityVisible ? '· δ⁻' : '· 6 valence e⁻'}
            </button>
          </Html>

          <Line
            points={[
              [bonded ? H2_BONDED[0] + 0.2 : H2_APART[0], (bonded ? H2_BONDED[1] : H2_APART[1]) - 0.16, 0],
              [1.52, -1.08, 0],
            ]}
            color="#FACC15"
            lineWidth={2.2}
          />
          <Html position={[1.66, -1.18, 0]} center distanceFactor={8}>
            <button
              type="button"
              onClick={() => onSelectPart?.('hydrogen')}
              className="whitespace-nowrap rounded-lg bg-slate-900/65 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm hover:bg-slate-900/85"
            >
              2× Hydrogen (H) {polarityVisible ? '· δ⁺' : '· 1 valence e⁻'}
            </button>
          </Html>

          {bonded && (
            <>
              <Line points={[[-0.55, -0.35, 0.08], [-1.55, -0.95, 0.08]]} color="#FACC15" lineWidth={2.2} />
              <Html position={[-1.72, -1.04, 0.08]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelectPart?.('bond')}
                  className="whitespace-nowrap rounded-lg bg-slate-900/65 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm hover:bg-slate-900/85"
                >
                  Covalent O–H Bond (0.958 Å)
                </button>
              </Html>
            </>
          )}

          {lonePairsActive && (
            <>
              <Line points={[[0.12, O_Y + 0.7, 0.25], [1.38, 1.08, 0.15]]} color="#FACC15" lineWidth={2.2} />
              <Html position={[1.55, 1.18, 0.15]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelectPart?.('lonepair')}
                  className="whitespace-nowrap rounded-lg bg-slate-900/65 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm hover:bg-slate-900/85"
                >
                  2 Lone Pairs (104.45° push)
                </button>
              </Html>
            </>
          )}
        </group>
      )}
    </group>
  );
}
