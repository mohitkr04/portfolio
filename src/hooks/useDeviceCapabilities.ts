import { useEffect, useState } from 'react';

interface DeviceCapabilities {
  reducedMotion: boolean;
  isLowPower: boolean;
  isTouch: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
    reducedMotion: false,
    isLowPower: false,
    isTouch: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');

    const evaluate = () => {
      const cores = navigator.hardwareConcurrency ?? 8;
      setCapabilities({
        reducedMotion: motionQuery.matches,
        isLowPower: mobileQuery.matches || cores <= 4,
        isTouch: coarseQuery.matches || 'ontouchstart' in window,
      });
    };

    evaluate();
    motionQuery.addEventListener('change', evaluate);
    mobileQuery.addEventListener('change', evaluate);
    coarseQuery.addEventListener('change', evaluate);

    return () => {
      motionQuery.removeEventListener('change', evaluate);
      mobileQuery.removeEventListener('change', evaluate);
      coarseQuery.removeEventListener('change', evaluate);
    };
  }, []);

  return capabilities;
}
