import { lazy, Suspense } from 'react';
import { LightSceneCanvas } from '../../../components/three/LightSceneCanvas';
import { ATOM_PALETTE } from '../metadata';

const Module1ChemicalReaction3D = lazy(() =>
  import('../chemistry/Module1ChemicalReaction3D').then((m) => ({
    default: m.Module1ChemicalReaction3D,
  }))
);
const WaterMoleculeDemo3D = lazy(() =>
  import('../chemistry/WaterMoleculeDemo3D').then((m) => ({
    default: m.WaterMoleculeDemo3D,
  }))
);
const BalancingReaction3D = lazy(() =>
  import('../chemistry/ReactionScenes3D').then((m) => ({ default: m.BalancingReaction3D }))
);
const RedoxPbOCarbon3D = lazy(() =>
  import('../chemistry/ReactionScenes3D').then((m) => ({ default: m.RedoxPbOCarbon3D }))
);
const CombinationBeaker3D = lazy(() =>
  import('../chemistry/LabApparatusScenes3D').then((m) => ({ default: m.CombinationBeaker3D }))
);
const DecompositionLab3D = lazy(() =>
  import('../chemistry/LabApparatusScenes3D').then((m) => ({ default: m.DecompositionLab3D }))
);
const DisplacementLab3D = lazy(() =>
  import('../chemistry/LabApparatusScenes3D').then((m) => ({ default: m.DisplacementLab3D }))
);
const DoubleDisplacement3D = lazy(() =>
  import('../chemistry/LabApparatusScenes3D').then((m) => ({ default: m.DoubleDisplacement3D }))
);
const CopperRedoxDish3D = lazy(() =>
  import('../chemistry/LabApparatusScenes3D').then((m) => ({ default: m.CopperRedoxDish3D }))
);
const CorrosionRust3D = lazy(() =>
  import('../chemistry/LabApparatusScenes3D').then((m) => ({ default: m.CorrosionRust3D }))
);
const RancidityPack3D = lazy(() =>
  import('../chemistry/LabApparatusScenes3D').then((m) => ({ default: m.RancidityPack3D }))
);

/**
 * Bright Educational 3D Chemistry Stage for Science Chapter 1.
 */
export function ScienceVisualStage({
  visualType,
  visualProps = {},
  legendElements = ['Mg', 'O', 'H', 'C', 'Pb'],
  actionCaption = '',
  captionsEnabled = true,
  onToggleCaptions,
  onSelectPart,
  className = 'h-[390px] w-full sm:h-[470px]',
}) {
  let content = null;
  const cameraPosition = [0, 1.05, 7.6];

  switch (visualType) {
    case 'water-demo':
      content = <WaterMoleculeDemo3D {...visualProps} onSelectPart={onSelectPart} />;
      break;
    case 'mg-combustion':
      content = <Module1ChemicalReaction3D {...visualProps} onSelectPart={onSelectPart} />;
      break;
    case 'balancing-h2o':
      content = <BalancingReaction3D {...visualProps} />;
      break;
    case 'redox-pbo-c':
      content = <RedoxPbOCarbon3D {...visualProps} />;
      break;
    case 'combination-beaker':
      content = <CombinationBeaker3D {...visualProps} />;
      break;
    case 'decomposition-lab':
      content = <DecompositionLab3D {...visualProps} />;
      break;
    case 'displacement-lab':
      content = <DisplacementLab3D {...visualProps} />;
      break;
    case 'double-displacement':
      content = <DoubleDisplacement3D {...visualProps} />;
      break;
    case 'copper-redox':
      content = <CopperRedoxDish3D {...visualProps} />;
      break;
    case 'corrosion-rust':
      content = <CorrosionRust3D {...visualProps} />;
      break;
    case 'rancidity-pack':
      content = <RancidityPack3D {...visualProps} />;
      break;
    default:
      content = <Module1ChemicalReaction3D {...visualProps} onSelectPart={onSelectPart} />;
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

      {/* Consistent Light CPK Atom Colour Legend */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/70 bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-sm backdrop-blur">
        <span className="text-slate-500">Atoms:</span>
        {legendElements.map((el) => {
          const spec = ATOM_PALETTE[el];
          if (!spec) return null;
          return (
            <span key={el} className="inline-flex items-center gap-1">
              <i
                className="inline-block h-2.5 w-2.5 rounded-full border border-slate-400/50"
                style={{ backgroundColor: spec.color }}
              />
              {spec.symbol}
            </span>
          );
        })}
      </div>

      {/* Reference-style Bottom-Center Caption Bar inside 3D Box */}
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
