import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line, RoundedBox } from '@react-three/drei';
import { Atom3D, Bond3D, BunsenBurner3D } from './ChemistryPrimitives';

/**
 * 1.2.1 Combination & Exothermic/Endothermic Beaker + Thermometer 3D Scene.
 */
export function CombinationBeaker3D({ mode = 'exothermic', reacted = true }) {
  const isEndo = mode === 'endothermic';
  const mercuryHeight = reacted ? (isEndo ? 0.25 : 1.35) : 0.65;
  const mercuryColor = isEndo ? '#38BDF8' : '#EF4444';
  const tempLabel = reacted ? (isEndo ? '5°C (Feels Cold!)' : '82°C (Heat Released!)') : '25°C';

  return (
    <group position={[0, -0.15, 0]}>
      {/* Translucent Glass Beaker */}
      <group position={[-0.45, 0, 0]}>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[1.05, 1.0, 2.0, 32, 1, true]} />
          <meshPhysicalMaterial
            color="#38BDF8"
            transparent
            opacity={0.34}
            roughness={0.08}
            transmission={0.35}
          />
        </mesh>
        <mesh position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.03, 12, 36]} />
          <meshStandardMaterial color="#0284C7" roughness={0.25} />
        </mesh>
        {/* Liquid Solution inside */}
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.98, 0.94, 1.15, 32]} />
          <meshStandardMaterial
            color={reacted ? (isEndo ? '#7DD3FC' : '#FDE68A') : '#38BDF8'}
            emissive={reacted && !isEndo ? '#F59E0B' : '#0284C7'}
            emissiveIntensity={reacted && !isEndo ? 0.35 : 0.15}
            transparent
            opacity={0.65}
          />
        </mesh>
        {/* Quick lime CaO / Slaked lime particles */}
        <Atom3D element="Ca" position={[-0.25, -0.5, 0.1]} scale={0.75} />
        <Atom3D element="O" position={[0.22, -0.45, -0.1]} scale={0.75} />
        {reacted && <Atom3D element="H" position={[0.45, -0.35, 0.2]} scale={0.65} />}
      </group>

      {/* 3D Thermometer */}
      <group position={[1.45, 0.2, 0]}>
        <mesh position={[0, -0.85, 0]}>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshStandardMaterial color={mercuryColor} emissive={mercuryColor} emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 1.75, 18]} />
          <meshPhysicalMaterial color="#E2E8F0" transparent opacity={0.3} />
        </mesh>
        <mesh position={[0, -0.75 + mercuryHeight / 2, 0]}>
          <cylinderGeometry args={[0.06, 0.06, mercuryHeight, 14]} />
          <meshStandardMaterial color={mercuryColor} emissive={mercuryColor} emissiveIntensity={0.7} />
        </mesh>
        <Html position={[0, 1.15, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="whitespace-nowrap rounded-lg bg-[#134E4A]/90 px-2.5 py-0.5 font-mono text-xs font-bold text-white shadow">
            {tempLabel}
          </span>
        </Html>
      </group>

      <Html position={[0, -1.55, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-[#0F766E] px-4 py-1.5 font-mono text-xs font-bold text-white shadow">
          {isEndo
            ? 'Ba(OH)₂ + 2NH₄Cl → Endothermic (Absorbs Heat)'
            : 'CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat (Combination!)'}
        </div>
      </Html>
    </group>
  );
}

/**
 * 1.2.2 Decomposition Reactions: Thermal (Burner + Tube), Electrolytic (6V Battery + 2:1 Tubes), Photolytic (Sunlight + Dish).
 */
export function DecompositionLab3D({ subMode = 'thermal', step = 1 }) {
  if (subMode === 'electrolytic') {
    const active = step >= 1;
    return (
      <group position={[0, -0.1, 0]}>
        {/* Plastic Mug */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[1.35, 1.25, 1.85, 32, 1, true]} />
          <meshPhysicalMaterial color="#93C5FD" transparent opacity={0.22} />
        </mesh>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[1.28, 1.2, 1.15, 32]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.4} />
        </mesh>

        {/* Left Test Tube: Hydrogen (2x gas volume!) */}
        <group position={[-0.55, 0.55, 0]}>
          <mesh>
            <cylinderGeometry args={[0.24, 0.24, 1.65, 20]} />
            <meshPhysicalMaterial color="#E2E8F0" transparent opacity={0.28} />
          </mesh>
          <mesh position={[0, active ? 0.35 : 0.65, 0]}>
            <cylinderGeometry args={[0.2, 0.2, active ? 0.85 : 0.18, 18]} />
            <meshStandardMaterial color="#F8FAFC" emissive="#22D3EE" emissiveIntensity={0.45} transparent opacity={0.75} />
          </mesh>
          <Html position={[0, 1.05, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <span className="whitespace-nowrap rounded bg-cyan-950/90 px-2 py-0.5 font-mono text-[11px] font-bold text-cyan-300 border border-cyan-400/50">
              H₂ (2 Volumes!)
            </span>
          </Html>
        </group>

        {/* Right Test Tube: Oxygen (1x gas volume) */}
        <group position={[0.55, 0.55, 0]}>
          <mesh>
            <cylinderGeometry args={[0.24, 0.24, 1.65, 20]} />
            <meshPhysicalMaterial color="#E2E8F0" transparent opacity={0.28} />
          </mesh>
          <mesh position={[0, active ? 0.56 : 0.65, 0]}>
            <cylinderGeometry args={[0.2, 0.2, active ? 0.42 : 0.18, 18]} />
            <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.5} transparent opacity={0.75} />
          </mesh>
          <Html position={[0, 1.05, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <span className="whitespace-nowrap rounded bg-rose-950/90 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-300 border border-rose-400/50">
              O₂ (1 Volume)
            </span>
          </Html>
        </group>

        {/* 6V Battery */}
        <RoundedBox args={[1.3, 0.48, 0.6]} position={[0, -1.35, 0]} radius={0.06}>
          <meshStandardMaterial color="#F59E0B" emissive="#D97706" emissiveIntensity={0.3} />
        </RoundedBox>
        <Html position={[0, -1.35, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="font-mono text-xs font-extrabold text-slate-950">6V Battery ⚡</span>
        </Html>
      </group>
    );
  }

  if (subMode === 'photolytic') {
    const exposed = step >= 1;
    return (
      <group position={[0, -0.1, 0]}>
        {/* Sunlight Rays */}
        {[-0.9, 0, 0.9].map((x) => (
          <Line key={x} points={[[x - 0.6, 2.0, 0], [x * 0.45, -0.25, 0]]} color="#FDE047" lineWidth={3} transparent opacity={0.75} />
        ))}
        <Html position={[-0.7, 1.75, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="rounded-full bg-amber-950/90 px-3 py-0.5 text-xs font-bold text-amber-300 border border-amber-400/50">
            ☀ Sunlight
          </span>
        </Html>

        {/* China Dish */}
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[1.35, 0.8, 0.38, 32]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.35} />
        </mesh>

        {/* AgCl powder turning from White to Grey Silver! */}
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.92, 0.85, 0.14, 24]} />
          <meshStandardMaterial color={exposed ? '#94A3B8' : '#F8FAFC'} roughness={0.6} />
        </mesh>

        {/* Released Cl₂ gas molecules */}
        {exposed && (
          <Float speed={2} floatIntensity={0.35}>
            <group position={[0.35, 0.55, 0]}>
              <Atom3D element="Cl" position={[-0.28, 0, 0]} scale={0.72} />
              <Atom3D element="Cl" position={[0.28, 0, 0]} scale={0.72} />
            </group>
          </Float>
        )}

        <Html position={[0, -1.35, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-xl border border-slate-700 bg-slate-950/95 px-4 py-1.5 font-mono text-xs font-bold text-white">
            {exposed ? 'White AgCl → Grey Silver (2Ag) + Cl₂(g)' : '2AgCl(s) before sunlight exposure'}
          </div>
        </Html>
      </group>
    );
  }

  // Thermal Decomposition: Boiling tube + Bunsen flame + brown NO2 / Fe2O3
  const heated = step >= 1;
  return (
    <group position={[0, -0.1, 0]}>
      <BunsenBurner3D position={[0, -1.4, 0]} lit />

      {/* Slanted Boiling Tube */}
      <group position={[0.35, 0.1, 0]} rotation={[0, 0, -0.45]}>
        <mesh>
          <cylinderGeometry args={[0.35, 0.35, 2.25, 24, 1, true]} />
          <meshPhysicalMaterial color="#CBD5E1" transparent opacity={0.28} />
        </mesh>
        {/* Crystals inside */}
        <mesh position={[0, -0.82, 0]}>
          <cylinderGeometry args={[0.3, 0.28, 0.45, 20]} />
          <meshStandardMaterial color={heated ? '#9A3412' : '#22C55E'} />
        </mesh>
        {/* Gas Fumes escaping */}
        {heated && (
          <Float speed={2.5} floatIntensity={0.3}>
            <mesh position={[0, 1.35, 0]}>
              <sphereGeometry args={[0.34, 16, 16]} />
              <meshStandardMaterial color="#B45309" transparent opacity={0.55} />
            </mesh>
          </Float>
        )}
      </group>

      <Html position={[0, -1.75, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl border border-rose-400/50 bg-slate-950/95 px-4 py-1.5 font-mono text-xs font-bold text-rose-200">
          {heated ? '2FeSO₄(s) —Heat→ Fe₂O₃(s) + SO₂(g) + SO₃(g)' : 'Green FeSO₄ crystals before heating'}
        </div>
      </Html>
    </group>
  );
}

/**
 * 1.2.3 Displacement Reaction Lab: Iron nail dipped in Blue CuSO4 → Pale green FeSO4 + Copper deposit.
 */
export function DisplacementLab3D({ reacted = true, variant = 'fe-cuso4' }) {
  const isThermite = variant === 'thermite';
  if (isThermite) {
    return (
      <group position={[0, 0, 0]}>
        <BunsenBurner3D position={[0, -1.45, 0]} lit />
        <Atom3D element="Al" position={[-1.4, 0.5, 0]} highlight />
        <Atom3D element="Al" position={[-1.4, -0.35, 0]} highlight />
        <Atom3D element="O" position={[1.3, 0.65, 0]} />
        <Atom3D element="O" position={[1.3, 0.0, 0]} />
        <Atom3D element="O" position={[1.3, -0.65, 0]} />
        <Atom3D element="Fe" position={[0.1, 0.4, 0]} />
        <Atom3D element="Fe" position={[0.1, -0.4, 0]} />
        <Html position={[0, -1.65, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-xl border border-indigo-400/50 bg-slate-950/95 px-4 py-1.5 font-mono text-xs font-bold text-indigo-200">
            Fe₂O₃ + 2Al → Al₂O₃ + 2Fe (Aluminium displaces Iron!)
          </div>
        </Html>
      </group>
    );
  }

  return (
    <group position={[0, -0.1, 0]}>
      {/* Test tube */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 2.5, 28, 1, true]} />
        <meshPhysicalMaterial color="#BAE6FD" transparent opacity={0.24} />
      </mesh>
      {/* Solution: Deep Blue CuSO4 → Light Green FeSO4 */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.66, 0.66, 1.55, 24]} />
        <meshStandardMaterial
          color={reacted ? '#86EFAC' : '#2563EB'}
          transparent
          opacity={0.72}
        />
      </mesh>
      {/* Iron Nail (Silver → Brownish Copper Coated!) */}
      <group position={[0, 0.05, 0]} rotation={[0, 0, 0.15]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.06, 1.75, 16]} />
          <meshStandardMaterial
            color={reacted ? '#B45309' : '#94A3B8'}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      </group>

      <Html position={[0, -1.55, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl border border-indigo-400/50 bg-slate-950/95 px-4 py-1.5 font-mono text-xs font-bold text-white">
          {reacted
            ? 'Fe + CuSO₄(blue) → FeSO₄(green) + Cu(brown nail!)'
            : 'Clean Iron nail in Blue CuSO₄ solution'}
        </div>
      </Html>
    </group>
  );
}

/**
 * 1.2.4 Double Displacement & Precipitation Reaction 3D Scene (Na2SO4 + BaCl2 → BaSO4↓ + 2NaCl).
 */
export function DoubleDisplacement3D({ mixed = true, color = '#F8FAFC', formulaText = 'Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl' }) {
  return (
    <group position={[0, -0.1, 0]}>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.92, 0.88, 2.2, 28, 1, true]} />
        <meshPhysicalMaterial color="#BAE6FD" transparent opacity={0.22} />
      </mesh>
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.84, 0.82, 1.4, 24]} />
        <meshStandardMaterial color="#38BDF8" transparent opacity={0.35} />
      </mesh>

      {/* Insoluble Precipitate Crystals settled at bottom */}
      {mixed && (
        <group position={[0, -0.78, 0]}>
          {[-0.4, -0.15, 0.12, 0.38, -0.25, 0.25].map((x, idx) => (
            <mesh key={idx} position={[x, (idx % 2) * 0.12, (idx % 3) * 0.14 - 0.14]} castShadow>
              <dodecahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} roughness={0.4} />
            </mesh>
          ))}
        </group>
      )}

      <Html position={[0, -1.5, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-[#0F766E] px-4 py-1.5 font-mono text-xs font-bold text-white shadow">
          {mixed ? `${formulaText} (Precipitate settled ↓)` : 'Mix two clear aqueous solutions…'}
        </div>
      </Html>
    </group>
  );
}

/**
 * 1.2.5 Oxidation & Reduction China Dish on Tripod Stand (2Cu + O2 → 2CuO; CuO + H2 → Cu + H2O).
 */
export function CopperRedoxDish3D({ stage = 'oxidised' }) {
  const isOxidised = stage === 'oxidised';
  return (
    <group position={[0, -0.15, 0]}>
      <BunsenBurner3D position={[0, -1.4, 0]} lit />
      {/* China Dish */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[1.3, 0.75, 0.38, 32]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.35} />
      </mesh>
      {/* Copper Powder (Shiny Brown Cu vs Black CuO!) */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.92, 0.85, 0.14, 24]} />
        <meshStandardMaterial
          color={isOxidised ? '#1E293B' : '#B45309'}
          metalness={isOxidised ? 0.15 : 0.75}
          roughness={isOxidised ? 0.8 : 0.25}
        />
      </mesh>
      <Atom3D element="Cu" position={[-0.45, 0.55, 0]} />
      <Atom3D element="O" position={[0.45, 0.55, 0]} highlight={isOxidised} />
      {isOxidised && <Bond3D start={[-0.45, 0.55, 0]} end={[0.45, 0.55, 0]} double />}

      <Html position={[0, -1.75, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-[#134E4A] px-4 py-1.5 font-mono text-xs font-bold text-white shadow">
          {isOxidised ? '2Cu + O₂ → 2CuO (Black coating formed!)' : 'CuO + H₂ → Cu + H₂O (Brown copper returns!)'}
        </div>
      </Html>
    </group>
  );
}

/**
 * 1.3.1 Corrosion (Rusting of Iron + Paint Barrier Shield).
 */
export function CorrosionRust3D({ painted = false }) {
  const orbRef = useRef();
  useFrame(({ clock }) => {
    if (orbRef.current) {
      orbRef.current.position.y = 0.75 + Math.sin(clock.elapsedTime * 2.5) * 0.22;
    }
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* Iron Bar */}
      <RoundedBox args={[3.4, 0.72, 0.85]} radius={0.08} castShadow>
        <meshStandardMaterial
          color={painted ? '#2563EB' : '#64748B'}
          metalness={painted ? 0.25 : 0.75}
          roughness={painted ? 0.2 : 0.35}
        />
      </RoundedBox>

      {/* Reddish-brown rust flakes when unpainted */}
      {!painted &&
        [-1.1, -0.35, 0.45, 1.15].map((x, i) => (
          <mesh key={i} position={[x, 0.38, (i % 2) * 0.15 - 0.07]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#B45309" roughness={0.9} />
          </mesh>
        ))}

      {/* Attacking O2 & H2O molecules */}
      <group ref={orbRef} position={[0, 0.95, 0]}>
        <Atom3D element="O" position={[-0.65, 0.2, 0]} scale={0.75} />
        <Atom3D element="O" position={[0.65, 0.2, 0]} scale={0.75} />
      </group>

      <Html position={[0, -1.25, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-[#134E4A] px-4 py-1.5 font-mono text-xs font-bold text-white shadow">
          {painted
            ? 'Painted Iron: O₂ & moisture blocked — NO Rust ✓'
            : 'Exposed Iron + O₂ + H₂O → Reddish-brown Rust (Fe₂O₃·xH₂O)'}
        </div>
      </Html>
    </group>
  );
}

/**
 * 1.3.2 Rancidity (Open Oil/Fat Oxidation vs Nitrogen-Flushed Chip Pack).
 */
export function RancidityPack3D({ nitrogenFlushed = true }) {
  return (
    <group position={[0, 0, 0]}>
      <RoundedBox args={[2.3, 2.2, 0.7]} radius={0.22} castShadow>
        <meshStandardMaterial
          color={nitrogenFlushed ? '#0D9488' : '#78350F'}
          roughness={0.35}
          metalness={0.15}
        />
      </RoundedBox>

      {/* Gas Molecules around/inside */}
      {nitrogenFlushed ? (
        <group position={[0, 0.15, 0.55]}>
          <Atom3D element="N" position={[-0.45, 0.35, 0]} scale={0.72} />
          <Atom3D element="N" position={[0.45, -0.25, 0]} scale={0.72} />
        </group>
      ) : (
        <group position={[0, 0.15, 0.55]}>
          <Atom3D element="O" position={[-0.45, 0.35, 0]} scale={0.78} highlight />
          <Atom3D element="O" position={[0.45, -0.25, 0]} scale={0.78} highlight />
        </group>
      )}

      <Html position={[0, -1.5, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-[#0F766E] px-4 py-1.5 font-mono text-xs font-bold text-white shadow">
          {nitrogenFlushed
            ? 'Flushed with N₂ Gas: Oxygen kept out → Chips stay fresh!'
            : 'Exposed to O₂: Fats oxidise → Rancid smell & taste!'}
        </div>
      </Html>
    </group>
  );
}
