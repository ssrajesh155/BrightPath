import { Link } from 'react-router-dom';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CH01_TOPICS } from '../chapters/ch01-real-numbers/topics';
import { ALL_EXERCISES_AND_EXEMPLAR, ALL_CH01_COMBINED_QUESTIONS } from '../chapters/ch01-real-numbers/exercises';
import { useProgress } from '../hooks/useProgress';

export function ProgressPage() {
  const {
    completedTopicsCount,
    completedQuestionsCount,
    isTopicCompleted,
    isQuestionCompleted,
    resetAllProgress,
  } = useProgress();

  const totalItems = 5 + ALL_CH01_COMBINED_QUESTIONS.length;
  const completedTotal = completedTopicsCount + completedQuestionsCount;

  return (
    <div className="bp-page min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Mathematics', to: '/classes/class-10/mathematics' },
            { label: 'Progress Tracker' },
          ]}
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
              Chapter 1 · Real Numbers
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
              Progress & NCERT Checklist
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              Progress is saved automatically on your device and ready for MySQL backend sync.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all Chapter 1 progress?')) resetAllProgress();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D1FAE5] bg-white px-4 py-2 text-xs font-semibold text-[#64748B] hover:border-rose-300 hover:text-rose-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Progress
          </button>
        </div>

        {/* Overall Summary */}
        <div className="bp-card-mint mt-8 grid grid-cols-1 gap-5 rounded-3xl p-6 md:grid-cols-3">
          <ProgressBar value={completedTotal} max={totalItems} label="Overall Mastery" />
          <ProgressBar value={completedTopicsCount} max={5} label="Topics Understood" />
          <ProgressBar
            value={completedQuestionsCount}
            max={ALL_CH01_COMBINED_QUESTIONS.length}
            label="All Solved Items (Textbook + Exemplar)"
          />
        </div>

        {/* Topics Checklist */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-[#134E4A]">5 Topics</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CH01_TOPICS.map((t) => {
              const done = isTopicCompleted(t.slug);
              return (
                <Link
                  key={t.slug}
                  to={`/classes/class-10/mathematics/real-numbers/topics/${t.slug}`}
                  className={`rounded-2xl border p-4 transition hover:border-[#10B981] ${
                    done ? 'border-[#10B981] bg-[#ECFDF5]' : 'border-[#D1FAE5] bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#0F766E]">{t.sectionCode}</span>
                    {done && <CheckCircle2 className="h-4 w-4 text-[#10B981]" />}
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[#134E4A]">{t.title}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Exercises Checklist */}
        <section className="mt-10 space-y-6">
          <h2 className="font-display text-xl font-bold text-[#134E4A]">
            {ALL_CH01_COMBINED_QUESTIONS.length} NCERT Textbook + Exemplar Items
          </h2>
          {ALL_EXERCISES_AND_EXEMPLAR.map((ex) => (
            <div key={ex.slug} className="bp-card rounded-2xl p-5">
              <div className="mb-3 flex items-center justify-between">
                <Link
                  to={`/classes/class-10/mathematics/real-numbers/exercises/${ex.slug}`}
                  className="font-display text-lg font-bold text-[#134E4A] hover:text-[#0F766E]"
                >
                  Exercise {ex.code} — {ex.title}
                </Link>
                <span className="font-mono text-xs font-semibold text-[#64748B]">
                  {ex.items.filter((q) => isQuestionCompleted(q.code)).length} / {ex.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {ex.items.map((q) => {
                  const done = isQuestionCompleted(q.code);
                  return (
                    <Link
                      key={q.code}
                      to={`/classes/class-10/mathematics/real-numbers/exercises/${ex.slug}/${q.code}`}
                      className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition hover:border-[#10B981] ${
                        done
                          ? 'border-[#10B981] bg-[#ECFDF5] text-[#0F766E]'
                          : 'border-[#D1FAE5] bg-white text-[#64748B]'
                      }`}
                    >
                      {done && <CheckCircle2 className="h-3 w-3 text-[#10B981]" />}
                      {q.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
