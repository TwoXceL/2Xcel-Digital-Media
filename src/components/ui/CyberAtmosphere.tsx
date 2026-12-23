import React from 'react';
import { HexagonHoneycombGrid } from './HexagonHoneycombGrid';

interface CyberAtmosphereProps {
  theme?: 'dark' | 'light';
}

export const CyberAtmosphere: React.FC<CyberAtmosphereProps> = ({ theme = 'dark' }) => {
  const isLight = theme === 'light';

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <HexagonHoneycombGrid theme={theme} />

      {/* Recessed Depth Vignette: Darkens/blends inner center behind foreground content */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-300"
        style={{
          background: isLight
            ? 'radial-gradient(ellipse at 50% 50%, rgba(248, 250, 252, 0.9) 0%, rgba(248, 250, 252, 0.45) 65%, rgba(248, 250, 252, 0.1) 100%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 65%, rgba(0,0,0,0.15) 100%)',
        }}
      />
      {/* Left & Right Outermost Edge Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-300"
        style={{
          background: isLight
            ? 'linear-gradient(to right, rgba(7, 37, 61, 0.05) 0%, transparent 12%, transparent 88%, rgba(7, 37, 61, 0.05) 100%)'
            : 'linear-gradient(to right, rgba(0,0,0,0.35) 0%, transparent 12%, transparent 88%, rgba(0,0,0,0.35) 100%)',
        }}
      />
    </div>
  );
};
