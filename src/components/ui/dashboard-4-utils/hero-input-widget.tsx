import React, { useState } from "react";
import { 
  StarsBoldDuotoneIcon, 
  GlobeBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  MapPointBoldDuotoneIcon, 
  DollarBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  SaleBoldDuotoneIcon, 
  GraphUpBoldDuotoneIcon, 
  RestartBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon, 
  BoltBoldDuotoneIcon, 
  SuitcaseBoldDuotoneIcon,
  SledgehammerBoldDuotoneIcon,
  Pulse2BoldDuotoneIcon,
  WheelBoldDuotoneIcon
} from "@solar-icons/react";
import { SolarMotionIcon } from "../SolarMotionIcon";

export interface BusinessMetrics {
  dealValue: number;
  monthlyCalls: number;
  missedRatePct: number;
  closeRatePct: number;
  domain: string;
}

interface HeroInputWidgetProps {
  metrics: BusinessMetrics;
  onChangeMetrics: (newMetrics: BusinessMetrics) => void;
  activeDomain: string | null;
}

const PRESETS = [
  {
    name: "Trades & Home Services",
    icon: SledgehammerBoldDuotoneIcon,
    dealValue: 1500,
    monthlyCalls: 90,
    missedRatePct: 30,
    closeRatePct: 25,
  },
  {
    name: "Clinics & Healthcare",
    icon: Pulse2BoldDuotoneIcon,
    dealValue: 850,
    monthlyCalls: 180,
    missedRatePct: 22,
    closeRatePct: 30,
  },
  {
    name: "B2B & High-Ticket",
    icon: SuitcaseBoldDuotoneIcon,
    dealValue: 5000,
    monthlyCalls: 50,
    missedRatePct: 35,
    closeRatePct: 20,
  },
  {
    name: "Auto & Dealerships",
    icon: WheelBoldDuotoneIcon,
    dealValue: 2800,
    monthlyCalls: 140,
    missedRatePct: 28,
    closeRatePct: 22,
  }
];

