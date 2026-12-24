import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  CheckCircle2,
  GraduationCap,
  Info,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { MathFormula } from '../components/ui/MathFormula';
import { StepTimelineController } from '../components/player/StepTimelineController';
import { ScienceNavSidebar } from '../components/workspace/ScienceNavSidebar';
import { ScienceVisualStage } from '../chapters/sci-ch01-reactions/scenes/ScienceVisualStage';
import { SCIENCE_CH01 } from '../chapters/sci-ch01-reactions/metadata';
import { SCIENCE_CH01_TOPICS_DATA } from '../chapters/sci-ch01-reactions/data/topicLessons';
import { useStepTimeline } from '../hooks/useStepTimeline';
import { useProgress } from '../hooks/useProgress';

const MODULE1_STEPS = [
  {
    badge: 'Observation 1',
    title: 'Clean the Magnesium Ribbon',
    what: 'We rub a 3â€“4 cm magnesium ribbon with sandpaper.',
    why: 'This removes the dull oxide layer so pure magnesium metal is ready to react.',
    caption: 'Step 1: Cleaned shiny Magnesium ribbon held safely with tongs',
  },
  {
    badge: 'Step 2',
    title: 'Heat Over the Bunsen Burner',
    what: 'The ribbon meets oxygen gas (Oâ‚‚) in the air above the burner flame.',
    why: 'Heat provides the energy needed to break the O=O bond in oxygen molecules.',
    caption: 'Step 2: 2 Mg atoms + 1 Oâ‚‚ molecule receive heat energy',
  },
  {
    badge: 'Observation 2',
    title: 'Dazzling White Flame & Bond Rearrangement',
    what: 'Magnesium burns brightly as Oâ‚‚ splits and each O atom joins a Mg atom.',
    why: 'No atoms are created or destroyed â€” they simply rearrange into new bonds!',
    caption: 'Step 3: O=O bond breaks and forms new Mgâ€“O bonds',
  },
  {
    badge: 'Final Result',
    title: 'White Powder of Magnesium Oxide (2MgO)',
    what: 'White powdery ash (MgO) collects in the watch-glass below.',
    why: 'A completely new substance is formed: 2Mg(s) + Oâ‚‚(g) â†’ 2MgO(s).',
    caption: 'Final Result: 2 MgO molecules formed â€” 2 Mg & 2 O conserved!',
  },
];

