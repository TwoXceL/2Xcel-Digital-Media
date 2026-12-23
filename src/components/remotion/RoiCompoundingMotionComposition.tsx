import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const RoiCompoundingMotionComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Deterministic frame-based rotation & pulse
  const rotation = interpolate(frame, [0, 300], [0, 360], {
    extrapolateRight: 'extend',
  });

  const counterRotation = interpolate(frame, [0, 300], [360, 0], {
    extrapolateRight: 'extend',
  });

  const pulse = spring({
    frame: frame % 60,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const waveOffset = interpolate(frame, [0, 120], [0, 100], {
    extrapolateRight: 'extend',
  });

  return (
    <div 
      style={{
        width,
        height,
        background: 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg 
        viewBox="0 0 400 240" 
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="roiFlameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FE5000" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#00B0FF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#D5FF51" stopOpacity="0.8" />
          </linearGradient>
          
          <radialGradient id="roiCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FE5000" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#071D49" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Center Glow */}
        <circle cx="200" cy="120" r="100" fill="url(#roiCenterGlow)" />

        {/* Dynamic Growth Wave Grid Lines */}
        <path
          d="M 20 180 Q 100 160, 200 120 T 380 50"
          fill="none"
          stroke="#00B0FF"
          strokeWidth="2"
          strokeDasharray="6 4"
          strokeOpacity="0.4"
        />
        <path
          d="M 20 190 Q 120 140, 200 110 T 380 40"
          fill="none"
          stroke="#FE5000"
          strokeWidth="2.5"
          strokeOpacity="0.6"
        />

        {/* Orbital Ring 1: Clockwise */}
        <g transform={`translate(200, 120) rotate(${rotation})`}>
          <circle
            cx="0"
            cy="0"
            r="65"
            fill="none"
            stroke="url(#roiFlameGrad)"
            strokeWidth="1.5"
            strokeDasharray="18 12"
          />
          {/* Orbital Node: Flame */}
          <circle cx="65" cy="0" r="4" fill="#FE5000" />
          {/* Orbital Node: Cyan */}
          <circle cx="-65" cy="0" r="4" fill="#00B0FF" />
        </g>

        {/* Orbital Ring 2: Counter-Clockwise */}
        <g transform={`translate(200, 120) rotate(${counterRotation})`}>
          <circle
            cx="0"
            cy="0"
            r="42"
            fill="none"
            stroke="#D5FF51"
            strokeWidth="1"
            strokeDasharray="10 8"
            strokeOpacity="0.6"
          />
          {/* Orbital Node: Lime */}
          <circle cx="0" cy="42" r="3" fill="#D5FF51" />
          <circle cx="0" cy="-42" r="3" fill="#00B0FF" />
        </g>

        {/* Center Compounding Engine Core */}
        <circle 
          cx="200" 
          cy="120" 
          r={20 + pulse * 4} 
          fill="#071D49" 
          stroke="#FE5000" 
          strokeWidth="2" 
        />
        
        {/* Core Icon: Upward Compounding Growth Arrows */}
        <path
          d="M 194 125 L 200 115 L 206 125 M 200 116 L 200 127"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
