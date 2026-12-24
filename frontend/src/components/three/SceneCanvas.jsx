import { Suspense, useCallback, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import gsap from 'gsap';
import { Camera, Gauge } from 'lucide-react';
import { useDeviceQuality } from '../../hooks/useDeviceQuality';

/**
 * Shared responsive React Three Fiber viewport for BrightPath.
 * Provides lighting, soft depth stage, OrbitControls ref, Reset Camera,
 * DPR capping, and a Lite/HQ performance toggle for ordinary laptops & mobile.
 */
export function SceneCanvas({
  children,
  cameraPosition = [0, 1.4, 7.0],
  fov = 42,
  className = 'h-[420px] w-full',
  enableZoom = true,
  autoRotate = false,
  autoRotateSpeed = 0.6,
  minDistance = 3.5,
  maxDistance = 12,
  showStageOverlay = true,
}) {
  const { dpr, isMobile } = useDeviceQuality();
  const [liteMode, setLiteMode] = useState(isMobile);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);

  const handleResetCamera = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;

    gsap.to(cam.position, {
      x: cameraPosition[0],
      y: cameraPosition[1],
      z: cameraPosition[2],
      duration: 0.65,
      ease: 'power2.out',
    });
    gsap.to(ctrl.target, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.65,
      ease: 'power2.out',
      onUpdate: () => ctrl.update(),
    });
  }, [cameraPosition]);

  const effectiveDpr = liteMode ? [1, 1.15] : [1, dpr];

  return (
    <div className={`relative overflow-hidden rounded-2xl ${className}`}>
      <Canvas
        dpr={effectiveDpr}
        shadows={!liteMode}
        camera={{ position: cameraPosition, fov }}
        gl={{ antialias: !liteMode, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ camera }) => {
          cameraRef.current = camera;
        }}
      >
        <ambientLight intensity={0.62} />
        <directionalLight
          position={[6, 8, 5]}
          intensity={1.35}
          color="#ffffff"
          castShadow={!liteMode}
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />
        <directionalLight position={[-6, -2, -4]} intensity={0.55} color="#22d3ee" />
        <pointLight position={[0, 4, 2]} intensity={0.8} color="#818cf8" distance={14} />

        {/* Subtle spatial grid floor for realistic 3D depth */}
        {!liteMode && (
          <gridHelper args={[14, 14, '#1E3A5F', '#14233C']} position={[0, -2.35, 0]} />
        )}

        <Suspense fallback={null}>{children}</Suspense>

        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom={enableZoom}
          autoRotate={autoRotate}
          autoRotateSpeed={autoRotateSpeed}
          minDistance={minDistance}
          maxDistance={maxDistance}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>

      {showStageOverlay && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLiteMode((m) => !m)}
            title="Switch between High Quality and Lite Performance mode"
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold backdrop-blur transition ${
              liteMode
                ? 'border-amber-500/40 bg-amber-950/80 text-amber-200'
                : 'border-slate-700/80 bg-slate-950/80 text-slate-300 hover:border-cyan-400/50'
            }`}
          >
            <Gauge className="h-3.5 w-3.5" />
            {liteMode ? 'Lite' : 'HQ'}
          </button>

          <button
            type="button"
            onClick={handleResetCamera}
            title="Reset 3D camera view"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur transition hover:border-cyan-400/60 hover:text-cyan-300"
          >
            <Camera className="h-3.5 w-3.5" />
            Reset View
          </button>
        </div>
      )}
    </div>
  );
}
