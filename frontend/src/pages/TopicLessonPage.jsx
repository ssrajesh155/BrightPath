import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { MathFormula } from '../components/ui/MathFormula';
import { StepTimelineController } from '../components/player/StepTimelineController';
import { CH01_TOPICS, getTopicBySlug } from '../chapters/ch01-real-numbers/topics';
import { VisualStage } from '../chapters/ch01-real-numbers/scenes/VisualStage';
import { ChapterNavSidebar } from '../components/workspace/ChapterNavSidebar';
import { useStepTimeline } from '../hooks/useStepTimeline';
import { useProgress } from '../hooks/useProgress';
import { euclidSteps, isTerminatingDecimal, primeFactorize } from '../utils/mathVerify';

const TREE_SAMPLES = [
  {
    label: '84',
    number: 84,
    primes: [2, 2, 3, 7],
    splits: [
      { parent: 84, left: 2, right: 42 },
      { parent: 42, left: 2, right: 21 },
      { parent: 21, left: 3, right: 7 },
    ],
  },
  {
    label: '60',
    number: 60,
    primes: [2, 2, 3, 5],
    splits: [
      { parent: 60, left: 2, right: 30 },
      { parent: 30, left: 2, right: 15 },
      { parent: 15, left: 3, right: 5 },
    ],
  },
  {
    label: '140',
    number: 140,
    primes: [2, 2, 5, 7],
    splits: [
      { parent: 140, left: 2, right: 70 },
      { parent: 70, left: 2, right: 35 },
      { parent: 35, left: 5, right: 7 },
    ],
  },
  {
    label: '36',
    number: 36,
    primes: [2, 2, 3, 3],
    splits: [
      { parent: 36, left: 2, right: 18 },
      { parent: 18, left: 2, right: 9 },
      { parent: 9, left: 3, right: 3 },
    ],
  },
];

const HCF_SAMPLES = [
  { label: '225 & 135', a: 225, b: 135 },
  { label: '867 & 255', a: 867, b: 255 },
  { label: '420 & 130', a: 420, b: 130 },
];

const ROOT_SAMPLES = [
  { label: 'âˆš2', prime: 2 },
  { label: 'âˆš3', prime: 3 },
  { label: 'âˆš5', prime: 5 },
];

const DECIMAL_SAMPLES = [
  { label: '1/2', num: 1, den: 2, decText: '0.5', val: 0.5 },
  { label: '1/3', num: 1, den: 3, decText: '0.333â€¦', val: 0.333 },
  { label: '1/4', num: 1, den: 4, decText: '0.25', val: 0.25 },
  { label: '3/8', num: 3, den: 8, decText: '0.375', val: 0.375 },
  { label: '7/12', num: 7, den: 12, decText: '0.583â€¦', val: 0.583 },
  { label: '7/20', num: 7, den: 20, decText: '0.35', val: 0.35 },
];

