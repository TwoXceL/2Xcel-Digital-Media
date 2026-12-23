import React from 'react';
import { Plus, ArrowUpRight } from 'lucide-react';

interface CapabilityItem {
  id: string;
  label: string;
  targetModuleId: string;
  theme?: 'lime' | 'orange' | 'cyan';
}

type LaneElement = CapabilityItem | { empty: boolean; width: string; id: string };

export const CapabilityLanesMarquee: React.FC<{
  className?: string;
  onSelectService?: (moduleId: string) => void;
}> = ({ className = '', onSelectService }) => {
  // Exact 8 Core Services of 2XceL mapped directly to their full-screen Service Chapters

  // Lane 1: Top (Slow - Drifting Left)
  const lane1: LaneElement[] = [
    { id: 'l1-1', label: 'Custom Web Design', targetModuleId: 'module-01', theme: 'orange' },
    { id: 'l1-e1', empty: true, width: 'w-24 sm:w-36' },
    { id: 'l1-2', label: '24/7 AI Voice Agents', targetModuleId: 'module-02', theme: 'lime' },
    { id: 'l1-e2', empty: true, width: 'w-32 sm:w-48' },
    { id: 'l1-3', label: 'Daily Social Media', targetModuleId: 'module-03', theme: 'cyan' },
    { id: 'l1-e3', empty: true, width: 'w-28 sm:w-40' },
    { id: 'l1-4', label: 'Direct-Response Video Ads', targetModuleId: 'module-04', theme: 'lime' },
    { id: 'l1-e4', empty: true, width: 'w-36 sm:w-52' },
  ];

  // Lane 2: Middle (A Little Bit Faster - Drifting Right Opposite)
  const lane2: LaneElement[] = [
    { id: 'l2-e1', empty: true, width: 'w-32 sm:w-44' },
    { id: 'l2-1', label: 'Google & Meta Ad Management', targetModuleId: 'module-05', theme: 'lime' },
    { id: 'l2-e2', empty: true, width: 'w-28 sm:w-40' },
    { id: 'l2-2', label: '60-Second Lead Automations', targetModuleId: 'module-07', theme: 'orange' },
    { id: 'l2-e3', empty: true, width: 'w-36 sm:w-52' },
    { id: 'l2-3', label: 'Fractional CMO Strategy', targetModuleId: 'module-06', theme: 'cyan' },
    { id: 'l2-e4', empty: true, width: 'w-24 sm:w-36' },
    { id: 'l2-4', label: 'Live Revenue Dashboards', targetModuleId: 'module-08', theme: 'lime' },
  ];

  // Lane 3: Bottom (Slow - Drifting Left)
  const lane3: LaneElement[] = [
    { id: 'l3-1', label: 'Custom Web Design', targetModuleId: 'module-01', theme: 'cyan' },
    { id: 'l3-e1', empty: true, width: 'w-28 sm:w-40' },
    { id: 'l3-2', label: '24/7 AI Voice Agents', targetModuleId: 'module-02', theme: 'lime' },
    { id: 'l3-e2', empty: true, width: 'w-36 sm:w-48' },
    { id: 'l3-3', label: '60-Second Lead Automations', targetModuleId: 'module-07', theme: 'orange' },
    { id: 'l3-e3', empty: true, width: 'w-24 sm:w-36' },
    { id: 'l3-4', label: 'Live Revenue Dashboards', targetModuleId: 'module-08', theme: 'lime' },
    { id: 'l3-e4', empty: true, width: 'w-32 sm:w-44' },
  ];

  const renderBadge = (item: LaneElement, keyPrefix: string) => {
    if ('empty' in item) {
      return (
        <div
          key={`${keyPrefix}-${item.id}`}
          className={`h-9 sm:h-10 lg:h-11 rounded-full border border-white/20 bg-white/5 shrink-0 ${item.width}`}
        />
      );
    }

    const badgeColor = 
      item.theme === 'orange'
        ? 'bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/25 hover:ring-2 hover:ring-white'
        : item.theme === 'cyan'
        ? 'bg-[#00E5FF] text-black shadow-lg shadow-cyan-500/25 hover:ring-2 hover:ring-white'
        : 'capability-pill-navy bg-[#071D49] text-white border border-cyan-400/35 shadow-lg shadow-[#071D49]/40 hover:ring-2 hover:ring-cyan-400';

    return (
      <button
        type="button"
        key={`${keyPrefix}-${item.id}`}
        onClick={() => onSelectService?.(item.targetModuleId)}
        title={`View ${item.label}`}
        className={`group h-10 sm:h-11 rounded-full px-5 sm:px-6 font-bold text-[17px] whitespace-nowrap flex items-center gap-2 sm:gap-2.5 shrink-0 cursor-pointer transition-all hover:scale-105 active:scale-95 duration-200 ${badgeColor}`}
      >
        <Plus className="w-4 h-4 shrink-0 stroke-[2.5] group-hover:rotate-90 transition-transform duration-200" />
        <span>{item.label}</span>
        <ArrowUpRight className="w-4 h-4 shrink-0 stroke-[2.5] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
      </button>
    );
  };

  return (
    <div className={`relative w-full overflow-hidden space-y-2 sm:space-y-2.5 select-none ${className}`}>
      
      {/* Edge Gradient Masks (Zen style smooth edge fade) */}
      <div className="capability-edge-mask-left absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#020617] via-[#020617]/85 to-transparent z-10 pointer-events-none" />
      <div className="capability-edge-mask-right absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#020617] via-[#020617]/85 to-transparent z-10 pointer-events-none" />

      {/* LANE 1: TOP (SLOW - DRIFT LEFT) */}
      <div className="w-full overflow-hidden py-1">
        <div 
          className="w-max flex animate-capability-left hover:[animation-play-state:paused]"
          style={{ '--lane-duration': '110s' } as React.CSSProperties}
        >
          <div className="flex items-center gap-3 sm:gap-5 pr-3 sm:pr-5 shrink-0">
            {lane1.map((item) => renderBadge(item, 'lane1-a'))}
          </div>
          <div className="flex items-center gap-3 sm:gap-5 pr-3 sm:pr-5 shrink-0" aria-hidden="true">
            {lane1.map((item) => renderBadge(item, 'lane1-b'))}
          </div>
        </div>
      </div>

      {/* LANE 2: MIDDLE (A LITTLE BIT FASTER - DRIFT RIGHT OPPOSITE) */}
      <div className="w-full overflow-hidden py-1">
        <div 
          className="w-max flex animate-capability-right hover:[animation-play-state:paused]"
          style={{ '--lane-duration': '85s' } as React.CSSProperties}
        >
          <div className="flex items-center gap-3 sm:gap-5 pr-3 sm:pr-5 shrink-0">
            {lane2.map((item) => renderBadge(item, 'lane2-a'))}
          </div>
          <div className="flex items-center gap-3 sm:gap-5 pr-3 sm:pr-5 shrink-0" aria-hidden="true">
            {lane2.map((item) => renderBadge(item, 'lane2-b'))}
          </div>
        </div>
      </div>

      {/* LANE 3: BOTTOM (SLOW - DRIFT LEFT) */}
      <div className="w-full overflow-hidden py-1">
        <div 
          className="w-max flex animate-capability-left hover:[animation-play-state:paused]"
          style={{ '--lane-duration': '105s' } as React.CSSProperties}
        >
          <div className="flex items-center gap-3 sm:gap-5 pr-3 sm:pr-5 shrink-0">
            {lane3.map((item) => renderBadge(item, 'lane3-a'))}
          </div>
          <div className="flex items-center gap-3 sm:gap-5 pr-3 sm:pr-5 shrink-0" aria-hidden="true">
            {lane3.map((item) => renderBadge(item, 'lane3-b'))}
          </div>
        </div>
      </div>

    </div>
  );
};
