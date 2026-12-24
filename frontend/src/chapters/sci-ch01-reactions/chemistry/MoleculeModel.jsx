import { Molecule3D } from './ChemistryPrimitives';
import { GLBModelLoader } from '../../../components/three/GLBModelLoader';

/**
 * Reusable MoleculeModel component: prefers Blender-exported GLB when provided,
 * with automatic procedural fallback so every scene always renders reliably.
 */
export function MoleculeModel({ formula = 'H2O', position = [0, 0, 0], scale = 1, glbUrl = null, highlight = false }) {
  const procedural = <Molecule3D formula={formula} position={position} scale={scale} highlight={highlight} />;
  if (!glbUrl) return procedural;

  return (
    <GLBModelLoader
      url={glbUrl}
      position={position}
      scale={scale}
      fallback={procedural}
    />
  );
}
