import React, { useState } from 'react';
import { 
  ClockCircleBoldDuotoneIcon, 
  CalculatorBoldDuotoneIcon, 
  CloseCircleBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon 
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { GLOBAL_RATE_ANCHOR } from '../data/servicesData';

interface RateAnchorBadgeProps {
  onEstimateClick?: () => void;
}

export const RateAnchorBadge: React.FC<RateAnchorBadgeProps> = ({ onEstimateClick }) => {
  const [expanded, setExpanded] = useState(false);
  const [estimatedHours, setEstimatedHours] = useState<number>(10);

  const calculatedCost = estimatedHours * GLOBAL_RATE_ANCHOR.rate;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!expanded ? (
        <button
          id="rate-anchor-floating-badge"
          onClick={() => setExpanded(true)}
          className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#071D49]/90 hover:bg-[#071D49] text-white border border-[#FE5000]/40 hover:border-[#FE5000]/70 shadow-2xl backdrop-blur-xl transition-all group hover:scale-105"
          title="Click to calculate out-of-scope sprint billing"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-[#FE5000] animate-pulse" />
          <div className="flex items-center gap-1.5 font-mono-code text-xs">
            <span className="text-[#DFDFE3]">Scope Rate:</span>
            <span className="text-white font-bold">{GLOBAL_RATE_ANCHOR.formatted}</span>
          </div>
          <SolarMotionIcon icon={CalculatorBoldDuotoneIcon} size={18} color="#FE6030" motionType="bounce" />
        </button>
      ) : (
        <div className="w-80 p-5 rounded-2xl bg-[#071D49] border border-[#FE5000]/30 shadow-2xl backdrop-blur-2xl text-left animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <ClockCircleBoldDuotoneIcon size={18} color="#FE6030" />
              <span className="text-sm font-semibold font-heading text-white">
                Global Rate Anchor
              </span>
            </div>
            <button
              onClick={() => setExpanded(false)}
              className="p-1 rounded-md text-[#DFDFE3] hover:text-white hover:bg-white/10 transition-colors"
            >
              <CloseCircleBoldDuotoneIcon size={18} />
            </button>
          </div>

          <div className="py-3 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-code">
              <span className="text-[#DFDFE3]">Standard Hourly Billing:</span>
              <span className="text-lg font-bold text-[#FE5000]">{GLOBAL_RATE_ANCHOR.formatted}</span>
            </div>
            <p className="text-xs text-[#DFDFE3] leading-relaxed">
              Transparent rate for custom engineering sprints, legacy migrations, or out-of-scope iterations beyond turnkey packages.
            </p>

            <div className="pt-2 border-t border-white/5 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-[#DFDFE3]">Sprint Hours:</span>
                <span className="font-mono-code font-bold text-white">{estimatedHours} hrs</span>
              </div>
              <input 
                type="range" 
                min={2} 
                max={50} 
                step={2}
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(Number(e.target.value))}
                className="w-full h-1.5 bg-[#000000] rounded-lg appearance-none cursor-pointer accent-[#FE5000]"
              />
              <div className="p-2.5 rounded-lg bg-[#000000]/80 border border-white/5 flex items-center justify-between">
                <span className="text-xs text-[#DFDFE3]">Calculated Scope:</span>
                <span className="text-sm font-mono-code font-bold text-[#FE5000]">
                  ${calculatedCost.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="text-[11px] text-[#DFDFE3] flex items-center gap-1.5 pt-1">
              <CheckCircleBoldDuotoneIcon size={16} color="#FE6030" className="shrink-0" />
              <span>Includes time-tracked sprint logs & code reviews</span>
            </div>

            {onEstimateClick && (
              <button
                onClick={() => {
                  setExpanded(false);
                  onEstimateClick();
                }}
                className="w-full mt-2 py-2 px-3 rounded-lg bg-[#FE5000]/20 hover:bg-[#FE5000]/30 text-[#FE5000] border border-[#FE5000]/40 text-xs font-mono-code font-bold transition-colors text-center"
              >
                Request Custom Scope Audit
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
