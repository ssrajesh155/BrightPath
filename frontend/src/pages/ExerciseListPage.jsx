import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ProgressBar } from '../components/ui/ProgressBar';
import { MathFormula } from '../components/ui/MathFormula';
import { getExerciseBySlug } from '../chapters/ch01-real-numbers/exercises';
import { useProgress } from '../hooks/useProgress';

export function ExerciseListPage() {
  const { exerciseSlug } = useParams();
  const exercise = getExerciseBySlug(exerciseSlug);
  const { isQuestionCompleted } = useProgress();

  if (!exercise) {
    return (
      <div className="bp-page min-h-screen px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#134E4A]">Exercise not found</h1>
        <Link to="/classes/class-10/mathematics/real-numbers" className="mt-4 inline-block font-semibold text-[#0F766E]">
          ← Back to Real Numbers
        </Link>
      </div>
    );
  }

  const doneCount = exercise.items.filter((q) => isQuestionCompleted(q.code)).length;

  return (
    <div className="bp-page min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Mathematics', to: '/classes/class-10/mathematics' },
            { label: 'Real Numbers', to: '/classes/class-10/mathematics/real-numbers' },
            { label: `Exercise ${exercise.code}` },
          ]}
        />

        <div className="bp-card-mint rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex rounded-md bg-[#0F766E] px-2.5 py-0.5 font-mono text-xs font-bold text-white uppercase">
                NCERT {exercise.source ? exercise.code : `Exercise ${exercise.code}`}
              </span>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A]">
                {exercise.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#64748B]">{exercise.subtitle}</p>
            </div>
            <div className="w-full max-w-xs">
              <ProgressBar value={doneCount} max={exercise.items.length} label="Exercise Progress" />
            </div>
          </div>
        </div>

        {/* Question Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {exercise.items.map((item) => {
            const done = isQuestionCompleted(item.code);
            return (
              <Link
                key={item.code}
                to={`/classes/class-10/mathematics/real-numbers/exercises/${exercise.slug}/${item.code}`}
                className="bp-card group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#10B981]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#0F766E] px-2.5 py-0.5 font-mono text-xs font-extrabold text-white">
                      {item.label}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#10B981]">
                        <CheckCircle2 className="h-4 w-4" /> Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] group-hover:text-[#0F766E]">
                        <PlayCircle className="h-4 w-4" /> {item.steps.length} animated steps
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#134E4A]">
                    {item.questionText}
                  </p>

                  <div className="mt-3 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] px-3 py-2">
                    <MathFormula latex={item.questionLatex} className="text-sm" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2 text-xs font-bold text-[#0F766E]">
                  <span>Solve with 3D Animation</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
