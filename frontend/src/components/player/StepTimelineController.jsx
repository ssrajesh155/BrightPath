import {
  Captions,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Repeat,
} from 'lucide-react';

/**
 * Shared Solution Animation Control Bar.
 * Supports both Dark (Maths) and Light (Science) themes, plus Captions toggle.
 */
export function StepTimelineController({
  timeline,
  stepLabels = [],
  theme = 'dark',
  variant = 'default',
  captionsEnabled,
  onToggleCaptions,
}) {
  const {
    currentStep,
    totalSteps,
    isPlaying,
    hasStarted,
    isComplete,
    speed,
    speedOptions,
    setSpeed,
    start,
    pause,
    resume,
    replay,
    reset,
    nextStep,
    prevStep,
    goToStep,
  } = timeline;

  const isLight = theme === 'light';

  if (variant === 'media') {
    const progressPct = totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 100;
    return (
      <div className="space-y-2.5 pt-2">
        {/* Continuous Scrubbable Progress Track */}
        <div className="relative flex items-center">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#D1FAE5]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#10B981] transition-all duration-300"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />
          </div>
          {totalSteps > 1 && (
            <div className="absolute inset-x-0 flex justify-between px-0.5">
              {Array.from({ length: totalSteps }).map((_, idx) => {
                const active = idx === currentStep;
                const done = idx < currentStep;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goToStep(idx)}
                    title={stepLabels[idx] || `Step ${idx + 1}`}
                    className={`h-3 w-3 rounded-full border-2 transition ${
                      active
                        ? 'scale-110 border-[#0F766E] bg-white shadow'
                        : done
                        ? 'border-[#10B981] bg-[#10B981]'
                        : 'border-[#D1FAE5] bg-white hover:border-[#10B981]'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Media Bar: Deep Teal Play Button, Step Controls, Speed & CC */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {!isPlaying ? (
              <button
                type="button"
                onClick={isComplete ? replay : hasStarted ? resume : start}
                aria-label={isComplete ? 'Replay animation' : hasStarted ? 'Resume animation' : 'Play animation'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0F766E] text-white shadow-sm transition hover:bg-[#134E4A]"
              >
                {isComplete ? <Repeat className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
              </button>
            ) : (
              <button
                type="button"
                onClick={pause}
                aria-label="Pause animation"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0F766E] text-white shadow-sm transition hover:bg-[#134E4A]"
              >
                <Pause className="h-4 w-4 fill-current" />
              </button>
            )}

            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep <= 0}
              className="inline-flex items-center gap-0.5 rounded-lg border border-[#D1FAE5] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#134E4A] transition hover:bg-[#ECFDF5] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>

            <button
              type="button"
              onClick={nextStep}
              disabled={currentStep >= totalSteps - 1}
              className="inline-flex items-center gap-0.5 rounded-lg border border-[#D1FAE5] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#134E4A] transition hover:bg-[#ECFDF5] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={replay}
              title="Replay"
              className="inline-flex items-center gap-1 rounded-lg border border-[#D1FAE5] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#64748B] hover:bg-[#ECFDF5] hover:text-[#0F766E]"
            >
              <Repeat className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Replay</span>
            </button>

            <button
              type="button"
              onClick={reset}
              title="Reset"
              className="inline-flex items-center gap-1 rounded-lg border border-[#D1FAE5] bg-white px-2 py-1.5 text-xs font-semibold text-[#64748B] hover:bg-[#ECFDF5] hover:text-[#0F766E]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <span className="ml-1 font-mono text-xs font-semibold text-[#64748B]">
              {currentStep + 1}/{totalSteps}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 rounded-lg border border-[#D1FAE5] bg-[#ECFDF5]/60 p-0.5">
              {speedOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSpeed(opt)}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                    speed === opt
                      ? 'bg-[#0F766E] text-white'
                      : 'text-[#64748B] hover:bg-[#D1FAE5]/60 hover:text-[#134E4A]'
                  }`}
                >
                  {opt}×
                </button>
              ))}
            </div>

            {onToggleCaptions && (
              <button
                type="button"
                onClick={onToggleCaptions}
                title="Toggle subtitles / captions"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                  captionsEnabled
                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                    : 'border-[#D1FAE5] bg-white text-[#64748B] hover:bg-[#ECFDF5]'
                }`}
              >
                <Captions className="h-3.5 w-3.5" />
                CC
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        isLight
          ? 'rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-md backdrop-blur'
          : 'glass-panel rounded-2xl p-4'
      }
    >
      {/* Progress Track Dots */}
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const active = idx === currentStep;
          const done = idx < currentStep;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => goToStep(idx)}
              title={stepLabels[idx] || `Step ${idx + 1}`}
              className={`h-2.5 flex-1 min-w-[20px] max-w-[56px] rounded-full transition-all ${
                isLight
                  ? active
                    ? 'bg-teal-600 shadow-sm'
                    : done
                    ? 'bg-sky-400 hover:bg-sky-500'
                    : 'bg-slate-200 hover:bg-slate-300'
                  : active
                  ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]'
                  : done
                  ? 'bg-indigo-400/80 hover:bg-indigo-300'
                  : 'bg-slate-700/80 hover:bg-slate-600'
              }`}
            />
          );
        })}
        <span
          className={`ml-auto font-mono text-xs font-semibold ${
            isLight ? 'text-slate-600' : 'text-slate-300'
          }`}
        >
          Step {currentStep + 1} / {totalSteps}
        </span>
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep <= 0}
            className={`inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
              isLight
                ? 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-sky-50'
                : 'border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-500/40'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>

          {!isPlaying ? (
            <button
              type="button"
              onClick={isComplete ? replay : hasStarted ? resume : start}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold shadow-sm transition ${
                isLight
                  ? 'bg-teal-600 text-white hover:bg-teal-700'
                  : 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 hover:brightness-110'
              }`}
            >
              {isComplete ? <Repeat className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
              {isComplete ? 'Replay' : hasStarted ? 'Resume' : 'Play'}
            </button>
          ) : (
            <button
              type="button"
              onClick={pause}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:brightness-110"
            >
              <Pause className="h-4 w-4 fill-current" />
              Pause
            </button>
          )}

          <button
            type="button"
            onClick={nextStep}
            disabled={currentStep >= totalSteps - 1}
            className={`inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
              isLight
                ? 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-sky-50'
                : 'border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-500/40'
            }`}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={replay}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
              isLight
                ? 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500 hover:text-white'
            }`}
            title="Replay from Step 1"
          >
            <Repeat className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>

          <button
            type="button"
            onClick={reset}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
              isLight
                ? 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500 hover:text-white'
            }`}
            title="Reset to start"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {onToggleCaptions && (
            <button
              type="button"
              onClick={onToggleCaptions}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                captionsEnabled
                  ? 'border-teal-300 bg-teal-50 text-teal-800'
                  : 'border-slate-200 bg-slate-50 text-slate-500'
              }`}
              title="Toggle step captions"
            >
              <Captions className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Captions</span>
            </button>
          )}
        </div>

        {/* Speed Selector */}
        <div
          className={`flex items-center gap-1 rounded-lg border p-1 ${
            isLight ? 'border-slate-200 bg-slate-50' : 'border-slate-800 bg-slate-950/70'
          }`}
        >
          <span className={`px-2 text-[11px] font-medium ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            Speed
          </span>
          {speedOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setSpeed(opt)}
              className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                speed === opt
                  ? isLight
                    ? 'bg-teal-600 text-white'
                    : 'bg-cyan-500/20 text-cyan-300'
                  : isLight
                  ? 'text-slate-600 hover:bg-slate-200'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {opt}×
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
