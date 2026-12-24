import { useEffect, useRef } from 'react';
import { Html, Line } from '@react-three/drei';
import gsap from 'gsap';
import { Atom3D, Bond3D, BunsenBurner3D, Molecule3D } from './ChemistryPrimitives';

/**
 * GSAP pop-in wrapper so whenever a student adds/removes molecules (+H2, +O2, +H2O)
 * the added molecule animates visibly onto the stage.
 */
function AnimatedMoleculeSlot({ formula, position, scale = 0.88, highlight = false, tag }) {
  const ref = useRef(null);

  useEffect(() => {
    const g = ref.current;
    if (!g) return;
    g.scale.set(0.1, 0.1, 0.1);
    const tween = gsap.to(g.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.5,
      ease: 'back.out(1.7)',
    });
    return () => tween.kill();
  }, [formula, position[0], position[1]]);

  return (
    <group ref={ref} position={position}>
      <Molecule3D formula={formula} position={[0, 0, 0]} scale={scale} highlight={highlight} />
      {tag && (
        <Html position={[0, 0.42, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}>
          <span className="whitespace-nowrap rounded bg-sky-600/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white shadow">
            {tag}
          </span>
        </Html>
      )}
    </group>
  );
}

/**
 * Topic 1.1: Re-export / clean wrapper kept compatible if referenced directly.
 */
