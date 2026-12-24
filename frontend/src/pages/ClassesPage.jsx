import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, GraduationCap } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { CLASSES_CATALOG } from '../data/curriculumCatalog';

export function ClassesPage() {
  return (
    <div className="bp-page min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Classes' }]} />

        <div className="mb-10 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#0F766E] uppercase">
            <GraduationCap className="h-4 w-4 text-[#10B981]" />
            CBSE Curriculum
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
            Choose Your Class
          </h1>
          <p className="mt-2 text-[#64748B]">
            Select your class to view all subjects with interactive 3D lessons and complete NCERT solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CLASSES_CATALOG.map((cls) => {
            const isLive = cls.status === 'live';

            if (isLive) {
              return (
                <Link
                  key={cls.id}
                  to="/classes/class-10"
                  className="bp-card-mint group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1 hover:border-[#10B981]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D1FAE5] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                        <CheckCircle2 className="h-3 w-3 text-[#10B981]" />
                        {cls.highlight}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#64748B]">
                        {cls.subjectsCount} subjects
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-3xl font-extrabold text-[#134E4A]">
                      {cls.label}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{cls.tagline}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#0F766E] transition group-hover:translate-x-1">
                    Open {cls.label} Subjects
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            }

            return (
              <div
                key={cls.id}
                className="bp-card flex flex-col justify-between rounded-2xl p-6 opacity-85"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#64748B]">
                      <Clock className="h-3 w-3" />
                      Coming Soon
                    </span>
                    <span className="font-mono text-xs text-[#64748B]">{cls.subjectsCount} subjects</span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-[#134E4A]">
                    {cls.label}
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B]">{cls.tagline}</p>
                </div>
                <p className="mt-6 text-xs font-medium text-[#64748B]">
                  Planned in CBSE roadmap
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