export function TopicLessonPage() {
  const { topicSlug } = useParams();
  const topic = getTopicBySlug(topicSlug);
  const { isTopicCompleted, markTopicCompleted } = useProgress();

  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [selectedPart, setSelectedPart] = useState(null);

  // Interactive states across the 5 Real Numbers 3D Models
  const [euclidMode, setEuclidMode] = useState('lemma'); // 'lemma' | 'hcf'
  const [euclidA, setEuclidA] = useState(29);
  const [euclidB, setEuclidB] = useState(7);
  const [hcfIdx, setHcfIdx] = useState(0);
  const [treeIdx, setTreeIdx] = useState(0); // defaults to 84 = 2^2 x 3 x 7
  const [rootIdx, setRootIdx] = useState(0);
  const [rootViewMode, setRootViewMode] = useState('geometry'); // 'geometry' | 'proof'
  const [decIdx, setDecIdx] = useState(0);

  const activeHcfSample = HCF_SAMPLES[hcfIdx];
  const hcfData = euclidSteps(activeHcfSample.a, activeHcfSample.b);
  const activeTree = TREE_SAMPLES[treeIdx];

  // Determine step count for topics with animated timelines
  const stepCount =
    topic?.visualKey === 'euclid-blocks' && euclidMode === 'hcf'
      ? hcfData.steps.length + 1
      : topic?.visualKey === 'prime-tree'
      ? activeTree.splits.length + 1
      : topic?.visualKey === 'irrational-proof' && rootViewMode === 'proof'
      ? 4
      : 1;

  const timeline = useStepTimeline(stepCount, { baseDurationMs: 2500 });

  if (!topic) {
    return (
      <div className="bp-page min-h-screen px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#134E4A]">Topic not found</h1>
        <Link to="/classes/class-10/mathematics/real-numbers" className="mt-4 inline-block font-semibold text-[#0F766E]">
          â† Back to Real Numbers
        </Link>
      </div>
    );
  }

  const idx = CH01_TOPICS.findIndex((t) => t.slug === topic.slug);
  const prevTopic = idx > 0 ? CH01_TOPICS[idx - 1] : null;
  const nextTopic = idx < CH01_TOPICS.length - 1 ? CH01_TOPICS[idx + 1] : null;
  const completed = isTopicCompleted(topic.slug);

  // Build visualConfig & caption for active 3D model
  let visualConfig = {};
  let currentStep = timeline.currentStep;
  let actionCaption = `Interactive 3D: ${topic.title} â€” drag to rotate & click components`;

  if (topic.visualKey === 'euclid-blocks') {
    if (euclidMode === 'lemma') {
      const q = Math.floor(euclidA / euclidB);
      const r = euclidA % euclidB;
      visualConfig = {
        isTopicDemo: true,
        rounds: [{ dividend: euclidA, divisor: euclidB, quotient: q, remainder: r }],
      };
      currentStep = 0;
      actionCaption = `Euclid's Division Lemma: ${euclidA} = ${euclidB} Ã— ${q} + ${r} (where 0 â‰¤ ${r} < ${euclidB})`;
    } else {
      visualConfig = {
        isTopicDemo: false,
        rounds: hcfData.steps,
        hcf: hcfData.hcf,
      };
      actionCaption =
        timeline.currentStep === 0
          ? `Starting Euclid's Algorithm for HCF(${activeHcfSample.a}, ${activeHcfSample.b})`
          : `Step ${Math.min(timeline.currentStep, hcfData.steps.length)}: Reducing remainder down to HCF = ${hcfData.hcf}`;
    }
  } else if (topic.visualKey === 'prime-tree') {
    visualConfig = {
      number: activeTree.number,
      splits: activeTree.splits,
      primes: activeTree.primes,
    };
    actionCaption =
      timeline.currentStep >= activeTree.splits.length
        ? `Factorisation complete for ${activeTree.number}! Select any node to inspect.`
        : `Step ${timeline.currentStep + 1}: Splitting into smaller prime & composite factors.`;
  } else if (topic.visualKey === 'irrational-proof') {
    const rt = ROOT_SAMPLES[rootIdx];
    visualConfig = {
      mode: 'root',
      prime: rt.prime,
      lhs: rt.label,
      rhs: 'a / b',
      isTopicDemo: rootViewMode === 'geometry',
    };
    actionCaption =
      rootViewMode === 'geometry'
        ? `Geometric construction: Right-triangle diagonal equals ${rt.label} on the number line.`
        : `Contradiction Proof Step ${timeline.currentStep + 1}: Testing whether ${rt.label} can equal a/b.`;
  } else if (topic.visualKey === 'decimal-conveyor') {
    const d = DECIMAL_SAMPLES[decIdx];
    const term = isTerminatingDecimal(d.num, d.den);
    visualConfig = {
      mode: 'explorer',
      label: d.label,
      decText: d.decText,
      decimalValue: d.val,
      denFactors: primeFactorize(d.den),
      terminating: term,
    };
    actionCaption = `${d.label} = ${d.decText} â€” ${term ? 'Terminating decimal (denominator uses only 2 & 5)' : 'Repeating decimal (other prime factor present)'}`;
  }

  return (
    <div className="bp-page min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <Breadcrumbs
          theme="light"
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Mathematics', to: '/classes/class-10/mathematics' },
            { label: 'Real Numbers', to: '/classes/class-10/mathematics/real-numbers' },
            { label: `Topic ${topic.sectionCode}` },
          ]}
        />

        {/* 2-Column Bright Studio Layout matching Science */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* LEFT STAGE */}
          <div className="space-y-4 lg:col-span-8">
            <VisualStage
              visualType={topic.visualKey}
              visualConfig={visualConfig}
              currentStep={currentStep}
              actionCaption={actionCaption}
              captionsEnabled={captionsEnabled}
              onToggleCaptions={() => setCaptionsEnabled((v) => !v)}
              className="h-[420px] w-full sm:h-[500px]"
              onInteractiveSelect={setSelectedPart}
            />

            {stepCount > 1 && (
              <StepTimelineController
                timeline={timeline}
                theme="light"
                variant="media"
                captionsEnabled={captionsEnabled}
                onToggleCaptions={() => setCaptionsEnabled((v) => !v)}
              />
            )}

            {/* Title & Mark Understood Row */}
            <div className="border-t border-[#D1FAE5] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-2xl font-extrabold text-[#134E4A]">
                    {topic.title}
                  </h1>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <Calculator className="h-3.5 w-3.5 text-[#0F766E]" /> Topic {topic.sectionCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#10B981]" /> Class 10 Maths
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => markTopicCompleted(topic.slug, !completed)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    completed
                      ? 'border border-[#10B981] bg-[#ECFDF5] text-[#0F766E]'
                      : 'bg-[#0F766E] text-white hover:bg-[#134E4A]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {completed ? 'Understood âœ“' : 'Mark Topic Understood'}
                </button>
              </div>
              <p className="mt-1.5 text-sm text-[#64748B]">{topic.whatIsIt}</p>
            </div>

            {/* Click Inspection Box */}
            {selectedPart && (
              <div className="bp-card flex items-center justify-between gap-3 rounded-2xl border-[#D1FAE5] bg-[#ECFDF5] p-4">
                <div>
                  <p className="text-xs font-bold" style={{ color: selectedPart.color || '#0284C7' }}>
                    {selectedPart.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#134E4A]">{selectedPart.example}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPart(null)}
                  className="rounded-lg border border-[#D1FAE5] bg-white px-2.5 py-1 text-xs font-semibold text-[#64748B]"
                >
                  Close
                </button>
              </div>
            )}

            {/* Topic-Specific Interactive Explorer Controls */}
            {topic.visualKey === 'euclid-blocks' && (
              <div className="bp-card space-y-4 rounded-2xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setEuclidMode('lemma')}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                        euclidMode === 'lemma' ? 'bg-[#0F766E] text-white' : 'bg-[#ECFDF5] text-[#134E4A]'
                      }`}
                    >
                      1. Euclid&apos;s Division Lemma (a = bq + r)
                    </button>
                    <button
                      type="button"
                      onClick={() => setEuclidMode('hcf')}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-bold ${
                        euclidMode === 'hcf' ? 'bg-[#0F766E] text-white' : 'bg-[#ECFDF5] text-[#134E4A]'
                      }`}
                    >
                      2. Euclid&apos;s Algorithm &amp; HCF Staircase
                    </button>
                  </div>
                </div>

                {euclidMode === 'lemma' ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="flex justify-between text-xs font-semibold text-[#134E4A]">
                        Dividend (a) <strong className="font-mono text-indigo-700">{euclidA}</strong>
                      </span>
                      <input
                        type="range"
                        min={8}
                        max={42}
                        value={euclidA}
                        onChange={(e) => setEuclidA(Number(e.target.value))}
                        className="mt-2 w-full accent-[#0F766E]"
                      />
                    </label>
                    <label className="block">
                      <span className="flex justify-between text-xs font-semibold text-[#134E4A]">
                        Divisor (b) <strong className="font-mono text-[#0F766E]">{euclidB}</strong>
                      </span>
                      <input
                        type="range"
                        min={2}
                        max={9}
                        value={euclidB}
                        onChange={(e) => setEuclidB(Number(e.target.value))}
                        className="mt-2 w-full accent-teal-600"
                      />
                    </label>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-[#64748B]">Select HCF pair:</span>
                    {HCF_SAMPLES.map((s, i) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setHcfIdx(i)}
                        className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold ${
                          hcfIdx === i
                            ? 'bg-[#0F766E] text-white'
                            : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A] hover:border-[#10B981]'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {topic.visualKey === 'prime-tree' && (
              <div className="bp-card flex flex-wrap items-center gap-2 rounded-2xl p-4">
                <span className="mr-1 text-xs font-semibold text-[#134E4A]">Choose composite number:</span>
                {TREE_SAMPLES.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setTreeIdx(i)}
                    className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                      treeIdx === i
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A] hover:border-[#10B981]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            {topic.visualKey === 'irrational-proof' && (
              <div className="bp-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#134E4A]">Irrational Root:</span>
                  {ROOT_SAMPLES.map((r, i) => (
                    <button
                      key={r.label}
                      type="button"
                      onClick={() => setRootIdx(i)}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold ${
                        rootIdx === i
                          ? 'bg-rose-600 text-white'
                          : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setRootViewMode('geometry')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      rootViewMode === 'geometry' ? 'bg-[#0F766E] text-white' : 'bg-[#ECFDF5] text-[#134E4A]'
                    }`}
                  >
                    Geometric Diagonal
                  </button>
                  <button
                    type="button"
                    onClick={() => setRootViewMode('proof')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                      rootViewMode === 'proof' ? 'bg-[#0F766E] text-white' : 'bg-[#ECFDF5] text-[#134E4A]'
                    }`}
                  >
                    Contradiction Scale
                  </button>
                </div>
              </div>
            )}

            {topic.visualKey === 'decimal-conveyor' && (
              <div className="bp-card flex flex-wrap items-center gap-2 rounded-2xl p-4">
                <span className="mr-1 text-xs font-semibold text-[#134E4A]">Explore fraction on Number Line:</span>
                {DECIMAL_SAMPLES.map((d, i) => (
                  <button
                    key={d.label}
                    type="button"
                    onClick={() => setDecIdx(i)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition ${
                      decIdx === i
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A] hover:border-[#10B981]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            )}

            {/* Key Formula Card */}
            <div className="bp-card rounded-2xl p-4">
              <p className="mb-1.5 text-xs font-bold text-[#64748B] uppercase">Key Concept & Formula</p>
              <div className="rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/55 p-3">
                <MathFormula latex={topic.keyFormula} display className="text-base" />
              </div>
            </div>

            {/* 6-Part Simple English Explanations */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="bp-card rounded-2xl p-4">
                <h2 className="font-display text-xs font-bold text-[#0F766E] uppercase">Why do we use it?</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#134E4A]">{topic.whyWeUseIt}</p>
              </div>
              <div className="bp-card rounded-2xl p-4">
                <h2 className="font-display text-xs font-bold text-[#134E4A] uppercase">How does it work?</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#134E4A]">{topic.howItWorks}</p>
              </div>
              <div className="bp-card rounded-2xl border-amber-200 bg-amber-50/60 p-4">
                <h2 className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-amber-800 uppercase">
                  <Lightbulb className="h-4 w-4" /> Simple Daily-Life Example
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#134E4A]">{topic.dailyExample}</p>
              </div>
              <div className="bp-card rounded-2xl border-[#D1FAE5] p-4">
                <h2 className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#0F766E] uppercase">
                  <Sparkles className="h-4 w-4" /> Points to Remember
                </h2>
                <ul className="mt-2 space-y-1.5">
                  {topic.pointsToRemember.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs leading-relaxed text-[#134E4A]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Prev / Next Topic Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D1FAE5] pt-4">
              {prevTopic ? (
                <Link
                  to={`/classes/class-10/mathematics/real-numbers/topics/${prevTopic.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D1FAE5] bg-white px-4 py-2 text-xs font-semibold text-[#134E4A] hover:border-[#10B981]"
                >
                  <ArrowLeft className="h-4 w-4" /> Topic {prevTopic.sectionCode}
                </Link>
              ) : (
                <Link
                  to="/classes/class-10/mathematics/real-numbers"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#64748B] hover:text-[#0F766E]"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to Chapter
                </Link>
              )}

              {nextTopic ? (
                <Link
                  to={`/classes/class-10/mathematics/real-numbers/topics/${nextTopic.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2 text-xs font-bold text-white hover:bg-[#134E4A]"
                >
                  Next: Topic {nextTopic.sectionCode} <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <Link
                  to="/classes/class-10/mathematics/real-numbers/exercises/exercise-1-1"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2 text-xs font-bold text-white hover:bg-[#134E4A]"
                >
                  Start NCERT Exercises <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT SIDEBAR: Searchable "All lessons" Card Rail */}
          <div className="lg:col-span-4">
            <ChapterNavSidebar activeTopicSlug={topic.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}
