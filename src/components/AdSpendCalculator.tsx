import React, { useState } from 'react';
import { 
  ChartSquareBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon 
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';

interface AdSpendCalculatorProps {
  onBookCall: () => void;
}

export const AdSpendCalculator: React.FC<AdSpendCalculatorProps> = ({ onBookCall }) => {
  const [adSpend, setAdSpend] = useState<number>(10000);
  const [targetRoas, setTargetRoas] = useState<number>(3.8);

  const BASE_FEE = 500;
  const SPEND_PERCENTAGE = 0.12;
  const MIN_SPEND = 2500;

  const spendFee = Math.max(adSpend, MIN_SPEND) * SPEND_PERCENTAGE;
  const totalAgencyFee = BASE_FEE + spendFee;
  const effectiveFeePercentage = ((totalAgencyFee / adSpend) * 100).toFixed(1);

  const projectedRevenue = Math.round(adSpend * targetRoas);
  const netEstimatedProfit = projectedRevenue - adSpend - totalAgencyFee;

  return (
    <div id="ad-spend-calculator" className="w-full my-12 p-6 sm:p-8 rounded-3xl bg-[#071D49] border border-[#FE5000]/40 shadow-[0_0_50px_-10px_rgba(7, 29, 73,0.2)] relative overflow-hidden">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Performance Media Fee & ROAS Forecaster
          </h3>
          <p className="text-[17px] text-zinc-300 mt-1 max-w-xl leading-relaxed">
            Simulate your monthly ad spend budget to calculate exact transparent management fees, effective rate, and projected pipeline returns.
          </p>
        </div>

        <div className="text-left md:text-right p-3 rounded-xl bg-black/40 border border-white/10">
          <span className="text-[17px] font-mono font-medium text-zinc-400 block">Minimum Commitment</span>
          <span className="text-[17px] font-mono text-white font-bold">$2,500/mo Ad Spend ($800 min fee)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        
        {/* Sliders (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Ad Spend Slider */}
          <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[17px] font-bold text-white">Monthly Managed Ad Spend:</span>
              <span className="text-2xl font-bold font-mono text-[#FE5000]">
                ${adSpend.toLocaleString()} / mo
              </span>
            </div>
            <input 
              type="range"
              min={2500}
              max={100000}
              step={2500}
              value={adSpend}
              onChange={(e) => setAdSpend(Number(e.target.value))}
              className="w-full h-2 bg-black rounded-lg appearance-none cursor-pointer accent-[#FE5000]"
            />
            <div className="flex justify-between text-[17px] font-mono text-zinc-400">
              <span>Min: $2,500</span>
              <span>$25k</span>
              <span>$50k</span>
              <span>$100k+</span>
            </div>
          </div>

          {/* Expected ROAS Slider */}
          <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[17px] font-bold text-white">Target Blended ROAS Multiplier:</span>
              <span className="text-2xl font-bold font-mono text-[#FE5000]">
                {targetRoas.toFixed(1)}x ROAS
              </span>
            </div>
            <input 
              type="range"
              min={2.0}
              max={7.0}
              step={0.1}
              value={targetRoas}
              onChange={(e) => setTargetRoas(Number(e.target.value))}
              className="w-full h-2 bg-black rounded-lg appearance-none cursor-pointer accent-[#FE5000]"
            />
            <div className="flex justify-between text-[17px] font-mono text-zinc-400">
              <span>2.0x (Break-Even)</span>
              <span>3.5x (Healthy)</span>
              <span>5.0x+ (Hyper-Profitable)</span>
            </div>
          </div>

          {/* Fee Formula Explanation */}
          <div className="p-5 rounded-2xl bg-black/50 border border-white/10 space-y-3 text-[17px] text-zinc-200">
            <div className="flex items-center gap-2 text-white font-bold">
              <SolarMotionIcon icon={ChartSquareBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000]" />
              <span>Transparent Fee Breakdown Formula:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono">
              <div>• Base Retainer: <strong className="text-white">$500/mo</strong></div>
              <div>• 12% Performance Fee: <strong className="text-white">${spendFee.toLocaleString()}/mo</strong></div>
            </div>
            <p className="text-[17px] text-zinc-300 leading-relaxed pt-1">
              Effective blended agency fee is only <span className="text-[#FE5000] font-bold">{effectiveFeePercentage}%</span> of total ad spend. Zero hidden markups on media inventory.
            </p>
          </div>

        </div>

        {/* Calculation Result Card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-black/70 border border-[#FE5000]/40 relative space-y-6">
          
          <div className="space-y-5">
            <span className="text-[17px] font-mono text-zinc-300 uppercase font-bold block pb-3 border-b border-white/10">
              Projected Monthly Revenue & Returns
            </span>

            <div className="flex items-baseline justify-between">
              <span className="text-[17px] text-zinc-200 font-medium">Total 2XceL Monthly Fee:</span>
              <div className="text-right">
                <span className="text-3xl font-extrabold font-mono text-white block">
                  ${totalAgencyFee.toLocaleString()}
                </span>
                <span className="text-[17px] block text-zinc-400 font-mono">
                  ($500 base + 12%)
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between pt-3 border-t border-white/10">
              <span className="text-[17px] text-zinc-200 font-medium">Projected Gross Revenue:</span>
              <span className="text-3xl font-extrabold font-mono text-[#FE5000]">
                ${projectedRevenue.toLocaleString()}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#071D49] border border-[#FE5000]/30 space-y-2">
              <div className="flex items-center justify-between text-[17px] font-mono">
                <span className="text-zinc-200">Net Profit Added:</span>
                <span className="text-xl font-bold text-[#00F5D4]">
                  +${netEstimatedProfit.toLocaleString()}
                </span>
              </div>
              <div className="text-[17px] text-zinc-300 leading-snug">
                Estimated net profit added to your business after ad costs and management fees.
              </div>
            </div>

            <div className="space-y-2.5 text-[17px] text-zinc-200 pt-2">
              <div className="flex items-center gap-2.5">
                <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                <span>Direct server tracking for Meta & Google</span>
              </div>
              <div className="flex items-center gap-2.5">
                <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                <span>Daily bid monitoring & creative testing</span>
              </div>
              <div className="flex items-center gap-2.5">
                <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                <span>30-Day rolling agreement, zero long-term lock-in</span>
              </div>
            </div>

          </div>

          <button
            id="book-ad-audit-btn"
            onClick={onBookCall}
            className="btn-glossy-navy w-full py-4 px-7 rounded-full font-bold text-[18px] flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Schedule Call</span>
            <AltArrowRightBoldDuotoneIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

        </div>

      </div>

    </div>
  );
};
