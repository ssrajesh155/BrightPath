import { useEffect, useState } from 'react';

/**
 * Keeps 3D performance smooth on regular student laptops and mobile devices
 * by capping device pixel ratio and tuning geometry segments on smaller screens.
 */
export function useDeviceQuality() {
  const [quality, setQuality] = useState(() => ({
    dpr: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 1.75) : 1.5,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  }));

  useEffect(() => {
    function handleResize() {
      const isMobile = window.innerWidth < 768;
      const maxDpr = isMobile ? 1.5 : 1.75;
      setQuality({
        dpr: Math.min(window.devicePixelRatio || 1, maxDpr),
        isMobile,
      });
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return quality;
}
