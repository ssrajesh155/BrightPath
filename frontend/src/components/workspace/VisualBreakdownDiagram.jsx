import { ArrowDown } from 'lucide-react';
import { getPrimeColor } from '../../styles/theme';

/**
 * Clean Mint/Emerald step-synced visual breakdown card alongside 3D maths scenes.
 */
export function VisualBreakdownDiagram({ question, currentStep = 0 }) {
  const { visualType, visualConfig = {} } = question;

  if (visualType === 'prime-tree' && visualConfig.splits?.length) {
    const visibleSplits = Math.min(visualConfig.splits.length, Math.max(1, currentStep + 1));
    const allDone = currentStep >= visualConfig.splits.length;

    return (
      <div className="flex flex-col items-center py-2">
        <div className="rounded-xl border border-[#D1FAE5] bg-[#0F766E] px-4 py-1.5 font-display text-lg font-extrabold text-white shadow-xs">
          {visualConfig.number}
        </div>

        {visualConfig.splits.slice(0, visibleSplits).map((sp, idx) => {
          const isLastSplit = idx === visualConfig.splits.length - 1;
          return (
            <div key={idx} className="flex flex-col items-center">
              <ArrowDown className="my-1 h-4 w-4 text-[#10B981]" />
              <div className="flex items-center gap-2.5">
                <span
                  className="rounded-xl px-3 py-1 font-mono text-sm font-extrabold text-white shadow-xs"
                  style={{ backgroundColor: getPrimeColor(sp.left) }}
                >
                  {sp.left}
                </span>
                <span className="text-xs font-bold text-[#64748B]">×</span>
                <span
                  className={`rounded-xl px-3 py-1 font-mono text-sm font-extrabold shadow-xs ${
                    isLastSplit
                      ? 'text-white'
                      : 'border border-[#D1FAE5] bg-[#10B981] text-white'
                  }`}
                  style={isLastSplit ? { backgroundColor: getPrimeColor(sp.right) } : undefined}
                >
                  {sp.right}
                </span>
              </div>
            </div>
          );
        })}

        {allDone && visualConfig.primes && (
          <div className="mt-3 flex flex-col items-center gap-2">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {visualConfig.primes.map((p, i) => (
                <span
                  key={i}
                  className="rounded-lg px-2.5 py-0.5 font-mono text-xs font-extrabold text-white"
                  style={{ backgroundColor: getPrimeColor(p) }}
                >
                  {p}
                </span>
              ))}
            </div>
            <span className="rounded-full border border-[#D1FAE5] bg-[#ECFDF5] px-3 py-0.5 text-[11px] font-bold text-[#0F766E]">
              Prime factors
            </span>
          </div>
        )}
      </div>
    );
  }

  if (visualType === 'euclid-blocks' && visualConfig.rounds?.length) {
    const count = Math.min(visualConfig.rounds.length, Math.max(1, currentStep));
    return (
      <div className="flex flex-col items-center gap-2 py-2">
        {visualConfig.rounds.slice(0, count).map((r, i) => (
          <div key={i} className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-xs">
            <span className="rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] px-2.5 py-1 font-bold text-[#134E4A]">
              {r.dividend}
            </span>
            <span className="text-[#64748B]">=</span>
            <span className="rounded-lg bg-[#0F766E] px-2.5 py-1 font-extrabold text-white">
              {r.divisor}
            </span>
            <span className="text-[#64748B]">× {r.quotient} +</span>
            <span
              className={`rounded-lg px-2.5 py-1 font-extrabold text-white ${
                r.remainder === 0 ? 'bg-[#10B981]' : 'bg-amber-500'
              }`}
            >
              {r.remainder}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (visualType === 'decimal-conveyor' && visualConfig.denFactors) {
    const entries = Object.entries(visualConfig.denFactors);
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 py-2">
        <span className="text-xs font-semibold text-[#64748B]">Denominator primes:</span>
        {entries.map(([p, pow]) => (
          <span
            key={p}
            className="rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold text-white"
            style={{ backgroundColor: getPrimeColor(Number(p)) }}
          >
            {pow > 1 ? `${p}^${pow}` : p}
          </span>
        ))}
        <span
          className={`rounded-full border px-3 py-0.5 text-[11px] font-bold ${
            visualConfig.terminating
              ? 'border-[#D1FAE5] bg-[#ECFDF5] text-[#0F766E]'
              : 'border-amber-200 bg-amber-50 text-amber-800'
          }`}
        >
          {visualConfig.terminating ? 'Terminating' : 'Repeating'}
        </span>
      </div>
    );
  }

  return null;
}