export function MagnesiumCombustion3D({ step = 1 }) {
  const reacted = step >= 1;
  return (
    <group position={[0, 0.1, 0]}>
      <BunsenBurner3D position={[0, -1.45, 0]} lit={reacted} />
      <Line points={[[-0.25, 0.2, 0], [0.25, 0.2, 0]]} color="#0F766E" lineWidth={3} />
      <mesh position={[0.3, 0.2, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.1, 0.22, 12]} />
        <meshStandardMaterial color="#0F766E" emissive="#14B8A6" emissiveIntensity={0.5} />
      </mesh>
      {!reacted ? (
        <group>
          <Molecule3D formula="Mg" position={[-2.1, 0.55, 0]} />
          <Molecule3D formula="Mg" position={[-2.1, -0.35, 0]} />
          <Molecule3D formula="O2" position={[-1.05, 0.15, 0]} />
          <Html position={[-1.55, -1.05, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <span className="whitespace-nowrap rounded-lg bg-slate-900/75 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
              Reactants: 2 Mg + O₂
            </span>
          </Html>
        </group>
      ) : (
        <group>
          <Molecule3D formula="MgO" position={[1.65, 0.68, 0]} highlight />
          <Molecule3D formula="MgO" position={[1.65, -0.38, 0]} highlight />
          <Html position={[1.65, -1.15, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <span className="whitespace-nowrap rounded-lg bg-emerald-700/90 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
              Products: 2 MgO (Conserved ✓)
            </span>
          </Html>
        </group>
      )}
    </group>
  );
}

/**
 * Topic 1.1.2: Interactive 3D Atom-Counting Balancer (a H₂ + b O₂ → c H₂O).
 * Visually shows:
 *  1) A physical Balance Beam that tilts toward excess atoms and levels when balanced!
 *  2) Pop-in animations for newly added H₂, O₂, or H₂O molecules with "+1 Added" cues.
 *  3) Exact missing/excess atom hints on both LHS and RHS so students understand why coefficients change.
 */
export function BalancingReaction3D({ coeffH2 = 2, coeffO2 = 1, coeffH2O = 2 }) {
  const beamRef = useRef(null);

  const leftH = coeffH2 * 2;
  const leftO = coeffO2 * 2;
  const rightH = coeffH2O * 2;
  const rightO = coeffH2O * 1;
  const hBalanced = leftH === rightH;
  const oBalanced = leftO === rightO;
  const isBalanced = hBalanced && oBalanced;

  const lhsTotal = leftH + leftO;
  const rhsTotal = rightH + rightO;

  // Physical scale tilt toward heavier/excess atom side (levels to 0 rad when balanced!)
  useEffect(() => {
    if (!beamRef.current) return;
    const diff = rhsTotal - lhsTotal;
    const tiltRad = isBalanced ? 0 : Math.max(-0.18, Math.min(0.18, -diff * 0.045));
    const tween = gsap.to(beamRef.current.rotation, {
      z: tiltRad,
      duration: 0.65,
      ease: 'elastic.out(1, 0.6)',
    });
    return () => tween.kill();
  }, [lhsTotal, rhsTotal, isBalanced]);

  const diffHint = isBalanced
    ? `Balanced ✓  ${coeffH2 === 1 ? '' : coeffH2}H₂ + ${coeffO2 === 1 ? '' : coeffO2}O₂ → ${coeffH2O === 1 ? '' : coeffH2O}H₂O`
    : !oBalanced
    ? leftO > rightO
      ? `RHS short of ${leftO - rightO} Oxygen atom(s) → Add +H₂O on right!`
      : `LHS short of ${rightO - leftO} Oxygen atom(s) → Add +O₂ on left!`
    : leftH < rightH
    ? `LHS short of ${rightH - leftH} Hydrogen atom(s) → Add +H₂ on left!`
    : `RHS short of ${leftH - rightH} Hydrogen atom(s) → Add +H₂O on right!`;

  return (
    <group position={[0, 0.12, 0]}>
      {/* Tilting Balance Beam Fulcrum Base */}
      <group position={[0, -1.52, 0]}>
        <mesh position={[0, 0.18, 0]} castShadow>
          <coneGeometry args={[0.28, 0.42, 4]} />
          <meshStandardMaterial color={isBalanced ? '#0F766E' : '#475569'} metalness={0.4} roughness={0.35} />
        </mesh>
      </group>

      {/* Tilting Balance Group holding Reactant & Product Pans */}
      <group ref={beamRef} position={[0, -1.15, 0]}>
        {/* Beam Bar */}
        <mesh castShadow>
          <boxGeometry args={[4.4, 0.08, 0.18]} />
          <meshStandardMaterial color={isBalanced ? '#10B981' : '#F59E0B'} metalness={0.4} roughness={0.3} />
        </mesh>

        {/* Left Pan: Reactants (LHS) */}
        <group position={[-1.85, 1.15, 0]}>
          <mesh position={[0, -1.06, 0]} receiveShadow>
            <cylinderGeometry args={[1.15, 0.95, 0.1, 28]} />
            <meshStandardMaterial color="#E0F2FE" roughness={0.35} />
          </mesh>
          {Array.from({ length: coeffH2 }).map((_, i) => (
            <AnimatedMoleculeSlot
              key={`h2-${i}`}
              formula="H2"
              position={[-0.55, 0.72 - i * 0.62, 0]}
              scale={0.82}
              tag={i === coeffH2 - 1 && coeffH2 > 1 ? '+H₂' : null}
            />
          ))}
          {Array.from({ length: coeffO2 }).map((_, i) => (
            <AnimatedMoleculeSlot
              key={`o2-${i}`}
              formula="O2"
              position={[0.5, 0.65 - i * 0.68, 0]}
              scale={0.82}
              tag={i === coeffO2 - 1 && coeffO2 > 1 ? '+O₂' : null}
            />
          ))}
          <Html position={[0, -1.42, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <div className="whitespace-nowrap rounded-lg bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] font-bold text-white shadow">
              Reactants: H={leftH} · O={leftO}
            </div>
          </Html>
        </group>

        {/* Right Pan: Products (RHS) */}
        <group position={[1.85, 1.15, 0]}>
          <mesh position={[0, -1.06, 0]} receiveShadow>
            <cylinderGeometry args={[1.15, 0.95, 0.1, 28]} />
            <meshStandardMaterial color={isBalanced ? '#CCFBF1' : '#FEF3C7'} roughness={0.35} />
          </mesh>
          {Array.from({ length: coeffH2O }).map((_, i) => (
            <AnimatedMoleculeSlot
              key={`h2o-${i}`}
              formula="H2O"
              position={[0, 0.78 - i * 0.68, 0]}
              scale={0.86}
              highlight={isBalanced}
              tag={i === coeffH2O - 1 && coeffH2O > 1 ? '+H₂O' : null}
            />
          ))}
          <Html position={[0, -1.42, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <div className="whitespace-nowrap rounded-lg bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] font-bold text-white shadow">
              Products: H={rightH} · O={rightO}
            </div>
          </Html>
        </group>
      </group>

      {/* Center Reaction Arrow */}
      <group position={[0, 0.28, 0]}>
        <Line points={[[-0.38, 0, 0], [0.38, 0, 0]]} color={isBalanced ? '#0F766E' : '#D97706'} lineWidth={3.5} />
        <mesh position={[0.42, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.11, 0.24, 12]} />
          <meshStandardMaterial color={isBalanced ? '#0F766E' : '#D97706'} emissive={isBalanced ? '#10B981' : '#F59E0B'} emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Actionable Missing/Added Equation Feedback */}
      <Html position={[0, 1.85, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div
          className={`whitespace-nowrap rounded-full px-3.5 py-1 font-mono text-xs font-bold shadow-md ${
            isBalanced
              ? 'bg-emerald-700 text-white'
              : 'bg-amber-600 text-white'
          }`}
        >
          {diffHint}
        </div>
      </Html>
    </group>
  );
}

/**
 * Exercise Q1: 2PbO(s) + C(s) → 2Pb(s) + CO₂(g)
 * Continuous GSAP atom-transfer animation: the exact 2 Pb, 2 O, and 1 C atoms
 * move visibly across every step so students watch O leave PbO (Reduction) and join C (Oxidation)!
 */
export function RedoxPbOCarbon3D({ currentStep = 0 }) {
  const pb1Ref = useRef(null);
  const pb2Ref = useRef(null);
  const o1Ref = useRef(null);
  const o2Ref = useRef(null);
  const cRef = useRef(null);

  const transferStarted = currentStep >= 1;
  const highlightReduced = currentStep >= 2;

  useEffect(() => {
    const pb1 = pb1Ref.current;
    const pb2 = pb2Ref.current;
    const o1 = o1Ref.current;
    const o2 = o2Ref.current;
    const c = cRef.current;
    if (!pb1 || !pb2 || !o1 || !o2 || !c) return;

    const dur = 0.9;
    const ease = 'power3.inOut';

    // Step 0: PbO + PbO on left, C on right
    let pPb1 = [-1.75, 0.72, 0];
    let pPb2 = [-1.75, -0.35, 0];
    let pO1 = [-1.0, 0.72, 0];
    let pO2 = [-1.0, -0.35, 0];
    let pC = [1.45, 0.18, 0];

    if (currentStep === 1) {
      // Transfer phase: O1 & O2 detach from Pb and fly toward C!
      pPb1 = [-1.75, 0.72, 0];
      pPb2 = [-1.75, -0.35, 0];
      pO1 = [0.78, 0.25, 0.18];
      pO2 = [2.12, 0.25, 0.18];
      pC = [1.45, 0.25, 0];
    } else if (currentStep >= 2) {
      // Final settled 2 Pb + CO2
      pPb1 = [-1.65, 0.68, 0];
      pPb2 = [-1.65, -0.35, 0];
      pO1 = [0.78, 0.22, 0];
      pO2 = [2.12, 0.22, 0];
      pC = [1.45, 0.22, 0];
    }

    const tweens = [
      gsap.to(pb1.position, { x: pPb1[0], y: pPb1[1], z: pPb1[2], duration: dur, ease }),
      gsap.to(pb2.position, { x: pPb2[0], y: pPb2[1], z: pPb2[2], duration: dur, ease }),
      gsap.to(o1.position, { x: pO1[0], y: pO1[1], z: pO1[2], duration: dur, ease }),
      gsap.to(o2.position, { x: pO2[0], y: pO2[1], z: pO2[2], duration: dur, ease }),
      gsap.to(c.position, { x: pC[0], y: pC[1], z: pC[2], duration: dur, ease }),
    ];
    return () => tweens.forEach((t) => t.kill());
  }, [currentStep]);

  return (
    <group position={[0, 0.05, 0]}>
      <BunsenBurner3D position={[0, -1.55, 0]} lit />

      {/* Initial Pb-O Bonds (before O detaches) */}
      {!transferStarted && (
        <group>
          <Bond3D start={[-1.75, 0.72, 0]} end={[-1.0, 0.72, 0]} double color="#94A3B8" />
          <Bond3D start={[-1.75, -0.35, 0]} end={[-1.0, -0.35, 0]} double color="#94A3B8" />
        </group>
      )}

      {/* Golden Oxygen Transfer Path Arcs during Step 1 */}
      {currentStep === 1 && (
        <group>
          <Line points={[[-1.0, 0.72, 0], [-0.1, 1.05, 0.2], [0.78, 0.25, 0.18]]} color="#FACC15" lineWidth={2.5} dashed dashSize={0.1} gapSize={0.06} />
          <Line points={[[-1.0, -0.35, 0], [0.55, -0.65, 0.2], [2.12, 0.25, 0.18]]} color="#FACC15" lineWidth={2.5} dashed dashSize={0.1} gapSize={0.06} />
        </group>
      )}

      {/* New C=O Double Bonds forming on C */}
      {transferStarted && (
        <group>
          <Bond3D start={[0.78, 0.22, 0]} end={[1.45, 0.22, 0]} double color="#0F766E" />
          <Bond3D start={[1.45, 0.22, 0]} end={[2.12, 0.22, 0]} double color="#0F766E" />
        </group>
      )}

      {/* Conserved Atoms */}
      <group ref={pb1Ref} position={[-1.75, 0.72, 0]}>
        <Atom3D element="Pb" highlight={highlightReduced} />
      </group>
      <group ref={pb2Ref} position={[-1.75, -0.35, 0]}>
        <Atom3D element="Pb" highlight={highlightReduced} />
      </group>
      <group ref={o1Ref} position={[-1.0, 0.72, 0]}>
        <Atom3D element="O" highlight={currentStep === 1} />
      </group>
      <group ref={o2Ref} position={[-1.0, -0.35, 0]}>
        <Atom3D element="O" highlight={currentStep === 1} />
      </group>
      <group ref={cRef} position={[1.45, 0.18, 0]}>
        <Atom3D element="C" highlight={currentStep === 1} />
      </group>

      {/* Clear Action Callouts */}
      <Html position={[0, 1.72, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-full bg-slate-900/80 px-3.5 py-1 font-mono text-xs font-bold text-white shadow">
          {currentStep === 0 && 'Before Heating: 2 PbO + 1 C (Atoms: 2 Pb, 2 O, 1 C)'}
          {currentStep === 1 && 'Reaction Change: 2 Oxygen atoms leave PbO → join Carbon!'}
          {currentStep === 2 && 'PbO lost O (Reduced) · C gained O (Oxidised)'}
          {currentStep >= 3 && 'Statements (a) & (b) INCORRECT → Correct Option: (i)'}
        </div>
      </Html>

      {transferStarted && (
        <>
          <Html position={[-1.65, -1.05, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <span className="whitespace-nowrap rounded-lg bg-sky-700/90 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white shadow">
              2 Pb (Lost O → Reduced!)
            </span>
          </Html>
          <Html position={[1.45, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <span className="whitespace-nowrap rounded-lg bg-emerald-700/90 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white shadow">
              CO₂ (C gained 2 O → Oxidised!)
            </span>
          </Html>
        </>
      )}
    </group>
  );
}
