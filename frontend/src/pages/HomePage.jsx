import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Eye,
  FlaskConical,
  Layers,
  ListChecks,
  Play,
  Rotate3D,
  Sparkles,
} from 'lucide-react';
import { LightSceneCanvas } from '../components/three/LightSceneCanvas';
import { HeroEducational3D } from '../components/three/HeroEducational3D';

const WaterMoleculeDemo3D = lazy(() =>
  import('../chapters/sci-ch01-reactions/chemistry/WaterMoleculeDemo3D').then((m) => ({
    default: m.WaterMoleculeDemo3D,
  }))
);
const Module1ChemicalReaction3D = lazy(() =>
  import('../chapters/sci-ch01-reactions/chemistry/Module1ChemicalReaction3D').then((m) => ({
    default: m.Module1ChemicalReaction3D,
  }))
);
const EuclidBlocksScene = lazy(() =>
  import('../chapters/ch01-real-numbers/scenes/EuclidAndProofScenes').then((m) => ({
    default: m.EuclidBlocksScene,
  }))
);
const PrimeFactorTreeScene = lazy(() =>
  import('../chapters/ch01-real-numbers/scenes/FtaAndAppsScenes').then((m) => ({
    default: m.PrimeFactorTreeScene,
  }))
);

const FEATURED_DEMOS = [
  {
    id: 'water',
    label: '3D Molecular Model',
    title: 'Water Molecule (H₂O · 104.45°)',
    desc: 'Watch Oxygen and two Hydrogen atoms share electrons, bend to 104.45° via lone-pair repulsion, and form a polar molecule.',
    route: '/classes/class-10/science/chemical-reactions-and-equations/water-molecule-demo',
    cta: 'Open Full H₂O 3D Lab',
    steps: [
      'Step 1: Separate 1 O + 2 H atoms ready to share electrons',
      'Step 2: Covalent electron sharing brings H atoms to 0.958 Å',
      'Step 3: Two Oxygen lone pairs bend H–O–H angle to 104.45°',
      'Step 4: Polar dipole vector highlights δ⁻ Oxygen & δ⁺ Hydrogens',
    ],
  },
  {
    id: 'reaction',
    label: 'Animated Chemical Reaction',
    title: 'Magnesium + Oxygen Combustion (2Mg + O₂ → 2MgO)',
    desc: 'Follow conserved Mg and O atoms step-by-step from sandpaper cleaning and burner heating to dazzling flame and white MgO powder.',
    route: '/classes/class-10/science/chemical-reactions-and-equations/topics/chemical-equations',
    cta: 'Open Chemical Equations Lab',
    steps: [
      'Step 1: Clean Mg ribbon meets O₂ gas molecule (Reactants)',
      'Step 2: Heat energy from Bunsen burner stretches O=O bond',
      'Step 3: O=O splits cleanly — each O atom joins a Mg atom',
      'Step 4: Two new MgO units settle as white ash on watch-glass',
    ],
  },
  {
    id: 'euclid',
    label: 'Mathematical Visualisation',
    title: "Euclid's Division Lemma (a = bq + r)",
    desc: 'See how any dividend splits into q equal groups of divisor b with remainder cubes left neatly beside them (0 ≤ r < b).',
    route: '/classes/class-10/mathematics/real-numbers/topics/euclids-division-lemma',
    cta: 'Open Real Numbers 3D Lab',
    steps: [
      'Visualising 29 = 7 × 4 + 1 (4 groups of 7 cubes + 1 emerald remainder)',
      'Visualising 42 = 5 × 8 + 2 (8 groups of 5 cubes + 2 emerald remainders)',
      'Visualising 36 = 9 × 4 + 0 (Remainder 0 → exact division!)',
      'Visualising 23 = 6 × 3 + 5 (Remainder r = 5 strictly less than b = 6)',
    ],
  },
  {
    id: 'factor-tree',
    label: 'Prime Factorisation Tree',
    title: 'Fundamental Theorem of Arithmetic (84 = 2² × 3 × 7)',
    desc: 'Watch composite number 84 branch downward cleanly into unique prime spheres and power stacks.',
    route: '/classes/class-10/mathematics/real-numbers/topics/fundamental-theorem-of-arithmetic',
    cta: 'Explore Factor Trees',
    steps: [
      'Step 1: Root number 84 splits into prime 2 and composite 42',
      'Step 2: Composite 42 splits into prime 2 and composite 21',
      'Step 3: Composite 21 splits into prime 3 and prime 7',
      'Final Answer: Unique factorisation 84 = 2² × 3 × 7 verified ✓',
    ],
  },
];

