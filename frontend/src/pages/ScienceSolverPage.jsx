import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  Lock,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { MathFormula } from '../components/ui/MathFormula';
import { StepTimelineController } from '../components/player/StepTimelineController';
import { ScienceNavSidebar } from '../components/workspace/ScienceNavSidebar';
import { ScienceVisualStage } from '../chapters/sci-ch01-reactions/scenes/ScienceVisualStage';
import { ALL_SCIENCE_CH01_QUESTIONS } from '../chapters/sci-ch01-reactions/data/exercises';
import { useStepTimeline } from '../hooks/useStepTimeline';
import { useProgress } from '../hooks/useProgress';

function normalizeSciAnswer(str) {
  return String(str || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

export function ScienceSolverPage() {
  const { questionSlug } = useParams();
  const qIdx = ALL_SCIENCE_CH01_QUESTIONS.findIndex((q) => q.slug === questionSlug);
  const question = qIdx >= 0 ? ALL_SCIENCE_CH01_QUESTIONS[qIdx] : null;
  const prevQ = qIdx > 0 ? ALL_SCIENCE_CH01_QUESTIONS[qIdx - 1] : null;
  const nextQ =
    qIdx >= 0 && qIdx < ALL_SCIENCE_CH01_QUESTIONS.length - 1
      ? ALL_SCIENCE_CH01_QUESTIONS[qIdx + 1]
      : null;

  const totalSteps = question ? question.steps.length : 1;
  const timeline = useStepTimeline(totalSteps, { baseDurationMs: 2800 });
  const { isQuestionCompleted, markQuestionCompleted, recordPracticeAttempt } = useProgress();

  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [practiceInput, setPracticeInput] = useState('');
  const [practiceResult, setPracticeResult] = useState(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setSelectedOpt(null);
    setPracticeInput('');
    setPracticeResult(null);
    setShowHint(false);
  }, [questionSlug]);

  if (!question) {
    return (
      <div className="bp-page min-h-screen px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#134E4A]">Question not found</h1>
        <Link
          to="/classes/class-10/science/chemical-reactions-and-equations"
          className="mt-4 inline-block font-semibold text-[#0F766E]"
        >
          â† Back to Science Chapter 1
        </Link>
      </div>
    );
  }

  const completed = isQuestionCompleted(`sci-${question.slug}`);
  const activeStep = question.steps[timeline.currentStep];
  const revealedSteps = question.steps.slice(0, timeline.currentStep + 1);
  const answerUnlocked = timeline.currentStep >= question.steps.length - 1;

  function handleCheckInput(e) {
    e.preventDefault();
    const cleaned = normalizeSciAnswer(practiceInput);
    if (!cleaned || !question.practice) return;
    const isRight = question.practice.acceptedAnswers.some(
      (a) => normalizeSciAnswer(a) === cleaned
    );
    setPracticeResult(isRight ? 'correct' : 'incorrect');
    recordPracticeAttempt(`sci-${question.slug}`, practiceInput, isRight);
  }

  return (
    <div className="bp-page min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <Breadcrumbs
          theme="light"
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Science', to: '/classes/class-10/science' },
            { label: 'Chemical Reactions', to: '/classes/class-10/science/chemical-reactions-and-equations' },
            { label: question.code },
          ]}
        />

        {/* Reference-Style 2-Column Layout: Left 3D Stage + Player + Question/Steps | Right "All lessons" Card Rail */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* LEFT MAIN STAGE */}
          <div className="space-y-4 lg:col-span-8">
            <ScienceVisualStage
              visualType={question.visualType}
              legendElements={question.legendElements}
              visualProps={{
                ...(question.visualProps || {}),
                currentStep: timeline.currentStep,
                step: timeline.currentStep,
              }}
              actionCaption={`Step ${timeline.currentStep + 1}: ${activeStep.title}`}
              captionsEnabled={captionsEnabled}
              onToggleCaptions={() => setCaptionsEnabled((c) => !c)}
              className="h-[420px] w-full sm:h-[500px]"
            />

            <StepTimelineController
              timeline={timeline}
              stepLabels={question.steps.map((s) => s.title)}
              theme="light"
              variant="media"
              captionsEnabled={captionsEnabled}
              onToggleCaptions={() => setCaptionsEnabled((c) => !c)}
            />

            {/* Title & Question Header Below Player */}
            <div className="border-t border-[#D1FAE5] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-md bg-[#0F766E] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    NCERT {question.code}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <Atom className="h-3.5 w-3.5 text-[#10B981]" /> Science
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#10B981]" /> Class 10
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => markQuestionCompleted(`sci-${question.slug}`, !completed)}
                  disabled={!answerUnlocked && !completed}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    completed
                      ? 'border border-[#10B981] bg-[#ECFDF5] text-[#0F766E]'
                      : answerUnlocked
                      ? 'bg-[#0F766E] text-white hover:bg-[#134E4A]'
                      : 'cursor-not-allowed border border-[#D1FAE5] bg-[#ECFDF5] text-slate-400'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {completed ? 'Completed âœ“' : answerUnlocked ? 'Mark Done' : 'Finish Steps'}
                </button>
              </div>

              <h1 className="mt-2 whitespace-pre-line font-display text-lg font-bold leading-relaxed text-[#134E4A]">
                {question.questionText}
              </h1>
            </div>

            {/* Current Step Card + Chemical Equation */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="bp-card rounded-2xl border-[#D1FAE5] bg-[#ECFDF5] p-4">
                <p className="text-[11px] font-bold tracking-wider text-[#0F766E] uppercase">
                  Current Observation Â· Step {timeline.currentStep + 1} of {question.steps.length}
                </p>
                <h2 className="mt-1 font-display text-base font-bold text-[#134E4A]">{activeStep.title}</h2>
                <div className="mt-2 overflow-x-auto">
                  <MathFormula latex={activeStep.formulaLatex} display className="text-sm" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#134E4A]">{activeStep.explanation}</p>
              </div>

              <div className="bp-card space-y-2.5 rounded-2xl p-4">
                <div className="rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/55 p-2.5">
                  <MathFormula latex={question.equationLatex} display className="text-sm" />
                </div>
                <div className="rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/60 p-3">
                  <p className="text-[10px] font-bold tracking-wider text-[#0F766E] uppercase">Simple Meaning</p>
                  <p className="mt-1 text-xs text-[#134E4A]">{question.simpleMeaning}</p>
                </div>
                <div className="rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/55 p-3">
                  <p className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#0F766E] uppercase">
                    <BookOpen className="h-3 w-3" /> Important Concept
                  </p>
                  <p className="mt-1 text-xs text-[#134E4A]">{question.requiredConcept}</p>
                </div>
              </div>
            </div>

            {/* Revealed Steps & Verified Final Answer */}
            <div className="bp-card rounded-2xl p-4">
              <h2 className="font-display text-sm font-bold text-[#134E4A]">Step-by-step explanation</h2>
              <div className="mt-3 space-y-2">
                {revealedSteps.map((st, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => timeline.goToStep(idx)}
                    className={`block w-full rounded-xl border p-3 text-left transition ${
                      idx === timeline.currentStep
                        ? 'border-[#10B981] bg-[#ECFDF5]'
                        : 'border-[#D1FAE5] bg-[#ECFDF5]/50 hover:border-[#10B981]'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold text-[#0F766E]">
                      {idx + 1}. {st.title}
                    </span>
                    <div className="mt-1 overflow-x-auto">
                      <MathFormula latex={st.formulaLatex} className="text-xs" />
                    </div>
                    <p className="mt-1 text-[11px] text-[#64748B]">{st.explanation}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div
                className={`bp-card rounded-2xl p-4 ${
                  answerUnlocked ? 'border-[#10B981] bg-[#ECFDF5]' : ''
                }`}
              >
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-[#0F766E]">
                  {answerUnlocked ? <Sparkles className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5 text-slate-400" />}
                  Final Verified Answer
                </p>
                {answerUnlocked ? (
                  <div className="mt-2 text-center">
                    <MathFormula latex={question.finalAnswerLatex} display className="text-sm" />
                    <p className="text-xs font-semibold text-[#134E4A]">{question.finalAnswer}</p>
                  </div>
                ) : (
                  <p className="mt-1.5 text-xs text-[#64748B]">
                    Complete all steps above to unlock the verified answer.
                  </p>
                )}
              </div>

              {question.practice && (
                <div className="bp-card rounded-2xl border-amber-200 bg-amber-50/40 p-4">
                  <h2 className="font-display text-sm font-bold text-amber-900">Try It Yourself</h2>
                  <p className="mt-1 text-xs text-[#134E4A]">{question.practice.prompt}</p>

                  {question.options ? (
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {question.options.map((opt) => {
                        const picked = selectedOpt === opt.key;
                        const isRight = question.practice.acceptedAnswers.some(
                          (a) => normalizeSciAnswer(a) === normalizeSciAnswer(opt.key)
                        );
                        let cls = 'border-[#D1FAE5] bg-white hover:border-teal-400 text-[#134E4A]';
                        if (picked && isRight) cls = 'border-teal-500 bg-[#ECFDF5] text-[#134E4A]';
                        if (picked && !isRight) cls = 'border-rose-400 bg-rose-50 text-rose-800';
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => {
                              setSelectedOpt(opt.key);
                              setPracticeResult(isRight ? 'correct' : 'incorrect');
                              recordPracticeAttempt(`sci-${question.slug}`, opt.key, isRight);
                            }}
                            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${cls}`}
                          >
                            <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 font-mono text-[10px] text-[#0F766E]">
                              {opt.key}
                            </span>
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <form onSubmit={handleCheckInput} className="mt-2.5 flex gap-2">
                      <input
                        type="text"
                        value={practiceInput}
                        onChange={(e) => {
                          setPracticeInput(e.target.value);
                          setPracticeResult(null);
                        }}
                        placeholder={question.practice.placeholder || 'Type your answer'}
                        className="min-w-0 flex-1 rounded-xl border border-[#D1FAE5] bg-white px-3 py-2 text-xs text-[#134E4A] placeholder-slate-400 focus:border-teal-500 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#134E4A]"
                      >
                        Check
                      </button>
                    </form>
                  )}

                  {practiceResult === 'correct' && (
                    <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[#10B981] bg-[#ECFDF5] px-3 py-2 text-xs font-semibold text-[#134E4A]">
                      <CheckCircle2 className="h-4 w-4 text-[#10B981]" /> Correct! Question marked Completed.
                    </div>
                  )}
                  {practiceResult === 'incorrect' && (
                    <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800">
                      <XCircle className="h-4 w-4 text-rose-600" /> Not quite right â€” check the hint or steps!
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-amber-800"
                  >
                    <HelpCircle className="h-3.5 w-3.5" /> {showHint ? 'Hide Hint' : 'Need a hint?'}
                  </button>
                  {showHint && (
                    <p className="mt-1.5 rounded-lg border border-amber-200 bg-amber-50 p-2 text-[11px] text-amber-900">
                      {question.practice.hint}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D1FAE5] pt-4">
              {prevQ ? (
                <Link
                  to={`/classes/class-10/science/chemical-reactions-and-equations/exercises/${prevQ.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D1FAE5] bg-white px-4 py-2 text-xs font-semibold text-[#134E4A] hover:border-[#10B981]"
                >
                  <ArrowLeft className="h-4 w-4" /> Previous: {prevQ.code}
                </Link>
              ) : (
                <Link
                  to="/classes/class-10/science/chemical-reactions-and-equations"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#64748B] hover:text-[#0F766E]"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Chapter 1
                </Link>
              )}

              {nextQ ? (
                <Link
                  to={`/classes/class-10/science/chemical-reactions-and-equations/exercises/${nextQ.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2 text-xs font-bold text-white hover:bg-[#134E4A]"
                >
                  Next: {nextQ.code} <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <Link
                  to="/classes/class-10/science/chemical-reactions-and-equations"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2 text-xs font-bold text-white hover:bg-[#134E4A]"
                >
                  Chapter Complete <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT PANEL: Searchable "All lessons" Card Rail */}
          <div className="lg:col-span-4">
            <ScienceNavSidebar activeQuestionSlug={question.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}
