import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Atom,
  CheckCircle2,
  Cpu,
  Eye,
  Globe,
  GraduationCap,
  Info,
  Layers,
  Rotate3D,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { MathFormula } from '../components/ui/MathFormula';
import { StepTimelineController } from '../components/player/StepTimelineController';
import { ScienceNavSidebar } from '../components/workspace/ScienceNavSidebar';
import { ScienceVisualStage } from '../chapters/sci-ch01-reactions/scenes/ScienceVisualStage';
import { useStepTimeline } from '../hooks/useStepTimeline';

const WATER_DEMO_STEPS = [
  {
    badge: 'Step 1 Â· Atomic Parts',
    title: 'One Oxygen Atom & Two Hydrogen Atoms',
    what: 'Water starts with 1 Oxygen atom (6 outer valence electrons) and 2 Hydrogen atoms (1 valence electron each).',
    why: 'Oxygen needs 2 more electrons to complete a stable shell of 8; each Hydrogen needs 1 more to complete its shell of 2.',
    caption: 'Water starts with 1 Oxygen atom and 2 Hydrogen atoms ready to share electrons.',
    formula: '\\text{1 } \\mathrm{O}\\; (6\\text{ val } e^-) + \\text{2 } \\mathrm{H}\\; (1\\text{ val } e^-)',
  },
  {
    badge: 'Step 2 Â· Covalent Sharing',
    title: 'Electron Pairs Form Two Oâ€“H Covalent Bonds',
    what: 'As Hydrogen atoms approach Oxygen, each shares a pair of electrons with Oxygen instead of transferring them completely.',
    why: 'Shared electron pairs hold Oxygen and both Hydrogen atoms strongly together at a bond length of 0.958 Ã….',
    caption: 'Each Hydrogen shares one electron pair with Oxygen to build strong Oâ€“H covalent bonds.',
    formula: '\\mathrm{H} : \\mathrm{O} : \\mathrm{H} \\quad (d_{\\mathrm{O-H}} \\approx 0.958\\text{ \\AA})',
  },
  {
    badge: 'Step 3 Â· Bent Geometry',
    title: 'Lone-Pair Repulsion Bends Water to 104.45Â°',
    what: 'Two unshared electron pairs ("lone pairs", amber clouds) sit on the top side of Oxygen and push the two Oâ€“H bonds downward.',
    why: 'This extra push squeezes the Hâ€“Oâ€“H angle from 109.5Â° down to 104.45Â° â€” giving water its famous V-shape!',
    caption: 'Two Oxygen lone pairs push both Hydrogens downward into an exact 104.45Â° bent shape.',
    formula: '\\angle\\, \\mathrm{H-O-H} = 104.45^\\circ \\quad (\\text{Bent V-Shape})',
  },
  {
    badge: 'Step 4 Â· Polarity & Chapter 1 Link',
    title: 'Polar Hâ‚‚O Molecule in Chemical Reactions',
    what: 'Oxygen pulls the shared electrons slightly closer (Î´â»), leaving both Hydrogen ends slightly positive (Î´âº).',
    why: 'In Class 10 Chapter 1, water forms in Combination/Balancing (2Hâ‚‚ + Oâ‚‚ â†’ 2Hâ‚‚O) and breaks apart in Electrolysis (2Hâ‚‚O â†’ 2Hâ‚‚ + Oâ‚‚).',
    caption: 'Did you know water is polar (Î´â» near O, Î´âº near H) because of its 104.45Â° bent geometry?',
    formula: '2\\mathrm{H}_2(g) + \\mathrm{O}_2(g) \\longrightarrow 2\\mathrm{H}_2\\mathrm{O}(l)',
  },
];

