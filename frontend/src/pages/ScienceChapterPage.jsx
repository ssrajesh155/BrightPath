import { Link } from 'react-router-dom';
import { ArrowRight, Atom, CheckCircle2, PlayCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ATOM_PALETTE, SCIENCE_CH01 } from '../chapters/sci-ch01-reactions/metadata';
import {
  ALL_SCIENCE_CH01_QUESTIONS,
  SCIENCE_CH01_EXERCISES,
  SCIENCE_INTEXT_QUESTIONS,
} from '../chapters/sci-ch01-reactions/data/exercises';
import { useProgress } from '../hooks/useProgress';

const LEGEND_KEYS = ['H', 'C', 'N', 'O', 'S', 'Cl', 'Mg', 'Pb', 'Fe', 'Cu'];

export function ScienceChapterPage() {
  const { isTopicCompleted, isQuestionCompleted } = useProgress();

  const doneTopics = SCIENCE_CH01.topics.filter((t) => isTopicCompleted(`sci-${t.slug}`)).length;
  const doneQuestions = ALL_SCIENCE_CH01_QUESTIONS.filter((q) =>
    isQuestionCompleted(`sci-${q.slug}`)
  ).length;

  return (
    <div className="bp-page min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Science', to: '/classes/class-10/science' },
            { label: 'Chemical Reactions and Equations' },
          ]}
        />

        {/* Chapter Banner + Atom Colour Legend */}
        <div className="bp-card-mint rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-lg bg-[#0F766E] px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                Class 10 Science · Chapter 1 (NCERT 2026–27)
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
                {SCIENCE_CH01.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{SCIENCE_CH01.summary}</p>
            </div>

            <div className="w-full max-w-sm space-y-3 rounded-2xl border border-[#D1FAE5] bg-white p-4">
              <ProgressBar
                value={doneTopics}
                max={SCIENCE_CH01.topics.length}
                label="Topics Understood"
              />
              <ProgressBar
                value={doneQuestions}
                max={ALL_SCIENCE_CH01_QUESTIONS.length}
                label="Questions Solved (Exercise + In-Text)"
              />
            </div>
          </div>

          {/* Consistent CPK Atom Colour Legend */}
          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#D1FAE5] bg-white p-3.5">
            <span className="mr-1 text-xs font-bold text-[#64748B] uppercase">3D Atom Colour Key:</span>
            {LEGEND_KEYS.map((key) => {
              const spec = ATOM_PALETTE[key];
              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D1FAE5] bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#134E4A]"
                >
                  <span
                    className="h-3 w-3 rounded-full border border-slate-400/50"
                    style={{ backgroundColor: spec.color }}
                  />
                  {spec.symbol} ({spec.name})
                </span>
              );
            })}
          </div>
        </div>

        {/* Featured Water Molecule 3D Demo */}
        <div className="bp-card-mint mt-8 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex rounded-md bg-[#0F766E] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white uppercase">
              Featured R3F Procedural 3D Demonstration
            </span>
            <h2 className="mt-1.5 font-display text-xl font-bold text-[#134E4A]">
              Water Molecule (H₂O) — Exact 104.45° Geometry, Lone Pairs & Polarity
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Interactive React Three Fiber + Three.js + GSAP showcase with covalent bond sleeves, shared electrons, and zero extra binary downloads.
            </p>
          </div>
          <Link
            to="/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo"
            className="bp-btn-primary inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold shadow-sm"
          >
            Launch H₂O 3D Demo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* All 9 NCERT Topics */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#134E4A]">
            1. All 9 NCERT Topics (Interactive 3D Labs)
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Module 1 (Topic 1.1 Chemical Equations) showcases conserved atom movement and virtual laboratory apparatus.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SCIENCE_CH01.topics.map((topic) => {
              const done = isTopicCompleted(`sci-${topic.slug}`);
              return (
                <Link
                  key={topic.slug}
                  to={`/classes/class-10/science/chemical-reactions-and-equations/topics/${topic.slug}`}
                  className="bp-card group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#10B981]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="bp-badge rounded-md px-2 py-0.5 font-mono text-xs font-bold">
                        Topic {topic.sectionCode}
                      </span>
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                      ) : (
                        <Atom className="h-4 w-4 text-[#0F766E]" />
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#134E4A]">{topic.title}</h3>
                    <p className="mt-1.5 text-sm text-[#64748B]">{topic.shortDesc}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#D1FAE5] pt-3">
                    <span className="text-[11px] font-medium text-[#0F766E]">{topic.visualLabel}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E]">
                      Open 3D <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* End-of-Chapter NCERT Exercises Q1–Q20 */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-[#134E4A]">
            2. NCERT Exercises (Q1–Q20 · {SCIENCE_CH01_EXERCISES.length} Items)
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {SCIENCE_CH01_EXERCISES.map((q) => {
              const done = isQuestionCompleted(`sci-${q.slug}`);
              return (
                <Link
                  key={q.code}
                  to={`/classes/class-10/science/chemical-reactions-and-equations/exercises/${q.slug}`}
                  className="bp-card group flex items-center justify-between gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#10B981]"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#0F766E] px-2 py-0.5 font-mono text-xs font-bold text-white">
                        {q.code}
                      </span>
                      <span className="text-xs font-semibold text-[#0F766E]">
                        {done ? 'Completed ✓' : `${q.steps.length} steps · 3D Ready`}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm font-medium text-[#134E4A]">{q.questionText}</p>
                  </div>
                  <PlayCircle className="h-6 w-6 shrink-0 text-[#10B981] transition group-hover:scale-110" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* In-Text Questions */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-[#134E4A]">
            3. NCERT In-Text Box Questions (Pages 6, 10, 13 · {SCIENCE_INTEXT_QUESTIONS.length} Items)
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {SCIENCE_INTEXT_QUESTIONS.map((q) => {
              const done = isQuestionCompleted(`sci-${q.slug}`);
              return (
                <Link
                  key={q.code}
                  to={`/classes/class-10/science/chemical-reactions-and-equations/exercises/${q.slug}`}
                  className="bp-card group flex items-center justify-between gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#10B981]"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#0F766E] px-2 py-0.5 font-mono text-xs font-bold text-white">
                        {q.code}
                      </span>
                      <span className="text-xs font-semibold text-[#0F766E]">
                        {done ? 'Completed ✓' : '3D Ready'}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm font-medium text-[#134E4A]">{q.questionText}</p>
                  </div>
                  <PlayCircle className="h-6 w-6 shrink-0 text-[#10B981] transition group-hover:scale-110" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
