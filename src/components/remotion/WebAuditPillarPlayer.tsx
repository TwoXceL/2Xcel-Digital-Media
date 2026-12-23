import React, { useEffect, useRef, useState } from 'react';
import { Player } from '@remotion/player';
import { WebAuditPillarComposition, WebAuditPillarProps } from './WebAuditPillarComposition';

interface WebAuditPillarPlayerProps extends WebAuditPillarProps {
  className?: string;
}

export const WebAuditPillarPlayer: React.FC<WebAuditPillarPlayerProps> = ({
  className = '',
  pillar,
  mode = 'story',
  storyPhaseOverride = 'auto',
  domain = 'yourcompany.com',
  ttfbMs = 240,
  mobileResponsive = true,
  h1Count = 1,
  totalImages = 18,
  missingAltCount = 0,
  hasGoogleAnalytics = true,
  hasMetaPixel = true,
  hasTikTokPixel = false,
  hasJsonLd = true,
  titleText = 'High-Speed Conversion Architecture',
  hasDescription = true,
  isHttps = true,
  hasHsts = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({
    width: 480,
    height: 270,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(190, Math.round(rect.height));
      setDimensions((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative rounded-xl overflow-hidden border border-white/10 pointer-events-none select-none ${className}`}
    >
      <Player
        component={WebAuditPillarComposition}
        inputProps={{
          pillar,
          mode,
          storyPhaseOverride,
          domain,
          ttfbMs,
          mobileResponsive,
          h1Count,
          totalImages,
          missingAltCount,
          hasGoogleAnalytics,
          hasMetaPixel,
          hasTikTokPixel,
          hasJsonLd,
          titleText,
          hasDescription,
          isHttps,
          hasHsts,
        }}
        durationInFrames={360}
        compositionWidth={dimensions.width}
        compositionHeight={dimensions.height}
        fps={30}
        style={{
          width: '100%',
          height: '100%',
        }}
        autoPlay
        loop
        controls={false}
      />
    </div>
  );
};
