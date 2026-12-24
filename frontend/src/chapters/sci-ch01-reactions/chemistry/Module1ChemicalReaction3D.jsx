import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import gsap from 'gsap';
import { Atom3D, Bond3D, BunsenBurner3D } from './ChemistryPrimitives';
import { LaboratoryEnvironment } from './LaboratoryEnvironment';
import { CombustionSparks3D } from './Particles3D';
import { GLBModelLoader } from '../../../components/three/GLBModelLoader';

const INSPECT_INFO = {
  ribbon: {
    name: 'Magnesium Ribbon (Mg)',
    detail: 'Cleaned with sandpaper to remove the dull MgO coat so pure Mg metal reacts smoothly.',
  },
  burner: {
    name: 'Bunsen Burner (+ Heat Energy)',
    detail: 'Heat supplies activation energy to break the strong O=O bond in oxygen gas from the air.',
  },
  watchglass: {
    name: 'Watch-Glass (White MgO Powder)',
    detail: 'Collects the newly formed Magnesium Oxide (MgO) white ash — completely different from Mg metal.',
  },
  molecules: {
    name: 'Conserved Atoms (2 Mg + 2 O)',
    detail: 'Watch the exact same 2 Mg atoms and 2 O atoms break O=O and form two new Mg–O units!',
  },
};

/**
 * Module 1 Flagship 3D Simulation: Chemical Reactions (Activity 1.1 + Continuous GSAP Atom Rearrangement).
 * Instead of teleporting snapshots, the exact same 4 atoms (Mg1, Mg2, O1, O2) animate step-by-step:
 *   Step 0: Clean Mg atoms + O=O gas molecule separate (Reactants)
 *   Step 1: Heat energy added -> O=O stretches ready to split
 *   Step 2: O=O breaks -> O1 & O2 glide via GSAP to join Mg1 & Mg2 (New bond formation + sparks!)
 *   Step 3: 2 MgO molecules formed + white MgO powder settles on Watch-Glass
 */
