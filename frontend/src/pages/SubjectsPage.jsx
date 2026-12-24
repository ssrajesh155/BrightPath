import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Clock, FlaskConical, Globe, Languages } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { CLASS_10_SUBJECTS } from '../data/curriculumCatalog';

const SUBJECT_ICONS = {
  mathematics: Calculator,
  science: FlaskConical,
  'social-science': Globe,
  english: BookOpen,
  hindi: Languages,
};

export function SubjectsPage() {
  return (
    <div className="bp-page min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10' },
          ]}
        />

        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">CBSE Class 10</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
            All Subjects
          </h1>
          <p className="mt-2 text-[#64748B]">
            Pick a subject to explore chapter-wise 3D explanations, animated models, and NCERT exercise solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CLASS_10_SUBJECTS.map((subj) => {
            const Icon = SUBJECT_ICONS[subj.slug] || BookOpen;
            const isLive = subj.status === 'live';

            if (isLive) {
              return (
                <Link
                  key={subj.slug}
                  to={`/classes/class-10/${subj.slug}`}
                  className="bp-card-mint group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1 hover:border-[#10B981]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-sm">
                        <Icon className="h-6 w-6 stroke-[2.2]" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D1FAE5] bg-white px-2.5 py-1 text-[11px] font-bold text-[#0F766E]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                        {subj.chaptersLive}/{subj.chaptersTotal} Live
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-extrabold text-[#134E4A]">{subj.name}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{subj.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {subj.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-lg border border-[#D1FAE5] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F766E]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#0F766E] transition group-hover:translate-x-1">
                    Open {subj.name} Chapters
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            }

            return (
              <div
                key={subj.slug}
                className="bp-card flex flex-col justify-between rounded-3xl p-7 opacity-85"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#0F766E]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-medium text-[#64748B]">
                      <Clock className="h-3 w-3" />
                      Upcoming
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-[#134E4A]">{subj.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{subj.description}</p>
                </div>
                <p className="mt-6 text-xs text-[#64748B]">{subj.chaptersTotal} chapters planned</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
