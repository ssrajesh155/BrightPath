import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line, RoundedBox } from '@react-three/drei';
import { AnimatedBlock, MathPedestal3D } from '../../../components/three/ScenePrimitives';

function getStudioPrimeColor(p) {
  switch (Number(p)) {
    case 2:
      return '#0284C7';
    case 3:
      return '#0D9488';
    case 5:
      return '#D97706';
    case 7:
      return '#E11D48';
    default:
      return '#4F46E5';
  }
}

/**
 * MODEL 4: Geometric 3D √p Square + Right-Triangle + Graduated Number Line + Contradiction Balance.
 * Powers Topic 1.4, Ex 1.3 Q1-Q3, and Exemplar irrationality proofs.
 */
export function IrrationalProofScene({
  mode = 'balance',
  prime = 2,
  lhs = '√2',
  rhs = 'a / b',
  currentStep = 0,
  isTopicDemo = false,
}) {
  const beamRef = useRef();
  const clash = currentStep >= 2;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (beamRef.current) {
      const targetZ = clash ? -0.22 : 0;
      beamRef.current.rotation.z += (targetZ - beamRef.current.rotation.z) * dt * 4;
    }
  });

  // Projection arc points swinging hypotenuse √p down onto number line
  const arcPts = useMemo(() => {
    const r = Math.sqrt(prime);
    const startAngle = Math.atan2(1, prime === 5 ? 2 : prime === 3 ? Math.sqrt(2) : 1);
    const pts = [];
    for (let i = 0; i <= 18; i++) {
      const a = startAngle * (1 - i / 18);
      pts.push([-0.8 + r * Math.cos(a), r * Math.sin(a), 0.04]);
    }
    return pts;
  }, [prime]);

  // Geometric 3D Square/Triangle + Number Line projection on Step 0 or Topic 1.4 Interactive Demo
  if (isTopicDemo || (mode === 'root' && currentStep === 0)) {
    const baseLen = prime === 5 ? 2.0 : prime === 3 ? 1.414 : 1.0;
    const exactVal = Math.sqrt(prime);
    const hypVal = `√${prime} ≈ ${exactVal.toFixed(3)}`;

    return (
      <group position={[0, -0.15, 0]}>
        <MathPedestal3D radius={3.25} y={-1.15} />

        {/* 3D Number Line (-0.2 to 3.0 scaled cleanly) */}
        <Line points={[[-1.3, 0, 0], [3.0, 0, 0]]} color="#0284C7" lineWidth={3.5} />
        {[0, 1, 2, 3].map((n) => (
          <group key={n} position={[-0.8 + n, 0, 0]}>
            <mesh>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshPhysicalMaterial color="#475569" roughness={0.25} clearcoat={0.7} />
            </mesh>
            <Html position={[0, -0.34, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
              <span className="rounded bg-white/95 px-1.5 py-0.5 font-mono text-[11px] font-extrabold text-slate-800 shadow-xs">
                {n}
              </span>
            </Html>
          </group>
        ))}

        {/* Illuminated Translucent Unit Square Slab when √2 */}
        {prime === 2 && (
          <mesh position={[-0.8 + 0.5, 0.5, -0.04]}>
            <boxGeometry args={[1.0, 1.0, 0.06]} />
            <meshPhysicalMaterial
              color="#60A5FA"
              transparent
              opacity={0.35}
              roughness={0.15}
              clearcoat={0.8}
            />
          </mesh>
        )}

        {/* Right Triangle Legs & Hypotenuse Diagonal */}
        <Line
          points={[
            [-0.8, 0, 0.04],
            [-0.8 + baseLen, 0, 0.04],
            [-0.8 + baseLen, 1.0, 0.04],
          ]}
          color="#2563EB"
          lineWidth={3.5}
        />
        <Line
          points={[
            [-0.8, 0, 0.05],
            [-0.8 + baseLen, 1.0, 0.05],
          ]}
          color="#E11D48"
          lineWidth={4.5}
        />

        {/* Swing Arc down onto Number Line */}
        <Line points={arcPts} color="#FACC15" lineWidth={2} dashed dashSize={0.08} gapSize={0.05} />

        {/* Projected √p Crystal Marker on Number Line */}
        <AnimatedBlock
          position={[-0.8 + exactVal, 0.16, 0]}
          size={[0.26, 0.32, 0.26]}
          color="#E11D48"
          emissiveIntensity={0.25}
        />
        <Html position={[-0.8 + exactVal, 0.58, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="whitespace-nowrap rounded-lg bg-rose-600 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white shadow">
            {hypVal}
          </span>
        </Html>

        <Html position={[0.4, 1.65, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-full bg-white/95 px-4 py-1 font-mono text-xs font-extrabold text-slate-900 shadow-md">
            Right Triangle: {prime === 3 ? '(√2)²' : `${baseLen}²`} + 1² = {prime} → Diagonal = √{prime}
          </div>
        </Html>
      </group>
    );
  }

  return (
    <group position={[0, -0.25, 0]}>
      <MathPedestal3D radius={3.15} y={-1.4} />

      <mesh position={[0, -0.65, 0]}>
        <coneGeometry args={[0.55, 1.15, 4]} />
        <meshPhysicalMaterial color="#475569" metalness={0.35} roughness={0.3} clearcoat={0.5} />
      </mesh>

      <group ref={beamRef} position={[0, 0.05, 0]}>
        <RoundedBox args={[4.8, 0.16, 0.35]} radius={0.05} smoothness={2} castShadow>
          <meshPhysicalMaterial color="#64748B" metalness={0.45} roughness={0.25} clearcoat={0.6} />
        </RoundedBox>

        <group position={[-2.0, 0.65, 0]}>
          <RoundedBox args={[1.65, 0.78, 0.65]} radius={0.12} smoothness={2} castShadow>
            <meshPhysicalMaterial color="#E11D48" roughness={0.2} clearcoat={0.8} />
          </RoundedBox>
          <Html center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <div className="text-center leading-tight">
              <p className="font-mono text-sm font-extrabold text-white">{lhs}</p>
              <p className="text-[9px] font-bold text-rose-100 uppercase">Irrational</p>
            </div>
          </Html>
        </group>

        <group position={[2.0, 0.65, 0]}>
          <RoundedBox args={[1.85, 0.78, 0.65]} radius={0.12} smoothness={2} castShadow>
            <meshPhysicalMaterial color="#0284C7" roughness={0.2} clearcoat={0.8} />
          </RoundedBox>
          <Html center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <div className="text-center leading-tight">
              <p className="font-mono text-xs font-extrabold text-white">{rhs}</p>
              <p className="text-[9px] font-bold text-sky-100 uppercase">Rational</p>
            </div>
          </Html>
        </group>
      </group>

      {mode === 'root' && (
        <AnimatedBlock
          position={[0, 1.35, 0]}
          size={[2.65, 0.55, 0.4]}
          color={currentStep >= 3 ? '#DC2626' : '#059669'}
          emissiveIntensity={0.2}
          label={currentStep >= 3 ? `Coprime Lock Broken! (${prime}∣a & ${prime}∣b)` : 'Coprime Lock: HCF(a, b) = 1'}
          labelClass="text-white text-[11px]"
        />
      )}

      <Html position={[0, -1.6, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div
          className={`whitespace-nowrap rounded-xl px-4 py-1.5 font-mono text-xs font-extrabold shadow ${
            clash ? 'bg-rose-600 text-white' : 'bg-white/95 text-slate-900'
          }`}
        >
          {clash ? 'CONTRADICTION! Irrational ≠ Rational' : 'Testing assumption: Assume Rational…'}
        </div>
      </Html>
    </group>
  );
}

/**
 * MODEL 5: Rational Numbers & Decimal Expansions Interactive Number Line + 2×5 Conveyor.
 */
export function DecimalConveyorScene({ config, currentStep = 0 }) {
  const gearRef = useRef();
  const entries = Object.entries(config.denFactors || { 2: 2 });
  const cubes = [];
  entries.forEach(([p, pow]) => {
    const count = Math.min(pow, 4);
    for (let i = 0; i < count; i++) cubes.push(Number(p));
  });

  const addCubes =
    config.mode === 'expand' && currentStep >= 1 && config.addPrime
      ? Array.from({ length: Math.min(config.addPow, 4) }).map(() => config.addPrime)
      : [];

  useFrame((_, delta) => {
    if (gearRef.current && !config.terminating) {
      gearRef.current.rotation.z -= Math.min(delta, 0.05) * 1.4;
    }
  });

  // Topic 1.5 interactive Explorer mode: 3D Number Line + Classification Markers + 2×5 Denominator Cubes
  if (config.mode === 'explorer') {
    const valueX = Math.max(-0.5, Math.min(2.2, (config.decimalValue ?? 0.5) * 1.8));
    return (
      <group position={[0, 0.05, 0]}>
        <MathPedestal3D radius={3.25} y={-1.7} />

        {/* Upper Denominator Prime Factor Cubes */}
        <Html position={[0, 1.55, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="whitespace-nowrap rounded-full bg-white/95 px-3.5 py-1 font-mono text-xs font-extrabold text-slate-800 shadow">
            {config.label}: Denominator primes → {entries.map(([p, pow]) => (pow > 1 ? `${p}^${pow}` : p)).join(' × ')}
          </span>
        </Html>

        {cubes.map((p, i) => {
          const x = (i - (cubes.length - 1) / 2) * 0.78;
          return (
            <AnimatedBlock
              key={`${p}-${i}`}
              position={[x, 0.75, 0]}
              size={[0.56, 0.56, 0.56]}
              color={getStudioPrimeColor(p)}
              emissiveIntensity={0.16}
              label={`${p}`}
              delay={i * 0.05}
            />
          );
        })}

        {/* Graduated 3D Number Line below */}
        <group position={[-0.9, -0.55, 0]}>
          <Line points={[[-1.2, 0, 0], [3.6, 0, 0]]} color="#0284C7" lineWidth={3.5} />
          {[
            { x: -0.9, lbl: '-0.5' },
            { x: 0, lbl: '0' },
            { x: 0.9, lbl: '0.5' },
            { x: 1.8, lbl: '1' },
            { x: 2.7, lbl: '1.5' },
          ].map((tick) => (
            <group key={tick.lbl} position={[tick.x, 0, 0]}>
              <mesh>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial color="#475569" />
              </mesh>
              <Html position={[0, -0.32, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
                <span className="rounded bg-white/90 px-1 font-mono text-[10px] font-bold text-slate-700">
                  {tick.lbl}
                </span>
              </Html>
            </group>
          ))}

          {/* Active Fraction Marker */}
          <AnimatedBlock
            position={[valueX, 0.25, 0]}
            size={[0.3, 0.38, 0.3]}
            color={config.terminating ? '#059669' : '#D97706'}
            emissiveIntensity={0.25}
          />
          <Html position={[valueX, 0.68, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <span
              className={`whitespace-nowrap rounded-lg px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white shadow ${
                config.terminating ? 'bg-emerald-600' : 'bg-amber-600'
              }`}
            >
              {config.label} = {config.decText}
            </span>
          </Html>
        </group>

        <Html position={[0, -1.5, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <div
            className={`whitespace-nowrap rounded-xl px-4 py-1.5 font-mono text-xs font-extrabold text-white shadow ${
              config.terminating ? 'bg-emerald-600' : 'bg-amber-600'
            }`}
          >
            {config.terminating ? 'Only 2 & 5 in denominator → Terminating ✓' : 'Prime other than 2, 5 → Non-terminating Repeating ↻'}
          </div>
        </Html>
      </group>
    );
  }

  return (
    <group position={[0, 0.1, 0]}>
      <MathPedestal3D radius={3.15} y={-1.6} />
      <RoundedBox args={[5.2, 0.18, 1.1]} position={[0, -0.55, 0]} radius={0.05} smoothness={2} receiveShadow>
        <meshPhysicalMaterial color="#64748B" metalness={0.35} roughness={0.35} clearcoat={0.5} />
      </RoundedBox>

      {cubes.map((p, i) => {
        const x = (i - (cubes.length - 1) / 2) * 0.78;
        return (
          <AnimatedBlock
            key={`${p}-${i}`}
            position={[x, 0.05, 0]}
            size={[0.58, 0.58, 0.58]}
            color={getStudioPrimeColor(p)}
            emissiveIntensity={0.18}
            label={`${p}`}
            delay={i * 0.05}
          />
        );
      })}

      {addCubes.map((p, i) => {
        const x = (i - (addCubes.length - 1) / 2) * 0.78;
        return (
          <AnimatedBlock
            key={`add-${i}`}
            position={[x, 0.92, 0]}
            size={[0.5, 0.5, 0.5]}
            color={getStudioPrimeColor(p)}
            emissiveIntensity={0.25}
            label={`×${p}`}
            delay={i * 0.06}
          />
        );
      })}

      {!config.terminating && (
        <mesh ref={gearRef} position={[2.25, 0.25, 0]}>
          <torusGeometry args={[0.52, 0.1, 12, 8]} />
          <meshPhysicalMaterial color="#D97706" roughness={0.22} clearcoat={0.75} />
        </mesh>
      )}

      <Html position={[0, -1.3, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div
          className={`whitespace-nowrap rounded-xl px-4 py-1.5 font-mono text-xs font-extrabold text-white shadow ${
            config.terminating ? 'bg-emerald-600' : 'bg-amber-600'
          }`}
        >
          {config.mode === 'expand' && currentStep >= 2
            ? `Decimal = ${config.dec}`
            : config.terminating
            ? 'Only 2 & 5 → Terminating ✓'
            : 'Extra prime found → Repeats Forever ↻'}
        </div>
      </Html>
    </group>
  );
}

/**
 * Animated 3D Decimal Pattern Visualiser (Ex 1.4 Q3 & Emp 1.2 Q10).
 */
export function DecimalPatternScene({ config, currentStep = 0 }) {
  const mode = config.mode;
  const color = mode === 'terminating' ? '#059669' : mode === 'repeating' ? '#D97706' : '#E11D48';

  return (
    <group position={[0, 0.1, 0]}>
      <MathPedestal3D radius={3.15} y={-1.55} />
      <Line points={[[-2.8, 0, 0], [2.8, 0, 0]]} color={color} lineWidth={3.5} />

      {mode === 'terminating' && (
        <AnimatedBlock
          position={[2.35, 0, 0]}
          size={[0.36, 1.45, 0.6]}
          color="#059669"
          emissiveIntensity={0.22}
          label="STOP"
          labelClass="text-white text-[10px]"
        />
      )}

      {mode === 'repeating' && (
        <mesh position={[0, 0.72, 0]}>
          <torusGeometry args={[1.35, 0.06, 16, 48, Math.PI]} />
          <meshPhysicalMaterial color="#D97706" roughness={0.22} clearcoat={0.75} />
        </mesh>
      )}

      {mode === 'non-repeating' &&
        [1, 2, 3, 4].slice(0, Math.min(4, currentStep + 2)).map((zeros, idx) => (
          <AnimatedBlock
            key={zeros}
            position={[(idx - 1.5) * 1.25, 0.68, 0]}
            size={[0.92, 0.45, 0.4]}
            color="#E11D48"
            emissiveIntensity={0.2}
            label={`${zeros} zero${zeros > 1 ? 's' : ''}`}
            labelClass="text-white text-[10px]"
            delay={idx * 0.07}
          />
        ))}

      <Html center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div
          className="whitespace-nowrap rounded-xl border-2 bg-white/95 px-4 py-2 font-mono text-sm font-extrabold shadow-lg"
          style={{ borderColor: color, color }}
        >
          {config.text}
        </div>
      </Html>
      <Html position={[0, -1.25, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <span className="rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-slate-800 shadow">
          {mode === 'terminating'
            ? 'Hits STOP Wall → Rational (q = 2ⁿ5ᵐ)'
            : mode === 'repeating'
            ? 'Loops Forever → Rational (q ≠ 2ⁿ5ᵐ)'
            : 'Growing Zero Gaps → Irrational'}
        </span>
      </Html>
    </group>
  );
}
