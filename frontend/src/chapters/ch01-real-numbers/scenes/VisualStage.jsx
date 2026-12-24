import { lazy, Suspense } from 'react';
import { LightSceneCanvas } from '../../../components/three/LightSceneCanvas';

const NumberUniverseScene = lazy(() =>
  import('./NumberUniverseScene').then((m) => ({ default: m.NumberUniverseScene }))
);
const EuclidBlocksScene = lazy(() =>
  import('./EuclidAndProofScenes').then((m) => ({ default: m.EuclidBlocksScene }))
);
const LongDivisionSliceScene = lazy(() =>
  import('./EuclidAndProofScenes').then((m) => ({ default: m.LongDivisionSliceScene }))
);
const ModuloWheelScene = lazy(() =>
  import('./EuclidAndProofScenes').then((m) => ({ default: m.ModuloWheelScene }))
);
const ParadeGridScene = lazy(() =>
  import('./EuclidAndProofScenes').then((m) => ({ default: m.ParadeGridScene }))
);
const SquareCubeProofScene = lazy(() =>
  import('./EuclidAndProofScenes').then((m) => ({ default: m.SquareCubeProofScene }))
);
const ConsecutiveBlocksScene = lazy(() =>
  import('./EuclidAndProofScenes').then((m) => ({ default: m.ConsecutiveBlocksScene }))
);
const PrimeFactorTreeScene = lazy(() =>
  import('./FtaAndAppsScenes').then((m) => ({ default: m.PrimeFactorTreeScene }))
);
const HcfLcmVennScene = lazy(() =>
  import('./FtaAndAppsScenes').then((m) => ({ default: m.HcfLcmVennScene }))
);
const FormulaAppsScene = lazy(() =>
  import('./FtaAndAppsScenes').then((m) => ({ default: m.FormulaAppsScene }))
);
const IrrationalProofScene = lazy(() =>
  import('./IrrationalAndDecimalScenes').then((m) => ({ default: m.IrrationalProofScene }))
);
const DecimalConveyorScene = lazy(() =>
  import('./IrrationalAndDecimalScenes').then((m) => ({ default: m.DecimalConveyorScene }))
);
const DecimalPatternScene = lazy(() =>
  import('./IrrationalAndDecimalScenes').then((m) => ({ default: m.DecimalPatternScene }))
);

/**
 * Unified lazy-loaded 3D Visual Stage dispatcher for Maths (matching Science's Bright Studio).
 */
export function VisualStage({
  visualType,
  visualConfig = {},
  currentStep = 0,
  actionCaption = '',
  captionsEnabled = true,
  onToggleCaptions,
  className = 'h-[420px] w-full sm:h-[500px]',
  onInteractiveSelect,
}) {
  let content = null;
  let cameraPosition = [0, 1.0, 6.8];

  switch (visualType) {
    case 'number-universe':
      content = <NumberUniverseScene onSelectGroup={onInteractiveSelect} />;
      cameraPosition = [0, 1.35, 7.2];
      break;
    case 'euclid-blocks':
      if (visualConfig.isLongDivision) {
        content = <LongDivisionSliceScene config={visualConfig} currentStep={currentStep} />;
        cameraPosition = [0, 0.7, 6.8];
      } else {
        content = (
          <EuclidBlocksScene
            rounds={visualConfig.rounds}
            currentStep={currentStep}
            isTopicDemo={visualConfig.isTopicDemo}
            onSelectPart={onInteractiveSelect}
          />
        );
        cameraPosition = [0, 0.75, 6.7];
      }
      break;
    case 'modulo-wheel':
      content = (
        <ModuloWheelScene
          divisor={visualConfig.divisor || 6}
          oddOnly={Boolean(visualConfig.oddOnly)}
          mode={visualConfig.mode}
          currentStep={currentStep}
        />
      );
      cameraPosition = [0, 0.3, 6.6];
      break;
    case 'parade-grid':
      content = <ParadeGridScene currentStep={currentStep} />;
      cameraPosition = [0, 0.9, 7.2];
      break;
    case 'square-proof':
      content = (
        <SquareCubeProofScene
          mode={visualConfig.mode}
          divisor={visualConfig.divisor || 3}
          currentStep={currentStep}
        />
      );
      cameraPosition = [0, 0.7, 6.6];
      break;
    case 'consecutive-blocks':
      content = <ConsecutiveBlocksScene config={visualConfig} currentStep={currentStep} />;
      cameraPosition = [0, 0.5, 6.8];
      break;
    case 'prime-tree':
      content = (
        <PrimeFactorTreeScene
          number={visualConfig.number}
          splits={visualConfig.splits}
          primes={visualConfig.primes}
          currentStep={currentStep}
          onSelectNode={onInteractiveSelect}
        />
      );
      cameraPosition = [0, 0.25, 7.1];
      break;
    case 'hcf-lcm-venn':
      content = (
        <HcfLcmVennScene
          numbers={visualConfig.numbers}
          factors={visualConfig.factors}
          common={visualConfig.common}
          hcf={visualConfig.hcf}
          lcm={visualConfig.lcm}
          product={visualConfig.product}
          currentStep={currentStep}
        />
      );
      cameraPosition = [0, 0.35, 7.0];
      break;
    case 'formula-apps':
      content = <FormulaAppsScene config={visualConfig} currentStep={currentStep} />;
      cameraPosition = visualConfig.mode === 'circular-track' ? [0, 3.2, 6.0] : [0, 0.5, 6.6];
      break;
    case 'irrational-proof':
      content = (
        <IrrationalProofScene
          mode={visualConfig.mode}
          prime={visualConfig.prime}
          lhs={visualConfig.lhs}
          rhs={visualConfig.rhs}
          currentStep={currentStep}
          isTopicDemo={visualConfig.isTopicDemo}
        />
      );
      cameraPosition = [0, 0.7, 6.8];
      break;
    case 'decimal-conveyor':
      content = <DecimalConveyorScene config={visualConfig} currentStep={currentStep} />;
      cameraPosition = [0, 0.85, 6.8];
      break;
    case 'decimal-pattern':
      content = <DecimalPatternScene config={visualConfig} currentStep={currentStep} />;
      cameraPosition = [0, 0.5, 6.8];
      break;
    default:
      content = <NumberUniverseScene onSelectGroup={onInteractiveSelect} />;
  }

  return (
    <div className="relative">
      <LightSceneCanvas
        cameraPosition={cameraPosition}
        className={className}
        captionsEnabled={captionsEnabled}
        onToggleCaptions={onToggleCaptions}
      >
        <Suspense fallback={null}>{content}</Suspense>
      </LightSceneCanvas>

      <div className="pointer-events-none absolute top-3.5 left-3.5 rounded-xl border border-[#D1FAE5] bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#134E4A] shadow-sm backdrop-blur">
        Drag to rotate · Scroll to zoom · Click nodes
      </div>

      {captionsEnabled && actionCaption && (
        <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex justify-center">
          <div className="max-w-2xl rounded-xl border border-[#D1FAE5] bg-[#134E4A]/90 px-4 py-2 text-center text-xs font-medium text-white shadow-lg backdrop-blur-md sm:text-sm">
            {actionCaption}
          </div>
        </div>
      )}
    </div>
  );
}
