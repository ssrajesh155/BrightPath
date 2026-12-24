import { GLBModelLoader } from '../../../components/three/GLBModelLoader';

/**
 * Reusable bright LaboratoryEnvironment bench & apparatus anchor.
 * Loads Blender-exported lab_bench_light.glb with clean oak bench fallback.
 */
export function LaboratoryEnvironment({ position = [-1.45, -1.68, 0] }) {
  const proceduralBench = (
    <group position={position}>
      <mesh receiveShadow castShadow>
        <boxGeometry args={[3.4, 0.14, 2.3]} />
        <meshPhysicalMaterial color="#A67C52" roughness={0.55} clearcoat={0.25} />
      </mesh>
      <mesh position={[0, -0.075, 0]}>
        <boxGeometry args={[3.46, 0.04, 2.36]} />
        <meshStandardMaterial color="#134E4A" metalness={0.35} roughness={0.4} />
      </mesh>
    </group>
  );

  return (
    <GLBModelLoader
      url="/models/laboratory/lab_bench_light.glb"
      position={position}
      fallback={proceduralBench}
    />
  );
}
