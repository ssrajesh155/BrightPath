import { Atom3D } from './ChemistryPrimitives';
import { GLBModelLoader } from '../../../components/three/GLBModelLoader';

/**
 * Reusable AtomModel component: loads Blender GLB atom when available,
 * falling back cleanly to PBR CPK Atom3D sphere.
 */
export function AtomModel({ element = 'O', position = [0, 0, 0], glbUrl = null, scale = 1, highlight = false }) {
  const procedural = <Atom3D element={element} position={position} scale={scale} highlight={highlight} />;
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
