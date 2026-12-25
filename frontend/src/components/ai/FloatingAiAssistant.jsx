import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Maximize2, MessageCircleQuestion, Sparkles, X } from 'lucide-react';
import { AiChatWorkspace } from './AiChatWorkspace';
import { warmupAiBackend } from '../../services/aiService';

function deriveRouteContext(pathname) {
  if (!pathname) {
    return { mode: 'GENERAL', pageContext: '', chapterContext: '', topicSlug: '' };
  }
  const parts = pathname.split('/').filter(Boolean);

  if (pathname.includes('/mathematics/real-numbers')) {
    const topicIdx = parts.indexOf('topics');
    const exIdx = parts.indexOf('exercises');
    const topicSlug = topicIdx >= 0 ? parts[topicIdx + 1] || '' : '';
    const qCode = exIdx >= 0 ? parts[exIdx + 2] || parts[exIdx + 1] || '' : '';
    const label = topicSlug
      ? `Maths Ch 1 · ${topicSlug.replace(/-/g, ' ')}`
      : qCode
        ? `Maths Ch 1 · ${qCode}`
        : 'Class 10 Maths · Chapter 1: Real Numbers';
    return {
      mode: 'MATHS',
      pageContext: label,
      chapterContext: 'Class 10 Maths Chapter 1: Real Numbers',
      topicSlug,
    };
  }

  if (pathname.includes('/mathematics')) {
    return {
      mode: 'MATHS',
      pageContext: 'Class 10 Mathematics',
      chapterContext: 'Class 10 NCERT Mathematics',
      topicSlug: '',
    };
  }

  if (pathname.includes('/science/chemical-reactions-and-equations')) {
    const topicIdx = parts.indexOf('topics');
    const exIdx = parts.indexOf('exercises');
    const topicSlug = pathname.includes('water-molecule-demo')
      ? 'water-molecule-demo'
      : topicIdx >= 0
        ? parts[topicIdx + 1] || ''
        : '';
    const qSlug = exIdx >= 0 ? parts[exIdx + 1] || '' : '';
    const label = topicSlug
      ? `Science Ch 1 · ${topicSlug.replace(/-/g, ' ')}`
      : qSlug
        ? `Science Ch 1 · ${qSlug.replace(/-/g, ' ')}`
        : 'Class 10 Science · Chemical Reactions and Equations';
    return {
      mode: 'SCIENCE',
      pageContext: label,
      chapterContext: 'Class 10 Science Chapter 1: Chemical Reactions and Equations',
      topicSlug,
    };
  }

  if (pathname.includes('/science')) {
    return {
      mode: 'SCIENCE',
      pageContext: 'Class 10 Science',
      chapterContext: 'Class 10 NCERT Science',
      topicSlug: '',
    };
  }

  return { mode: 'GENERAL', pageContext: '', chapterContext: '', topicSlug: '' };
}

export function FloatingAiAssistant() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    warmupAiBackend();
  }, []);

  const routeContext = useMemo(() => deriveRouteContext(pathname), [pathname]);

  // Avoid overlapping the dedicated full-page AI Tutor studio
  if (pathname === '/ai-tutor') {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label="BrightPath AI Tutor Drawer"
          className="mb-3 flex h-[min(640px,82vh)] w-[min(430px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#D1FAE5] bg-white shadow-2xl"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-[#D1FAE5] bg-[#0F766E] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
                <Sparkles className="h-4 w-4 text-[#ECFDF5]" />
              </div>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">BrightPath AI Tutor</p>
                <p className="text-[11px] text-[#D1FAE5]">Maths · Science · Photo · Voice</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Link
                to="/ai-tutor"
                onClick={() => setOpen(false)}
                title="Open full-page AI Tutor"
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/25"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Full Page
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="rounded-lg p-1.5 text-white/90 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 p-2 bg-[#ECFDF5]/30">
            <AiChatWorkspace
              compact
              initialMode={routeContext.mode}
              pageContext={routeContext.pageContext}
              chapterContext={routeContext.chapterContext}
              topicSlug={routeContext.topicSlug}
              onCloseDrawer={() => setOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Floating Toggle Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Minimize BrightPath AI Tutor' : 'Open BrightPath AI Tutor'}
        className="group ml-auto flex items-center gap-2.5 rounded-full border border-[#10B981]/50 bg-[#0F766E] px-4 py-3 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#134E4A]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs">
          {open ? <X className="h-4 w-4" /> : <MessageCircleQuestion className="h-4 w-4" />}
        </span>
        <span>{open ? 'Close Tutor' : 'Ask AI Tutor'}</span>
      </button>
    </div>
  );
}