export function ScienceTopicPage() {
  const { topicSlug } = useParams();
  const topic = SCIENCE_CH01_TOPICS_DATA[topicSlug];
  const { isTopicCompleted, markTopicCompleted } = useProgress();

  const isModule1 = topic?.visualType === 'mg-combustion';
  const timeline = useStepTimeline(isModule1 ? MODULE1_STEPS.length : 1, { baseDurationMs: 2800 });
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [inspectedPart, setInspectedPart] = useState(null);

  const [coeffH2, setCoeffH2] = useState(1);
  const [coeffO2, setCoeffO2] = useState(1);
  const [coeffH2O, setCoeffH2O] = useState(1);
  const [comboMode, setComboMode] = useState('exothermic');
  const [decompMode, setDecompMode] = useState('thermal');
  const [displaced, setDisplaced] = useState(true);
  const [precipMixed, setPrecipMixed] = useState(true);
  const [redoxStage, setRedoxStage] = useState('oxidised');
  const [ironPainted, setIronPainted] = useState(false);
  const [n2Flushed, setN2Flushed] = useState(true);

  if (!topic) {
    return (
      <div className="bp-page min-h-screen px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#134E4A]">Topic not found</h1>
        <Link
          to="/classes/class-10/science/chemical-reactions-and-equations"
          className="mt-4 inline-block font-semibold text-[#0F766E]"
        >
          â† Back to Science Chapter 1
        </Link>
      </div>
    );
  }

  const idx = SCIENCE_CH01.topics.findIndex((t) => t.slug === topic.slug);
  const prevTopic = idx > 0 ? SCIENCE_CH01.topics[idx - 1] : null;
  const nextTopic = idx < SCIENCE_CH01.topics.length - 1 ? SCIENCE_CH01.topics[idx + 1] : null;
  const completed = isTopicCompleted(`sci-${topic.slug}`);

  const leftH = coeffH2 * 2;
  const leftO = coeffO2 * 2;
  const rightH = coeffH2O * 2;
  const rightO = coeffH2O * 1;
  const hBalanced = leftH === rightH;
  const oBalanced = leftO === rightO;

  let visualProps = {};
  let caption = '';

  if (isModule1) {
    visualProps = { currentStep: timeline.currentStep };
    caption = MODULE1_STEPS[timeline.currentStep].caption;
  } else {
    switch (topic.visualType) {
      case 'balancing-h2o':
        visualProps = { coeffH2, coeffO2, coeffH2O };
        caption =
          hBalanced && oBalanced
            ? 'Balanced! Every H and O atom matches on both sides.'
            : 'Adjust coefficients in front of molecules (never subscripts!) to balance.';
        break;
      case 'combination-beaker':
        visualProps = { mode: comboMode, reacted: true };
        caption =
          comboMode === 'exothermic'
            ? 'Exothermic Combination: CaO + Hâ‚‚O â†’ Ca(OH)â‚‚ releases heat (82Â°C)'
            : 'Endothermic contrast: absorbs heat and drops temperature (5Â°C)';
        break;
      case 'decomposition-lab':
        visualProps = { subMode: decompMode, step: 1 };
        caption =
          decompMode === 'thermal'
            ? 'Thermal Decomposition: Heat breaks green FeSOâ‚„ into Feâ‚‚Oâ‚ƒ + SOâ‚‚ + SOâ‚ƒ'
            : decompMode === 'electrolytic'
            ? 'Electrolysis: 6V current splits water into 2 volumes Hâ‚‚ + 1 volume Oâ‚‚'
            : 'Photolytic: Sunlight splits white AgCl into grey Silver + Clâ‚‚ gas';
        break;
      case 'displacement-lab':
        visualProps = { reacted: displaced };
        caption = displaced
          ? 'Iron displaces Copper: blue CuSOâ‚„ fades to green FeSOâ‚„ + brown nail'
          : 'Before dipping: clean silver-grey iron nail in blue CuSOâ‚„';
        break;
      case 'double-displacement':
        visualProps = { mixed: precipMixed };
        caption = precipMixed
          ? 'Ions exchange: insoluble white BaSOâ‚„ precipitate settles down!'
          : 'Two clear solutions ready to mix';
        break;
      case 'copper-redox':
        visualProps = { stage: redoxStage };
        caption =
          redoxStage === 'oxidised'
            ? 'Oxidation: shiny brown Cu gains oxygen â†’ black CuO coating'
            : 'Reduction: Hâ‚‚ removes oxygen from CuO â†’ brown Cu + Hâ‚‚O';
        break;
      case 'corrosion-rust':
        visualProps = { painted: ironPainted };
        caption = ironPainted
          ? 'Paint coat blocks Oâ‚‚ & moisture â€” Iron stays protected!'
          : 'Exposed Iron reacts with Oâ‚‚ & moisture â†’ flaky reddish-brown rust';
        break;
      case 'rancidity-pack':
        visualProps = { nitrogenFlushed: n2Flushed };
        caption = n2Flushed
          ? 'Nitrogen (Nâ‚‚) keeps oxygen away so oily chips stay fresh'
          : 'Open air oxygen oxidises fats/oils â†’ bad smell & taste';
        break;
      default:
        break;
    }
  }

  const m1Active = MODULE1_STEPS[timeline.currentStep];

  return (
    <div className="bp-page min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <Breadcrumbs
          theme="light"
          items={[
            { label: 'Home', to: '/' },
            { label: 'Classes', to: '/classes' },
            { label: 'Class 10', to: '/classes/class-10' },
            { label: 'Science', to: '/classes/class-10/science' },
            { label: 'Chemical Reactions', to: '/classes/class-10/science/chemical-reactions-and-equations' },
            { label: `Topic ${topic.sectionCode}` },
          ]}
        />

        {/* Reference-Style 2-Column Layout: Left 3D Stage + Player + Explanation | Right "All lessons" Card Rail */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* LEFT MAIN STAGE */}
          <div className="space-y-4 lg:col-span-8">
            <ScienceVisualStage
              visualType={topic.visualType}
              legendElements={topic.legendElements}
              visualProps={visualProps}
              actionCaption={caption}
              captionsEnabled={captionsEnabled}
              onToggleCaptions={() => setCaptionsEnabled((c) => !c)}
              onSelectPart={setInspectedPart}
              className="h-[420px] w-full sm:h-[500px]"
            />

            {/* Integrated Slim Media Player Directly Beneath Box */}
            {isModule1 && (
              <StepTimelineController
                timeline={timeline}
                stepLabels={MODULE1_STEPS.map((s) => s.title)}
                theme="light"
                variant="media"
                captionsEnabled={captionsEnabled}
                onToggleCaptions={() => setCaptionsEnabled((c) => !c)}
              />
            )}

            {/* Title & Metadata Bar */}
            <div className="border-t border-[#D1FAE5] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-2xl font-extrabold text-[#134E4A]">
                    {topic.title}
                  </h1>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <Atom className="h-3.5 w-3.5 text-[#10B981]" /> Topic {topic.sectionCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#10B981]" /> Class 10 Science
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => markTopicCompleted(`sci-${topic.slug}`, !completed)}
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

            {/* Object Selection Inspector Card (Module 1) */}
            {inspectedPart && (
              <div className="bp-card flex items-start justify-between gap-3 rounded-2xl border-[#D1FAE5] bg-[#ECFDF5] p-4">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <div>
                    <p className="text-xs font-bold text-[#134E4A]">{inspectedPart.name}</p>
                    <p className="mt-0.5 text-xs text-[#134E4A]">{inspectedPart.detail}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedPart(null)}
                  className="rounded-lg border border-[#D1FAE5] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#64748B]"
                >
                  Close
                </button>
              </div>
            )}

            {/* Topic-Specific Interactive Controls */}
            {topic.visualType === 'balancing-h2o' && (
              <div className="bp-card space-y-4 rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#134E4A]">
                      Interactive Coefficient Balancer (Watch the 3D Scale!)
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Click + or âˆ’ to add or remove whole molecules. Subscripts (Hâ‚‚, Oâ‚‚) never change!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCoeffH2(2);
                      setCoeffO2(1);
                      setCoeffH2O(2);
                    }}
                    className="rounded-lg border border-[#10B981] bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#0F766E] hover:bg-[#ECFDF5]"
                  >
                    Auto-Balance (2, 1 â†’ 2)
                  </button>
                </div>

                {/* Live Equation Change Banner */}
                <div
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    hBalanced && oBalanced
                      ? 'border-[#10B981] bg-[#ECFDF5] text-emerald-900'
                      : 'border-amber-300 bg-amber-50 text-amber-900'
                  }`}
                >
                  {hBalanced && oBalanced
                    ? 'âœ“ Balanced! Both pans hold 4 H atoms and 2 O atoms â€” the 3D scale beam is completely level.'
                    : !oBalanced
                    ? leftO > rightO
                      ? `âš  Oxygen unbalanced: LHS has ${leftO} O, RHS has ${rightO} O â†’ Click + on Hâ‚‚O to add Oxygen!`
                      : `âš  Oxygen unbalanced: LHS has ${leftO} O, RHS has ${rightO} O â†’ Click + on Oâ‚‚!`
                    : leftH < rightH
                    ? `âš  Hydrogen unbalanced: LHS has ${leftH} H, RHS has ${rightH} H â†’ Click + on Hâ‚‚ to add 2 H atoms!`
                    : `âš  Hydrogen unbalanced: LHS has ${leftH} H, RHS has ${rightH} H â†’ Adjust Hâ‚‚O or Hâ‚‚!`}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/55 p-3 font-mono text-sm font-bold text-[#134E4A]">
                  {[
                    { label: 'Hâ‚‚', val: coeffH2, set: setCoeffH2, color: 'text-[#0F766E] border-[#10B981]' },
                    { sep: '+' },
                    { label: 'Oâ‚‚', val: coeffO2, set: setCoeffO2, color: 'text-rose-700 border-rose-300' },
                    { sep: 'â†’' },
                    { label: 'Hâ‚‚O', val: coeffH2O, set: setCoeffH2O, color: 'text-[#0F766E] border-[#10B981]' },
                  ].map((item, i) =>
                    item.sep ? (
                      <span key={i} className="text-base font-black text-[#64748B]">
                        {item.sep}
                      </span>
                    ) : (
                      <div key={item.label} className="flex items-center gap-1 rounded-xl border border-[#D1FAE5] bg-white px-2 py-1 shadow-xs">
                        <button
                          type="button"
                          onClick={() => item.set(Math.max(1, item.val - 1))}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-[#ECFDF5] text-xs font-black text-[#134E4A] hover:bg-slate-200"
                        >
                          âˆ’
                        </button>
                        <span className={`w-6 text-center text-sm font-extrabold ${item.color}`}>
                          {item.val}
                        </span>
                        <button
                          type="button"
                          onClick={() => item.set(Math.min(4, item.val + 1))}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-[#ECFDF5] text-xs font-black text-[#0F766E] hover:bg-sky-200"
                        >
                          +
                        </button>
                        <span className="ml-1 font-sans text-sm font-extrabold text-[#134E4A]">
                          {item.label}
                        </span>
                      </div>
                    )
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/55 p-3 text-center font-mono text-xs">
                  <div className="font-bold text-[#64748B]">Element</div>
                  <div className="font-bold text-[#64748B]">LHS</div>
                  <div className="font-bold text-[#64748B]">RHS</div>
                  <div className="font-bold text-[#134E4A]">Hydrogen (H)</div>
                  <div className={hBalanced ? 'font-bold text-[#0F766E]' : 'font-bold text-amber-700'}>{leftH}</div>
                  <div className={hBalanced ? 'font-bold text-[#0F766E]' : 'font-bold text-amber-700'}>
                    {rightH} {hBalanced ? 'âœ“' : 'âš '}
                  </div>
                  <div className="font-bold text-[#134E4A]">Oxygen (O)</div>
                  <div className={oBalanced ? 'font-bold text-[#0F766E]' : 'font-bold text-amber-700'}>{leftO}</div>
                  <div className={oBalanced ? 'font-bold text-[#0F766E]' : 'font-bold text-amber-700'}>
                    {rightO} {oBalanced ? 'âœ“' : 'âš '}
                  </div>
                </div>
              </div>
            )}

            {topic.visualType === 'combination-beaker' && (
              <div className="bp-card flex flex-wrap gap-2 rounded-2xl p-4">
                {[
                  { key: 'exothermic', label: 'CaO + Hâ‚‚O (Exothermic)' },
                  { key: 'endothermic', label: 'Ba(OH)â‚‚ + NHâ‚„Cl (Endothermic)' },
                ].map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setComboMode(m.key)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                      comboMode === m.key
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}

            {topic.visualType === 'decomposition-lab' && (
              <div className="bp-card flex flex-wrap gap-2 rounded-2xl p-4">
                {[
                  { key: 'thermal', label: '1. Thermal (Heat)' },
                  { key: 'electrolytic', label: '2. Electrolytic (6V)' },
                  { key: 'photolytic', label: '3. Photolytic (Sunlight)' },
                ].map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setDecompMode(m.key)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                      decompMode === m.key
                        ? 'bg-[#0F766E] text-white'
                        : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            )}

            {topic.visualType === 'displacement-lab' && (
              <div className="bp-card flex gap-2 rounded-2xl p-4">
                <button
                  type="button"
                  onClick={() => setDisplaced(false)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    !displaced ? 'bg-[#0F766E] text-white' : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  Before Dipping
                </button>
                <button
                  type="button"
                  onClick={() => setDisplaced(true)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    displaced ? 'bg-[#0F766E] text-white' : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  After 20 Minutes
                </button>
              </div>
            )}

            {topic.visualType === 'double-displacement' && (
              <div className="bp-card flex gap-2 rounded-2xl p-4">
                <button
                  type="button"
                  onClick={() => setPrecipMixed(false)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    !precipMixed ? 'bg-[#0F766E] text-white' : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  Clear Solutions
                </button>
                <button
                  type="button"
                  onClick={() => setPrecipMixed(true)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    precipMixed ? 'bg-[#0F766E] text-white' : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  Mix & Form Precipitate â†“
                </button>
              </div>
            )}

            {topic.visualType === 'copper-redox' && (
              <div className="bp-card flex flex-wrap gap-2 rounded-2xl p-4">
                <button
                  type="button"
                  onClick={() => setRedoxStage('oxidised')}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    redoxStage === 'oxidised'
                      ? 'bg-[#0F766E] text-white'
                      : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  1. Heat Copper (2Cu + Oâ‚‚ â†’ 2CuO)
                </button>
                <button
                  type="button"
                  onClick={() => setRedoxStage('reduced')}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    redoxStage === 'reduced'
                      ? 'bg-[#0F766E] text-white'
                      : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  2. Pass Hâ‚‚ Gas (CuO + Hâ‚‚ â†’ Cu + Hâ‚‚O)
                </button>
              </div>
            )}

            {topic.visualType === 'corrosion-rust' && (
              <div className="bp-card flex gap-2 rounded-2xl p-4">
                <button
                  type="button"
                  onClick={() => setIronPainted(false)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    !ironPainted ? 'bg-amber-500 text-white' : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  Unpainted Iron (Rusts)
                </button>
                <button
                  type="button"
                  onClick={() => setIronPainted(true)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    ironPainted ? 'bg-[#0F766E] text-white' : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  Apply Paint Barrier âœ“
                </button>
              </div>
            )}

            {topic.visualType === 'rancidity-pack' && (
              <div className="bp-card flex gap-2 rounded-2xl p-4">
                <button
                  type="button"
                  onClick={() => setN2Flushed(false)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    !n2Flushed ? 'bg-amber-500 text-white' : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  Exposed to Oâ‚‚ (Spoils)
                </button>
                <button
                  type="button"
                  onClick={() => setN2Flushed(true)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                    n2Flushed ? 'bg-[#0F766E] text-white' : 'border border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A]'
                  }`}
                >
                  Flushed with Nitrogen (Fresh âœ“)
                </button>
              </div>
            )}

            {/* Lesson Explanations & Formula Cards Below Player */}
            {isModule1 && (
              <div className="bp-card rounded-2xl border-[#D1FAE5] bg-[#ECFDF5] p-4">
                <span className="inline-block rounded-full bg-[#0F766E] px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                  {m1Active.badge}
                </span>
                <h2 className="mt-2 font-display text-base font-bold text-[#134E4A]">{m1Active.title}</h2>
                <p className="mt-1 text-xs text-[#134E4A]">
                  <strong>What is happening?</strong> {m1Active.what}
                </p>
                <p className="mt-1 text-xs text-[#134E4A]">
                  <strong>Why does this happen?</strong> {m1Active.why}
                </p>
              </div>
            )}

            <div className="bp-card rounded-2xl p-4">
              <p className="mb-1.5 text-xs font-bold text-[#64748B] uppercase">Key Chemical Equation</p>
              <div className="rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/55 p-3">
                <MathFormula latex={topic.keyFormula} display className="text-sm" />
              </div>
            </div>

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
                  <Lightbulb className="h-4 w-4" /> Daily-Life Example
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#134E4A]">{topic.dailyExample}</p>
              </div>
              <div className="bp-card rounded-2xl border-[#D1FAE5] p-4">
                <h2 className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#0F766E] uppercase">
                  <Sparkles className="h-4 w-4" /> Important Points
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

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              {prevTopic ? (
                <Link
                  to={`/classes/class-10/science/chemical-reactions-and-equations/topics/${prevTopic.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#134E4A] hover:border-[#10B981]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> {prevTopic.sectionCode}
                </Link>
              ) : (
                <span />
              )}

              {nextTopic ? (
                <Link
                  to={`/classes/class-10/science/chemical-reactions-and-equations/topics/${nextTopic.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#134E4A]"
                >
                  Next: {nextTopic.sectionCode} {nextTopic.title} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : (
                <Link
                  to="/classes/class-10/science/chemical-reactions-and-equations/exercises/q1"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#134E4A]"
                >
                  Start NCERT Exercises (Q1â€“Q20) <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT PANEL: Searchable "All lessons" Card Rail */}
          <div className="lg:col-span-4">
            <ScienceNavSidebar activeTopicSlug={topic.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}
