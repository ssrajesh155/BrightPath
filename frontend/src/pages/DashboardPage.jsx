import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { CHAPTER_01 } from '../chapters/ch01-real-numbers/metadata';

const UPCOMING_CHAPTERS = [
  { num: 2, title: 'Polynomials' },
  { num: 3, title: 'Pair of Linear Equations in Two Variables' },
  { num: 4, title: 'Quadratic Equations' },
];

export function DashboardPage() {
  return (
    <div className="bp-page min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
            CBSE Class 10 · Student Dashboard
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
            Student Dashboard
          </h1>
          <p className="mt-2 text-[#64748B]">
            Start with Class 10 Real Numbers or Science Chapter 1 with interactive 3D models.
          </p>
        </div>

        {/* Active Chapter Card */}
        <div className="bp-card-mint rounded-3xl p-7 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D1FAE5] bg-white px-3 py-1 text-xs font-bold text-[#0F766E]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                Active Chapter · Interactive 3D Ready
              </div>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-[#134E4A] sm:text-3xl">
                Chapter {CHAPTER_01.chapterNumber}: {CHAPTER_01.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{CHAPTER_01.summary}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#134E4A]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-[#0F766E]" />
                  {CHAPTER_01.stats.topics} Topics
                </span>
                <span>{CHAPTER_01.stats.exercises} NCERT Exercises</span>
                <span>{CHAPTER_01.stats.solvableItems} Solvable Items</span>
              </div>
            </div>

            <Link
              to="/classes/class-10/mathematics/real-numbers"
              className="bp-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-xs"
            >
              Open Chapter Roadmap
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Upcoming Chapters */}
        <h3 className="mt-12 font-display text-lg font-bold text-[#134E4A]">Upcoming Chapters</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {UPCOMING_CHAPTERS.map((ch) => (
            <div key={ch.num} className="bp-card rounded-2xl p-5 opacity-85">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#64748B]">
                  Chapter {ch.num}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
                  <Clock className="h-3 w-3" /> Planned
                </span>
              </div>
              <p className="mt-2 font-display text-base font-bold text-[#134E4A]">{ch.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
