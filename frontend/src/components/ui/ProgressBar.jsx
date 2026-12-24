export function ProgressBar({ value = 0, max = 100, label }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-[#134E4A]">{label}</span>
          <span className="font-mono font-bold text-[#0F766E]">
            {value}/{max} ({pct}%)
          </span>
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#D1FAE5] bg-[#ECFDF5]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#10B981] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