const HOW_STEPS = [
  {
    step: '01',
    title: 'Choose your subject',
    desc: 'Start with CBSE Class 10 Mathematics or Science directly from your clean learning dashboard.',
    icon: Layers,
  },
  {
    step: '02',
    title: 'Select your NCERT chapter',
    desc: 'Pick Real Numbers in Maths or Chemical Reactions and Equations in Science in syllabus order.',
    icon: BookOpen,
  },
  {
    step: '03',
    title: 'Explore interactive 3D concepts',
    desc: 'Rotate models, zoom in, pause, and watch every step happen cleanly in bright 3D.',
    icon: Rotate3D,
  },
  {
    step: '04',
    title: 'Understand and practise questions',
    desc: 'Read plain-English explanations synced to the animation and solve NCERT exercise questions.',
    icon: CheckCircle2,
  },
];

const BENEFITS = [
  {
    icon: Eye,
    title: 'Learn concepts visually',
    desc: 'Watch abstract equations, fractions, and reactions unfold right in front of you instead of guessing.',
  },
  {
    icon: Rotate3D,
    title: 'Interactive 3D models',
    desc: 'Drag to rotate, scroll to zoom, and click atoms, geometric solids, or prime nodes to inspect them.',
  },
  {
    icon: Sparkles,
    title: 'Simple explanations',
    desc: 'Friendly, plain Class 10 English designed to complement classroom teaching without heavy jargon.',
  },
  {
    icon: ListChecks,
    title: 'Step-by-step solutions',
    desc: 'Every NCERT exercise calculation stays locked step-for-step with its corresponding 3D action.',
  },
  {
    icon: BookOpen,
    title: 'NCERT-focused learning',
    desc: 'Strictly follows CBSE Class 10 NCERT textbook topics, equations, and exercise questions.',
  },
  {
    icon: Clock,
    title: 'Explore concepts at your own speed',
    desc: 'Pause, replay, step forward/backward, or adjust playback from 0.5× to 2× whenever needed.',
  },
];