export function Module1ChemicalReaction3D({ currentStep = 0, onSelectPart }) {
  const [hovered, setHovered] = useState(null);
  const flashRef = useRef(null);
  const ashRef = useRef(null);

  // Refs for the 4 conserved individual atoms so students see continuous movement
  const mg1Ref = useRef(null);
  const mg2Ref = useRef(null);
  const o1Ref = useRef(null);
  const o2Ref = useRef(null);

  const isCleaned = currentStep >= 0;
  const burnerLit = currentStep >= 1;
  const reacting = currentStep === 2;
  const productFormed = currentStep >= 3;

  // GSAP continuous trajectory for the 4 conserved atoms
  useEffect(() => {
    const mg1 = mg1Ref.current;
    const mg2 = mg2Ref.current;
    const o1 = o1Ref.current;
    const o2 = o2Ref.current;
    if (!mg1 || !mg2 || !o1 || !o2) return;

    const dur = 0.85;
    const ease = 'power3.inOut';

    // Target coords inside right-side molecular stage [1.65, 0.1, 0]
    let pMg1 = [-0.85, 0.55, 0];
    let pMg2 = [-0.85, -0.42, 0];
    let pO1 = [0.45, 0.36, 0];
    let pO2 = [0.45, -0.36, 0];

    if (currentStep === 1) {
      // Heat excites O2: atoms move slightly closer to Mg and O=O stretches
      pMg1 = [-0.72, 0.55, 0];
      pMg2 = [-0.72, -0.42, 0];
      pO1 = [0.35, 0.44, 0];
      pO2 = [0.35, -0.44, 0];
    } else if (currentStep === 2) {
      // Mid-reaction: O1 & O2 break free and move toward Mg1 & Mg2
      pMg1 = [-0.48, 0.55, 0];
      pMg2 = [-0.48, -0.42, 0];
      pO1 = [0.16, 0.55, 0];
      pO2 = [0.16, -0.42, 0];
    } else if (currentStep >= 3) {
      // Final 2 MgO units formed
      pMg1 = [-0.4, 0.55, 0];
      pMg2 = [-0.4, -0.42, 0];
      pO1 = [0.38, 0.55, 0];
      pO2 = [0.38, -0.42, 0];
    }

    const tweens = [
      gsap.to(mg1.position, { x: pMg1[0], y: pMg1[1], z: pMg1[2], duration: dur, ease }),
      gsap.to(mg2.position, { x: pMg2[0], y: pMg2[1], z: pMg2[2], duration: dur, ease }),
      gsap.to(o1.position, { x: pO1[0], y: pO1[1], z: pO1[2], duration: dur, ease }),
      gsap.to(o2.position, { x: pO2[0], y: pO2[1], z: pO2[2], duration: dur, ease }),
    ];
    return () => tweens.forEach((t) => t.kill());
  }, [currentStep]);

  // GSAP smooth scale-in for MgO ash
  useEffect(() => {
    if (ashRef.current && productFormed) {
      ashRef.current.scale.set(0.1, 0.05, 0.1);
      const t = gsap.to(ashRef.current.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.65,
        ease: 'back.out(1.5)',
      });
      return () => t.kill();
    }
  }, [productFormed]);

  useFrame(({ clock }) => {
    if (flashRef.current && reacting) {
      const s = 1 + Math.sin(clock.elapsedTime * 16) * 0.16;
      flashRef.current.scale.set(s, s, s);
    }
  });

  const select = (key) => (e) => {
    e.stopPropagation();
    onSelectPart?.(INSPECT_INFO[key]);
  };

  return (
    <group position={[0, -0.22, 0]}>
      {/* LEFT SIDE: Realistic 3D Laboratory Apparatus (Figure 1.1) */}
      <group position={[-1.45, 0, 0]}>
        <LaboratoryEnvironment position={[0, -1.48, 0]} />

        {/* Bunsen Burner */}
        <group
          position={[-0.7, -0.1, 0]}
          onPointerOver={() => setHovered('burner')}
          onPointerOut={() => setHovered(null)}
          onClick={select('burner')}
        >
          <GLBModelLoader
            url="/models/equipment/bunsen_burner.glb"
            position={[0, -1.3, 0]}
            fallback={<BunsenBurner3D position={[0, -0.95, 0]} lit={burnerLit} />}
          />
        </group>

        {/* Teal-Rimmed Glass Watch-Glass */}
        <group
          position={[0.68, -1.3, 0]}
          onPointerOver={() => setHovered('watchglass')}
          onPointerOut={() => setHovered(null)}
          onClick={select('watchglass')}
        >
          <mesh receiveShadow>
            <cylinderGeometry args={[0.74, 0.44, 0.15, 32]} />
            <meshPhysicalMaterial
              color="#38BDF8"
              roughness={0.12}
              transmission={0.35}
              transparent
              opacity={0.78}
            />
          </mesh>
          <mesh position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.74, 0.024, 12, 36]} />
            <meshStandardMaterial color="#0F766E" roughness={0.25} />
          </mesh>
          {productFormed && (
            <mesh ref={ashRef} position={[0, 0.09, 0]} castShadow>
              <coneGeometry args={[0.38, 0.22, 20]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.8} />
            </mesh>
          )}
        </group>

        {/* Stainless Tongs + Magnesium Ribbon + Combustion Sparks */}
        <group
          position={[-0.12, -0.05, 0]}
          rotation={[0, 0, -0.34]}
          onPointerOver={() => setHovered('ribbon')}
          onPointerOut={() => setHovered(null)}
          onClick={select('ribbon')}
        >
          <mesh position={[-0.65, 0.05, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 1.35, 12]} />
            <meshStandardMaterial color="#334155" metalness={0.82} roughness={0.25} />
          </mesh>
          <mesh position={[0.25, 0, 0]} castShadow>
            <boxGeometry args={[0.85, 0.065, 0.18]} />
            <meshPhysicalMaterial
              color={isCleaned ? '#64748B' : '#475569'}
              metalness={0.82}
              roughness={isCleaned ? 0.16 : 0.62}
              clearcoat={0.7}
            />
          </mesh>

          {reacting && (
            <mesh ref={flashRef} position={[0.68, -0.02, 0]}>
              <sphereGeometry args={[0.22, 18, 18]} />
              <meshBasicMaterial color="#FEF08A" />
            </mesh>
          )}
          <CombustionSparks3D position={[0.68, -0.02, 0]} active={reacting} count={32} color="#F59E0B" />
        </group>

        {/* Golden Radial Callout Pointers (Well within top/bottom bounds) */}
        <Line points={[[-0.7, -0.65, 0], [-1.52, -0.45, 0]]} color="#FACC15" lineWidth={2.2} />
        <Html position={[-1.65, -0.4, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span
            className={`whitespace-nowrap rounded-lg px-2.5 py-0.5 text-[10px] font-bold shadow ${
              hovered === 'burner' ? 'bg-[#0F766E] text-white' : 'bg-[#134E4A]/90 text-white'
            }`}
          >
            Bunsen Burner {burnerLit ? '(+ Heat 🔥)' : ''}
          </span>
        </Html>

        <Line points={[[0.12, 0.05, 0], [0.45, 0.78, 0]]} color="#FACC15" lineWidth={2.2} />
        <Html position={[0.55, 0.92, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span
            className={`whitespace-nowrap rounded-lg px-2.5 py-0.5 text-[10px] font-bold shadow ${
              hovered === 'ribbon' ? 'bg-[#0F766E] text-white' : 'bg-[#134E4A]/90 text-white'
            }`}
          >
            Mg Ribbon {reacting ? '✨ Burning!' : '(Cleaned)'}
          </span>
        </Html>

        <Line points={[[0.85, -1.25, 0], [1.28, -0.82, 0]]} color="#FACC15" lineWidth={2.2} />
        <Html position={[1.4, -0.74, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span
            className={`whitespace-nowrap rounded-lg px-2.5 py-0.5 text-[10px] font-bold shadow ${
              hovered === 'watchglass' ? 'bg-[#0F766E] text-white' : 'bg-[#134E4A]/90 text-white'
            }`}
          >
            {productFormed ? 'White MgO Ash Collected' : 'Watch-Glass'}
          </span>
        </Html>
      </group>

      {/* RIGHT SIDE: Continuous Conserved 4-Atom Molecular Stage */}
      <group
        position={[1.65, 0.05, 0]}
        onPointerOver={() => setHovered('molecules')}
        onPointerOut={() => setHovered(null)}
        onClick={select('molecules')}
      >
        <Html position={[0, 1.22, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="whitespace-nowrap rounded-full bg-[#134E4A]/90 px-3 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-sm">
            {currentStep === 0 && 'Added: 2 Mg + 1 O₂ (O=O bonded)'}
            {currentStep === 1 && 'Added Heat: O=O bond stretches!'}
            {currentStep === 2 && 'Change: O=O breaks → joining Mg!'}
            {currentStep >= 3 && 'Result: 2 MgO formed (2 Mg, 2 O conserved ✓)'}
          </span>
        </Html>

        {/* Initial O=O Double Bond (visible before O=O splits in Step 2) */}
        {currentStep <= 1 && (
          <Bond3D
            start={currentStep === 1 ? [0.35, 0.44, 0] : [0.45, 0.36, 0]}
            end={currentStep === 1 ? [0.35, -0.44, 0] : [0.45, -0.36, 0]}
            double
            color={currentStep === 1 ? '#F59E0B' : '#94A3B8'}
          />
        )}

        {/* Forming & Final Mg–O Bonds (appear as O joins each Mg in Step 2+) */}
        {currentStep >= 2 && (
          <group>
            <Bond3D
              start={currentStep === 2 ? [-0.48, 0.55, 0] : [-0.4, 0.55, 0]}
              end={currentStep === 2 ? [0.16, 0.55, 0] : [0.38, 0.55, 0]}
              double
              color={currentStep === 2 ? '#10B981' : '#0F766E'}
            />
            <Bond3D
              start={currentStep === 2 ? [-0.48, -0.42, 0] : [-0.4, -0.42, 0]}
              end={currentStep === 2 ? [0.16, -0.42, 0] : [0.38, -0.42, 0]}
              double
              color={currentStep === 2 ? '#10B981' : '#0F766E'}
            />
          </group>
        )}

        {/* "+" Addition Cue in Step 0–1 */}
        {currentStep <= 1 && (
          <Html position={[-0.18, 0.08, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <span className="font-mono text-lg font-black text-amber-500 drop-shadow">+</span>
          </Html>
        )}

        {/* The 4 Conserved Atoms animating smoothly via GSAP */}
        <group ref={mg1Ref} position={[-0.85, 0.55, 0]}>
          <Atom3D element="Mg" highlight={reacting || productFormed} />
        </group>
        <group ref={mg2Ref} position={[-0.85, -0.42, 0]}>
          <Atom3D element="Mg" highlight={reacting || productFormed} />
        </group>
        <group ref={o1Ref} position={[0.45, 0.36, 0]}>
          <Atom3D element="O" highlight={currentStep >= 1} />
        </group>
        <group ref={o2Ref} position={[0.45, -0.36, 0]}>
          <Atom3D element="O" highlight={currentStep >= 1} />
        </group>

        <Html position={[0, -1.25, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="whitespace-nowrap rounded-lg bg-white/95 px-2.5 py-1 font-mono text-[11px] font-extrabold text-slate-900 shadow-sm">
            2Mg + O₂ → 2MgO
          </span>
        </Html>
      </group>
    </group>
  );
}
