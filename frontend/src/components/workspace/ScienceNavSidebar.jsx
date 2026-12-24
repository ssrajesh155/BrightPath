import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Atom,
  CheckCircle2,
  ChevronRight,
  Crown,
  Flame,
  FlaskConical,
  Scale,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import { SCIENCE_CH01 } from '../../chapters/sci-ch01-reactions/metadata';
import {
  SCIENCE_CH01_EXERCISES,
  SCIENCE_INTEXT_QUESTIONS,
} from '../../chapters/sci-ch01-reactions/data/exercises';
import { useProgress } from '../../hooks/useProgress';

function TopicThumbnail({ visualType }) {
  switch (visualType) {
    case 'water-demo':
      return <Atom className="h-5 w-5 text-[#0F766E]" />;
    case 'mg-combustion':
      return <Flame className="h-5 w-5 text-amber-500" />;
    case 'balancing-h2o':
      return <Scale className="h-5 w-5 text-[#0F766E]" />;
    case 'decomposition-lab':
      return <Zap className="h-5 w-5 text-[#10B981]" />;
    case 'combination-beaker':
    case 'displacement-lab':
    case 'double-displacement':
    case 'copper-redox':
      return <FlaskConical className="h-5 w-5 text-[#0F766E]" />;
    default:
      return <Sparkles className="h-5 w-5 text-[#10B981]" />;
  }
}

/**
 * Right-Side "All lessons" Searchable Card List for Science (White + Emerald Theme).
 */
export function ScienceNavSidebar({ activeTopicSlug, activeQuestionSlug }) {
  const { isTopicCompleted, isQuestionCompleted } = useProgress();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState(activeQuestionSlug ? 'exercises' : 'topics');

  const lessonsList = useMemo(() => {
    const items = [
      {
        slug: 'water-molecule-demo',
        to: '/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo',
        title: 'Water Molecule (H₂O) · 104.45° Model',
        sub: '3D Interactive Showcase',
        visualType: 'water-demo',
        featured: true,
        done: false,
      },
      ...SCIENCE_CH01.topics.map((t) => ({
        slug: t.slug,
        to: `/classes/class-10/science/chemical-reactions-and-equations/topics/${t.slug}`,
        title: t.title,
        sub: `Topic ${t.sectionCode}`,
        visualType: t.visualType,
        featured: t.sectionCode === '1.1',
        done: isTopicCompleted(`sci-${t.slug}`),
      })),
    ];
    if (!query.trim()) return items;
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) => i.title.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q)
    );
  }, [query, isTopicCompleted]);

  const exercisesList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCIENCE_CH01_EXERCISES.filter(
      (item) =>
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.questionText.toLowerCase().includes(q)
    );
  }, [query]);

  const intextList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCIENCE_INTEXT_QUESTIONS.filter(
      (item) =>
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.questionText.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <aside className="bp-card rounded-3xl p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-bold text-[#134E4A]">All lessons</h2>
        <div className="relative w-44 sm:w-48">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-full border border-[#D1FAE5] bg-[#ECFDF5]/60 py-1.5 pr-8 pl-3.5 text-xs text-[#134E4A] placeholder:text-[#64748B] focus:border-[#10B981] focus:bg-white focus:outline-none"
          />
          <Search className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]" />
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-3 flex items-center gap-1.5 border-b border-[#D1FAE5] pb-3">
        {[
          { id: 'topics', label: `Topics (${SCIENCE_CH01.topics.length + 1})` },
          { id: 'exercises', label: `Exercises (${SCIENCE_CH01_EXERCISES.length})` },
          { id: 'intext', label: `In-Text (${SCIENCE_INTEXT_QUESTIONS.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              tab === item.id
                ? 'bg-[#0F766E] text-white'
                : 'bg-[#ECFDF5] text-[#64748B] hover:text-[#134E4A]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Scrollable Lesson Cards */}
      <div className="mt-3 max-h-[640px] space-y-2.5 overflow-y-auto pr-1">
        {tab === 'topics' &&
          lessonsList.map((lesson) => {
            const active = activeTopicSlug === lesson.slug;
            return (
              <Link
                key={lesson.slug}
                to={lesson.to}
                className={`group flex items-center justify-between gap-3 rounded-2xl border p-2.5 transition ${
                  active
                    ? 'border-[#10B981] bg-[#ECFDF5] shadow-xs'
                    : 'border-[#D1FAE5] bg-white hover:border-[#10B981] hover:bg-[#ECFDF5]/45'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]">
                    <TopicThumbnail visualType={lesson.visualType} />
                  </div>
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#134E4A]">
                      {lesson.title}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#64748B]">{lesson.sub}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {lesson.done ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#10B981]/15 text-[#0F766E]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  ) : lesson.featured ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ECFDF5] text-[#0F766E]">
                      <Crown className="h-3.5 w-3.5" />
                    </span>
                  ) : null}
                  <ChevronRight className="h-4 w-4 text-[#0F766E] transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}

        {tab === 'exercises' &&
          exercisesList.map((q) => {
            const active = activeQuestionSlug === q.slug;
            const done = isQuestionCompleted(`sci-${q.slug}`);
            return (
              <Link
                key={q.code}
                to={`/classes/class-10/science/chemical-reactions-and-equations/exercises/${q.slug}`}
                className={`group flex items-center justify-between gap-3 rounded-2xl border p-2.5 transition ${
                  active
                    ? 'border-[#10B981] bg-[#ECFDF5] shadow-xs'
                    : 'border-[#D1FAE5] bg-white hover:border-[#10B981] hover:bg-[#ECFDF5]/45'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] font-mono text-xs font-extrabold text-[#0F766E]">
                    {q.code}
                  </div>
                  <p className="line-clamp-2 text-xs font-medium leading-snug text-[#134E4A]">
                    {q.questionText}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {done && <CheckCircle2 className="h-4 w-4 text-[#10B981]" />}
                  <ChevronRight className="h-4 w-4 text-[#0F766E]" />
                </div>
              </Link>
            );
          })}

        {tab === 'intext' &&
          intextList.map((q) => {
            const active = activeQuestionSlug === q.slug;
            const done = isQuestionCompleted(`sci-${q.slug}`);
            return (
              <Link
                key={q.code}
                to={`/classes/class-10/science/chemical-reactions-and-equations/exercises/${q.slug}`}
                className={`group flex items-center justify-between gap-3 rounded-2xl border p-2.5 transition ${
                  active
                    ? 'border-[#10B981] bg-[#ECFDF5] shadow-xs'
                    : 'border-[#D1FAE5] bg-white hover:border-[#10B981] hover:bg-[#ECFDF5]/45'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] font-mono text-[11px] font-bold text-[#0F766E]">
                    {q.code.replace('InText ', '')}
                  </div>
                  <p className="line-clamp-2 text-xs font-medium leading-snug text-[#134E4A]">
                    {q.questionText}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {done && <CheckCircle2 className="h-4 w-4 text-[#10B981]" />}
                  <ChevronRight className="h-4 w-4 text-[#0F766E]" />
                </div>
              </Link>
            );
          })}
      </div>
    </aside>
  );
}