export function HomePage() {
  const heroRef = useRef(null);
  const location = useLocation();
  const [heroNote, setHeroNote] = useState(null);
  const [activeFeature, setActiveFeature] = useState('water');
  const [featureStep, setFeatureStep] = useState(1);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [location.hash]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const currentDemo = FEATURED_DEMOS.find((d) => d.id === activeFeature) || FEATURED_DEMOS[0];
  const euclidExamples = [
    { dividend: 29, divisor: 7, quotient: 4, remainder: 1 },
    { dividend: 42, divisor: 5, quotient: 8, remainder: 2 },
    { dividend: 36, divisor: 9, quotient: 4, remainder: 0 },
    { dividend: 23, divisor: 6, quotient: 3, remainder: 5 },
  ];

  return (
    <div className="bp-page text-[#134E4A]">
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="border-b border-[#D1FAE5] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-14 lg:pb-20">
          <div className="lg:col-span-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#D1FAE5] bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-bold text-[#0F766E]">
              <Atom className="h-3.5 w-3.5 text-[#10B981]" />
              CBSE Class 10 · Maths &amp; Science in 3D
            </div>

            <h1 className="hero-stagger mt-5 font-display text-4xl font-extrabold tracking-tight text-[#134E4A] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Discover Learning Through{' '}
              <span className="text-[#0F766E]">3D</span>
            </h1>

            <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg">
              Understand Class 10 Maths and Science through interactive 3D models, visual explanations
              and step-by-step NCERT learning.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/classes"
                className="bp-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-sm"
              >
                Start Learning
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#subjects"
                className="bp-btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-xs"
              >
                Explore Subjects
              </a>
            </div>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-6 border-t border-[#D1FAE5] pt-6 text-xs font-semibold text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" /> Real Numbers (94 Solved Items)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0F766E]" /> Chemical Reactions (42 Solved Items)
              </span>
            </div>
          </div>

          {/* Right Side Interactive 3D Educational Scene */}
          <div className="hero-stagger lg:col-span-6">
            <div className="relative">
              <LightSceneCanvas
                cameraPosition={[0, 1.1, 6.4]}
                className="h-[370px] w-full sm:h-[440px]"
              >
                <HeroEducational3D onSelectConcept={setHeroNote} />
              </LightSceneCanvas>

              <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-xl border border-[#D1FAE5] bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#134E4A] shadow-xs backdrop-blur">
                <Rotate3D className="h-3.5 w-3.5 text-[#0F766E]" />
                Drag to rotate · Zoom · Click any 3D object
              </div>

              {heroNote && (
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D1FAE5] bg-white/95 px-4 py-2.5 shadow-md backdrop-blur sm:left-auto sm:max-w-sm">
                  <div>
                    <p className="text-[10px] font-bold text-[#0F766E] uppercase">
                      {heroNote.subject}
                    </p>
                    <p className="text-xs font-bold text-[#134E4A]">{heroNote.title}</p>
                    <p className="text-[11px] text-[#64748B]">{heroNote.detail}</p>
                  </div>
                  <Link
                    to={heroNote.to}
                    className="bp-btn-primary rounded-lg px-2.5 py-1.5 text-[11px] font-bold"
                  >
                    Open →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SUBJECT SELECTION */}
      <section id="subjects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
            CBSE Class 10 Curriculum
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
            Choose Your Subject
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#64748B]">
            Jump straight into interactive 3D chapters designed to make difficult topics easy to visualise.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* MATHEMATICS CARD */}
          <div className="bp-card group flex flex-col justify-between rounded-3xl p-7 transition hover:-translate-y-1 hover:border-[#10B981]">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-lg bg-[#0F766E] px-3 py-1 font-mono text-xs font-bold text-white">
                  Class 10 Maths
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] text-[#0F766E]">
                  <Calculator className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] p-4">
                <div className="space-y-1">
                  <p className="font-mono text-xs font-bold text-[#0F766E]">a = bq + r · 84 = 2² × 3 × 7</p>
                  <p className="text-[11px] text-[#64748B]">Division cubes, factor trees &amp; √2 number line</p>
                </div>
                <svg viewBox="0 0 80 56" className="h-12 w-20 shrink-0" aria-hidden="true">
                  <rect x="6" y="18" width="22" height="22" rx="5" fill="#0F766E" />
                  <rect x="32" y="18" width="22" height="22" rx="5" fill="#10B981" />
                  <rect x="58" y="24" width="16" height="16" rx="4" fill="#34D399" />
                  <polygon points="10,48 68,48 68,10" fill="none" stroke="#134E4A" strokeWidth="2.2" opacity="0.7" />
                </svg>
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold text-[#134E4A]">
                Mathematics
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                Master Real Numbers and NCERT chapters through interactive 3D factor trees, Euclid&apos;s
                division cubes, geometric proofs, and 94 verified step-by-step solutions.
              </p>
            </div>

            <div className="mt-6">
              <Link
                to="/classes/class-10/mathematics"
                className="bp-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-xs"
              >
                Explore Maths
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* SCIENCE CARD */}
          <div className="bp-card group flex flex-col justify-between rounded-3xl p-7 transition hover:-translate-y-1 hover:border-[#10B981]">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-lg bg-[#0F766E] px-3 py-1 font-mono text-xs font-bold text-white">
                  Class 10 Science
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] text-[#0F766E]">
                  <FlaskConical className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] p-4">
                <div className="space-y-1">
                  <p className="font-mono text-xs font-bold text-[#0F766E]">2H₂ + O₂ → 2H₂O (104.45°)</p>
                  <p className="text-[11px] text-[#64748B]">3D atoms, virtual lab reactions &amp; equations</p>
                </div>
                <svg viewBox="0 0 80 56" className="h-12 w-20 shrink-0" aria-hidden="true">
                  <line x1="40" y1="22" x2="20" y2="40" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
                  <line x1="40" y1="22" x2="60" y2="40" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="40" cy="20" r="11" fill="#DC2626" />
                  <circle cx="20" cy="40" r="7" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
                  <circle cx="60" cy="40" r="7" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
                </svg>
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold text-[#134E4A]">
                Science
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                Explore Chemical Reactions and Equations and upcoming NCERT chapters with realistic 3D
                molecules, virtual apparatus experiments, and complete question walkthroughs.
              </p>
            </div>

            <div className="mt-6">
              <Link
                to="/classes/class-10/science"
                className="bp-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-xs"
              >
                Explore Science
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED 3D LEARNING EXPERIENCE (LIVE REAL MODELS) */}
      <section id="featured-3d" className="border-y border-[#D1FAE5] bg-[#ECFDF5]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
                Live Interactive Preview
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
                Featured 3D Learning Experience
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#64748B]">
                Switch between live Science molecules and Mathematics 3D models below — rotate, zoom, and step through real animations right here.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FEATURED_DEMOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveFeature(item.id);
                    setFeatureStep(1);
                  }}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                    activeFeature === item.id
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'border border-[#D1FAE5] bg-white text-[#64748B] hover:border-[#10B981] hover:text-[#134E4A]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Live R3F Viewport */}
            <div className="lg:col-span-7">
              <div className="relative">
                <LightSceneCanvas
                  cameraPosition={
                    activeFeature === 'factor-tree'
                      ? [0, 0.25, 7.1]
                      : activeFeature === 'euclid'
                      ? [0, 0.75, 6.7]
                      : [0, 1.35, 6.4]
                  }
                  className="h-[360px] w-full sm:h-[430px]"
                >
                  <Suspense fallback={null}>
                    {activeFeature === 'water' && (
                      <WaterMoleculeDemo3D currentStep={featureStep} />
                    )}
                    {activeFeature === 'reaction' && (
                      <Module1ChemicalReaction3D currentStep={featureStep} />
                    )}
                    {activeFeature === 'euclid' && (
                      <EuclidBlocksScene
                        rounds={[euclidExamples[featureStep]]}
                        isTopicDemo
                      />
                    )}
                    {activeFeature === 'factor-tree' && (
                      <PrimeFactorTreeScene
                        number={84}
                        primes={[2, 2, 3, 7]}
                        splits={[
                          { parent: 84, left: 2, right: 42 },
                          { parent: 42, left: 2, right: 21 },
                          { parent: 21, left: 3, right: 7 },
                        ]}
                        currentStep={featureStep}
                      />
                    )}
                  </Suspense>
                </LightSceneCanvas>

                <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex justify-center">
                  <div className="rounded-xl border border-[#D1FAE5] bg-[#134E4A]/90 px-4 py-1.5 text-center text-xs font-medium text-white shadow backdrop-blur-md">
                    {currentDemo.steps[featureStep]}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Step Controls & Launch Link */}
            <div className="bp-card rounded-3xl p-6 sm:p-7 lg:col-span-5">
              <span className="bp-badge inline-flex rounded-md px-2.5 py-1 font-mono text-xs font-bold">
                {currentDemo.label}
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-[#134E4A]">
                {currentDemo.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{currentDemo.desc}</p>

              {/* Step Switcher Pills */}
              <div className="mt-5 space-y-2">
                <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                  Try Animated Steps
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {currentDemo.steps.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFeatureStep(idx)}
                      className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                        featureStep === idx
                          ? 'border-[#10B981] bg-[#ECFDF5] text-[#0F766E]'
                          : 'border-[#D1FAE5] bg-white text-[#64748B] hover:border-[#10B981]'
                      }`}
                    >
                      <Play className="h-3 w-3 shrink-0 fill-current text-[#10B981]" />
                      <span>Stage {idx + 1}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#D1FAE5] pt-5">
                <Link
                  to={currentDemo.route}
                  className="bp-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-sm"
                >
                  {currentDemo.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW BRIGHTPATH WORKS */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
            Simple Student Flow
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
            How BrightPath Works
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bp-card rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#10B981]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-[#0F766E]">
                    STEP {item.step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] text-[#0F766E]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#134E4A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. WHY BRIGHTPATH / ABOUT US */}
      <section id="about" className="border-t border-[#D1FAE5] bg-[#ECFDF5]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
              Why BrightPath · About Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#134E4A] sm:text-4xl">
              Built for clarity, curiosity, and NCERT mastery
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              BrightPath is a supplementary visual learning platform built to help Class 10 students truly understand what happens inside equations and reactions learned in school.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="bp-card rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#10B981]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] text-[#0F766E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#134E4A]">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
