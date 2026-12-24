import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, PlayCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CHAPTER_01 } from '../chapters/ch01-real-numbers/metadata';
import { CH01_EXERCISES, ALL_CH01_COMBINED_QUESTIONS } from '../chapters/ch01-real-numbers/exercises';
import { CH01_EXEMPLAR_EXERCISES } from '../chapters/ch01-real-numbers/exemplar';
import { useProgress } from '../hooks/useProgress';

export function ChapterPage() {
  const { isTopicCompleted, isQuestionCompleted, completedTopicsCount, completedQuestionsCount } =
    useProgress();

  return (
    <div className="bp-page min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Mathematics', to: '/classes/class-10/mathematics' },
            { label: 'Real Numbers' },
          ]}
        />

        {/* Header + Progress Summary */}
        <div className="bp-card-mint rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-lg bg-[#0F766E] px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                Class 10 Mathematics · Chapter 1 ({CHAPTER_01.edition})
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
                {CHAPTER_01.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{CHAPTER_01.summary}</p>
            </div>

            <div className="w-full max-w-sm space-y-3 rounded-2xl border border-[#D1FAE5] bg-white p-4">
              <ProgressBar value={completedTopicsCount} max={5} label="Topics Understood" />
              <ProgressBar
                value={completedQuestionsCount}
                max={ALL_CH01_COMBINED_QUESTIONS.length}
                label="Total Questions Solved"
              />
              <Link
                to="/progress"
                className="block pt-1 text-right text-xs font-bold text-[#0F766E] hover:underline"
              >
                Open Full Checklist →
              </Link>
            </div>
          </div>
        </div>

        {/* Topics Section */}
        <section className="mt-12">
          <div className="mb-5">
            <h2 className="font-display text-2xl font-bold text-[#134E4A]">
              1. Topic-Wise Interactive 3D Models
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Explore Euclid&apos;s Division Lemma, Euclid&apos;s Algorithm, Factor Trees, Irrational Numbers, and Decimal Expansions in bright interactive 3D.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CHAPTER_01.topics.map((topic) => {
              const done = isTopicCompleted(topic.slug);
              return (
                <Link
                  key={topic.slug}
                  to={`/classes/class-10/mathematics/real-numbers/topics/${topic.slug}`}
                  className="bp-card group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#10B981]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="bp-badge rounded-md px-2 py-0.5 font-mono text-xs font-bold">
                        Topic {topic.sectionCode}
                      </span>
                      {done ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#10B981]">
                          <CheckCircle2 className="h-4 w-4" /> Done
                        </span>
                      ) : (
                        <Layers className="h-4 w-4 text-[#0F766E]" />
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#134E4A]">
                      {topic.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#64748B]">{topic.shortDesc}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#D1FAE5] pt-3">
                    <span className="text-[11px] font-medium text-[#0F766E]">
                      {topic.visualLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E]">
                      Open 3D <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* NCERT Exercises Section */}
        <section className="mt-14">
          <div className="mb-5">
            <h2 className="font-display text-2xl font-bold text-[#134E4A]">
              2. Complete NCERT Exercises (Animated 3D Solutions)
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              All 4 exercises · 18 main questions · 46 solvable items — exact textbook order.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CH01_EXERCISES.map((ex) => {
              const doneCount = ex.items.filter((q) => isQuestionCompleted(q.code)).length;
              return (
                <Link
                  key={ex.slug}
                  to={`/classes/class-10/mathematics/real-numbers/exercises/${ex.slug}`}
                  className="bp-card group flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#10B981]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-[#0F766E] px-2.5 py-0.5 font-mono text-xs font-bold text-white uppercase">
                        Exercise {ex.code}
                      </span>
                      <PlayCircle className="h-5 w-5 text-[#10B981] transition group-hover:scale-110" />
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#134E4A]">{ex.title}</h3>
                    <p className="mt-1.5 text-sm text-[#64748B]">{ex.subtitle}</p>
                  </div>

                  <div className="mt-5 space-y-3">
                    <ProgressBar value={doneCount} max={ex.items.length} label="Items Completed" />
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                      Open Exercise {ex.code} Solutions
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* NCERT Exemplar Section */}
        <section className="mt-14">
          <div className="mb-5">
            <span className="bp-badge inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold">
              Complete NCERT Exemplar
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#134E4A]">
              3. NCERT Exemplar Problems (MCQs, Reasoning & Proofs)
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              All 4 Exemplar exercises (39 questions) + all 8 official solved Sample Questions (9 items) with synchronized 3D visuals.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CH01_EXEMPLAR_EXERCISES.map((ex) => {
              const doneCount = ex.items.filter((q) => isQuestionCompleted(q.code)).length;
              return (
                <Link
                  key={ex.slug}
                  to={`/classes/class-10/mathematics/real-numbers/exercises/${ex.slug}`}
                  className="bp-card group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#10B981]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-[#0F766E] px-2 py-0.5 font-mono text-xs font-bold text-white uppercase">
                        {ex.code}
                      </span>
                      <PlayCircle className="h-4 w-4 text-[#10B981]" />
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#134E4A]">
                      {ex.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#64748B]">{ex.subtitle}</p>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <ProgressBar value={doneCount} max={ex.items.length} label="Completed" />
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                      Open Solutions <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
