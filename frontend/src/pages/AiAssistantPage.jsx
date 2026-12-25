import { Camera, Mic, Sparkles, Target } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { AiChatWorkspace } from '../components/ai/AiChatWorkspace';

export function AiAssistantPage() {
  return (
    <div className="bp-page min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'AI Learning Tutor' },
          ]}
        />

        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="bp-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
              BrightPath AI Learning Agent · Maths, Science & General
            </span>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-[#134E4A] sm:text-3xl">
              Personal Maths, Science & Study Tutor
            </h1>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-[#64748B]">
              Ask any Class 10 NCERT Maths or Science question, upload a photo of a handwritten problem, speak with your microphone, or ask general coding and study doubts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px] font-bold text-[#0F766E]">
            <span className="inline-flex items-center gap-1 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] px-2.5 py-1.5">
              <Camera className="h-3.5 w-3.5" />
              Photo Solver (JPG/PNG)
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] px-2.5 py-1.5">
              <Mic className="h-3.5 w-3.5" />
              Voice Input & Audio
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] px-2.5 py-1.5">
              <Target className="h-3.5 w-3.5" />
              Smart Weak-Topic Prep
            </span>
          </div>
        </div>

        <AiChatWorkspace initialMode="MATHS" />
      </div>
    </div>
  );
}
