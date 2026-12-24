import { GLBModelLoader } from '../../../components/three/GLBModelLoader';

/**
 * Reusable bright LaboratoryEnvironment bench & apparatus anchor.
 * Loads Blender-exported lab_bench_light.glb with clean oak bench fallback.
 */
export function LaboratoryEnvironment({ position = [-1.45, -1.68, 0] }) {
  const proceduralBench = (
    <mesh position={position} receiveShadow>
      <boxGeometry args={[3.2, 0.12, 2.2]} />
      <meshStandardMaterial color="#D6B892" roughness={0.65} />
    </mesh>
  );

  return (
    <GLBModelLoader
      url="/models/laboratory/lab_bench_light.glb"
      position={position}
      fallback={proceduralBench}
    />
  );
}
