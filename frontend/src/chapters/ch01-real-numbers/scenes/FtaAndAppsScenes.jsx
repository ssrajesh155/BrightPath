import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import {
  AnimatedBlock,
  EnergyBeam3D,
  GemNode3D,
  MathPedestal3D,
} from '../../../components/three/ScenePrimitives';

/**
 * Bright Light-Studio Prime Color Helper (high contrast on white/sky backgrounds)
 */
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
 * MODEL 3: Fundamental Theorem of Arithmetic (3D Interactive Factor Tree).
 * Glossy 3D nodes on studio pedestal: Purple Root -> Emerald Composite Hubs -> Sky/Teal Prime Spheres,
 * clickable branch inspection, plus stacked prime-power blocks upon completion.
 */
export function PrimeFactorTreeScene({
  number = 84,
  splits = [],
  primes = [],
  currentStep = 0,
  onSelectNode,
}) {
  const [selectedKey, setSelectedKey] = useState(null);
  const visibleSplits = Math.min(splits.length, Math.max(1, currentStep + 1));

  const nodes = [{ val: number, x: 0, y: 1.85, isPrime: false, key: 'root', desc: `Composite start: ${number}` }];
  const beams = [];
  let activeX = 0;
  let activeY = 1.85;

  for (let i = 0; i < visibleSplits; i++) {
    const s = splits[i];
    const nextY = activeY - 1.0;
    const leftX = activeX - 1.18;
    const rightX = activeX + 1.18;
    const rightIsPrime = i === splits.length - 1;

    nodes.push({
      val: s.left,
      x: leftX,
      y: nextY,
      isPrime: true,
      key: `L-${i}`,
      desc: `${s.parent} splits into prime ${s.left} × ${s.right}`,
    });
    nodes.push({
      val: s.right,
      x: rightX,
      y: nextY,
      isPrime: rightIsPrime,
      key: `R-${i}`,
      desc: rightIsPrime
        ? `Final prime factor: ${s.right}`
        : `Composite ${s.right} splits further!`,
    });

    beams.push({
      key: `bL-${i}`,
      start: [activeX, activeY - 0.34, 0],
      end: [leftX, nextY + 0.34, 0],
      color: getStudioPrimeColor(s.left),
    });
    beams.push({
      key: `bR-${i}`,
      start: [activeX, activeY - 0.34, 0],
      end: [rightX, nextY + 0.34, 0],
      color: rightIsPrime ? getStudioPrimeColor(s.right) : '#10B981',
    });

    activeX = rightX * 0.56;
    activeY = nextY;
  }

  const allDone = currentStep >= splits.length;
  const counts = {};
  primes.forEach((p) => {
    counts[p] = (counts[p] || 0) + 1;
  });
  const powerEntries = Object.entries(counts);

  return (
    <group position={[0, -0.05, 0]}>
      <MathPedestal3D radius={3.25} y={-2.15} />

      {beams.map((b) => (
        <EnergyBeam3D key={b.key} start={b.start} end={b.end} color={b.color} />
      ))}

      {nodes.map((node, i) => {
        const color =
          node.key === 'root'
            ? '#6D28D9'
            : node.isPrime
            ? getStudioPrimeColor(node.val)
            : '#059669';
        return (
          <GemNode3D
            key={node.key}
            position={[node.x, node.y, 0]}
            color={color}
            label={`${node.val}`}
            isPrime={node.isPrime}
            scale={node.key === 'root' ? 1.15 : 1}
            selected={selectedKey === node.key}
            delay={i * 0.04}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedKey(node.key);
              onSelectNode?.({
                key: node.key,
                label: `Node ${node.val} (${node.isPrime ? 'Prime' : 'Composite'})`,
                example: node.desc,
                color,
              });
            }}
          />
        );
      })}

      {/* 3D Factor Towers on Completion */}
      {allDone && powerEntries.length > 0 && (
        <group position={[0, -1.95, 0]}>
          {powerEntries.map(([prime, pow], idx) => {
            const x = (idx - (powerEntries.length - 1) / 2) * 1.25;
            const color = getStudioPrimeColor(prime);
            return (
              <group key={prime} position={[x, 0, 0]}>
                {Array.from({ length: Math.min(pow, 4) }).map((__, stackIdx) => (
                  <AnimatedBlock
                    key={stackIdx}
                    position={[0, stackIdx * 0.34, 0]}
                    size={[0.62, 0.28, 0.56]}
                    color={color}
                    emissiveIntensity={0.18}
                    label={stackIdx === Math.min(pow, 4) - 1 ? (pow > 1 ? `${prime}^${pow}` : `${prime}`) : ''}
                    labelClass="text-white text-[11px]"
                    delay={idx * 0.07 + stackIdx * 0.05}
                  />
                ))}
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
}

/**
 * Colorful 3D Venn Pods & HCF Crystal + LCM Balance (Ex 1.2 Q2/Q3 & Emp 1.1 Q6/Q7).
 */
export function HcfLcmVennScene({ numbers = [], hcf, lcm, product, currentStep = 0 }) {
  const showThree = numbers.length === 3;
  const positions = showThree
    ? [[-1.1, 0.55, 0], [1.1, 0.55, 0], [0, -0.72, 0]]
    : [[-1.2, 0.25, 0], [1.2, 0.25, 0]];
  const colors = ['#0284C7', '#E11D48', '#D97706'];

  return (
    <group position={[0, 0.15, 0]}>
      <MathPedestal3D radius={3.1} y={-2.0} />
      {positions.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh>
            <torusGeometry args={[1.38, 0.07, 16, 64]} />
            <meshPhysicalMaterial color={colors[i]} roughness={0.2} clearcoat={0.8} transparent opacity={0.92} />
          </mesh>
          <Html
            position={[i === 0 ? -0.9 : i === 1 ? 0.9 : 0, i === 2 ? -1.05 : 1.05, 0]}
            center
            distanceFactor={9}
            style={{ pointerEvents: 'none' }}
          >
            <span
              className="rounded-lg px-2.5 py-0.5 font-mono text-xs font-bold text-white shadow"
              style={{ backgroundColor: colors[i] }}
            >
              {numbers[i]}
            </span>
          </Html>
        </group>
      ))}

      {currentStep >= 1 && (
        <GemNode3D
          position={[0, showThree ? 0.12 : 0.25, 0.25]}
          color="#059669"
          label={`HCF ${hcf}`}
          isPrime
          scale={1.25}
        />
      )}

      {currentStep >= 2 && (
        <Html position={[0, -1.78, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-xl bg-white/95 px-4 py-1.5 font-mono text-xs font-extrabold text-slate-900 shadow-md">
            LCM = {lcm}
            {product ? `  ·  Verify: ${hcf}×${lcm} = ${product} ✓` : ''}
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * 3D Circular Track for Ex 1.2 Q7 (Sonia 18m & Ravi 12m meeting at 36m).
 */
export function CircularTrackScene({ currentStep = 0 }) {
  const soniaRef = useRef();
  const raviRef = useRef();
  const clockRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    clockRef.current = (clockRef.current + dt * 4) % 36;
    const t = currentStep >= 3 ? 36 : clockRef.current;

    const sAngle = (t / 18) * Math.PI * 2;
    const rAngle = (t / 12) * Math.PI * 2;
    const radius = 2.05;

    if (soniaRef.current) {
      soniaRef.current.position.set(Math.cos(sAngle) * radius, 0.25, Math.sin(sAngle) * radius);
    }
    if (raviRef.current) {
      raviRef.current.position.set(Math.cos(rAngle) * (radius - 0.36), 0.25, Math.sin(rAngle) * (radius - 0.36));
    }
  });

  return (
    <group rotation={[0.62, 0, 0]} position={[0, -0.1, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <torusGeometry args={[1.9, 0.35, 16, 72]} />
        <meshPhysicalMaterial color="#94A3B8" roughness={0.4} clearcoat={0.4} />
      </mesh>
      <mesh position={[1.9, 0.45, 0]}>
        <boxGeometry args={[0.9, 0.14, 0.14]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.45} />
      </mesh>

      <group ref={soniaRef}>
        <mesh castShadow>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshPhysicalMaterial color="#E11D48" roughness={0.18} clearcoat={0.85} />
        </mesh>
        <Html position={[0, 0.45, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">Sonia</span>
        </Html>
      </group>

      <group ref={raviRef}>
        <mesh castShadow>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshPhysicalMaterial color="#0284C7" roughness={0.18} clearcoat={0.85} />
        </mesh>
        <Html position={[0, 0.45, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="rounded bg-sky-600 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">Ravi</span>
        </Html>
      </group>

      <Html position={[0, 0.1, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-white/95 px-3 py-1 font-mono text-xs font-extrabold text-emerald-700 shadow">
          {currentStep >= 2 ? 'Meet at Start: 36 min!' : 'Sonia: 18m · Ravi: 12m'}
        </div>
      </Html>
    </group>
  );
}

/**
 * Parameterised Formula & Applications 3D scene.
 */
export function FormulaAppsScene({ config, currentStep = 0 }) {
  if (config.mode === 'circular-track') {
    return <CircularTrackScene currentStep={currentStep} />;
  }

  if (config.mode === 'trailing-zero') {
    const base = config.base || 6;
    const nVal = Math.min(currentStep + 1, 3);
    const twoCount = base === 12 ? 2 : 1;

    return (
      <group position={[0, 0.15, 0]}>
        <MathPedestal3D radius={3.0} y={-1.8} />
        {Array.from({ length: nVal }).map((_, i) => {
          const x = (i - (nVal - 1) / 2) * 1.55;
          return (
            <group key={i} position={[x, 0.4, 0]}>
              {Array.from({ length: twoCount }).map((__, tIdx) => (
                <GemNode3D
                  key={`2-${tIdx}`}
                  position={[tIdx === 0 && twoCount === 2 ? -0.38 : tIdx === 1 ? 0.38 : 0, 0.42, 0]}
                  color="#0284C7"
                  label="2"
                  isPrime
                  scale={0.82}
                />
              ))}
              <GemNode3D position={[0, -0.42, 0]} color="#E11D48" label="3" isPrime scale={0.82} />
            </group>
          );
        })}

        <AnimatedBlock
          position={[0, -1.28, 0]}
          size={[4.0, 0.58, 0.45]}
          color="#DC2626"
          emissiveIntensity={0.2}
          label={`${base}ⁿ missing prime factor 5 ✗`}
          labelClass="text-white text-xs"
        />
      </group>
    );
  }

  if (config.mode === 'composite-rect') {
    const pairs = config.pairs || [
      { a: 13, b: 78, prod: 1014 },
      { a: 5, b: 1009, prod: 5045 },
    ];
    const activePair = pairs.length > 1 && currentStep >= 2 ? pairs[1] : pairs[0];

    return (
      <group position={[0, 0.1, 0]}>
        <MathPedestal3D radius={3.0} y={-1.6} />
        <AnimatedBlock
          key={`${activePair.a}x${activePair.b}`}
          position={[0, 0.1, 0]}
          size={[3.7, 1.55, 0.55]}
          color={pairs.length > 1 && currentStep >= 2 ? '#D97706' : '#4F46E5'}
          emissiveIntensity={0.18}
          label={`${activePair.a} × ${activePair.b} = ${activePair.prod} (Composite!)`}
          labelClass="text-white text-xs"
        />
        <Html position={[-2.35, 0.1, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="rounded bg-white/90 px-1.5 py-0.5 font-mono text-sm font-extrabold text-sky-700 shadow">
            {activePair.a}
          </span>
        </Html>
        <Html position={[0, 1.15, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <span className="rounded bg-white/90 px-1.5 py-0.5 font-mono text-sm font-extrabold text-amber-700 shadow">
            {activePair.b}
          </span>
        </Html>
      </group>
    );
  }

  return (
    <group position={[0, 0.15, 0]}>
      <MathPedestal3D radius={3.0} y={-1.75} />
      <AnimatedBlock
        position={[-1.4, 0.65, 0]}
        size={[1.6, 0.72, 0.5]}
        color="#0284C7"
        emissiveIntensity={0.16}
        label={currentStep >= 2 ? '34' : '306'}
      />
      <AnimatedBlock
        position={[1.4, 0.65, 0]}
        size={[1.6, 0.72, 0.5]}
        color="#E11D48"
        emissiveIntensity={0.16}
        label="657"
      />
      {currentStep >= 1 && (
        <AnimatedBlock
          position={[-1.4, -0.55, 0]}
          size={[1.3, 0.65, 0.5]}
          color="#D97706"
          emissiveIntensity={0.18}
          label="÷ 9"
        />
      )}
      {currentStep >= 3 && (
        <Html position={[0, -1.45, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <div className="rounded-xl bg-white/95 px-4 py-1.5 font-mono text-xs font-extrabold text-emerald-700 shadow">
            LCM = 34 × 657 = 22,338
          </div>
        </Html>
      )}
    </group>
  );
}
