import React, { useState, useEffect, useRef } from 'react';
import { ServiceLivingArtComposition } from './ServiceLivingArtComposition';
import { ServiceId } from '../../types';

interface ServiceLivingArtPlayerProps {
  serviceId: ServiceId;
  imageSrc: string;
  isActive?: boolean;
  className?: string;
}

export const ServiceLivingArtPlayer: React.FC<ServiceLivingArtPlayerProps> = React.memo(({
  serviceId,
  imageSrc,
  isActive = false,
  className = '',
}) => {
  const [frame, setFrame] = useState<number>(0);
  const frameRef = useRef<number>(0);

  // Smooth 30fps animation loop driving the living art conduits ONLY WHEN ACTIVE
  // On mobile or touch devices, preserves a crisp stationary canvas to eliminate compositor flashing
  useEffect(() => {
    if (!isActive) return;

    const isMobileDevice = typeof window !== 'undefined' && (
      window.innerWidth < 1024 ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0
    );

    if (isMobileDevice) {
      setFrame(0);
      return;
    }

    let animId: number | null = null;
    const startTimer = window.setTimeout(() => {
      let lastTime = performance.now();
      const frameInterval = 1000 / 30; // 30 fps

      const tick = (currentTime: number) => {
        const delta = currentTime - lastTime;
        if (delta >= frameInterval) {
          lastTime = currentTime - (delta % frameInterval);
          frameRef.current = (frameRef.current + 1) % 90;
          setFrame(frameRef.current);
        }
        animId = requestAnimationFrame(tick);
      };

      animId = requestAnimationFrame(tick);
    }, 300);

    return () => {
      window.clearTimeout(startTimer);
      if (animId !== null) {
        cancelAnimationFrame(animId);
      }
    };
  }, [isActive]);

  return (
    <div className={`relative w-full h-full overflow-hidden pointer-events-none select-none ${className}`}>
      <ServiceLivingArtComposition
        serviceId={serviceId}
        imageSrc={imageSrc}
        frame={frame}
        fps={30}
        durationInFrames={90}
      />
    </div>
  );
});
