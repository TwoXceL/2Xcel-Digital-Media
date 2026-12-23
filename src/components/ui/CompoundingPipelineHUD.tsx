import React from 'react';
import { 
  CodeBoldDuotoneIcon,
  CallChatBoldDuotoneIcon,
  VideocameraRecordBoldDuotoneIcon,
  ChartSquareBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  LayersMinimalisticBoldDuotoneIcon,
  ServerBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon
} from '@solar-icons/react';

interface CompoundingPipelineHUDProps {
  activeModuleIndex: number; // 0 to 7
  onSelectModule?: (index: number) => void;
  className?: string;
}

interface ModuleMeta {
  index: number;
  label: string;
  metric: string;
  subMetric: string;
  timeline: string;
  icon: React.ComponentType<{ className?: string; size?: number | string }>;
  angle: number; // in degrees for circular orbital layout
}

export const CompoundingPipelineHUD: React.FC<CompoundingPipelineHUDProps> = ({
  activeModuleIndex,
  onSelectModule,
  className = '',
}) => {
  // 8 Integrated System Modules with Plain-English Business Outcomes
  const modules: ModuleMeta[] = [
    {
      index: 0,
      label: 'Custom Web Design',
      metric: '+38% Booked Calls',
      subMetric: 'Sub-Second Speed',
      timeline: '14-21 Day Launch',
      icon: CodeBoldDuotoneIcon,
      angle: -90, // Top
    },
    {
      index: 1,
      label: '24/7 Voice Agents',
      metric: 'Zero Missed Calls',
      subMetric: 'Answered on Ring 1',
      timeline: '10-14 Day Launch',
      icon: CallChatBoldDuotoneIcon,
      angle: -45, // Top Right
    },
    {
      index: 2,
      label: 'Social Media Engine',
      metric: '30 Videos / Mo',
      subMetric: 'From 1 Monthly Call',
      timeline: '5-Day Turnaround',
      icon: LayersMinimalisticBoldDuotoneIcon,
      angle: 0, // Right
    },
    {
      index: 3,
      label: 'Video Ad Production',
      metric: 'Lower Cost Per Lead',
      subMetric: 'Scroll-Stopping Ads',
      timeline: '7-10 Day Delivery',
      icon: VideocameraRecordBoldDuotoneIcon,
      angle: 45, // Bottom Right
    },
    {
      index: 4,
      label: 'Paid Ad Management',
      metric: 'Daily Buyer Leads',
      subMetric: 'Google & Meta Ads',
      timeline: '7-Day Campaign Build',
      icon: ChartSquareBoldDuotoneIcon,
      angle: 90, // Bottom
    },
    {
      index: 5,
      label: 'Fractional CMO',
      metric: 'Higher Profit Margins',
      subMetric: '90-Day Growth Plan',
      timeline: '10-Day Roadmap',
      icon: ShieldCheckBoldDuotoneIcon,
      angle: 135, // Bottom Left
    },
    {
      index: 6,
      label: 'Lead Automations',
      metric: 'Under 60s Reply',
      subMetric: 'Instant Text & CRM',
      timeline: '7-10 Day Setup',
      icon: BoltBoldDuotoneIcon,
      angle: 180, // Left
    },
    {
      index: 7,
      label: 'Revenue Dashboards',
      metric: 'Live Ad Spend ROI',
      subMetric: 'Every Dollar Tracked',
      timeline: '10-14 Day Setup',
      icon: ServerBoldDuotoneIcon,
      angle: 225, // Top Left
    },
  ];

  const currentModule = modules[activeModuleIndex] || modules[0];
  const activeCount = Math.min(Math.max(activeModuleIndex + 1, 1), 8);
  const CurrentIcon = currentModule.icon;

  // SVG dimensions for the circular HUD
  const size = 520;
  const center = size / 2;
  const orbitalRadius = 195;

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      
      {/* HUD CONTAINER WITH AMBIENT GLOW */}
      <div className="relative w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] lg:w-[500px] lg:h-[500px] xl:w-[540px] xl:h-[540px] flex items-center justify-center">
        
        {/* SVG ORBITAL CIRCUIT & ROTATING TELEMETRY RINGS */}
        <svg 
          viewBox={`0 0 ${size} ${size}`} 
          className="w-full h-full absolute inset-0 overflow-visible"
        >
          <defs>
            {/* Glowing Gradient for Active Filaments */}
            <linearGradient id="hudOrangeCyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FE5000" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>

            <linearGradient id="hudCoreGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#071D49" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#020617" stopOpacity="0.95" />
            </linearGradient>

            <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. OUTER FIXED TICK RING (Astronaut Visor inspired) */}
          <circle
            cx={center}
            cy={center}
            r={orbitalRadius + 40}
            fill="none"
            stroke="#1E293B"
            strokeWidth="1.5"
            strokeDasharray="4 8"
          />

          {/* 2. SLOW ROTATING TELEMETRY TICKS */}
          <g className="animate-spin origin-center" style={{ animationDuration: '50s' }}>
            <circle
              cx={center}
              cy={center}
              r={orbitalRadius + 24}
              fill="none"
              stroke="#334155"
              strokeWidth="1.2"
              strokeDasharray="2 18"
            />
            {/* Degree Markers */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = center + (orbitalRadius + 20) * Math.cos(rad);
              const y1 = center + (orbitalRadius + 20) * Math.sin(rad);
              const x2 = center + (orbitalRadius + 28) * Math.cos(rad);
              const y2 = center + (orbitalRadius + 28) * Math.sin(rad);
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#64748B"
                  strokeWidth="1.5"
                />
              );
            })}
          </g>

          {/* 3. COUNTER-ROTATING DATA ARCS */}
          <g 
            className="animate-spin origin-center" 
            style={{ animationDuration: '32s', animationDirection: 'reverse' }}
          >
            <circle
              cx={center}
              cy={center}
              r={orbitalRadius + 8}
              fill="none"
              stroke="#00F0FF"
              strokeWidth="2"
              strokeOpacity="0.35"
              strokeDasharray="45 130"
            />
            <circle
              cx={center}
              cy={center}
              r={orbitalRadius + 8}
              fill="none"
              stroke="#FE5000"
              strokeWidth="2.5"
              strokeOpacity="0.45"
              strokeDasharray="25 190"
              strokeDashoffset="60"
            />
          </g>

          {/* 4. BASE ORBITAL TRACK */}
          <circle
            cx={center}
            cy={center}
            r={orbitalRadius}
            fill="none"
            stroke="#1E293B"
            strokeWidth="2"
          />

          {/* 5. ACTIVE COMPOUNDING CONDUIT PATHS (Connecting activated nodes) */}
          {modules.map((mod, i) => {
            if (i > activeModuleIndex) return null;
            const nextIdx = (i + 1) % modules.length;
            const isConnectionActive = i < activeModuleIndex;

            const rad1 = (mod.angle * Math.PI) / 180;
            const x1 = center + orbitalRadius * Math.cos(rad1);
            const y1 = center + orbitalRadius * Math.sin(rad1);

            const rad2 = (modules[nextIdx].angle * Math.PI) / 180;
            const x2 = center + orbitalRadius * Math.cos(rad2);
            const y2 = center + orbitalRadius * Math.sin(rad2);

            // Radiant connecting arc between activated modules
            if (isConnectionActive) {
              return (
                <g key={`conn-${i}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="url(#hudOrangeCyan)"
                    strokeWidth="3.5"
                    filter="url(#glowFilter)"
                  />
                  {/* Animated Data Packets Flowing Along the Conduit */}
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeDasharray="6 26"
                    style={{
                      animation: 'dashPulse 2s linear infinite',
                    }}
                  />
                </g>
              );
            }
            return null;
          })}

          {/* 6. RADIAL SPOKES FROM CENTER TO ACTIVE NODES */}
          {modules.map((mod, i) => {
            if (i > activeModuleIndex) return null;
            const rad = (mod.angle * Math.PI) / 180;
            const x = center + orbitalRadius * Math.cos(rad);
            const y = center + orbitalRadius * Math.sin(rad);
            const isCurrent = i === activeModuleIndex;

            return (
              <line
                key={`spoke-${i}`}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke={isCurrent ? '#FE5000' : '#00F0FF'}
                strokeWidth={isCurrent ? '2' : '1'}
                strokeOpacity={isCurrent ? '0.6' : '0.2'}
                strokeDasharray="4 6"
              />
            );
          })}

          {/* 7. CENTRAL INNER CORE BACKDROP */}
          <circle
            cx={center}
            cy={center}
            r={124}
            fill="url(#hudCoreGlow)"
            stroke={activeCount === 8 ? '#00F0FF' : '#FE5000'}
            strokeWidth="2.5"
            strokeOpacity="0.6"
            className="transition-colors duration-500"
          />

          <circle
            cx={center}
            cy={center}
            r={132}
            fill="none"
            stroke="#334155"
            strokeWidth="1.2"
            strokeDasharray="6 14"
          />
        </svg>

        {/* 8. ORBITAL NODES (Placed directly on circumference) */}
        {modules.map((mod, i) => {
          const isActive = i <= activeModuleIndex;
          const isCurrent = i === activeModuleIndex;
          const rad = (mod.angle * Math.PI) / 180;
          
          // Radius percentage for absolute placement inside container
          const radiusRatio = 0.375; // aligns with orbital radius
          const leftPct = 50 + radiusRatio * 100 * Math.cos(rad);
          const topPct = 50 + radiusRatio * 100 * Math.sin(rad);

          const Icon = mod.icon;

          return (
            <div
              key={mod.index}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute z-20 transition-all duration-500"
            >
              <button
                type="button"
                onClick={() => onSelectModule?.(i)}
                className={`flex items-center justify-center rounded-2xl transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/60 ring-4 ring-[#FE5000]/30 scale-110'
                    : isActive
                    ? 'w-10 h-10 sm:w-12 sm:h-12 lg:w-13 lg:h-13 bg-cyan-950/90 text-cyan-400 border border-cyan-400/50 shadow-md shadow-cyan-500/20 hover:scale-110'
                    : 'w-9 h-9 sm:w-11 sm:h-11 bg-slate-950/70 text-slate-400 border border-slate-700/80 opacity-75 hover:opacity-100 hover:border-[#FE5000]/60 hover:scale-110'
                }`}
                title={`${mod.label} - Click to view`}
              >
                <Icon className={isCurrent ? 'w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8' : 'w-5 h-5 sm:w-6 sm:h-6'} />
              </button>
            </div>
          );
        })}

        {/* 9. CENTRAL VISOR DISPLAY: Clear Business Outcome Snapshot */}
        <div className="relative z-10 w-[230px] h-[230px] sm:w-[250px] sm:h-[250px] lg:w-[270px] lg:h-[270px] rounded-full flex flex-col items-center justify-center text-center px-5 py-4 backdrop-blur-md">
          
          {/* Active Service Icon Emblem */}
          <div className="w-11 h-11 rounded-2xl bg-[#FE5000]/20 border border-[#FE5000]/50 flex items-center justify-center text-[#FE5000] mb-2 shadow-[0_0_20px_rgba(254,80,0,0.35)]">
            <CurrentIcon className="w-6 h-6" />
          </div>

          {/* Active Service Name */}
          <div className="text-[17px] font-bold text-white tracking-tight leading-snug">
            {currentModule.label}
          </div>

          {/* Primary Business Result */}
          <div className="text-xl sm:text-2xl font-black font-exo text-[#FE5000] tracking-tight leading-tight mt-1">
            {currentModule.metric}
          </div>

          {/* Sub-metric details */}
          <div className="text-[17px] font-medium text-cyan-300 mt-1">
            {currentModule.subMetric}
          </div>

          {/* Launch Timeline Tag */}
          <div className="mt-2.5 px-3.5 py-1 rounded-full bg-slate-900/90 border border-white/15 text-[17px] font-mono text-slate-200">
            {currentModule.timeline}
          </div>
        </div>

      </div>

    </div>
  );
};
