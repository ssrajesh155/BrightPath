import { Component, Suspense, useCallback, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Bloom, EffectComposer, SMAA } from '@react-three/postprocessing';
import gsap from 'gsap';
import { Camera, Captions, Gauge, Maximize2, Minimize2, ZoomIn } from 'lucide-react';
import { useDeviceQuality } from '../../hooks/useDeviceQuality';

const QUALITY_LEVELS = ['low', 'medium', 'high'];

class PostFxBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

/**
 * Bright Laboratory 3D Viewport for Science simulations.
 * Supports Low / Medium / High graphics quality, Rotate, Zoom, Pan,
 * Close-Up Focus, Reset View, Fullscreen, and Captions toggle.
 */
export function LightSceneCanvas({
  children,
  cameraPosition = [0, 1.55, 6.4],
  closeupPosition = [0.65, 1.05, 3.8],
  fov = 40,
  className = 'h-[400px] w-full sm:h-[480px]',
  minDistance = 2.6,
  maxDistance = 11.5,
  captionsEnabled = true,
  onToggleCaptions,
}) {
  const { dpr, isMobile } = useDeviceQuality();
  const [quality, setQuality] = useState(isMobile ? 'low' : 'high');
  const [isCloseup, setIsCloseup] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);

  const animateCamera = useCallback((pos, target = [0, 0, 0]) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;

    gsap.to(cam.position, {
      x: pos[0],
      y: pos[1],
      z: pos[2],
      duration: 0.65,
      ease: 'power2.out',
    });
    gsap.to(ctrl.target, {
      x: target[0],
      y: target[1],
      z: target[2],
      duration: 0.65,
      ease: 'power2.out',
      onUpdate: () => ctrl.update(),
    });
  }, []);

  const handleResetView = useCallback(() => {
    setIsCloseup(false);
    animateCamera(cameraPosition, [0, 0, 0]);
  }, [animateCamera, cameraPosition]);

  const handleToggleCloseup = useCallback(() => {
    const next = !isCloseup;
    setIsCloseup(next);
    animateCamera(next ? closeupPosition : cameraPosition, [0, next ? 0.25 : 0, 0]);
  }, [animateCamera, cameraPosition, closeupPosition, isCloseup]);

  const handleCycleQuality = useCallback(() => {
    setQuality((prev) => QUALITY_LEVELS[(QUALITY_LEVELS.indexOf(prev) + 1) % QUALITY_LEVELS.length]);
  }, []);

  const handleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  const effectiveDpr =
    quality === 'low' ? [1, 1] : quality === 'medium' ? [1, Math.min(dpr, 1.35)] : [1, dpr];
  const shadowsEnabled = quality !== 'low';
  const shadowSize = quality === 'high' ? 1024 : 512;

  return (
    <div
      ref={containerRef}
      className={`bp-stage-box relative overflow-hidden rounded-3xl ${
        isFullscreen ? 'h-screen w-screen rounded-none' : className
      }`}
    >
      <Canvas
        dpr={effectiveDpr}
        shadows={shadowsEnabled}
        camera={{ position: cameraPosition, fov }}
        gl={{ antialias: quality !== 'low', alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ camera }) => {
          cameraRef.current = camera;
        }}
      >
        <ambientLight intensity={0.85} color="#ffffff" />
        <hemisphereLight args={['#ECFDF5', '#E2E8F0', 0.68]} />
        <directionalLight
          position={[5, 8, 6]}
          intensity={1.35}
          color="#FFFBEB"
          castShadow={shadowsEnabled}
          shadow-mapSize-width={shadowSize}
          shadow-mapSize-height={shadowSize}
        />
        <directionalLight position={[-5, 3, -4]} intensity={0.5} color="#D1FAE5" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.75, 0]} receiveShadow>
          <planeGeometry args={[24, 18]} />
          <meshStandardMaterial color="#ECFDF5" roughness={0.85} metalness={0.02} transparent opacity={0.55} />
        </mesh>
        {quality === 'high' && (
          <gridHelper args={[16, 16, '#A7F3D0', '#D1FAE5']} position={[0, -1.74, 0]} />
        )}

        <Suspense fallback={null}>{children}</Suspense>

        {quality === 'high' && !isMobile && (
          <PostFxBoundary>
            <EffectComposer multisampling={0}>
              <Bloom mipmapBlur intensity={0.22} luminanceThreshold={0.92} luminanceSmoothing={0.25} />
              <SMAA />
            </EffectComposer>
          </PostFxBoundary>
        )}

        <OrbitControls
          ref={controlsRef}
          enablePan
          enableZoom
          minDistance={minDistance}
          maxDistance={maxDistance}
          maxPolarAngle={Math.PI / 2 + 0.08}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>

      {/* Top-Right Camera & Quality Controls */}
      <div className="absolute top-3 right-3 z-10 flex flex-wrap items-center justify-end gap-1.5">
        {onToggleCaptions && (
          <button
            type="button"
            onClick={onToggleCaptions}
            title="Toggle captions"
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur transition ${
              captionsEnabled
                ? 'border-[#D1FAE5] bg-[#ECFDF5]/95 text-[#0F766E]'
                : 'border-[#D1FAE5] bg-white/95 text-[#64748B]'
            }`}
          >
            <Captions className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Captions</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleToggleCloseup}
          title="Close-up inspection"
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur transition ${
            isCloseup
              ? 'border-[#10B981] bg-[#ECFDF5]/95 text-[#0F766E]'
              : 'border-[#D1FAE5] bg-white/95 text-[#134E4A] hover:border-[#10B981]'
          }`}
        >
          <ZoomIn className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{isCloseup ? 'Overview' : 'Close-Up'}</span>
        </button>

        <button
          type="button"
          onClick={handleCycleQuality}
          title="Cycle graphics quality (Low / Medium / High)"
          className="inline-flex items-center gap-1 rounded-lg border border-[#D1FAE5] bg-white/95 px-2.5 py-1 text-[11px] font-semibold capitalize text-[#134E4A] shadow-sm backdrop-blur transition hover:border-[#10B981]"
        >
          <Gauge className="h-3.5 w-3.5" />
          {quality}
        </button>

        <button
          type="button"
          onClick={handleResetView}
          title="Reset camera view"
          className="inline-flex items-center gap-1 rounded-lg border border-[#D1FAE5] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#134E4A] shadow-sm backdrop-blur transition hover:border-[#10B981] hover:text-[#0F766E]"
        >
          <Camera className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          title="Toggle Fullscreen"
          className="inline-flex items-center justify-center rounded-lg border border-[#D1FAE5] bg-white/95 p-1.5 text-[#134E4A] shadow-sm backdrop-blur transition hover:border-[#10B981]"
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