const PART_DETAILS = {
  oxygen: {
    name: 'Oxygen Atom (O) â€” Partial Negative (Î´â»)',
    detail:
      'Atomic number 8. Higher electronegativity pulls shared covalent electrons slightly closer, giving it a partial negative charge (Î´â»).',
  },
  hydrogen: {
    name: 'Hydrogen Atoms (2Ã— H) â€” Partial Positive (Î´âº)',
    detail:
      'Atomic number 1. Each H atom shares its single electron with Oxygen to complete a stable pair, positioned at Â±52.225Â° from the molecular symmetry axis.',
  },
  bond: {
    name: 'Single Covalent Oâ€“H Bonds (0.958 Ã…)',
    detail:
      'Procedural Three.js LatheGeometry bond sleeves with teal orbital collar rings mark each shared electron pair bridging Oxygen and Hydrogen.',
  },
  lonepair: {
    name: 'Two Oxygen Lone-Pair Orbitals',
    detail:
      'Four non-bonding valence electrons on Oxygen occupy two translucent LatheGeometry lobes above O, creating stronger repulsion that bends Hâ€“Oâ€“H to 104.45Â°.',
  },
  dipole: {
    name: 'Net Polarity Dipole Vector (Î´âº â†’ Î´â»)',
    detail:
      'Because water is bent rather than linear (180Â°), its bond dipoles add upward instead of cancelling out â€” making water an effective polar solvent.',
  },
};

