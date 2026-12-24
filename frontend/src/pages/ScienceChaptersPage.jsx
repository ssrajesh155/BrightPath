import { Link } from 'react-router-dom';
import { ArrowRight, Atom, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { CLASS_10_SCIENCE_CHAPTERS } from '../data/curriculumCatalog';

export function ScienceChaptersPage() {
  return (
    <div className="bp-page min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Science' },
          ]}
        />

        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
            Class 10 · Science · NCERT Syllabus
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
            Science Chapters
          </h1>
          <p className="mt-2 text-[#64748B]">
            Explore bright, interactive 3D molecular simulations, lab apparatus, and step-by-step NCERT solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLASS_10_SCIENCE_CHAPTERS.map((ch) => {
            const isLive = ch.status === 'live';

            if (isLive) {
              return (
                <Link
                  key={ch.slug}
                  to={`/classes/class-10/science/${ch.slug}`}
                  className="bp-card-mint group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-1 hover:border-[#10B981] md:col-span-2"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-lg bg-[#0F766E] px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                        Chapter {ch.number}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D1FAE5] bg-white px-3 py-1 text-xs font-bold text-[#0F766E]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                        3D Chemistry Lab Active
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
                        <Atom className="h-4 w-4 text-[#0F766E]" />
                        {ch.topicsCount} NCERT Topics
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4 text-[#10B981]" />
                        {ch.questionsCount} Solved Questions
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#0F766E] transition group-hover:translate-x-1">
                    Open Chapter 1 Chemistry Lab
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
                    <span className="font-mono text-xs font-semibold text-[#64748B]">
                      Chapter {ch.number}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B]">
                      <Clock className="h-3 w-3" /> Upcoming
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#134E4A]">
                    {ch.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{ch.summary}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
