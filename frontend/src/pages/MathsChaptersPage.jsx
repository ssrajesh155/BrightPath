import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Layers } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CLASS_10_MATHS_CHAPTERS } from '../data/curriculumCatalog';
import { useProgress } from '../hooks/useProgress';

export function MathsChaptersPage() {
  const { completedTopicsCount, completedQuestionsCount } = useProgress();

  return (
    <div className="bp-page min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Mathematics' },
          ]}
        />

        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
              Class 10 · Mathematics · NCERT Syllabus
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
              All 15 Chapters
            </h1>
            <p className="mt-2 text-[#64748B]">
              Click any available chapter for topic-wise 3D explanations and complete step-by-step NCERT exercise solutions.
            </p>
          </div>

          <Link
            to="/progress"
            className="bp-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-xs"
          >
            View Progress Tracker
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Chapter Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLASS_10_MATHS_CHAPTERS.map((ch) => {
            const isLive = ch.status === 'live';

            if (isLive) {
              return (
                <Link
                  key={ch.slug}
                  to="/classes/class-10/mathematics/real-numbers"
                  className="bp-card-mint group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition hover:-translate-y-1 hover:border-[#10B981] md:col-span-2 lg:col-span-2"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-lg bg-[#0F766E] px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                        Chapter {ch.number}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D1FAE5] bg-white px-3 py-1 text-xs font-bold text-[#0F766E]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                        Full 3D Chapter Live
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-extrabold text-[#134E4A] sm:text-3xl">
                      {ch.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#64748B]">
                      {ch.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-[#134E4A]">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="h-4 w-4 text-[#0F766E]" />
                        {ch.topicsCount} 3D Topics
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4 text-[#10B981]" />
                        {ch.exercisesCount} Exercises ({ch.questionsCount} items)
                      </span>
                    </div>

                    <div className="mt-5 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
                      <ProgressBar value={completedTopicsCount} max={5} label="Topics Done" />
                      <ProgressBar
                        value={completedQuestionsCount}
                        max={94}
                        label="Questions Done (Textbook + Exemplar)"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#0F766E] transition group-hover:translate-x-1">
                    Start Learning Chapter 1
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            }

            return (
              <div
                key={ch.slug}
                className="bp-card flex flex-col justify-between rounded-2xl p-5 opacity-85"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#64748B]">
                      Chapter {ch.number}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#64748B]">
                      <Clock className="h-3 w-3" /> Upcoming
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#134E4A]">{ch.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{ch.summary}</p>
                </div>
                <p className="mt-4 text-[11px] font-medium text-[#64748B]">Planned in syllabus order</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