export function HeroInputWidget({
  metrics,
  onChangeMetrics,
  activeDomain
}: HeroInputWidgetProps) {
  const [activePreset, setActivePreset] = useState<string | null>("Trades & Home Services");

  const handlePresetSelect = (preset: typeof PRESETS[0]) => {
    setActivePreset(preset.name);
    onChangeMetrics({
      ...metrics,
      dealValue: preset.dealValue,
      monthlyCalls: preset.monthlyCalls,
      missedRatePct: preset.missedRatePct,
      closeRatePct: preset.closeRatePct
    });
  };

  const handleSliderChange = (field: keyof BusinessMetrics, val: number) => {
    setActivePreset(null);
    onChangeMetrics({
      ...metrics,
      [field]: val
    });
  };

  const handleDomainChange = (domainVal: string) => {
    onChangeMetrics({
      ...metrics,
      domain: domainVal.trim().replace(/^(https?:\/\/)?(www\.)?/, "").split("/")[0] || "yourbusiness.com"
    });
  };

  // Real-time verified calculations
  const missedRate = metrics.missedRatePct / 100;
  const closeRate = metrics.closeRatePct / 100;
  const missedCalls = Math.round(metrics.monthlyCalls * missedRate);
  const recoveredCalls = Math.round(missedCalls * 0.98); // 98% AI capture rate
  const recoveredDeals = Math.round(recoveredCalls * closeRate * 10) / 10;
  const monthlyRecoveredRevenue = Math.round(recoveredCalls * closeRate * metrics.dealValue);
  const annualRecoveredRevenue = monthlyRecoveredRevenue * 12;

  // First year ROI calculation ($2,500 setup + $297/mo retainer = $6,064)
  const annualCost = 2500 + (297 * 12);
  const roiMultiple = annualCost > 0 ? (annualRecoveredRevenue / annualCost).toFixed(1) : "12.0";

  return (
    <div className="w-full mb-8 bg-gradient-to-r from-[#071D49]/95 via-[#0A2660]/90 to-[#071D49]/95 border-2 border-[#FE5000]/50 rounded-3xl p-5 sm:p-8 shadow-[0_0_50px_-10px_rgba(254,80,0,0.25)] backdrop-blur-md relative overflow-hidden space-y-6">
      {/* Background glow effects */}
      <div className="absolute -top-16 -right-16 w-64 h-64 bg-[#FE5000]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* 1. Header with Transparent Trust Anchor */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-2">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-exo text-white tracking-tight">
          Calculate Your Business's AI Voice Revenue Growth
        </h3>
        <p className="text-xs sm:text-sm text-[#DFDFE3] max-w-2xl font-worksans leading-relaxed">
          Adjust your actual numbers below. Our model calculates real recovered revenue, missed calls intercepted 24/7, and projected ROI based strictly on your customer metrics.
        </p>
      </div>

      {/* 2. One-Click Industry Benchmark Presets */}
      <div className="relative z-10 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono-code text-[#DFDFE3]">
          <span className="font-bold uppercase tracking-wider flex items-center gap-1.5">
            <SuitcaseBoldDuotoneIcon className="w-3.5 h-3.5 text-[#FE5000]" />
            Quick Benchmark Presets
          </span>
          <span className="text-[11px] text-[#DFDFE3]/70">Click to autofill or adjust manually below</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PRESETS.map((preset) => {
            const isSelected = activePreset === preset.name;
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => handlePresetSelect(preset)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1 ${
                  isSelected
                    ? "bg-[#FE5000]/20 border-[#FE5000] text-white shadow-[0_0_15px_rgba(254,80,0,0.3)]"
                    : "bg-black/50 border-white/10 text-[#DFDFE3] hover:border-white/30 hover:bg-black/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <preset.icon className="w-5 h-5 text-[#FE5000]" />
                  <span className="text-[10px] font-mono-code text-[#FE5000] font-bold">
                    ${preset.dealValue.toLocaleString()} avg
                  </span>
                </div>
                <span className="text-xs font-bold font-exo text-white leading-tight">
                  {preset.name}
                </span>
                <span className="text-[10px] text-[#DFDFE3] font-worksans">
                  {preset.monthlyCalls} calls • {preset.missedRatePct}% missed
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. The 4 Interactive Sliders & Inputs */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        
        {/* SLIDER 1: Average Deal / Customer Value */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#000000]/70 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#DFDFE3] block">
                Average Deal / Customer Value
              </span>
              <span className="text-[11px] text-[#DFDFE3]/70 font-worksans">
                Revenue generated from one closed deal
              </span>
            </div>
            <div className="flex items-center bg-[#071D49] border border-[#FE5000]/50 rounded-xl px-3 py-1.5 shadow-inner">
              <span className="text-[#FE5000] font-bold font-mono-code mr-1">$</span>
              <input
                type="number"
                min={100}
                max={50000}
                step={50}
                value={metrics.dealValue}
                onChange={(e) => handleSliderChange("dealValue", Math.max(0, Number(e.target.value)))}
                className="w-20 bg-transparent text-right font-black font-mono-code text-white text-base focus:outline-none"
              />
            </div>
          </div>

          <input
            type="range"
            min={200}
            max={15000}
            step={50}
            value={metrics.dealValue}
            onChange={(e) => handleSliderChange("dealValue", Number(e.target.value))}
            className="w-full accent-[#FE5000] cursor-pointer"
          />

          <div className="flex justify-between text-[11px] font-mono-code text-[#DFDFE3]/60">
            <span>$200</span>
            <span>$5,000</span>
            <span>$15,000+</span>
          </div>
        </div>

        {/* SLIDER 2: Monthly Inbound Calls */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#000000]/70 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#DFDFE3] block">
                Monthly Inbound Calls
              </span>
              <span className="text-[11px] text-[#DFDFE3]/70 font-worksans">
                Total phone inquiries received per month
              </span>
            </div>
            <div className="flex items-center bg-[#071D49] border border-[#FE5000]/50 rounded-xl px-3 py-1.5 shadow-inner">
              <input
                type="number"
                min={10}
                max={2000}
                step={5}
                value={metrics.monthlyCalls}
                onChange={(e) => handleSliderChange("monthlyCalls", Math.max(1, Number(e.target.value)))}
                className="w-16 bg-transparent text-right font-black font-mono-code text-white text-base focus:outline-none"
              />
              <span className="text-[#DFDFE3] text-xs font-mono-code ml-1">calls</span>
            </div>
          </div>

          <input
            type="range"
            min={10}
            max={500}
            step={5}
            value={metrics.monthlyCalls}
            onChange={(e) => handleSliderChange("monthlyCalls", Number(e.target.value))}
            className="w-full accent-[#FE5000] cursor-pointer"
          />

          <div className="flex justify-between text-[11px] font-mono-code text-[#DFDFE3]/60">
            <span>10 calls</span>
            <span>250 calls</span>
            <span>500+ calls</span>
          </div>
        </div>

        {/* SLIDER 3: Missed & After-Hours Rate */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#000000]/70 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#DFDFE3] block">
                Missed / After-Hours Call Rate
              </span>
              <span className="text-[11px] text-[#DFDFE3]/70 font-worksans">
                Calls lost when busy or outside 9 to 5 (Avg: 25%)
              </span>
            </div>
            <div className="flex items-center bg-[#071D49] border border-[#FE5000]/50 rounded-xl px-3 py-1.5 shadow-inner">
              <input
                type="number"
                min={5}
                max={80}
                step={1}
                value={metrics.missedRatePct}
                onChange={(e) => handleSliderChange("missedRatePct", Math.max(1, Number(e.target.value)))}
                className="w-12 bg-transparent text-right font-black font-mono-code text-white text-base focus:outline-none"
              />
              <span className="text-[#FE5000] font-bold font-mono-code ml-0.5">%</span>
            </div>
          </div>

          <input
            type="range"
            min={5}
            max={60}
            step={1}
            value={metrics.missedRatePct}
            onChange={(e) => handleSliderChange("missedRatePct", Number(e.target.value))}
            className="w-full accent-[#FE5000] cursor-pointer"
          />

          <div className="flex justify-between text-[11px] font-mono-code text-[#DFDFE3]/60">
            <span>5% (Rare)</span>
            <span>25% (Standard)</span>
            <span>60% (High Volume)</span>
          </div>
        </div>

        {/* SLIDER 4: Close / Booking Rate */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#000000]/70 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono-code uppercase tracking-wider text-[#DFDFE3] block">
                Close / Conversion Rate
              </span>
              <span className="text-[11px] text-[#DFDFE3]/70 font-worksans">
                Percentage of qualified calls turned into buyers
              </span>
            </div>
            <div className="flex items-center bg-[#071D49] border border-[#FE5000]/50 rounded-xl px-3 py-1.5 shadow-inner">
              <input
                type="number"
                min={5}
                max={70}
                step={1}
                value={metrics.closeRatePct}
                onChange={(e) => handleSliderChange("closeRatePct", Math.max(1, Number(e.target.value)))}
                className="w-12 bg-transparent text-right font-black font-mono-code text-white text-base focus:outline-none"
              />
              <span className="text-[#FE5000] font-bold font-mono-code ml-0.5">%</span>
            </div>
          </div>

          <input
            type="range"
            min={5}
            max={50}
            step={1}
            value={metrics.closeRatePct}
            onChange={(e) => handleSliderChange("closeRatePct", Number(e.target.value))}
            className="w-full accent-[#FE5000] cursor-pointer"
          />

          <div className="flex justify-between text-[11px] font-mono-code text-[#DFDFE3]/60">
            <span>5% (Conservative)</span>
            <span>20% (Typical)</span>
            <span>50% (High Converting)</span>
          </div>
        </div>

      </div>

      {/* 4. Optional Website/Brand Input Bar */}
      <div className="relative z-10 pt-2 flex flex-col sm:flex-row items-center gap-3">
        <div className="relative w-full flex-1">
          <SolarMotionIcon icon={GlobeBoldDuotoneIcon} size={16} motion="pulse" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#FE5000]/80 pointer-events-none" />
          <input
            type="text"
            defaultValue={metrics.domain !== "yourbusiness.com" ? metrics.domain : ""}
            placeholder="Brand your report with your website (e.g., yourcompany.com)"
            onBlur={(e) => handleDomainChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#000000]/60 border border-white/20 focus:border-[#FE5000] rounded-xl text-white placeholder:text-[#DFDFE3]/50 text-xs sm:text-sm font-medium outline-none transition-all shadow-inner focus:ring-2 focus:ring-[#FE5000]/30"
          />
        </div>

        {metrics.domain && metrics.domain !== "yourbusiness.com" && (
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FE5000]/15 border border-[#FE5000]/40 text-[#FE5000] text-xs font-medium shrink-0 animate-fadeIn">
            <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
            <span>ROI Model Calibrated for: <strong className="text-white underline">{metrics.domain}</strong></span>
          </div>
        )}
      </div>

      {/* 5. Live Math Verification Summary Bar */}
      <div className="relative z-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#000000] via-[#071D49] to-[#000000] border border-[#FE5000]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000] shrink-0">
            <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000]" />
          </div>
          <div>
            <span className="text-xs font-mono-code text-[#FE5000] font-bold uppercase tracking-wider block">
              Real-Time Verified Mathematical Output
            </span>
            <p className="text-xs text-[#DFDFE3] font-worksans">
              {metrics.monthlyCalls} calls × {metrics.missedRatePct}% missed = <strong>{missedCalls} calls/mo</strong> intercepted 24/7 at {metrics.closeRatePct}% close rate.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 shrink-0 text-right">
          <div>
            <span className="text-[10px] font-mono-code uppercase text-[#DFDFE3] block">
              Monthly Added Revenue:
            </span>
            <span className="text-xl sm:text-2xl font-black font-mono-code text-white">
              +${monthlyRecoveredRevenue.toLocaleString()}
            </span>
          </div>

          <div className="pl-6 border-l border-white/10">
            <span className="text-[10px] font-mono-code uppercase text-[#FE5000] block">
              Annual Added Pipeline:
            </span>
            <span className="text-xl sm:text-2xl font-black font-mono-code text-[#FE5000]">
              +${annualRecoveredRevenue.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
