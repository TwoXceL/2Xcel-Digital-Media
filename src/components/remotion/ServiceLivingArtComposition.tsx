import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ServiceId } from '../../types';

export interface ServiceLivingArtProps {
  serviceId: ServiceId;
  imageSrc: string;
  frame?: number;
  fps?: number;
  durationInFrames?: number;
}

export const ServiceLivingArtComposition: React.FC<ServiceLivingArtProps> = ({
  serviceId,
  imageSrc,
  frame: propFrame,
  fps: propFps,
  durationInFrames: propDuration,
}) => {
  const frame = propFrame ?? 0;
  const fps = propFps ?? 30;
  const durationInFrames = propDuration ?? 90;

  // 1. Entrance spring & harmonic loop phases
  const powerUp = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 80 },
  });
  const effectivePowerUp = Math.max(0.88, powerUp);

  // 2. Smooth harmonic loop phase (0 -> 1 -> 0 over durationInFrames)
  const rad = (frame / durationInFrames) * Math.PI * 2;
  const pulse = (Math.sin(rad * 2) + 1) / 2; // 2 cycles per loop (0..1)
  const secondaryPulse = (Math.cos(rad * 3) + 1) / 2; // 3 cycles per loop (0..1)

  // Continuous dash offset for flowing data conduits
  const dashFlow = interpolate(frame, [0, durationInFrames], [200, 0]);
  const fastDashFlow = interpolate(frame, [0, durationInFrames], [400, 0]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: 'transparent',
      }}
    >
      {/* LAYER 1: STATIONARY BASE ARTWORK (Crisp high-resolution 3D isometric imagery) */}
      <img
        src={imageSrc}
        alt={serviceId}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 20%',
          opacity: 1,
          filter: 'brightness(1.04) contrast(1.06) saturate(1.12)',
        }}
      />

      {/* =====================================================================
          01. CUSTOM WEB DESIGN: LIVE SCROLLING WEBSITES + DIAGNOSTIC SCANLINE & CONDUITS
         ===================================================================== */}
      {serviceId === 'custom-web' && (() => {
        // Smooth back-and-forth website page scroll cycle inside the device viewports
        const webScrollCycle = Math.sin(rad); // -1 to 1
        const laptopScrollCycle = Math.sin(rad + 1.1); // slightly offset for natural multi-device feel

        // Monitor screen tilt vector (scrolling up/down along the isometric monitor plane)
        const monitorShiftX = webScrollCycle * -12;
        const monitorShiftY = webScrollCycle * -16;

        // Laptop screen vertical scroll vector
        const laptopShiftX = laptopScrollCycle * -2;
        const laptopShiftY = laptopScrollCycle * -10;

        // Live diagnostic scanline sweeping down the widescreen monitor
        const monitorScanY = interpolate((frame % 90) / 90, [0, 1], [140, 560]);

        return (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              opacity: effectivePowerUp,
            }}
          >
            {/* 1. WIDESCREEN DESKTOP MONITOR: Inner Website Viewport Scrolling */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                clipPath: 'polygon(37.2% 34.8%, 69.8% 10.6%, 86.1% 29.0%, 51.6% 56.6%)',
                overflow: 'hidden',
              }}
            >
              <img
                src={imageSrc}
                alt=""
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center center',
                  transformOrigin: '61% 33%',
                  transform: `scale(1.08) translate(${monitorShiftX}px, ${monitorShiftY}px)`,
                  filter: 'brightness(1.06) contrast(1.08)',
                }}
              />
            </div>

            {/* 2. LAPTOP SCREEN ("Smart Website"): Inner Website Viewport Scrolling */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                clipPath: 'polygon(15.7% 52.8%, 32.8% 37.5%, 34.5% 54.6%, 17.3% 71.4%)',
                overflow: 'hidden',
              }}
            >
              <img
                src={imageSrc}
                alt=""
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center center',
                  transformOrigin: '25% 54%',
                  transform: `scale(1.06) translate(${laptopShiftX}px, ${laptopShiftY}px)`,
                  filter: 'brightness(1.08) contrast(1.08)',
                }}
              />
            </div>
          </div>
        );
      })()}

      {/* LAYER 3: SERVICE-SPECIFIC PERSPECTIVE-MATCHED LIVING GRAPHICS */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: effectivePowerUp,
        }}
      >
        <defs>
          <radialGradient id="orangeSpot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FE5000" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FE5000" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FE5000" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cyanSpot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#00F0FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="emeraldSpot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#10B981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="conduitOrangeCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FE5000" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#00F0FF" />
          </linearGradient>

          <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* =====================================================================
            01. CUSTOM WEB DESIGN (Live Diagnostic Scan, Desk Conduits & Speed Telemetry)
           ===================================================================== */}
        {serviceId === 'custom-web' && (
          <g style={{ mixBlendMode: 'screen' }}>
            {/* Monitor Diagnostic Scanline Beam */}
            <line
              x1={780}
              y1={interpolate((frame % 90) / 90, [0, 1], [150, 560])}
              x2={1560}
              y2={interpolate((frame % 90) / 90, [0, 1], [150, 560])}
              stroke="#00F0FF"
              strokeWidth="2.5"
              opacity={0.35 + pulse * 0.25}
              filter="url(#neonGlow)"
            />

            {/* Desktop to Laptop Cross-Device Sync Conduit */}
            <path
              d="M 1180 690 L 860 805 L 560 835"
              fill="none"
              stroke="url(#conduitOrangeCyan)"
              strokeWidth="4"
              strokeDasharray="20 70"
              strokeDashoffset={fastDashFlow}
              filter="url(#neonGlow)"
            />

            {/* Desktop to Tablet & Phone Sync Conduit */}
            <path
              d="M 1180 690 L 1360 740 L 1520 880"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="4"
              strokeDasharray="18 65"
              strokeDashoffset={dashFlow}
              filter="url(#neonGlow)"
            />
            <path
              d="M 1360 740 L 1260 820"
              fill="none"
              stroke="#FE5000"
              strokeWidth="3.5"
              strokeDasharray="16 60"
              strokeDashoffset={fastDashFlow}
              filter="url(#neonGlow)"
            />


          </g>
        )}

        {/* =====================================================================
            02. AI VOICE AGENTS (Parametric Audio Equalizer & Live Transcription Scan)
           ===================================================================== */}
        {serviceId === 'ai-agents' && (
          <g style={{ mixBlendMode: 'screen' }}>
            {/* Central Vocal Core Ambient Light (cx: 962, cy: 405) */}
            <circle
              cx={962}
              cy={405}
              r={205 + pulse * 25}
              fill="url(#orangeSpot)"
              opacity={0.35 + pulse * 0.25}
            />

            {/* Expanding Acoustic Soundwave Rings Matched to Sphere */}
            {[0, 1, 2].map((ringIdx) => {
              const ringProgress = ((frame / durationInFrames) + ringIdx / 3) % 1;
              const r = interpolate(ringProgress, [0, 1], [185, 330]);
              const ringOpacity = interpolate(ringProgress, [0, 0.2, 1], [0, 0.65, 0]);
              return (
                <circle
                  key={ringIdx}
                  cx={962}
                  cy={405}
                  r={r}
                  fill="none"
                  stroke="#FE5000"
                  strokeWidth="3"
                  opacity={ringOpacity}
                  filter="url(#neonGlow)"
                />
              );
            })}

            {/* Dynamic Parametric Audio Waveform inside the Vocal Sphere */}
            <path
              d={`M 860 405 Q 890 ${405 - Math.sin(rad * 3) * 28}, 920 405 T 962 405 T 1004 405 T 1064 405`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              opacity={0.85}
              filter="url(#neonGlow)"
            />
            <path
              d={`M 875 405 Q 905 ${405 + Math.cos(rad * 4) * 24}, 940 405 T 980 405 T 1050 405`}
              fill="none"
              stroke="#FE5000"
              strokeWidth="3.5"
              opacity={0.75}
            />

            {/* Live Transcription Document Reading Scanline Beam */}
            <line
              x1={450}
              y1={interpolate((frame % 60) / 60, [0, 1], [220, 420])}
              x2={740}
              y2={interpolate((frame % 60) / 60, [0, 1], [220, 420])}
              stroke="#00F0FF"
              strokeWidth="2.5"
              opacity={0.45}
              filter="url(#neonGlow)"
            />

            {/* Isometric Signal Conduits to Speech Recognition & NLP Cards */}
            <path
              d="M 962 405 L 1380 260"
              stroke="url(#conduitOrangeCyan)"
              strokeWidth="4"
              strokeDasharray="20 100"
              strokeDashoffset={dashFlow}
              filter="url(#neonGlow)"
            />
            <path
              d="M 962 405 L 1220 710"
              stroke="url(#conduitOrangeCyan)"
              strokeWidth="4"
              strokeDasharray="20 100"
              strokeDashoffset={fastDashFlow}
              filter="url(#neonGlow)"
            />
            <path
              d="M 830 560 L 420 920"
              stroke="#00F0FF"
              strokeWidth="4"
              strokeDasharray="24 110"
              strokeDashoffset={dashFlow}
              filter="url(#neonGlow)"
            />


          </g>
        )}

        {/* =====================================================================
            03. SOCIAL MEDIA ENGINE (Broadcast Waves & Rising Engagement Particles)
           ===================================================================== */}
        {serviceId === 'social-distribution' && (
          <g style={{ mixBlendMode: 'screen' }}>
            {/* Central Smartphone Broadcast Core */}
            <ellipse
              cx={955}
              cy={435}
              rx={95 + pulse * 20}
              ry={165 + pulse * 25}
              fill="url(#orangeSpot)"
              opacity={0.45 + pulse * 0.25}
            />

            {/* Expanding Omnichannel Radar Broadcast Rings */}
            {[0, 1, 2].map((ringIdx) => {
              const ringProgress = ((frame / durationInFrames) + ringIdx / 3) % 1;
              const r = interpolate(ringProgress, [0, 1], [70, 360]);
              const ringOpacity = interpolate(ringProgress, [0, 0.25, 1], [0, 0.6, 0]);
              return (
                <circle
                  key={ringIdx}
                  cx={955}
                  cy={435}
                  r={r}
                  fill="none"
                  stroke={ringIdx % 2 === 0 ? '#FE5000' : '#00F0FF'}
                  strokeWidth="3"
                  opacity={ringOpacity}
                  filter="url(#neonGlow)"
                />
              );
            })}

            {/* Rising Engagement Reaction Particles (Floating Upward from Phone) */}
            {[0, 1, 2, 3].map((pIdx) => {
              const pProgress = ((frame / durationInFrames) + pIdx / 4) % 1;
              const px = 920 + (pIdx % 2 === 0 ? -35 : 45) + Math.sin(pProgress * Math.PI * 2) * 15;
              const py = interpolate(pProgress, [0, 1], [520, 240]);
              const popacity = interpolate(pProgress, [0, 0.3, 0.8, 1], [0, 0.85, 0.7, 0]);
              return (
                <g key={pIdx} transform={`translate(${px}, ${py})`} opacity={popacity}>
                  <circle r="6" fill={pIdx % 2 === 0 ? '#FE5000' : '#00F0FF'} filter="url(#neonGlow)" />
                </g>
              );
            })}

            {/* Flowing Distribution Conduits to Multi-Platform Social Arc */}
            <path
              d="M 990 410 C 1020 330, 960 280, 990 215"
              fill="none"
              stroke="#FE5000"
              strokeWidth="4.5"
              strokeDasharray="22 85"
              strokeDashoffset={fastDashFlow}
              filter="url(#neonGlow)"
            />
            <path
              d="M 1040 420 C 1120 350, 1080 290, 1130 230"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="4.5"
              strokeDasharray="22 85"
              strokeDashoffset={dashFlow}
              filter="url(#neonGlow)"
            />
            <path
              d="M 1090 445 C 1220 390, 1250 320, 1365 280"
              fill="none"
              stroke="#FE5000"
              strokeWidth="4.5"
              strokeDasharray="22 85"
              strokeDashoffset={fastDashFlow}
              filter="url(#neonGlow)"
            />


          </g>
        )}

        {/* =====================================================================
            04. VIDEO AD PRODUCTION (Live Timeline Scrubbing & Audio VU Meters)
           ===================================================================== */}
        {serviceId === 'ad-video' && (() => {
          // Playhead scrubbing along the multi-track video editing timeline
          const playheadX = interpolate((frame % 90) / 90, [0, 1], [680, 1280]);

          return (
            <g style={{ mixBlendMode: 'screen' }}>
              {/* Central Video Stream Glow Core */}
              <circle
                cx={960}
                cy={515}
                r={135 + pulse * 25}
                fill="url(#orangeSpot)"
                opacity={0.45 + pulse * 0.25}
              />

              {/* Live Editing Timeline Playhead */}
              <line
                x1={playheadX}
                y1={690}
                x2={playheadX}
                y2={830}
                stroke="#00F0FF"
                strokeWidth="3"
                filter="url(#neonGlow)"
              />
              <polygon
                points={`${playheadX - 6},684 ${playheadX + 6},684 ${playheadX},695`}
                fill="#00F0FF"
              />

              {/* Dynamic Audio Mixer Channel Equalizer VU Bars */}
              {[0, 1, 2, 3, 4, 5].map((bIdx) => {
                const barHeight = 14 + Math.abs(Math.sin(rad * 3 + bIdx * 1.2)) * 34;
                const bx = 620 + bIdx * 12;
                return (
                  <rect
                    key={bIdx}
                    x={bx}
                    y={820 - barHeight}
                    width="6"
                    height={barHeight}
                    rx="3"
                    fill={bIdx < 4 ? '#10B981' : bIdx === 4 ? '#FE5000' : '#00F0FF'}
                  />
                );
              })}

              {/* Streaming Render Pipeline Conduits */}
              <path
                d="M 945 500 C 890 360, 740 270, 520 130"
                fill="none"
                stroke="#FE5000"
                strokeWidth="6"
                strokeDasharray="30 90"
                strokeDashoffset={fastDashFlow}
                filter="url(#neonGlow)"
              />
              <path
                d="M 975 500 C 1030 360, 1180 270, 1410 110"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="6"
                strokeDasharray="30 90"
                strokeDashoffset={fastDashFlow}
                filter="url(#neonGlow)"
              />


            </g>
          );
        })()}

        {/* =====================================================================
            05. PAID AD MANAGEMENT (360° Tactical Radar Sweep & Acquisition Lock)
           ===================================================================== */}
        {serviceId === 'ad-management' && (() => {
          const radarAngle = (frame / durationInFrames) * Math.PI * 2;
          const radarSweepX = 1295 + Math.cos(radarAngle) * 190;
          const radarSweepY = 545 + Math.sin(radarAngle) * 145;

          return (
            <g style={{ mixBlendMode: 'screen' }}>
              {/* Ambient Radar Core Glow (1295, 545) */}
              <circle
                cx={1295}
                cy={545}
                r={190 + pulse * 20}
                fill="url(#cyanSpot)"
                opacity={0.35 + pulse * 0.2}
              />

              {/* Concentric Radar Grid Rings */}
              <ellipse
                cx={1295}
                cy={545}
                rx={190}
                ry={145}
                fill="none"
                stroke="#00F0FF"
                strokeWidth="2"
                opacity={0.45}
              />
              <ellipse
                cx={1295}
                cy={545}
                rx={110}
                ry={85}
                fill="none"
                stroke="#00F0FF"
                strokeWidth="1.5"
                opacity={0.35}
              />

              {/* 360° Rotating Tactical Radar Sweep Beam */}
              <line
                x1={1295}
                y1={545}
                x2={radarSweepX}
                y2={radarSweepY}
                stroke="#00F0FF"
                strokeWidth="3.5"
                filter="url(#neonGlow)"
              />

              {/* High-Intent Buyer Target Blips */}
              {[
                { x: 1220, y: 495, label: '98% INTENT' },
                { x: 1370, y: 515, label: 'HIGH VALUE' },
                { x: 1260, y: 605, label: 'ACTIVE' },
              ].map((tgt, tIdx) => {
                const targetPulse = Math.sin(rad * 3 + tIdx * 2);
                return (
                  <g key={tIdx} transform={`translate(${tgt.x}, ${tgt.y})`}>
                    <circle r={5 + targetPulse * 2} fill="#FE5000" filter="url(#neonGlow)" />
                    <rect
                      x="-12"
                      y="-12"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="#00F0FF"
                      strokeWidth="1.5"
                      opacity={0.6 + targetPulse * 0.3}
                    />
                  </g>
                );
              })}

              {/* Golden Lead Stream Cascading into the Booking Vault */}
              <path
                d="M 1340 530 L 1665 445"
                fill="none"
                stroke="#FE5000"
                strokeWidth="6"
                strokeDasharray="20 75"
                strokeDashoffset={fastDashFlow}
                filter="url(#neonGlow)"
              />
              <circle
                cx={1670}
                cy={445}
                r={105 + secondaryPulse * 20}
                fill="url(#orangeSpot)"
                opacity={0.45 + secondaryPulse * 0.25}
              />

              {/* ROAS 6.4x Highlight Pulse */}
              <ellipse
                cx={1545}
                cy={205}
                rx={180}
                ry={80}
                fill="url(#cyanSpot)"
                opacity={0.25 + pulse * 0.25}
              />
            </g>
          );
        })()}

        {/* =====================================================================
            06. FRACTIONAL CMO STRATEGY (Stepped Revenue Surge & Gyroscope Guidance)
           ===================================================================== */}
        {serviceId === 'enterprise-strategy' && (() => {
          // Sequential energy surges climbing the 3 revenue bars (Day 30 -> Day 60 -> Day 90)
          const barPhase = (frame % 90) / 90;
          const activeBarIdx = Math.floor(barPhase * 3);

          return (
            <g style={{ mixBlendMode: 'screen' }}>
              {/* Gyroscope Compass Core (cx: 962, cy: 375) */}
              <circle
                cx={962}
                cy={375}
                r={150 + pulse * 20}
                fill="url(#orangeSpot)"
                opacity={0.35 + pulse * 0.2}
              />

              {/* Counter-Rotating Gyroscope Heading Rings */}
              <g transform={`translate(962, 375) rotate(${(frame / durationInFrames) * 180})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={120}
                  fill="none"
                  stroke="#00F0FF"
                  strokeWidth="2.5"
                  strokeDasharray="30 60"
                  filter="url(#neonGlow)"
                />
              </g>
              <g transform={`translate(962, 375) rotate(${(frame / durationInFrames) * -120})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={95}
                  fill="none"
                  stroke="#FE5000"
                  strokeWidth="2.5"
                  strokeDasharray="20 45"
                />
              </g>

              {/* Stepped Energy Illuminating the 3D Orange Revenue Bars */}
              {[
                { x: 910, y: 680, label: 'DAY 30' },
                { x: 1080, y: 580, label: 'DAY 60' },
                { x: 1260, y: 460, label: 'DAY 90' },
              ].map((bar, bIdx) => {
                const isLit = activeBarIdx === bIdx;
                return (
                  <circle
                    key={bIdx}
                    cx={bar.x}
                    cy={bar.y}
                    r={isLit ? 95 : 65}
                    fill="url(#orangeSpot)"
                    opacity={isLit ? 0.55 : 0.25}
                  />
                );
              })}

              {/* 90-Day Growth Directional Trajectory Beam */}
              <path
                d="M 935 845 L 1525 635"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="5"
                strokeDasharray="28 90"
                strokeDashoffset={fastDashFlow}
                filter="url(#neonGlow)"
              />
            </g>
          );
        })()}

        {/* =====================================================================
            07. WORKFLOW AUTOMATIONS (High-Speed Conduits & Instant Response HUD)
           ===================================================================== */}
        {serviceId === 'automations-workflows' && (
          <g style={{ mixBlendMode: 'screen' }}>
            {/* Speed to Lead Neon Sign Glow */}
            <ellipse
              cx={985}
              cy={215}
              rx={195 + pulse * 20}
              ry={105 + pulse * 15}
              fill="url(#orangeSpot)"
              opacity={0.35 + pulse * 0.25}
            />

            {/* Central Microprocessor Core Glow (695, 515) */}
            <circle
              cx={695}
              cy={515}
              r={120 + secondaryPulse * 25}
              fill="url(#orangeSpot)"
              opacity={0.45 + secondaryPulse * 0.25}
            />

            {/* High-Speed Hydraulic Pipeline Conduits */}
            <path
              d="M 35 995 L 685 595 L 1030 785 L 1600 415"
              fill="none"
              stroke="url(#conduitOrangeCyan)"
              strokeWidth="8"
              strokeDasharray="32 100"
              strokeDashoffset={fastDashFlow}
              filter="url(#neonGlow)"
            />
            <path
              d="M 20 390 C 160 470, 250 560, 315 700"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="6"
              strokeDasharray="22 80"
              strokeDashoffset={dashFlow}
              filter="url(#neonGlow)"
            />

            {/* Calendar Booking Vault Glow */}
            <circle
              cx={1710}
              cy={435}
              r={100 + pulse * 20}
              fill="url(#orangeSpot)"
              opacity={0.35 + pulse * 0.3}
            />


          </g>
        )}

        {/* =====================================================================
            08. BUSINESS INTELLIGENCE (ARR Trendline Tracer & Waterfall Cascade)
           ===================================================================== */}
        {serviceId === 'business-intelligence' && (() => {
          // Coordinates along the live ARR/MRR trendline curve
          const trendPoints = [
            { x: 676, y: 645 },
            { x: 735, y: 585 },
            { x: 785, y: 590 },
            { x: 820, y: 555 },
            { x: 860, y: 515 },
            { x: 885, y: 540 },
            { x: 935, y: 475 },
            { x: 965, y: 495 },
            { x: 1010, y: 440 },
            { x: 1040, y: 405 },
          ];

          // Beacon point traveling smoothly along the trendline
          const tProgress = (frame % 90) / 90;
          const pointIdx = Math.floor(tProgress * (trendPoints.length - 1));
          const nextIdx = Math.min(pointIdx + 1, trendPoints.length - 1);
          const segmentProgress = (tProgress * (trendPoints.length - 1)) % 1;
          const beaconX = interpolate(segmentProgress, [0, 1], [trendPoints[pointIdx].x, trendPoints[nextIdx].x]);
          const beaconY = interpolate(segmentProgress, [0, 1], [trendPoints[pointIdx].y, trendPoints[nextIdx].y]);

          return (
            <g style={{ mixBlendMode: 'screen' }}>
              {/* Left Waterfall Total Bar Glow (30%, 49%) */}
              <ellipse
                cx={575}
                cy={520}
                rx={95 + pulse * 15}
                ry={180 + pulse * 20}
                fill="url(#orangeSpot)"
                opacity={0.28 + pulse * 0.14}
              />

              {/* Live ARR/MRR Cyan Trendline Pulse */}
              <path
                d="M 676 645 L 735 585 L 785 590 L 820 555 L 860 515 L 885 540 L 935 475 L 965 495 L 1010 440 L 1040 405"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="6"
                strokeDasharray="45 140"
                strokeDashoffset={fastDashFlow}
                filter="url(#neonGlow)"
              />

              {/* Glowing Beacon Tracking Along Trendline Peaks */}
              <circle
                cx={beaconX}
                cy={beaconY}
                r={7}
                fill="#FFFFFF"
                filter="url(#neonGlow)"
              />
              <circle
                cx={beaconX}
                cy={beaconY}
                r={16}
                fill="none"
                stroke="#00F0FF"
                strokeWidth="2"
                opacity={0.7}
              />

              {/* CAC & LTV:CAC 8.2x Gauge Glow */}
              <circle
                cx={1175}
                cy={535}
                r={145 + secondaryPulse * 18}
                fill="url(#cyanSpot)"
                opacity={0.25 + secondaryPulse * 0.15}
              />

              {/* Right Sankey Conversion Glow */}
              <ellipse
                cx={1650}
                cy={585}
                rx={140 + pulse * 20}
                ry={165 + pulse * 20}
                fill="url(#emeraldSpot)"
                opacity={0.28 + pulse * 0.14}
              />
            </g>
          );
        })()}
      </svg>
    </div>
  );
};
