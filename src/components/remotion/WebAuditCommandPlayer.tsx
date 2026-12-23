import React, { useEffect, useRef, useState } from 'react';
import { Player } from '@remotion/player';
import { WebAuditCommandComposition, WebAuditCommandProps } from './WebAuditCommandComposition';

interface WebAuditCommandPlayerProps extends WebAuditCommandProps {
  className?: string;
}

export const WebAuditCommandPlayer: React.FC<WebAuditCommandPlayerProps> = ({
  className = '',
  mode = 'story',
  storyPhaseOverride = 'auto',
  domain = 'yourcompany.com',
  overallScore = 94,
  grade = 'A',
  themeColor = '#22C55E',
  ttfbMs = 240,
  speedScore = 96,
  attributionScore = 95,
  aiScore = 94,
  securityScore = 98,
  revenueImpactMonthly = 16400,
  trackingNumber = 'XL-11-001',
  scanProgress = 65,
  mobileResponsive = true,
  hasGoogleAnalytics = true,
  hasMetaPixel = true,
  hasJsonLd = true,
  hasDescription = true,
  isHttps = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({
    width: 420,
    height: 480,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width) > 0 ? Math.round(rect.width) : 420;
      const h = Math.round(rect.height) > 0 ? Math.round(rect.height) : 480;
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
      className={`relative rounded-xl overflow-hidden pointer-events-none select-none ${className}`}
    >
      <Player
        component={WebAuditCommandComposition}
        inputProps={{
          mode,
          storyPhaseOverride,
          domain,
          overallScore,
          grade,
          themeColor,
          ttfbMs,
          speedScore,
          attributionScore,
          aiScore,
          securityScore,
          revenueImpactMonthly,
          trackingNumber,
          scanProgress,
          mobileResponsive,
          hasGoogleAnalytics,
          hasMetaPixel,
          hasJsonLd,
          hasDescription,
          isHttps,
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
