import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  GitBranch,
  Layers,
  Pi,
  Search,
  Sparkles,
} from 'lucide-react';
import { CH01_TOPICS } from '../../chapters/ch01-real-numbers/topics';
import { CH01_EXERCISES } from '../../chapters/ch01-real-numbers/exercises';
import { CH01_EXEMPLAR_EXERCISES } from '../../chapters/ch01-real-numbers/exemplar';
import { useProgress } from '../../hooks/useProgress';

function TopicThumbIcon({ visualKey }) {
  switch (visualKey) {
    case 'number-universe':
      return <Layers className="h-5 w-5 text-[#0F766E]" />;
    case 'euclid-blocks':
      return <BarChart3 className="h-5 w-5 text-[#0F766E]" />;
    case 'prime-tree':
      return <GitBranch className="h-5 w-5 text-[#10B981]" />;
    case 'irrational-proof':
      return <Pi className="h-5 w-5 text-[#0F766E]" />;
    default:
      return <Sparkles className="h-5 w-5 text-[#10B981]" />;
  }
}

/**
 * Right-Side "All lessons" Searchable Card List for Class 10 Maths (White + Emerald Theme).
 */
export function ChapterNavSidebar({ activeExerciseSlug, activeQuestionCode, activeTopicSlug }) {
  const { isTopicCompleted, isQuestionCompleted } = useProgress();
  const isExemplarActive = CH01_EXEMPLAR_EXERCISES.some((e) => e.slug === activeExerciseSlug);
  const [tab, setTab] = useState(
    activeQuestionCode ? (isExemplarActive ? 'exemplar' : 'exercises') : 'topics'
  );
  const [query, setQuery] = useState('');

  const topicCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CH01_TOPICS.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.sectionCode.toLowerCase().includes(q)
    );
  }, [query]);

  const ncertItems = useMemo(() => {
    const flat = CH01_EXERCISES.flatMap((ex) =>
      ex.items.map((item) => ({ ...item, exSlug: ex.slug, exCode: ex.code }))
    );
    const q = query.trim().toLowerCase();
    return flat.filter(
      (i) =>
        !q ||
        i.label.toLowerCase().includes(q) ||
        i.exCode.toLowerCase().includes(q) ||
        i.questionText.toLowerCase().includes(q)
    );
  }, [query]);

  const exemplarItems = useMemo(() => {
    const flat = CH01_EXEMPLAR_EXERCISES.flatMap((ex) =>
      ex.items.map((item) => ({ ...item, exSlug: ex.slug, exCode: ex.code }))
    );
    const q = query.trim().toLowerCase();
    return flat.filter(
      (i) =>
        !q ||
        i.label.toLowerCase().includes(q) ||
        i.exCode.toLowerCase().includes(q) ||
        i.questionText.toLowerCase().includes(q)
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
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-b border-[#D1FAE5] pb-3">
        {[
          { id: 'topics', label: 'Topics (5)' },
          { id: 'exercises', label: 'NCERT (46)' },
          { id: 'exemplar', label: 'Exemplar (48)' },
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
          topicCards.map((t) => {
            const active = activeTopicSlug === t.slug;
            const done = isTopicCompleted(t.slug);
            return (
              <Link
                key={t.slug}
                to={`/classes/class-10/mathematics/real-numbers/topics/${t.slug}`}
                className={`group flex items-center justify-between gap-3 rounded-2xl border p-2.5 transition ${
                  active
                    ? 'border-[#10B981] bg-[#ECFDF5] shadow-xs'
                    : 'border-[#D1FAE5] bg-white hover:border-[#10B981] hover:bg-[#ECFDF5]/45'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]">
                    <TopicThumbIcon visualKey={t.visualKey} />
                  </div>
                  <div className="min-w-0">
                    <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#134E4A]">
                      {t.title}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#64748B]">
                      Topic {t.sectionCode} · 3D Lab
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {done ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#10B981]/15 text-[#0F766E]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ECFDF5] text-[#0F766E]">
                      <Award className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 text-[#0F766E] transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}

        {tab === 'exercises' &&
          ncertItems.map((q) => {
            const active = activeQuestionCode === q.code;
            const done = isQuestionCompleted(q.code);
            return (
              <Link
                key={q.code}
                to={`/classes/class-10/mathematics/real-numbers/exercises/${q.exSlug}/${q.code}`}
                className={`group flex items-center justify-between gap-3 rounded-2xl border p-2.5 transition ${
                  active
                    ? 'border-[#10B981] bg-[#ECFDF5] shadow-xs'
                    : 'border-[#D1FAE5] bg-white hover:border-[#10B981] hover:bg-[#ECFDF5]/45'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] font-mono text-[10px] font-extrabold text-[#0F766E]">
                    <span>Ex {q.exCode}</span>
                    <span>{q.label}</span>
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

        {tab === 'exemplar' &&
          exemplarItems.map((q) => {
            const active = activeQuestionCode === q.code;
            const done = isQuestionCompleted(q.code);
            return (
              <Link
                key={q.code}
                to={`/classes/class-10/mathematics/real-numbers/exercises/${q.exSlug}/${q.code}`}
                className={`group flex items-center justify-between gap-3 rounded-2xl border p-2.5 transition ${
                  active
                    ? 'border-[#10B981] bg-[#ECFDF5] shadow-xs'
                    : 'border-[#D1FAE5] bg-white hover:border-[#10B981] hover:bg-[#ECFDF5]/45'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] font-mono text-[10px] font-bold text-[#0F766E]">
                    <span className="max-w-[52px] truncate">{q.exCode}</span>
                    <span>{q.label}</span>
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
