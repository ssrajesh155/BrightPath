import { Component, Suspense, useEffect, useState } from 'react';
import { Clone, useAnimations, useGLTF } from '@react-three/drei';

let manifestPromise = null;
let cachedExported = null;

function getExportedModels() {
  if (cachedExported) return Promise.resolve(cachedExported);
  if (!manifestPromise) {
    manifestPromise = fetch(`${import.meta.env.BASE_URL}models/manifest.json`)
      .then((r) => (r.ok ? r.json() : { exported: [] }))
      .then((data) => {
        cachedExported = new Set(data.exported || []);
        return cachedExported;
      })
      .catch(() => {
        cachedExported = new Set();
        return cachedExported;
      });
  }
  return manifestPromise;
}

class GlbErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function GlbSceneContent({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  clipName,
  wireframe = false,
  onClick,
}) {
  const { scene, animations } = useGLTF(url, true, true);
  const { actions } = useAnimations(animations, scene);

  useEffect(() => {
    scene?.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => {
            if (m && 'wireframe' in m) m.wireframe = wireframe;
          });
        } else if ('wireframe' in obj.material) {
          obj.material.wireframe = wireframe;
        }
      }
    });
  }, [scene, wireframe]);

  useEffect(() => {
    if (clipName && actions[clipName]) {
      actions[clipName].reset().fadeIn(0.25).play();
    }
    return () => {
      if (clipName && actions[clipName]) {
        actions[clipName].fadeOut(0.2);
      }
    };
  }, [actions, clipName]);

  useEffect(() => {
    return () => {
      scene?.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose?.());
          } else {
            obj.material?.dispose?.();
          }
        }
      });
      useGLTF.clear(url);
    };
  }, [scene, url]);

  return (
    <group position={position} rotation={rotation} scale={scale} onClick={onClick}>
      <Clone object={scene} castShadow receiveShadow />
    </group>
  );
}

/**
 * Reusable Blender GLB/GLTF Model Loader.
 * Checks /models/manifest.json first so missing exports fall back cleanly to procedural 3D
 * without console errors; loads real Blender .glb files automatically once exported.
 */
export function GLBModelLoader({ url, fallback = null, ...props }) {
  const [available, setAvailable] = useState(() =>
    cachedExported ? cachedExported.has(url) : false
  );

  useEffect(() => {
    let active = true;
    getExportedModels().then((set) => {
      if (active) setAvailable(set.has(url));
    });
    return () => {
      active = false;
    };
  }, [url]);

  if (!available) {
    return fallback;
  }

  return (
    <GlbErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GlbSceneContent url={url} {...props} />
      </Suspense>
    </GlbErrorBoundary>
  );
}
