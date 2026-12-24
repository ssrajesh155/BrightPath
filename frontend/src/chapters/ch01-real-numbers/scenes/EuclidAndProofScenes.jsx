import { useMemo } from 'react';
import { Html, Line, RoundedBox } from '@react-three/drei';
import { AnimatedBlock, MathPedestal3D } from '../../../components/three/ScenePrimitives';

/**
 * MODEL 1 & MODEL 2:
 * - Single round / Topic Demo: Euclid's Division Lemma (a = bq + r) with 3D bÃ—q grouping cubes,
 *   green remainder blocks, golden radial callout lines, and clickable parts.
 * - Multi-round (rounds.length > 1): 3D Stepped Division Staircase for Euclid's Algorithm & HCF!
 */
export function EuclidBlocksScene({ rounds = [], currentStep = 0, isTopicDemo = false, onSelectPart }) {
  const safeIdx = isTopicDemo
    ? 0
    : Math.max(0, Math.min(currentStep - (rounds.length > 1 ? 1 : 0), rounds.length - 1));
  const round = rounds[safeIdx] || { dividend: 29, divisor: 7, quotient: 4, remainder: 1 };

  // MODEL 2: Multi-step Euclid's Algorithm 3D Stepped Staircase (e.g. 225 -> 135 -> 90 -> 45)
  if (!isTopicDemo && rounds.length > 1) {
    const visibleRounds = rounds.slice(0, safeIdx + 1);
    const maxVal = Math.max(...rounds.map((r) => r.dividend), 1);

    return (
      <group position={[0, 0.1, 0]}>
        <MathPedestal3D radius={3.2} y={-1.65} />

        {/* Stepped Division Towers */}
        {visibleRounds.map((r, idx) => {
          const x = (idx - (rounds.length - 1) / 2) * 1.48;
          const height = Math.max(0.55, (r.dividend / maxVal) * 2.25);
          const isCurrent = idx === safeIdx;
          const color = r.remainder === 0 ? '#10B981' : isCurrent ? '#2563EB' : '#0EA5E9';

          return (
            <group key={idx} position={[x, -1.52 + height / 2, 0]}>
              <AnimatedBlock
                position={[0, 0, 0]}
                size={[1.05, height, 0.72]}
                color={color}
                emissiveIntensity={isCurrent ? 0.25 : 0.1}
                label={`${r.dividend}`}
                labelClass="text-white text-xs"
                delay={idx * 0.08}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPart?.({
                    key: `step-${idx + 1}`,
                    label: `Division Step ${idx + 1}`,
                    example: `${r.dividend} = ${r.divisor} Ã— ${r.quotient} + ${r.remainder}`,
                    color,
                  });
                }}
              />
              <Html position={[0, height / 2 + 0.34, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
                <span className="whitespace-nowrap rounded-md bg-white/95 px-2 py-0.5 font-mono text-[10px] font-bold text-[#134E4A] shadow-xs">
                  Ã·{r.divisor} â†’ r={r.remainder}
                </span>
              </Html>
            </group>
          );
        })}

        {/* Active Step Formula + HCF Banner */}
        {round.remainder === 0 ? (
          <Html position={[0, 1.65, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <div className="whitespace-nowrap rounded-full bg-emerald-600 px-4 py-1 text-xs font-extrabold text-white shadow-md">
              Remainder = 0 â†’ HCF = {round.divisor} âœ“
            </div>
          </Html>
        ) : (
          <Html position={[0, 1.65, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
            <div className="whitespace-nowrap rounded-full bg-[#0F766E] px-4 py-1 font-mono text-xs font-bold text-white shadow-md">
              Step {safeIdx + 1}: {round.dividend} = {round.divisor} Ã— {round.quotient} + {round.remainder}
            </div>
          </Html>
        )}
      </group>
    );
  }

  // MODEL 1: Euclid's Division Lemma (a = bq + r) with 3D bÃ—q Quotient Blocks & Green Remainder
  const maxBarWidth = 5.0;
  const scale = maxBarWidth / Math.max(round.dividend, 1);
  const groupCount = Math.min(Math.max(round.quotient, 1), 6);
  const showEllipsis = round.quotient > 6;
  const unitWidth = showEllipsis ? (maxBarWidth * 0.72) / groupCount : round.divisor * scale;
  const remWidth = round.remainder > 0 ? Math.max(0.45, showEllipsis ? 0.65 : round.remainder * scale) : 0;
  const totalUsed = groupCount * unitWidth + (showEllipsis ? 0.5 : 0) + remWidth;
  const xStart = -totalUsed / 2;

  return (
    <group position={[0, 0.05, 0]}>
      <MathPedestal3D radius={3.15} y={-1.55} />

      {/* Top Dividend Header Bar (a) */}
      <AnimatedBlock
        position={[0, 1.25, 0]}
        size={[maxBarWidth, 0.56, 0.68]}
        color="#4F46E5"
        emissiveIntensity={0.16}
        label={`Dividend a = ${round.dividend}`}
        labelClass="text-white text-sm"
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart?.({
            key: 'a',
            label: `Dividend (a = ${round.dividend})`,
            example: `Total number being divided into equal groups of ${round.divisor}.`,
            color: '#4F46E5',
          });
        }}
      />

      {/* Packed Quotient Ã— Divisor Matrix Groups */}
      {round.quotient > 0 &&
        Array.from({ length: groupCount }).map((_, i) => {
          const x = xStart + i * unitWidth + unitWidth / 2;
          return (
            <AnimatedBlock
              key={`${safeIdx}-q-${i}`}
              position={[x, -0.25, 0]}
              size={[Math.max(0.32, unitWidth - 0.08), 0.85, 0.7]}
              color={i % 2 === 0 ? '#2563EB' : '#0284C7'}
              emissiveIntensity={0.14}
              label={`${round.divisor}`}
              labelClass="text-white"
              delay={i * 0.06}
              onClick={(e) => {
                e.stopPropagation();
                onSelectPart?.({
                  key: 'bq',
                  label: `Divisor b = ${round.divisor} Ã— Quotient q = ${round.quotient}`,
                  example: `${round.quotient} equal group(s) of ${round.divisor} make ${round.divisor * round.quotient}.`,
                  color: '#2563EB',
                });
              }}
            />
          );
        })}

      {showEllipsis && (
        <Html
          position={[xStart + groupCount * unitWidth + 0.25, -0.25, 0]}
          center
          distanceFactor={9}
          style={{ pointerEvents: 'none' }}
        >
          <span className="rounded-md bg-sky-700 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white shadow">
            Ã—{round.quotient}
          </span>
        </Html>
      )}

      {/* Vibrant Emerald Remainder Cube Block (r) */}
      {remWidth > 0 ? (
        <AnimatedBlock
          key={`${safeIdx}-rem-${round.remainder}`}
          position={[totalUsed / 2 - remWidth / 2, -0.25, 0]}
          size={[Math.max(0.42, remWidth - 0.05), 0.85, 0.7]}
          color="#10B981"
          emissiveIntensity={0.2}
          label={`r=${round.remainder}`}
          labelClass="text-white"
          delay={0.25}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart?.({
              key: 'r',
              label: `Remainder (r = ${round.remainder})`,
              example: `Always satisfies 0 â‰¤ r < b (${round.remainder} < ${round.divisor}).`,
              color: '#10B981',
            });
          }}
        />
      ) : (
        <Html position={[0, -0.95, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-full bg-emerald-600 px-3.5 py-1 text-xs font-bold text-white shadow">
            Remainder = 0 â†’ Divides cleanly!
          </div>
        </Html>
      )}

      {/* Clean Golden Callout Pointers */}
      <Line points={[[-1.2, -0.7, 0], [-1.75, -1.15, 0]]} color="#FACC15" lineWidth={2} />
      <Html position={[-1.95, -1.25, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <span className="whitespace-nowrap rounded-lg bg-slate-900/75 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
          q = {round.quotient} groups of {round.divisor}
        </span>
      </Html>

      <Html position={[0, -1.48, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-white/95 px-4 py-1.5 font-mono text-xs font-extrabold text-[#134E4A] shadow-md">
          {round.dividend} = {round.divisor} Ã— {round.quotient} +{' '}
          <span className={round.remainder === 0 ? 'text-[#10B981]' : 'text-amber-600'}>
            {round.remainder}
          </span>
        </div>
      </Html>
    </group>
  );
}

/**
 * Dedicated 3D Long-Division Place-Value Slice Stage for Ex 1.1 Q1(ii) (38220 Ã· 196).
 */
export function LongDivisionSliceScene({ config, currentStep = 0 }) {
  const slices = config.slices || [];
  const digits = ['3', '8', '2', '2', '0'];

  return (
    <group position={[0, 0.15, 0]}>
      <MathPedestal3D radius={3.1} y={-1.6} />
      {digits.map((d, i) => {
        const active =
          (currentStep <= 1 && i < 3) ||
          (currentStep === 2 && i === 3) ||
          (currentStep >= 3 && i === 4);
        return (
          <AnimatedBlock
            key={i}
            position={[(i - 2) * 0.85, 1.35, 0]}
            size={[0.68, 0.68, 0.45]}
            color={active ? '#0284C7' : '#64748B'}
            emissiveIntensity={active ? 0.25 : 0.08}
            label={d}
            labelClass="text-white text-base"
          />
        );
      })}

      {slices.map((s, idx) => {
        const visible = currentStep >= idx + 1;
        if (!visible) return null;
        return (
          <AnimatedBlock
            key={s.label}
            position={[(idx - 1) * 1.95, -0.25, 0]}
            size={[1.72, 1.0, 0.48]}
            color={idx === slices.length - 1 ? '#10B981' : '#4F46E5'}
            emissiveIntensity={0.18}
            label={`${s.label}\n${s.calc}`}
            labelClass="text-white text-[10px]"
            delay={0.08}
          />
        );
      })}

      <Html position={[0, -1.38, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-white/95 px-4 py-1.5 font-mono text-xs font-bold text-[#134E4A] shadow">
          {currentStep >= 3 ? '38220 = 196 Ã— 195 + 0 â†’ HCF = 196' : 'Dividing 38220 by 196 slice by sliceâ€¦'}
        </div>
      </Html>
    </group>
  );
}

/**
 * Parameterised 3D Modulo Wheel (supports divisor b = 2, 3, 4, 5, 6).
 */
export function ModuloWheelScene({ divisor = 6, oddOnly = false, currentStep = 0 }) {
  const b = Math.max(2, Math.min(divisor, 6));
  const lanes = Array.from({ length: b }, (_, i) => i);
  const highlightOddOnly = oddOnly && currentStep >= 2;

  return (
    <group position={[0, 0.05, 0]}>
      <MathPedestal3D radius={3.05} y={-1.85} />
      {lanes.map((r, i) => {
        const angle = (i / b) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(angle) * 2.05;
        const y = Math.sin(angle) * 1.45;
        const isOdd = r % 2 === 1;
        const dimmed = highlightOddOnly && !isOdd;
        const color = oddOnly ? (isOdd ? '#0284C7' : '#94A3B8') : '#4F46E5';

        return (
          <AnimatedBlock
            key={`${b}-${r}`}
            position={[x, y, 0]}
            size={[1.08, 0.72, 0.5]}
            color={color}
            emissiveIntensity={dimmed ? 0.04 : 0.16}
            opacity={dimmed ? 0.35 : 0.98}
            label={`${b}q+${r}`}
            labelClass="text-white"
            delay={i * 0.04}
          />
        );
      })}
      <Html center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-extrabold text-[#0F766E] shadow">
          {highlightOddOnly ? 'Only 1, 3, 5 are Odd!' : `b = ${b} â†’ r âˆˆ {0..${b - 1}}`}
        </div>
      </Html>
    </group>
  );
}

/**
 * 3D Parade Formation Grid for Ex 1.1 Q3 (32 band behind 616 army â†’ 8 columns).
 */
export function ParadeGridScene({ currentStep = 0 }) {
  const cols = currentStep >= 2 ? 8 : 6;
  const bandRows = 4;
  const armyPreviewRows = 6;

  const bandBlocks = useMemo(() => {
    const arr = [];
    for (let r = 0; r < bandRows; r++) {
      for (let c = 0; c < cols; c++) {
        arr.push([c - (cols - 1) / 2, r * 0.42 + 1.05]);
      }
    }
    return arr;
  }, [cols]);

  const armyBlocks = useMemo(() => {
    const arr = [];
    for (let r = 0; r < armyPreviewRows; r++) {
      for (let c = 0; c < cols; c++) {
        arr.push([c - (cols - 1) / 2, -r * 0.42 + 0.1]);
      }
    }
    return arr;
  }, [cols]);

  return (
    <group position={[0, -0.1, 0]} rotation={[0.25, 0, 0]}>
      {bandBlocks.map(([x, y], i) => (
        <mesh key={`b-${i}`} position={[x * 0.52, y, 0]} castShadow>
          <boxGeometry args={[0.38, 0.28, 0.28]} />
          <meshPhysicalMaterial color="#F59E0B" roughness={0.22} clearcoat={0.7} />
        </mesh>
      ))}
      {armyBlocks.map(([x, y], i) => (
        <mesh key={`a-${i}`} position={[x * 0.52, y, 0]} castShadow>
          <boxGeometry args={[0.38, 0.28, 0.28]} />
          <meshPhysicalMaterial color="#0284C7" roughness={0.22} clearcoat={0.7} />
        </mesh>
      ))}
      <Html position={[0, -2.55, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-white/95 px-3.5 py-1 font-mono text-xs font-extrabold text-[#134E4A] shadow">
          {currentStep >= 2
            ? '8 Columns âœ“  (Band: 4 rows Â· Army: 77 rows)'
            : 'Testing equal column widthâ€¦ (HCF of 616 & 32)'}
        </div>
      </Html>
    </group>
  );
}

/**
 * Parameterised 3D Square/Cube Remainder Proof Scene (supports b = 3, 4, 5, 9).
 */
export function SquareCubeProofScene({ mode = 'square', divisor = 3, currentStep = 0 }) {
  const b = divisor;
  const caseIndex = Math.max(0, Math.min(currentStep - 1, 2));

  let rem = 0;
  let caseExpr = `${b}q`;
  if (mode === 'square') {
    if (b === 3) {
      rem = [0, 1, 1][caseIndex];
      caseExpr = ['3q', '3q+1', '3q+2'][caseIndex];
    } else if (b === 4) {
      rem = [0, 1, 1][caseIndex];
      caseExpr = ['2m', '2m+1', '2m+1'][caseIndex];
    } else if (b === 5) {
      rem = [0, 1, 4][caseIndex];
      caseExpr = ['5q', '5q+1', '5q+2'][caseIndex];
    }
  } else {
    rem = b === 9 ? [0, 1, 8][caseIndex] : [0, 1, 3][caseIndex];
    caseExpr = b === 9 ? ['3q', '3q+1', '3q+2'][caseIndex] : ['4q', '4q+1', '4q+3'][caseIndex];
  }

  return (
    <group position={[0, 0.1, 0]}>
      <MathPedestal3D radius={3.0} y={-1.65} />
      {mode === 'square' ? (
        <group>
          {Array.from({ length: 9 }).map((_, idx) => {
            const row = Math.floor(idx / 3);
            const col = idx % 3;
            return (
              <AnimatedBlock
                key={idx}
                position={[(col - 1) * 0.72, (1 - row) * 0.72, 0]}
                size={[0.58, 0.58, 0.42]}
                color="#4F46E5"
                emissiveIntensity={0.14}
                delay={idx * 0.02}
              />
            );
          })}
          {rem > 0 &&
            Array.from({ length: Math.min(rem, 4) }).map((_, i) => (
              <AnimatedBlock
                key={`rem-${i}`}
                position={[2.0, -0.72 + i * 0.68, 0]}
                size={[0.52, 0.52, 0.42]}
                color="#10B981"
                emissiveIntensity={0.2}
                label={i === 0 ? `r=${rem}` : ''}
              />
            ))}
        </group>
      ) : (
        <group rotation={[0.35, 0.55, 0]}>
          {Array.from({ length: 9 }).map((_, idx) => {
            const x = ((idx % 3) - 1) * 0.65;
            const z = (Math.floor(idx / 3) - 1) * 0.65;
            return (
              <mesh key={idx} position={[x, 0, z]} castShadow>
                <boxGeometry args={[0.52, 0.52, 0.52]} />
                <meshPhysicalMaterial color="#7C3AED" roughness={0.2} clearcoat={0.75} />
              </mesh>
            );
          })}
          {rem > 0 &&
            Array.from({ length: Math.min(rem, 4) }).map((_, i) => (
              <mesh key={`r-${i}`} position={[1.95 + (i % 2) * 0.52, Math.floor(i / 2) * 0.52 - 0.2, 0]} castShadow>
                <boxGeometry args={[0.42, 0.42, 0.42]} />
                <meshPhysicalMaterial color="#10B981" roughness={0.2} clearcoat={0.75} />
              </mesh>
            ))}
        </group>
      )}

      <Html position={[0, -1.45, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-white/95 px-4 py-1.5 font-mono text-xs font-extrabold text-[#134E4A] shadow">
          Case a = {caseExpr} â†’ mod {b} remainder = <span className="text-[#10B981]">{rem}</span>
        </div>
      </Html>
    </group>
  );
}

/**
 * Consecutive Integers Divisibility 3D Scene (Exemplar 1.2 Q2,Q3 & 1.4 Q2,Q3,Q4).
 */
export function ConsecutiveBlocksScene({ config, currentStep = 0 }) {
  const labels = config.terms || ['n', 'n+1', 'n+2'];
  const divisor = config.divisor || 3;
  const activeIdx = currentStep % labels.length;

  return (
    <group position={[0, 0.1, 0]}>
      <MathPedestal3D radius={3.0} y={-1.5} />
      {labels.map((lbl, i) => {
        const x = (i - (labels.length - 1) / 2) * 1.65;
        const hit = i === activeIdx;
        return (
          <AnimatedBlock
            key={lbl}
            position={[x, hit ? 0.45 : 0, 0]}
            size={[1.28, 0.85, 0.6]}
            color={hit ? '#10B981' : '#64748B'}
            emissiveIntensity={hit ? 0.2 : 0.08}
            label={lbl}
            labelClass="text-white text-sm"
          />
        );
      })}
      <Html position={[0, -1.25, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap rounded-xl bg-white/95 px-4 py-1.5 font-mono text-xs font-extrabold text-[#0F766E] shadow">
          Case {currentStep + 1}: {labels[activeIdx]} is divisible by {divisor} âœ“
        </div>
      </Html>
    </group>
  );
}