export function WaterDemoPage() {
  const timeline = useStepTimeline(WATER_DEMO_STEPS.length, { baseDurationMs: 3200 });
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [showValenceRings, setShowValenceRings] = useState(true);
  const [showLonePairs, setShowLonePairs] = useState(true);
  const [showAngleArc, setShowAngleArc] = useState(true);
  const [showPolarity, setShowPolarity] = useState(true);
  const [selectedPart, setSelectedPart] = useState('oxygen');

  const activeStep = WATER_DEMO_STEPS[timeline.currentStep];
  const partInfo = PART_DETAILS[selectedPart] || PART_DETAILS.oxygen;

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
            { label: 'Water Molecule (Hâ‚‚O)' },
          ]}
        />

        {/* Reference-Style 2-Column Layout: Left 3D Stage + Player + Details | Right "All lessons" Card Rail */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* LEFT MAIN STAGE */}
          <div className="space-y-4 lg:col-span-8">
            <ScienceVisualStage
              visualType="water-demo"
              legendElements={['O', 'H']}
              actionCaption={activeStep.caption}
              captionsEnabled={captionsEnabled}
              onToggleCaptions={() => setCaptionsEnabled((v) => !v)}
              onSelectPart={setSelectedPart}
              className="h-[420px] w-full sm:h-[500px]"
              visualProps={{
                currentStep: timeline.currentStep,
                wireframe,
                showValenceRings,
                showLonePairs,
                showAngleArc,
                showPolarity,
                showLabels: captionsEnabled,
              }}
            />

            {/* Integrated Slim Player Bar Directly Below 3D Box */}
            <StepTimelineController
              timeline={timeline}
              stepLabels={WATER_DEMO_STEPS.map((s) => s.title)}
              theme="light"
              variant="media"
              captionsEnabled={captionsEnabled}
              onToggleCaptions={() => setCaptionsEnabled((v) => !v)}
            />

            {/* Lesson Title + Metadata Directly Below Player */}
            <div className="border-t border-[#D1FAE5] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-2xl font-extrabold text-[#134E4A]">
                    Water Molecule (Hâ‚‚O)
                  </h1>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <Atom className="h-3.5 w-3.5 text-[#10B981]" /> Science
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#10B981]" /> Class 10
                  </span>
                </div>

                <Link
                  to="/classes/class-10/science/chemical-reactions-and-equations/topics/balancing-chemical-equations"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#134E4A]"
                >
                  Use in Balancing 2Hâ‚‚ + Oâ‚‚ â†’ 2Hâ‚‚O <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Explore how 1 Oxygen atom and 2 Hydrogen atoms share electron pairs to build a polar 104.45Â° bent molecule.
              </p>
            </div>

            {/* Interactive Geometry Layers */}
            <div className="bp-card rounded-2xl p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#134E4A]">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-[#10B981]" />
                  3D Geometry Layers
                </span>
                <span className="font-mono text-[11px] text-[#0F766E]">
                  100% React Three Fiber Procedural Â· Exact 104.45Â°
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowValenceRings((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    showValenceRings
                      ? 'border-[#0F766E] bg-[#0F766E] text-white'
                      : 'border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A] hover:border-[#10B981]'
                  }`}
                >
                  Valence & Shared eâ»
                </button>
                <button
                  type="button"
                  onClick={() => setWireframe((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    wireframe
                      ? 'border-indigo-500 bg-indigo-600 text-white'
                      : 'border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#134E4A] hover:border-indigo-300'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Wireframe
                </button>
                <button
                  type="button"
                  onClick={() => setShowLonePairs((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    showLonePairs
                      ? 'border-amber-400 bg-amber-50 text-amber-900'
                      : 'border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#64748B]'
                  }`}
                >
                  Lone Pairs
                </button>
                <button
                  type="button"
                  onClick={() => setShowAngleArc((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    showAngleArc
                      ? 'border-teal-400 bg-[#ECFDF5] text-[#134E4A]'
                      : 'border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#64748B]'
                  }`}
                >
                  104.45Â° Angle
                </button>
                <button
                  type="button"
                  onClick={() => setShowPolarity((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                    showPolarity
                      ? 'border-[#10B981] bg-[#ECFDF5] text-[#134E4A]'
                      : 'border-[#D1FAE5] bg-[#ECFDF5]/55 text-[#64748B]'
                  }`}
                >
                  Polarity (Î´â» / Î´âº)
                </button>
              </div>
            </div>

            {/* Synchronised Step Card + Clickable Part Inspector */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="bp-card rounded-2xl border-[#D1FAE5] p-5">
                <span className="inline-flex rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                  {activeStep.badge}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold text-[#134E4A]">
                  {activeStep.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#134E4A]">{activeStep.what}</p>
                <div className="mt-3 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] p-3">
                  <p className="text-[11px] font-bold text-[#0F766E] uppercase">Why does this happen?</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#134E4A]">{activeStep.why}</p>
                </div>
                <div className="mt-3 overflow-x-auto rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/55 px-3 py-2 text-center">
                  <MathFormula latex={activeStep.formula} displayMode />
                </div>
              </div>

              <div className="space-y-4">
                <div className="bp-card rounded-2xl border-[#D1FAE5] bg-[#ECFDF5] p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#134E4A] uppercase">
                    <Rotate3D className="h-3.5 w-3.5 text-[#10B981]" />
                    Interactive 3D Part Inspector
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      { id: 'oxygen', label: 'Oxygen (Î´â»)' },
                      { id: 'hydrogen', label: 'Hydrogen (Î´âº)' },
                      { id: 'bond', label: 'Oâ€“H Bond' },
                      { id: 'lonepair', label: 'Lone Pairs' },
                      { id: 'dipole', label: 'Dipole' },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setSelectedPart(btn.id)}
                        className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                          selectedPart === btn.id
                            ? 'bg-[#0F766E] text-white'
                            : 'border border-[#D1FAE5] bg-white text-[#134E4A] hover:border-[#10B981]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 rounded-xl border border-[#D1FAE5] bg-white p-3">
                    <p className="text-xs font-bold text-[#134E4A]">{partInfo.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{partInfo.detail}</p>
                  </div>
                </div>

                <div className="bp-card rounded-2xl p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] uppercase">
                    <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                    Code vs. Browser AI Pipeline
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#64748B]">
                    <li className="flex items-start gap-1.5">
                      <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span>
                        <strong className="text-[#134E4A]">Procedural Code:</strong> Exact 104.45Â° geometry, atom counts (1 O + 2 H), LatheGeometry bonds, and GSAP step choreography.
                      </span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span>
                        <strong className="text-[#134E4A]">Browser AI (Optional):</strong> External web-generated lab equipment `.glb` files load via <code className="font-mono text-[#134E4A]">GLBModelLoader</code>.
                      </span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                      <span>
                        Zero local Blender required Â· Minimal disk usage Â· Educational representation.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Searchable "All lessons" Card Rail */}
          <div className="lg:col-span-4">
            <ScienceNavSidebar activeTopicSlug="water-molecule-demo" />
          </div>
        </div>
      </div>
    </div>
  );
}
