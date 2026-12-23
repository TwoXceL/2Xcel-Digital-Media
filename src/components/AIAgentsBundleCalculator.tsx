import React, { useState } from 'react';
import { 
  BotBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  OutgoingCallRoundedBoldDuotoneIcon, 
  ChatRoundDotsBoldDuotoneIcon, 
  StarsBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  CheckSquareBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon, 
  SaleBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon,
  GraphDownBoldDuotoneIcon,
  Tuning2BoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';

interface AIAgentsBundleCalculatorProps {
  onClaimBundle: () => void;
}

export const AIAgentsBundleCalculator: React.FC<AIAgentsBundleCalculatorProps> = ({
  onClaimBundle
}) => {
  const [includeInbound, setIncludeInbound] = useState(true);
  const [includeOutbound, setIncludeOutbound] = useState(true);
  const [includeHybrid, setIncludeHybrid] = useState(true);
  const [extraMinutes, setExtraMinutes] = useState(0);

  // State for modular add-ons catalog expansion
  const [showFullCatalog, setShowFullCatalog] = useState(false);
  const [extraAddons, setExtraAddons] = useState<Record<string, boolean>>({
    automations_workflows: false,
    bi_core: false,
    bi_growth: false,
    bi_executive: false,
    video_starter: false,
    video_growth: false,
    video_cinematic: false,
    ad_management: false,
    strategy_blueprint: false,
    fractional_cmo: false,
  });

  const toggleExtraAddon = (key: string) => {
    setExtraAddons(prev => {
      if (key.startsWith('bi_')) {
        return {
          ...prev,
          bi_core: key === 'bi_core' ? !prev.bi_core : false,
          bi_growth: key === 'bi_growth' ? !prev.bi_growth : false,
          bi_executive: key === 'bi_executive' ? !prev.bi_executive : false,
        };
      }
      return { ...prev, [key]: !prev[key] };
    });
  };

  // Agent costs
  const INBOUND_SETUP = 2500;
  const INBOUND_MONTHLY = 297;
  const INBOUND_MINS = 500;

  const OUTBOUND_SETUP = 2500;
  const OUTBOUND_MONTHLY = 497;
  const OUTBOUND_MINS = 1000;

  const HYBRID_SETUP = 1000;
  const HYBRID_MONTHLY = 197;
  const HYBRID_MINS = 500;

  const isFullBundle = includeInbound && includeOutbound && includeHybrid;

  // Base calculation without discount
  let rawSetup = 0;
  let rawMonthly = 0;
  let includedMinutes = 0;

  if (includeInbound) {
    rawSetup += INBOUND_SETUP;
    rawMonthly += INBOUND_MONTHLY;
    includedMinutes += INBOUND_MINS;
  }
  if (includeOutbound) {
    rawSetup += OUTBOUND_SETUP;
    rawMonthly += OUTBOUND_MONTHLY;
    includedMinutes += OUTBOUND_MINS;
  }
  if (includeHybrid) {
    rawSetup += HYBRID_SETUP;
    rawMonthly += HYBRID_MONTHLY;
    includedMinutes += HYBRID_MINS;
  }

  // Calculate extra setup & monthly from selected modular add-ons
  let extraSetup = 0;
  let extraMonthly = 0;

  if (extraAddons.automations_workflows) extraMonthly += 500;
  if (extraAddons.bi_core) { extraSetup += 1000; extraMonthly += 350; }
  if (extraAddons.bi_growth) { extraSetup += 1000; extraMonthly += 750; }
  if (extraAddons.bi_executive) { extraSetup += 1000; extraMonthly += 1500; }
  if (extraAddons.video_starter) extraSetup += 1950;
  if (extraAddons.video_growth) extraSetup += 4500;
  if (extraAddons.video_cinematic) extraSetup += 12500;
  if (extraAddons.strategy_blueprint) extraSetup += 7500;
  if (extraAddons.ad_management) extraMonthly += 500;
  if (extraAddons.fractional_cmo) extraMonthly += 7500;

  // Discount rule: 25% off setup and monthly for agents if all 3 are chosen
  const discountMultiplier = isFullBundle ? 0.75 : 1.0;
  const baseFinalSetup = Math.round(rawSetup * discountMultiplier);
  const baseFinalMonthly = Math.round(rawMonthly * discountMultiplier);

  const finalSetup = baseFinalSetup + extraSetup;
  const finalMonthly = baseFinalMonthly + extraMonthly;

  const setupSavings = rawSetup - baseFinalSetup;
  const monthlySavings = rawMonthly - baseFinalMonthly;
  const annualSavings = (monthlySavings * 12) + setupSavings;

  const overageCost = extraMinutes * 0.50;
  const totalMonthlyWithOverage = finalMonthly + overageCost;

  // Active Services and Included Deliverables Breakdown
  const activeServices: {
    title: string;
    pricingText: string;
    deliverables: string[];
  }[] = [];

  if (includeInbound) {
    activeServices.push({
      title: "Inbound Voice Agent",
      pricingText: isFullBundle ? "$1,875 Setup + $223/mo" : "$2,500 Setup + $297/mo",
      deliverables: [
        "24/7 Sub-800ms latency call answering & qualification",
        "Live Google Calendar & Calendly appointment locking",
        "Real-time CRM recording, transcript & audio injection",
        "Instant post-call SMS & email summary dispatch",
        "500 pooled call minutes per month"
      ]
    });
  }

  if (includeOutbound) {
    activeServices.push({
      title: "Outbound Sales Agent",
      pricingText: isFullBundle ? "$1,875 Setup + $373/mo" : "$2,500 Setup + $497/mo",
      deliverables: [
        "Automated cold outreach & lead reactivation campaigns",
        "342 daily automated dials per rep capacity",
        "Phone number warm-up & carrier spam protection",
        "Warm transfer to human closers with full context",
        "1,000 pooled call minutes per month"
      ]
    });
  }

  if (includeHybrid) {
    activeServices.push({
      title: "Website Hybrid Voice/Chat Agent",
      pricingText: isFullBundle ? "$750 Setup + $148/mo" : "$1,000 Setup + $197/mo",
      deliverables: [
        "On-page dual voice & text conversational widget",
        "Real-time site context crawling & knowledge response",
        "Instant lead capture alerts & CRM pipeline routing",
        "500 pooled call minutes per month"
      ]
    });
  }

  if (extraMinutes > 0) {
    activeServices.push({
      title: `Extra Minute Capacity (+${extraMinutes} Mins)`,
      pricingText: `+$${overageCost.toFixed(2)}/mo`,
      deliverables: [
        `Expanded pooled call volume (+${extraMinutes} mins/month)`,
        "Shared across all active inbound, outbound, and hybrid channels"
      ]
    });
  }

  if (extraAddons.automations_workflows) {
    activeServices.push({
      title: "Automations & Workflows Retainer",
      pricingText: "+$500/mo",
      deliverables: [
        "Continuous custom backend software integrations & lead pipelines",
        "Automated CRM triggers, data syncing & internal notification workflows"
      ]
    });
  }
  if (extraAddons.bi_core) {
    activeServices.push({
      title: "Core Intelligence Portal",
      pricingText: "+$1,000 Setup / +$350/mo",
      deliverables: [
        "Dedicated 24/7 client portal for baseline marketing metrics",
        "Search engine rankings & daily lead source dashboard"
      ]
    });
  }
  if (extraAddons.bi_growth) {
    activeServices.push({
      title: "Growth BI & Competitor Tracking",
      pricingText: "+$1,000 Setup / +$750/mo",
      deliverables: [
        "Comprehensive paid/organic channel analytics & ROAS tracking",
        "Keyword movement, competitor monitoring & weekly budget reports"
      ]
    });
  }
  if (extraAddons.bi_executive) {
    activeServices.push({
      title: "Full-Stack Executive BI Services",
      pricingText: "+$1,000 Setup / +$1,500/mo",
      deliverables: [
        "Enterprise data centralization across all ad accounts & CRMs",
        "Unified live executive dashboard & bottleneck identification"
      ]
    });
  }
  if (extraAddons.video_starter) {
    activeServices.push({
      title: "Ad Video Starter Social Pack",
      pricingText: "+$1,950 One-Time",
      deliverables: [
        "High-converting short-form video ads for Meta, TikTok & Shorts"
      ]
    });
  }
  if (extraAddons.video_growth) {
    activeServices.push({
      title: "Ad Video Growth Campaign Pack",
      pricingText: "+$4,500 One-Time",
      deliverables: [
        "Complete ad creative suite with multiple hooks, angles & variations"
      ]
    });
  }
  if (extraAddons.video_cinematic) {
    activeServices.push({
      title: "Ad Video Cinematic Brand Commercial",
      pricingText: "+$12,500 One-Time",
      deliverables: [
        "Hollywood-grade cinematic commercial production for brand storytelling"
      ]
    });
  }
  if (extraAddons.ad_management) {
    activeServices.push({
      title: "Ad Management & Optimization",
      pricingText: "+$500/mo (+12% spend)",
      deliverables: [
        "Daily campaign management, creative testing, bid optimization & ROI tracking"
      ]
    });
  }
  if (extraAddons.strategy_blueprint) {
    activeServices.push({
      title: "Enterprise Strategy Blueprint",
      pricingText: "+$7,500 One-Time",
      deliverables: [
        "Deep-dive brand positioning, go-to-market roadmap & funnel architecture"
      ]
    });
  }
  if (extraAddons.fractional_cmo) {
    activeServices.push({
      title: "Fractional CMO Retainer",
      pricingText: "+$7,500/mo",
      deliverables: [
        "Dedicated executive growth leadership & weekly strategy sessions"
      ]
    });
  }

  return (
    <div id="ai-bundle-calculator" className="w-full my-12 p-6 sm:p-8 rounded-3xl bg-[#071D49] border border-[#FE5000]/30 shadow-[0_0_50px_-10px_rgba(254, 80, 0,0.15)] relative overflow-hidden">
      
      {/* Background ambient accents */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#FE5000]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#071D49] rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            AI Voice & Chat Suite Calculator
          </h3>
          <p className="text-[17px] text-zinc-300 mt-1.5 max-w-xl leading-relaxed">
            Select your deployment agents to calculate total setup, pooled minutes, and unlock 25% off when deploying the complete tri-channel ecosystem.
          </p>
        </div>

        {isFullBundle && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] text-[#FE5000] text-[17px] font-bold font-mono shadow-[0_0_15px_-3px_rgba(254,80,0,0.4)]">
            <SolarMotionIcon icon={SaleBoldDuotoneIcon} size={20} motion="pulse" className="shrink-0" />
            <span>25% FULL BUNDLE DISCOUNT ACTIVE</span>
          </div>
        )}
      </div>

      {/* Main Grid: Selectors + Live Calculations */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        
        {/* Left Column: Agent Toggles (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <p className="text-[17px] font-mono text-zinc-300 uppercase tracking-wider font-bold">
            Step 1: Select Active AI Agent Channels
          </p>

          {/* Inbound Voice Agent Toggle */}
          <div 
            onClick={() => setIncludeInbound(!includeInbound)}
            className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
              includeInbound 
                ? 'bg-black border-[#FE5000]/60 shadow-[0_0_20px_-5px_rgba(254,80,0,0.2)]' 
                : 'bg-black/40 border-white/10 opacity-60 hover:opacity-90'
            }`}
          >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center mt-1 transition-colors ${
              includeInbound ? 'bg-[#FE5000] text-black' : 'border border-white/20'
            }`}>
              {includeInbound && <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-black" />}
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={PhoneCallingRoundedBoldDuotoneIcon} size={24} motion="radar" className="text-[#FE5000] shrink-0" />
                  <span className="font-bold text-white text-xl font-heading">Inbound Voice Agent</span>
                </div>
                <span className="text-[17px] font-mono text-[#FE5000] font-extrabold whitespace-nowrap">
                  $2,500 Setup + $297/mo
                </span>
              </div>
              <p className="text-[17px] text-zinc-300 leading-relaxed">
                24/7 instant call answering with natural human speech, lead qualification, and calendar booking. Includes 500 pooled minutes.
              </p>
            </div>
          </div>

          {/* Outbound Sales Agent Toggle */}
          <div 
            onClick={() => setIncludeOutbound(!includeOutbound)}
            className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
              includeOutbound 
                ? 'bg-black border-[#FE5000]/80 shadow-[0_0_20px_-5px_rgba(7,29,73,0.25)]' 
                : 'bg-black/40 border-white/10 opacity-60 hover:opacity-90'
            }`}
          >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center mt-1 transition-colors ${
              includeOutbound ? 'bg-[#FE5000] text-black font-bold' : 'border border-white/20'
            }`}>
              {includeOutbound && <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-black" />}
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={OutgoingCallRoundedBoldDuotoneIcon} size={24} motion="radar" className="text-[#FE5000] shrink-0" />
                  <span className="font-bold text-white text-xl font-heading">Outbound Sales Agent</span>
                </div>
                <span className="text-[17px] font-mono text-[#FE5000] font-extrabold whitespace-nowrap">
                  $2,500 Setup + $497/mo
                </span>
              </div>
              <p className="text-[17px] text-zinc-300 leading-relaxed">
                Cold lead dialing, database reactivation and warm transfer to human reps. Includes 1,000 pooled minutes.
              </p>
            </div>
          </div>

          {/* Website Hybrid Voice/Chat Agent Toggle */}
          <div 
            onClick={() => setIncludeHybrid(!includeHybrid)}
            className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
              includeHybrid 
                ? 'bg-black border-[#FE5000]/70 shadow-[0_0_20px_-5px_rgba(254,80,0,0.2)]' 
                : 'bg-black/40 border-white/10 opacity-60 hover:opacity-90'
            }`}
          >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center mt-1 transition-colors ${
              includeHybrid ? 'bg-[#FE5000] text-black' : 'border border-white/20'
            }`}>
              {includeHybrid && <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-black" />}
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={ChatRoundDotsBoldDuotoneIcon} size={24} motion="float" className="text-[#FE5000] shrink-0" />
                  <span className="font-bold text-white text-xl font-heading">Website Hybrid Voice and Chat</span>
                </div>
                <span className="text-[17px] font-mono text-[#FE5000] font-extrabold whitespace-nowrap">
                  $1,000 Setup + $197/mo
                </span>
              </div>
              <p className="text-[17px] text-zinc-300 leading-relaxed">
                On-page conversational widget with voice and chat mode, site context crawling and lead alerts. Includes 500 pooled minutes.
              </p>
            </div>
          </div>

          {/* Overage Minute Simulator */}
          <div className="p-5 rounded-2xl bg-black/80 border border-white/10 space-y-3 mt-4">
            <div className="flex items-center justify-between text-[17px]">
              <span className="text-white font-bold">Estimated Extra Monthly Minutes:</span>
              <span className="font-mono font-bold text-[#FE5000]">
                +{extraMinutes} mins (${overageCost.toFixed(2)} at $0.50/min)
              </span>
            </div>
            <input 
              type="range"
              min={0}
              max={3000}
              step={100}
              value={extraMinutes}
              onChange={(e) => setExtraMinutes(Number(e.target.value))}
              className="w-full h-2 bg-[#071D49] rounded-lg appearance-none cursor-pointer accent-[#FE5000]"
            />
            <div className="flex justify-between text-[17px] font-mono text-zinc-400">
              <span>Base Pooled: {includedMinutes} mins</span>
              <span>Total Capacity: {includedMinutes + extraMinutes} mins</span>
            </div>
          </div>

          {/* TOGGLE FOR FULL CATALOG EXTENSIONS CARD */}
          <div className="p-5 rounded-2xl bg-black/80 border border-white/10 flex items-center justify-between gap-4 mt-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/30 shrink-0">
                <SolarMotionIcon icon={Tuning2BoldDuotoneIcon} size={24} motion="pulse" className="text-[#FE5000]" />
              </div>
              <div>
                <span className="text-lg font-bold text-white font-heading block">
                  Explore Additional Modular Add-Ons
                </span>
                <span className="text-[17px] text-zinc-300 hidden sm:block">
                  Enhance your deployment with custom automations, BI dashboards, ad creatives, or CMO leadership.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowFullCatalog(!showFullCatalog)}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[17px] font-bold transition-all border border-white/20 whitespace-nowrap shrink-0 hover:border-[#FE5000]/50 active:scale-95 cursor-pointer"
            >
              {showFullCatalog ? "Collapse Full Catalog" : "Expand Full Catalog"}
            </button>
          </div>

          {/* EXTENDED CATALOG OPTIONS ACCORDION */}
          {showFullCatalog && (
            <div className="space-y-4 pt-2">
              {/* AUTOMATIONS & WORKFLOWS */}
              <div 
                onClick={() => toggleExtraAddon('automations_workflows')}
                className={`p-5 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                  extraAddons.automations_workflows 
                    ? 'bg-black border-[#FE5000] shadow-[0_0_20px_-3px_rgba(254,80,0,0.3)]' 
                    : 'bg-black/40 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${
                      extraAddons.automations_workflows ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                    }`}>
                      {extraAddons.automations_workflows && <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-black" />}
                    </div>
                    <span className="text-lg font-bold text-white font-heading">Automations & Workflows Retainer</span>
                  </div>
                  <span className="text-[17px] font-mono text-[#FE5000] font-bold shrink-0">+$500/mo</span>
                </div>
                <p className="text-[17px] text-zinc-300 pl-8 leading-relaxed">Continuous backend software integrations, lead pipeline triggers, and internal automations that eliminate manual work.</p>
              </div>

              {/* BUSINESS INTELLIGENCE CATALOG */}
              <div className="p-5 rounded-2xl bg-black/60 border border-white/10 space-y-3">
                <span className="text-[17px] font-mono text-[#FE5000] font-bold uppercase tracking-wider block">
                  Business Intelligence & Analytics
                </span>

                <div 
                  onClick={() => toggleExtraAddon('bi_core')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.bi_core ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.bi_core ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.bi_core && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Core Intelligence Portal</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$1,000 Setup + $350/mo</span>
                  </div>
                  <p className="text-[17px] text-zinc-300 mt-1 pl-7 leading-relaxed">24/7 client portal for traffic metrics, search rankings and daily lead source dashboard.</p>
                </div>

                <div 
                  onClick={() => toggleExtraAddon('bi_growth')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.bi_growth ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.bi_growth ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.bi_growth && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Growth BI & Competitor Tracking</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$1,000 Setup + $750/mo</span>
                  </div>
                  <p className="text-[17px] text-zinc-300 mt-1 pl-7 leading-relaxed">Full channel analytics, ROAS tracking, competitor movement and automated weekly reports.</p>
                </div>

                <div 
                  onClick={() => toggleExtraAddon('bi_executive')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.bi_executive ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.bi_executive ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.bi_executive && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Full-Stack Executive BI Services</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$1,000 Setup + $1,500/mo</span>
                  </div>
                  <p className="text-[17px] text-zinc-300 mt-1 pl-7 leading-relaxed">Enterprise data centralization across all ad accounts, CRMs and email engines into unified executive dashboard.</p>
                </div>
              </div>

              {/* AD CREATIVE PACKS & PAID ACQUISITION */}
              <div className="p-5 rounded-2xl bg-[#000000]/60 border border-white/10 space-y-3">
                <span className="text-[17px] font-mono text-[#FE5000] font-bold uppercase tracking-wider block">
                  Video Production
                </span>

                <div 
                  onClick={() => toggleExtraAddon('video_starter')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.video_starter ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.video_starter ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.video_starter && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Ad Video Starter Social Pack</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$1,950 One-Time</span>
                  </div>
                </div>

                <div 
                  onClick={() => toggleExtraAddon('video_growth')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.video_growth ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.video_growth ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.video_growth && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Ad Video Growth Campaign Pack</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$4,500 One-Time</span>
                  </div>
                </div>

                <div 
                  onClick={() => toggleExtraAddon('video_cinematic')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.video_cinematic ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.video_cinematic ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.video_cinematic && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Ad Video Cinematic Brand Commercial</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$12,500 One-Time</span>
                  </div>
                </div>

                <div 
                  onClick={() => toggleExtraAddon('ad_management')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.ad_management ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.ad_management ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.ad_management && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Ad Management & Optimization</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$500/mo (+12% spend)</span>
                  </div>
                </div>
              </div>

              {/* MARKETING PLANS */}
              <div className="p-5 rounded-2xl bg-[#000000]/60 border border-white/10 space-y-3">
                <span className="text-[17px] font-mono text-[#FE5000] font-bold uppercase tracking-wider block">
                  Marketing Plans
                </span>

                <div 
                  onClick={() => toggleExtraAddon('strategy_blueprint')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.strategy_blueprint ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.strategy_blueprint ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.strategy_blueprint && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Enterprise Strategy Blueprint</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$7,500 One-Time</span>
                  </div>
                </div>

                <div 
                  onClick={() => toggleExtraAddon('fractional_cmo')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    extraAddons.fractional_cmo ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-[17px]">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                        extraAddons.fractional_cmo ? 'bg-[#FE5000] text-black' : 'border border-white/20'
                      }`}>
                        {extraAddons.fractional_cmo && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <span className="text-white font-bold">Fractional CMO Retainer</span>
                    </div>
                    <span className="font-mono text-[#FE5000] font-bold text-[17px]">+$7,500/mo</span>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Right Column: Live Price Summary & ROI (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 h-fit flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-black/80 border border-white/15 relative shadow-2xl space-y-6">
          
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-[17px] font-mono text-zinc-300 uppercase font-bold">
                Architecture Total
              </span>
              <span className="text-[17px] font-mono text-[#FE5000] font-bold">
                {isFullBundle ? 'TRI-CHANNEL BUNDLE' : 'CUSTOM CONFIGURATION'}
              </span>
            </div>

            {/* Setup Fee */}
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[17px] text-white font-medium block">One-Time Setup Fee</span>
                {isFullBundle && (
                  <span className="text-[17px] text-red-400 line-through font-mono">
                    ${rawSetup.toLocaleString()}
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-3xl font-extrabold font-mono text-white block">
                  ${finalSetup.toLocaleString()}
                </span>
                {isFullBundle && (
                  <span className="text-[17px] block font-mono text-[#FE5000] font-bold">
                    -${setupSavings.toLocaleString()} (25% OFF)
                  </span>
                )}
              </div>
            </div>

            {/* Monthly Retainer */}
            <div className="flex items-baseline justify-between pt-3 border-t border-white/10">
              <div>
                <span className="text-[17px] text-white font-medium block">Monthly Retainer</span>
                {isFullBundle && (
                  <span className="text-[17px] text-red-400 line-through font-mono">
                    ${rawMonthly.toLocaleString()}/mo
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-3xl font-extrabold font-mono text-[#FE5000] block">
                  ${totalMonthlyWithOverage.toLocaleString()}
                  <span className="text-[17px] text-zinc-300">/mo</span>
                </span>
                {isFullBundle && (
                  <span className="text-[17px] block font-mono text-[#FE5000] font-bold">
                    -${monthlySavings.toLocaleString()}/mo recurring savings
                  </span>
                )}
              </div>
            </div>

            {/* Savings Callout Banner if full bundle */}
            {isFullBundle ? (
              <div className="p-4 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/30 space-y-1">
                <div className="flex items-center gap-2 text-[17px] font-bold text-[#FE5000] font-mono">
                  <SolarMotionIcon icon={GraphDownBoldDuotoneIcon} size={20} motion="pulse" className="shrink-0" />
                  <span>TOTAL YEAR 1 SAVINGS: ${annualSavings.toLocaleString()}</span>
                </div>
                <p className="text-[17px] text-zinc-300 leading-relaxed">
                  You save $1,500 instantly on setup, plus ${(monthlySavings * 12).toLocaleString()} saved across the first 12 months.
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#071D49] border border-[#FE5000]/20 text-[17px] text-zinc-200">
                Tip: Check all 3 agent boxes to activate the <span className="text-white font-bold">25% full bundle discount</span> across setup and monthly retainers!
              </div>
            )}

            {/* Included Specs List */}
            <div className="space-y-2.5 pt-2 text-[17px] text-zinc-200">
              <div className="flex items-center gap-2.5">
                <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                <span>Total Pooled Call Minutes: <strong className="text-white font-mono">{includedMinutes} mins/mo</strong></span>
              </div>
              <div className="flex items-center gap-2.5">
                <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                <span>Dedicated DID Phone Trunks included</span>
              </div>
              <div className="flex items-center gap-2.5">
                <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                <span>Live Google Calendar and Calendly synchronization</span>
              </div>
            </div>

            {/* CALCULATED SERVICES & DELIVERABLES BREAKDOWN */}
            <div className="space-y-3 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between text-[17px] font-mono text-zinc-300">
                <span className="font-bold text-white uppercase tracking-wider">
                  Calculated Scope & Deliverables ({activeServices.length})
                </span>
                <span className="text-[#FE5000] font-bold">LIVE SCOPE</span>
              </div>

              <div className="max-h-[380px] sm:max-h-[440px] overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-[#FE5000]/50 scrollbar-track-white/5">
                {activeServices.length === 0 ? (
                  <p className="text-[17px] text-zinc-300 italic p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    Select at least one agent channel or add-on on the left to calculate deliverables.
                  </p>
                ) : (
                  activeServices.map((srv, idx) => (
                    <div 
                      key={idx} 
                      className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-2 hover:border-[#FE5000]/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-bold text-white font-heading text-lg">
                          <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                          <span>{srv.title}</span>
                        </div>
                        <span className="font-mono text-[#FE5000] text-[17px] font-bold shrink-0">
                          {srv.pricingText}
                        </span>
                      </div>

                      <ul className="pl-6 space-y-1.5 text-[17px] text-zinc-300 leading-relaxed">
                        {srv.deliverables.map((item, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          <button
            id="claim-ai-bundle-calc-btn"
            onClick={onClaimBundle}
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
