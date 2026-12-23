"use client";

import React, { useState } from "react";
import { 
  CheckCircleBoldDuotoneIcon, 
  AddCircleBoldDuotoneIcon, 
  MinusCircleBoldDuotoneIcon, 
  StarsBoldDuotoneIcon, 
  ArrowRightBoldDuotoneIcon,
  Tuning2BoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  ChartSquareBoldDuotoneIcon,
  VideoFrameBoldDuotoneIcon,
  GlobeBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  ClockCircleBoldDuotoneIcon,
  WalletMoneyBoldDuotoneIcon
} from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";
import { CheckoutSettlementModal } from "./pricing-9-utils/checkout-settlement-modal";

export interface PricingProps {
  onOpenBooking?: () => void;
  defaultSocialTier?: "none" | "starter" | "growth" | "pro";
}

export function Pricing({ onOpenBooking, defaultSocialTier = "growth" }: PricingProps) {
  // Contract toggle: Annual (First 3 Months Free on 1-year contract) vs Month-to-month
  const [isAnnualContract, setIsAnnualContract] = useState<boolean>(true);

  // Selection for Social Media Content Tier (default to 'growth' for front-and-center experience)
  const [socialTier, setSocialTier] = useState<"none" | "starter" | "growth" | "pro">(defaultSocialTier);

  // Custom Web toggleable modular option
  const [includeCustomWeb, setIncludeCustomWeb] = useState<boolean>(false);

  // Additional pages counter (+$350.00 each)
  const [extraPages, setExtraPages] = useState<number>(0);

  // Toggles for standalone add-ons
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    maintenance_retainer: false,
    automations_workflows: false,
    ai_hybrid_chat: false,
    strategy_blueprint: false,
    fractional_cmo: false,
    ai_inbound: false,
    ai_outbound: false,
    ad_management: false,
  });

  // Selection for Business Intelligence Tier
  const [biTier, setBiTier] = useState<"none" | "core" | "growth" | "executive">("none");

  // Payment settlement modal state & selected rail
  const [isSettlementModalOpen, setIsSettlementModalOpen] = useState<boolean>(false);
  const [selectedPaymentRail, setSelectedPaymentRail] = useState<"paypal" | "coinbase">("paypal");

  // Multi-select for Ad Video Packs
  const [videoPacks, setVideoPacks] = useState<Record<string, boolean>>({
    starter_video: false,
    growth_video: false,
    cinematic_video: false,
  });

  const [showFullCatalog, setShowFullCatalog] = useState<boolean>(false);

  const toggleAddon = (key: string) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleVideoPack = (key: string) => {
    setVideoPacks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // BASE PLAN (Custom Web Design & Marketing Backend)
  const BASE_ONE_TIME = 3500;
  const BASE_MONTHLY = 0;

  // ONE-TIME CALCULATION
  let oneTimeTotal = includeCustomWeb ? BASE_ONE_TIME + (extraPages * 350) : 0;

  if (toggles.strategy_blueprint) oneTimeTotal += 7500;
  if (toggles.ai_inbound) oneTimeTotal += 2500;
  if (toggles.ai_outbound) oneTimeTotal += 2500;
  if (toggles.ai_hybrid_chat) oneTimeTotal += 1000;

  if (videoPacks.starter_video) oneTimeTotal += 1950;
  if (videoPacks.growth_video) oneTimeTotal += 4500;
  if (videoPacks.cinematic_video) oneTimeTotal += 12500;

  if (biTier === "core") oneTimeTotal += 1000;
  if (biTier === "growth") oneTimeTotal += 1000;
  if (biTier === "executive") oneTimeTotal += 1000;

  // MONTHLY CALCULATION
  let monthlyTotal = BASE_MONTHLY;

  if (toggles.maintenance_retainer) monthlyTotal += 250;
  if (toggles.fractional_cmo) monthlyTotal += 7500;
  if (toggles.ai_inbound) monthlyTotal += 297;
  if (toggles.ai_outbound) monthlyTotal += 497;
  if (toggles.ai_hybrid_chat) monthlyTotal += 197;
  if (toggles.automations_workflows) monthlyTotal += isAnnualContract ? 425 : 500;
  if (toggles.ad_management) monthlyTotal += 500;

  // Social tier contribution
  let socialMonthlyFee = 0;
  if (socialTier === "starter") socialMonthlyFee = 499;
  if (socialTier === "growth") socialMonthlyFee = 999;
  if (socialTier === "pro") socialMonthlyFee = 1999;

  // When 1-Year Contract toggle is engaged, social media retainer is $0/mo for Months 1-3
  if (!isAnnualContract) {
    monthlyTotal += socialMonthlyFee;
  }

  if (biTier === "core") monthlyTotal += 350;
  if (biTier === "growth") monthlyTotal += 750;
  if (biTier === "executive") monthlyTotal += 1500;

  // 50% upfront deposit and 50% completion balance on non-monthly/one-time scope
  const upfrontDeposit = Math.round(oneTimeTotal * 0.5);
  const completionBalance = oneTimeTotal - upfrontDeposit;
  const totalDueToday = upfrontDeposit + monthlyTotal;

  // Selected items list with deliverables details for summary card
  const selectedItemsList: { name: string; type: string; desc?: string }[] = [];

  // 1. Social Media Retainer (Top)
  if (socialTier === "starter") {
    selectedItemsList.push({
      name: "Social Media: Starter Authority",
      type: isAnnualContract ? "+$499/mo (Months 1-3 FREE)" : "+$499/mo",
      desc: isAnnualContract 
        ? "First 3 months $0 on 1-year contract (Saves $1,497!). Foundational social media content creation and distribution to establish consistent brand presence."
        : "Foundational social media content creation and distribution to establish consistent brand presence and drive site traffic."
    });
  } else if (socialTier === "growth") {
    selectedItemsList.push({
      name: "Social Media: Growth Omnipresence",
      type: isAnnualContract ? "+$999/mo (Months 1-3 FREE)" : "+$999/mo",
      desc: isAnnualContract 
        ? "First 3 months $0 on 1-year contract (Saves $2,997!). Expanded monthly content schedule and cross-platform publishing driving qualified traffic straight to your website."
        : "Expanded monthly content schedule and cross-platform publishing driving qualified traffic straight to your website."
    });
  } else if (socialTier === "pro") {
    selectedItemsList.push({
      name: "Social Media: Category Domination",
      type: isAnnualContract ? "+$1,999/mo (Months 1-3 FREE)" : "+$1,999/mo",
      desc: isAnnualContract 
        ? "First 3 months $0 on 1-year contract (Saves $5,997!). Comprehensive enterprise social media content production, multi-channel syndication, and campaign management."
        : "Comprehensive enterprise social media content production, multi-channel syndication, and campaign management."
    });
  }

  // 2. Custom Web (If toggled)
  if (includeCustomWeb) {
    selectedItemsList.push({ 
      name: "Custom Multi-Page Website & Built-In AI CRM", 
      type: "$3,500 One-Time",
      desc: "Project Breakdown: A fully custom multi-page website built for speed, direct CRM lead routing, automated email and SMS triggers, local and global SEO, and our built-in autonomous AI research agent and CRM backend included in the price."
    });

    if (extraPages > 0) {
      selectedItemsList.push({ 
        name: `${extraPages} Additional Page${extraPages > 1 ? 's' : ''}`, 
        type: `+$${(extraPages * 350).toLocaleString()} One-Time`,
        desc: "Custom designed and developed high-converting pages tailored strictly to your brand architecture."
      });
    }
  }

  // 3. Recommended Add-Ons
  if (biTier === "core") {
    selectedItemsList.push({ 
      name: "Core Intelligence Portal", 
      type: "+$1,000 Setup / +$350.00/mo",
      desc: "Dedicated branded client portal, 24/7 baseline marketing metrics, website traffic connection, search engine rankings integration, and primary lead sources daily dashboard."
    });
  } else if (biTier === "growth") {
    selectedItemsList.push({ 
      name: "Growth BI & Competitor Tracking", 
      type: "+$1,000 Setup / +$750.00/mo",
      desc: "Comprehensive tracking across active paid and organic channels, social media engagement & ROAS metrics, keyword monitoring, and automated weekly reporting."
    });
  } else if (biTier === "executive") {
    selectedItemsList.push({ 
      name: "Full-Stack Executive BI Services", 
      type: "+$1,000 Setup / +$1,500.00/mo",
      desc: "Complete enterprise data centralization across all operating channels, unified ad account/CRM dashboard, and strategic bottleneck identification."
    });
  }

  if (videoPacks.starter_video) {
    selectedItemsList.push({ 
      name: "Ad Video Production (Starter Social Ad Pack)", 
      type: "+$1,950 One-Time",
      desc: "High-converting short-form video ads optimized for Meta, TikTok, and YouTube Shorts."
    });
  }

  if (toggles.maintenance_retainer) {
    selectedItemsList.push({ 
      name: "6-Month Maintenance & Updates Retainer", 
      type: "+$250.00/mo",
      desc: "Ongoing architectural updates, security maintenance, performance monitoring, and priority technical support."
    });
  }

  // Other catalog add-ons
  if (toggles.automations_workflows) {
    selectedItemsList.push({ 
      name: "Automations & Workflows Retainer", 
      type: isAnnualContract ? "+$425.00/mo (Annual -15%)" : "+$500.00/mo",
      desc: "Continuous backend software integrations, lead pipelines, CRM synchronizations, and internal task automations that eliminate manual busywork."
    });
  }
  if (toggles.ai_hybrid_chat) {
    selectedItemsList.push({ 
      name: "Website Hybrid Voice & Chat Agent", 
      type: "+$1,000 Setup / +$197.00/mo",
      desc: "Interactive website assistant handling live visitor chat and voice interactions directly on your pages."
    });
  }
  if (toggles.strategy_blueprint) {
    selectedItemsList.push({ 
      name: "Enterprise Marketing Strategy Blueprint", 
      type: "+$7,500 One-Time",
      desc: "Deep-dive brand positioning, go-to-market roadmap, competitive research, and funnel architecture."
    });
  }
  if (toggles.fractional_cmo) {
    selectedItemsList.push({ 
      name: "Fractional CMO Retainer", 
      type: "+$7,500/mo",
      desc: "Dedicated executive growth leadership, weekly strategy sessions, team alignment, and performance steering."
    });
  }
  if (toggles.ai_inbound) {
    selectedItemsList.push({ 
      name: "AI Inbound Voice Agent", 
      type: "+$2,500 Setup / +$297/mo",
      desc: "Autonomous inbound call answering, customer qualification, appointment booking, and CRM sync."
    });
  }
  if (toggles.ai_outbound) {
    selectedItemsList.push({ 
      name: "AI Outbound Sales Agent", 
      type: "+$2,500 Setup / +$497/mo",
      desc: "Automated phone outreach to leads, lead reactivation campaigns, and direct calendar booking."
    });
  }
  if (videoPacks.growth_video) {
    selectedItemsList.push({ 
      name: "Ad Video Growth Campaign Pack", 
      type: "+$4,500 One-Time",
      desc: "Complete ad creative suite with multiple hooks, angles, and variations for scaling paid campaigns."
    });
  }
  if (videoPacks.cinematic_video) {
    selectedItemsList.push({ 
      name: "Ad Video Cinematic Brand Commercial", 
      type: "+$12,500 One-Time",
      desc: "Hollywood-grade cinematic commercial production for hero brand storytelling."
    });
  }
  if (toggles.ad_management) {
    selectedItemsList.push({ 
      name: "Ad Management & Optimization", 
      type: "+$500/mo (+12% ad spend)",
      desc: "Daily paid campaign management, creative testing, bid optimization, and ROI tracking."
    });
  }

  const handleBooking = () => {
    setIsSettlementModalOpen(true);
    if (onOpenBooking) {
      onOpenBooking();
    }
  };

  return (
    <section aria-label="Social Media & Custom Project Configurator" className="w-full mx-auto max-w-7xl">
      <div className="flex flex-col items-center gap-8">
        
        {/* HEADER */}
        <div className="flex flex-col items-center gap-4 text-center max-w-4xl">
          <h2 className="site-headline-h2 text-white">
            Custom Project & Growth Configurator
          </h2>
          <p className="site-subheadline text-[#DFDFE3]">
            Configure your growth suite: Select your social media management retainer level, pair it with our core custom web build, and add high-impact modular enhancements.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: FRONT-AND-CENTER SOCIAL SELECTION, RECOMMENDED ADD-ONS & MODULAR EXTENSIONS (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">

            {/* 1. FRONT-AND-CENTER SOCIAL MEDIA TIER SELECTION */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#071D49] border-2 border-[#FE5000] shadow-[0_0_35px_-5px_rgba(254,80,0,0.35)] relative space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FE5000]/10 border border-[#FE5000]/30 text-[#FE5000] text-xs font-mono-code font-bold uppercase tracking-wider mb-2">
                    <SolarMotionIcon icon={StarsBoldDuotoneIcon} size={14} motionVariant="glow" /> Step 1: Select Retainer Level
                  </div>
                  <h3 className="site-card-title text-white">
                    Social Media Management Retainer
                  </h3>
                </div>

                {/* CONTRACT PROMO TOGGLE */}
                <div className="p-1 rounded-xl bg-black/80 border border-white/10 flex items-center shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsAnnualContract(true)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isAnnualContract 
                        ? 'bg-[#FE5000] text-black shadow-md' 
                        : 'text-[#DFDFE3] hover:text-white'
                    }`}
                  >
                    <span>1-Year Contract</span>
                    <span className="px-1.5 py-0.5 rounded bg-black/30 text-[10px] font-mono-code text-black font-extrabold uppercase">
                      3 Months FREE
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAnnualContract(false)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      !isAnnualContract 
                        ? 'bg-white/20 text-white' 
                        : 'text-[#DFDFE3] hover:text-white'
                    }`}
                  >
                    Month-to-Month
                  </button>
                </div>
              </div>

              {/* PROMO BANNER CALLOUT */}
              {isAnnualContract && (
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#FE5000]/20 via-[#FE5000]/10 to-transparent border border-[#FE5000]/40 flex items-center gap-3 text-xs sm:text-sm font-mono-code text-white">
                  <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={16} className="text-[#FE5000] shrink-0" motionVariant="pulse" />
                  <span>
                    <strong>SPECIAL PROMOTION ACTIVE:</strong> Receive <strong>First 3 Months FREE</strong> when signing a 1-year contract!
                  </span>
                </div>
              )}

              {/* 3 SOCIAL MEDIA TIERS SELECTOR GRID */}
              <div className="grid grid-cols-1 gap-4">
                
                {/* TIER 1: Starter Authority */}
                <div
                  onClick={() => setSocialTier(socialTier === 'starter' ? 'none' : 'starter')}
                  className={`p-4 sm:p-5 rounded-xl border transition-all cursor-pointer relative space-y-2.5 ${
                    socialTier === 'starter'
                      ? 'bg-black/90 border-[#FE5000] shadow-[0_0_20px_-3px_rgba(254,80,0,0.3)]'
                      : 'bg-black/40 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        socialTier === 'starter' ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-white'
                      }`}>
                        <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white font-exo">Starter Authority</h4>
                        <span className="text-xs text-[#DFDFE3]">Foundational Brand Presence & Content Engine</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 font-mono-code">
                      <span className="text-base sm:text-lg font-black text-[#FE5000] block">$499/mo</span>
                      {isAnnualContract && (
                        <span className="text-[10px] font-bold text-[#FE5000] block uppercase">Months 1-3 = $0 FREE</span>
                      )}
                    </div>
                  </div>

                  <p className="pl-7 text-xs sm:text-sm text-[#DFDFE3] leading-relaxed font-worksans">
                    Foundational social media content creation, multi-platform publishing, brand presence, and consistent web traffic routing.
                  </p>
                </div>

                {/* TIER 2: Growth Omnipresence (FEATURED) */}
                <div
                  onClick={() => setSocialTier(socialTier === 'growth' ? 'none' : 'growth')}
                  className={`p-4 sm:p-5 rounded-xl border transition-all cursor-pointer relative space-y-2.5 ${
                    socialTier === 'growth'
                      ? 'bg-black/90 border-[#FE5000] shadow-[0_0_25px_-3px_rgba(254,80,0,0.4)] ring-1 ring-[#FE5000]'
                      : 'bg-black/40 border-white/15 hover:border-[#FE5000]/50'
                  }`}
                >
                  <div className="absolute -top-3 right-6">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FE5000] text-black text-[10px] font-extrabold font-mono-code uppercase tracking-wider">
                      ★ MOST POPULAR CHOICE
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        socialTier === 'growth' ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-white'
                      }`}>
                        <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white font-exo">Growth Omnipresence</h4>
                        <span className="text-xs text-[#DFDFE3]">Multi-Channel Traffic & Lead Acceleration</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 font-mono-code">
                      <span className="text-base sm:text-lg font-black text-[#FE5000] block">$999/mo</span>
                      {isAnnualContract && (
                        <span className="text-[10px] font-bold text-[#FE5000] block uppercase">Months 1-3 = $0 FREE</span>
                      )}
                    </div>
                  </div>

                  <p className="pl-7 text-xs sm:text-sm text-[#DFDFE3] leading-relaxed font-worksans">
                    Expanded monthly content schedule, multi-channel syndication, short-form video distribution, and active audience engagement.
                  </p>
                </div>

                {/* TIER 3: Category Domination */}
                <div
                  onClick={() => setSocialTier(socialTier === 'pro' ? 'none' : 'pro')}
                  className={`p-4 sm:p-5 rounded-xl border transition-all cursor-pointer relative space-y-2.5 ${
                    socialTier === 'pro'
                      ? 'bg-black/90 border-[#FE5000] shadow-[0_0_20px_-3px_rgba(254,80,0,0.3)]'
                      : 'bg-black/40 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        socialTier === 'pro' ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-white'
                      }`}>
                        <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white font-exo">Category Domination</h4>
                        <span className="text-xs text-[#DFDFE3]">Enterprise Omnipresence & Production</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 font-mono-code">
                      <span className="text-base sm:text-lg font-black text-[#FE5000] block">$1,999/mo</span>
                      {isAnnualContract && (
                        <span className="text-[10px] font-bold text-[#FE5000] block uppercase">Months 1-3 = $0 FREE</span>
                      )}
                    </div>
                  </div>

                  <p className="pl-7 text-xs sm:text-sm text-[#DFDFE3] leading-relaxed font-worksans">
                    Comprehensive enterprise social media content production, multi-channel omnipresence, active viral hook testing, and dedicated strategy steering.
                  </p>
                </div>

              </div>

            </div>

            {/* 2. RECOMMENDED MODULAR ADD-ONS */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#030B1E] border border-white/10 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <SolarMotionIcon icon={StarsBoldDuotoneIcon} size={20} className="text-[#FE5000]" motionVariant="glow" />
                  <h3 className="site-card-title text-white">
                    Recommended Add-On Products
                  </h3>
                </div>
                <span className="text-xs text-[#DFDFE3] font-mono-code">Modular Expansion</span>
              </div>

              {/* MODULAR OPTION 1: Core Intelligence Portal */}
              <div 
                onClick={() => setBiTier(biTier === 'core' ? 'none' : 'core')}
                className={`p-5 rounded-xl border transition-all cursor-pointer space-y-3 ${
                  biTier === 'core' 
                    ? 'bg-[#071D49] border-[#FE5000] shadow-[0_0_20px_-3px_rgba(254,80,0,0.25)]' 
                    : 'bg-white/[0.03] border-white/5 hover:border-white/15'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      biTier === 'core' ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-white'
                    }`}>
                      <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} />
                    </div>
                    <div>
                      <span className="text-base font-bold text-white font-exo flex items-center gap-2">
                        <SolarMotionIcon icon={ChartSquareBoldDuotoneIcon} size={16} className="text-[#FE5000]" /> Core Intelligence Portal
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0 font-mono-code">
                    <span className="text-base font-bold text-[#FE5000] block">+$1,000.00 Setup</span>
                    <span className="text-xs text-white block">+$350.00/mo</span>
                  </div>
                </div>

                <div className="pl-7 space-y-2">
                  <span className="text-xs sm:text-sm font-bold text-[#FE5000] font-mono-code block">Included Deliverables:</span>
                  <ul className="space-y-1 text-xs sm:text-sm font-worksans text-[#DFDFE3] list-disc marker:text-[#FE5000] pl-4">
                    <li>Dedicated branded client portal providing 24/7 baseline marketing metrics</li>
                    <li>Website traffic data connection & analytics integration</li>
                    <li>Search engine rankings integration</li>
                    <li>Primary lead sources daily dashboard</li>
                  </ul>
                </div>
              </div>

              {/* MODULAR OPTION 2: Ad Video Production (Starter Social Ad Pack) */}
              <div 
                onClick={() => toggleVideoPack('starter_video')}
                className={`p-5 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                  videoPacks.starter_video 
                    ? 'bg-[#071D49] border-[#FE5000] shadow-[0_0_20px_-3px_rgba(254,80,0,0.25)]' 
                    : 'bg-white/[0.03] border-white/5 hover:border-white/15'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      videoPacks.starter_video ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-white'
                    }`}>
                      <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} />
                    </div>
                    <span className="text-base font-bold text-white font-exo flex items-center gap-2">
                      <SolarMotionIcon icon={VideoFrameBoldDuotoneIcon} size={16} className="text-[#FE5000]" /> Ad Video Production (Starter Social Ad Pack)
                    </span>
                  </div>
                  <div className="text-right shrink-0 font-mono-code">
                    <span className="text-base font-bold text-[#FE5000] block">$1,950 One-Time</span>
                  </div>
                </div>

                <div className="pl-7 space-y-1">
                  <span className="text-xs sm:text-sm font-bold text-[#FE5000] font-mono-code block">Deliverable Overview:</span>
                  <p className="text-xs sm:text-sm font-worksans text-[#DFDFE3] leading-relaxed">
                    High-converting short-form video ads optimized for Meta, TikTok, and YouTube Shorts to maximize engagement and CTR.
                  </p>
                </div>
              </div>

              {/* MODULAR OPTION 3: 6-Month Maintenance Retainer */}
              <div 
                onClick={() => toggleAddon('maintenance_retainer')}
                className={`p-5 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                  toggles.maintenance_retainer 
                    ? 'bg-[#071D49] border-[#FE5000] shadow-[0_0_20px_-3px_rgba(254,80,0,0.25)]' 
                    : 'bg-white/[0.03] border-white/5 hover:border-white/15'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      toggles.maintenance_retainer ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-white'
                    }`}>
                      <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} />
                    </div>
                    <span className="text-base font-bold text-white font-exo">
                      6-Month Retainer for Maintenance and Updates
                    </span>
                  </div>
                  <div className="text-right shrink-0 font-mono-code">
                    <span className="text-base font-bold text-[#FE5000] block">+$250/mo</span>
                    <span className="text-xs text-[#DFDFE3]">6 Month Term</span>
                  </div>
                </div>

                <div className="pl-7 space-y-1">
                  <span className="text-xs sm:text-sm font-bold text-[#FE5000] font-mono-code block">Why it fits:</span>
                  <p className="text-xs sm:text-sm font-worksans text-[#DFDFE3] leading-relaxed">
                    Ensure continuous website performance, security updates, technical maintenance, and on-demand content tweaks as your business grows.
                  </p>
                </div>
              </div>

            </div>

            {/* TOGGLE FOR FULL CATALOG EXTENSIONS */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#030B1E] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <SolarMotionIcon icon={Tuning2BoldDuotoneIcon} size={16} className="text-[#FE5000]" />
                <span className="text-sm sm:text-base font-bold text-white font-exo">Explore Additional Modular Add-Ons</span>
              </div>
              <button
                type="button"
                onClick={() => setShowFullCatalog(!showFullCatalog)}
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                {showFullCatalog ? "Collapse Catalog" : "Expand Full Catalog"}
              </button>
            </div>

            {/* EXTENDED CATALOG OPTIONS */}
            {showFullCatalog && (
              <div className="space-y-5 pt-2">

                {/* CUSTOM WEB DESIGN & MARKETING BACKEND */}
                <div className="p-6 rounded-2xl bg-[#071D49]/90 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <h4 className="text-lg font-bold text-white font-exo flex items-center gap-2">
                      <SolarMotionIcon icon={GlobeBoldDuotoneIcon} size={20} className="text-[#FE5000]" /> Custom Web Platform & Infrastructure
                    </h4>
                  </div>

                  <div 
                    onClick={() => setIncludeCustomWeb(!includeCustomWeb)}
                    className={`p-5 rounded-xl border transition-all cursor-pointer space-y-3 ${
                      includeCustomWeb 
                        ? 'bg-[#000000] border-[#FE5000] shadow-[0_0_20px_-3px_rgba(254,80,0,0.35)]' 
                        : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          includeCustomWeb ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-white'
                        }`}>
                          <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} />
                        </div>
                        <span className="text-base font-bold text-white font-exo">
                          Custom Multi-Page Website & Built-In AI CRM
                        </span>
                      </div>
                      <div className="text-right shrink-0 font-mono-code">
                        <span className="text-base font-bold text-[#FE5000] block">$3,500 One-Time</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm font-worksans text-[#DFDFE3] leading-relaxed pl-7">
                      A fully custom multi-page website built for speed, direct CRM lead routing, automated email and SMS triggers, local and global SEO, and our built-in autonomous AI research agent and CRM backend included in the price.
                    </p>

                    {includeCustomWeb && (
                      <div className="pt-3 border-t border-white/10 ml-7 flex items-center justify-between gap-4" onClick={(e) => e.stopPropagation()}>
                        <div>
                          <span className="text-xs font-bold text-white font-exo block">Additional Pages Expansion</span>
                          <span className="text-[10px] font-worksans text-[#DFDFE3]">+$350.00 / page</span>
                        </div>
                        <div className="flex items-center gap-2 bg-[#071D49] p-1 rounded-lg border border-white/10 shrink-0">
                          <button
                            type="button"
                            onClick={() => setExtraPages(Math.max(0, extraPages - 1))}
                            className="w-7 h-7 flex items-center justify-center rounded bg-white/10 hover:bg-white/20 text-white font-bold text-xs cursor-pointer"
                          >
                            <SolarMotionIcon icon={MinusCircleBoldDuotoneIcon} size={16} />
                          </button>
                          <span className="w-5 text-center text-xs font-bold font-mono-code text-[#FE5000]">
                            {extraPages}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExtraPages(extraPages + 1)}
                            className="w-7 h-7 flex items-center justify-center rounded bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-bold text-xs cursor-pointer"
                          >
                            <SolarMotionIcon icon={AddCircleBoldDuotoneIcon} size={16} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* BUSINESS INTELLIGENCE CATALOG */}
                <div className="p-6 rounded-2xl bg-[#071D49]/90 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <h4 className="text-lg font-bold text-white font-exo">
                      Higher Tier Business Intelligence
                    </h4>
                  </div>

                  <div className="space-y-3.5">
                    {/* Growth BI */}
                    <div 
                      onClick={() => setBiTier(biTier === 'growth' ? 'none' : 'growth')}
                      className={`p-4 rounded-xl border cursor-pointer space-y-2 ${
                        biTier === 'growth' ? 'bg-[#000000] border-[#FE5000]' : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-sm">Growth BI & Competitor Tracking</span>
                        <span className="font-mono-code text-[#FE5000] text-xs font-bold">+$1,000 Setup / +$750/mo</span>
                      </div>
                    </div>

                    {/* Executive BI */}
                    <div 
                      onClick={() => setBiTier(biTier === 'executive' ? 'none' : 'executive')}
                      className={`p-4 rounded-xl border cursor-pointer space-y-2 ${
                        biTier === 'executive' ? 'bg-[#000000] border-[#FE5000]' : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-sm">Full-Stack Executive BI Services</span>
                        <span className="font-mono-code text-[#FE5000] text-xs font-bold">+$1,000 Setup / +$1,500/mo</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* STRATEGY & CMO */}
                <div className="p-5 rounded-xl bg-[#030B1E] border border-white/10 space-y-3">
                  <span className="text-sm font-bold text-white font-exo block">Marketing Strategy & Leadership</span>
                  
                  <div 
                    onClick={() => toggleAddon('strategy_blueprint')}
                    className={`p-3.5 rounded-lg border cursor-pointer flex items-center justify-between text-xs sm:text-sm font-worksans ${
                      toggles.strategy_blueprint ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/5'
                    }`}
                  >
                    <span className="text-white">Enterprise Marketing Strategy One-Time Blueprint</span>
                    <span className="font-mono-code text-[#FE5000] font-bold">+$7,500</span>
                  </div>

                  <div 
                    onClick={() => toggleAddon('fractional_cmo')}
                    className={`p-3.5 rounded-lg border cursor-pointer flex items-center justify-between text-xs sm:text-sm font-worksans ${
                      toggles.fractional_cmo ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/5'
                    }`}
                  >
                    <span className="text-white">Fractional CMO Retainer</span>
                    <span className="font-mono-code text-[#FE5000] font-bold">+$7,500/mo</span>
                  </div>
                </div>

                {/* ADDITIONAL AI AGENTS */}
                <div className="p-5 rounded-xl bg-[#030B1E] border border-white/10 space-y-3">
                  <span className="text-sm font-bold text-white font-exo block">Conversational AI Agents</span>

                  <div 
                    onClick={() => toggleAddon('ai_hybrid_chat')}
                    className={`p-3.5 rounded-lg border cursor-pointer flex items-center justify-between text-xs sm:text-sm font-worksans ${
                      toggles.ai_hybrid_chat ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/5'
                    }`}
                  >
                    <span className="text-white">Website Hybrid Voice & Chat Agent</span>
                    <span className="font-mono-code text-[#FE5000] font-bold">+$1,000 setup + $197/mo</span>
                  </div>

                  <div 
                    onClick={() => toggleAddon('ai_inbound')}
                    className={`p-3.5 rounded-lg border cursor-pointer flex items-center justify-between text-xs sm:text-sm font-worksans ${
                      toggles.ai_inbound ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/5'
                    }`}
                  >
                    <span className="text-white">AI Inbound Voice Agent</span>
                    <span className="font-mono-code text-[#FE5000] font-bold">+$2,500 setup + $297/mo</span>
                  </div>

                  <div 
                    onClick={() => toggleAddon('ai_outbound')}
                    className={`p-3.5 rounded-lg border cursor-pointer flex items-center justify-between text-xs sm:text-sm font-worksans ${
                      toggles.ai_outbound ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/5'
                    }`}
                  >
                    <span className="text-white">AI Outbound Sales Agent</span>
                    <span className="font-mono-code text-[#FE5000] font-bold">+$2,500 setup + $497/mo</span>
                  </div>
                </div>

                {/* AUTOMATIONS & WORKFLOWS */}
                <div className="p-5 rounded-xl bg-[#030B1E] border border-white/10 space-y-3">
                  <span className="text-sm font-bold text-white font-exo block">Automations & Workflows</span>

                  <div 
                    onClick={() => toggleAddon('automations_workflows')}
                    className={`p-3.5 rounded-lg border cursor-pointer flex items-center justify-between text-xs sm:text-sm font-worksans ${
                      toggles.automations_workflows ? 'bg-[#071D49] border-[#FE5000]' : 'bg-white/[0.03] border-white/5'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="text-white font-medium">Automations & Workflows Retainer</span>
                      <span className="text-xs text-[#DFDFE3]">Continuous pipeline & integration engineering</span>
                    </div>
                    <span className="font-mono-code text-[#FE5000] font-bold">
                      {isAnnualContract ? "+$425/mo (-15%)" : "+$500/mo"}
                    </span>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* RIGHT COLUMN: DYNAMIC LIVE COST CALCULATOR SUMMARY PANEL (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#071D49] border-2 border-[#FE5000]/50 shadow-[0_0_40px_-5px_rgba(254,80,0,0.3)] space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FE5000]/15 rounded-full blur-2xl pointer-events-none" />

              <div className="pb-4 border-b border-white/10 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="site-card-title text-white">
                    Total Cost Live Calculated
                  </h3>
                </div>
                <p className="site-body-secondary text-[#DFDFE3]">
                  Real-time dynamic investment summary
                </p>
              </div>

              {/* PRICE TOTAL DISPLAYS */}
              <div className="space-y-3.5">
                
                {/* ONE TIME INVESTMENT WITH 50% / 50% MILESTONE SPLIT */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#000000] border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-[#DFDFE3] font-mono-code uppercase block">
                      Total Project Scope:
                    </span>
                    <span className="text-2xl sm:text-3xl font-black font-mono-code text-white">
                      ${oneTimeTotal.toLocaleString()} <span className="text-xs text-[#DFDFE3] font-normal">USD</span>
                    </span>
                  </div>

                  {oneTimeTotal > 0 ? (
                    <div className="pt-2.5 border-t border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#FE5000] font-bold flex items-center gap-1.5 font-mono-code">
                          <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={14} className="text-[#FE5000] shrink-0" />
                          50% Kickoff Deposit (Due Today):
                        </span>
                        <span className="font-mono-code text-white font-extrabold text-sm">
                          ${upfrontDeposit.toLocaleString()} USD
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#DFDFE3] flex items-center gap-1.5 font-mono-code">
                          <SolarMotionIcon icon={ClockCircleBoldDuotoneIcon} size={14} className="text-[#DFDFE3] shrink-0" />
                          50% Balance (Upon Launch & Handover):
                        </span>
                        <span className="font-mono-code text-[#DFDFE3] font-medium text-xs">
                          ${completionBalance.toLocaleString()} USD
                        </span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[11px] text-[#DFDFE3] font-worksans">
                      (No one-time setup services currently selected)
                    </p>
                  )}
                </div>

                {/* MONTHLY RETAINER */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#000000] border border-white/10 space-y-1 relative">
                  <span className="text-xs sm:text-sm text-[#DFDFE3] font-mono-code uppercase block">
                    {isAnnualContract && socialTier !== "none" ? "Total Monthly Retainer (Months 1 to 3):" : "Total Monthly Retainer:"}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000]">
                      ${monthlyTotal.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#DFDFE3] font-worksans">
                      / month
                    </span>
                  </div>

                  {/* PROMO BADGE CALLOUT IN CALCULATOR */}
                  {isAnnualContract && socialTier !== "none" && (
                    <div className="pt-2 mt-2 border-t border-white/10 text-xs font-mono-code text-[#FE5000] flex items-center justify-between font-bold">
                      <span className="flex items-center gap-1.5">
                        <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={14} className="text-[#FE5000] shrink-0" />
                        <span>3 Months FREE Promo Active</span>
                      </span>
                      <span className="text-[#DFDFE3] font-normal text-[11px]">
                        (${socialMonthlyFee}/mo starting Month 4)
                      </span>
                    </div>
                  )}
                </div>

                {/* TOTAL DUE TODAY BANNER */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#FE5000]/20 via-[#000000] to-[#FE5000]/10 border border-[#FE5000]/50 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono-code text-[#FE5000] font-bold uppercase tracking-wider block">
                      Total Due Today to Kick Off:
                    </span>
                    <span className="text-[11px] text-[#DFDFE3] font-worksans">
                      {oneTimeTotal > 0 ? "50% deposit" : "Retainer"} {monthlyTotal > 0 && !isAnnualContract ? "+ Month 1 retainer" : (monthlyTotal > 0 && isAnnualContract && socialTier !== "none" ? "+ Month 1-3 FREE promo" : "")}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black font-mono-code text-[#FE5000]">
                      ${totalDueToday.toLocaleString()}
                    </span>
                    <span className="text-xs text-[#DFDFE3] ml-1 font-mono-code">USD</span>
                  </div>
                </div>

                {/* PAYMENT METHOD SELECTOR */}
                <div className="p-3.5 rounded-xl bg-[#000000]/80 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span className="text-white font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={16} className="text-[#FE5000]" />
                      Payment Rail
                    </span>
                    <span className="text-[#DFDFE3] text-[10px]">Instant Settlement</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPaymentRail("paypal")}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                        selectedPaymentRail === "paypal"
                          ? "bg-[#FE5000]/15 border-[#FE5000] text-white"
                          : "bg-white/[0.03] border-white/10 text-[#DFDFE3] hover:border-white/30"
                      }`}
                    >
                      <span className="text-xs font-bold font-exo flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#0070BA]" />
                        PayPal & Cards
                      </span>
                      <span className="text-[10px] text-[#DFDFE3]">
                        PayPal, Debit, Credit
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedPaymentRail("coinbase")}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                        selectedPaymentRail === "coinbase"
                          ? "bg-[#FE5000]/15 border-[#FE5000] text-white"
                          : "bg-white/[0.03] border-white/10 text-[#DFDFE3] hover:border-white/30"
                      }`}
                    >
                      <span className="text-xs font-bold font-exo flex items-center gap-1.5">
                        <SolarMotionIcon icon={WalletMoneyBoldDuotoneIcon} size={14} className="text-[#FE5000]" />
                        Coinbase Crypto
                      </span>
                      <span className="text-[10px] text-[#DFDFE3]">
                        USDC, USDT, ETH
                      </span>
                    </button>
                  </div>
                </div>

              </div>

              {/* YOUR ACTIVE SELECTIONS BREAKDOWN */}
              <div className="space-y-3.5 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs sm:text-sm font-mono-code text-[#DFDFE3]">
                  <span className="font-bold text-white uppercase tracking-wider">Active Selections ({selectedItemsList.length})</span>
                  <span className="text-[#FE5000] font-bold">Dynamic Live Sync</span>
                </div>

                <div className="max-h-80 overflow-y-auto space-y-3 pr-1">
                  {selectedItemsList.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1.5"
                    >
                      <div className="flex items-start justify-between text-xs sm:text-sm gap-2">
                        <div className="flex items-center gap-2 font-bold text-white font-exo">
                          <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} className="text-[#FE5000] shrink-0" />
                          <span>{item.name}</span>
                        </div>
                        <span className="font-mono-code text-[#FE5000] text-xs font-bold shrink-0">{item.type}</span>
                      </div>
                      {item.desc && (
                        <p className="pl-6 text-xs text-[#DFDFE3] leading-relaxed font-worksans">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* ACTION BUTTON */}
              <div className="pt-2 space-y-5">
                <button
                  id="checkout-paywall-action-btn"
                  onClick={handleBooking}
                  className="w-full py-4 px-6 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-[#000000] font-bold text-base sm:text-lg transition-all shadow-[0_0_25px_-5px_rgba(254,80,0,0.4)] flex items-center justify-center gap-2 group active:scale-[0.98] cursor-pointer"
                >
                  <span>Secure Your Build & Proceed to Payment</span>
                  <SolarMotionIcon icon={ArrowRightBoldDuotoneIcon} size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* INCLUDED WITH EVERY PROJECT LIST */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#000000]/80 border border-white/5 space-y-2.5">
                  <span className="text-xs sm:text-sm font-bold text-white font-mono-code uppercase block">
                    Included With Every Project:
                  </span>
                  <ul className="space-y-2 text-xs text-[#DFDFE3] font-worksans">
                    <li className="flex items-center gap-2.5">
                      <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} className="text-[#FE5000] shrink-0" />
                      <span>Complete custom coding tailored strictly to your business model</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} className="text-[#FE5000] shrink-0" />
                      <span>Full mobile responsiveness across all devices and screen sizes</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} className="text-[#FE5000] shrink-0" />
                      <span>Integrated tracking and analytics setup from day one</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} className="text-[#FE5000] shrink-0" />
                      <span>Uncompromising quality control and launch assurance</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 50/50 MILESTONE SETTLEMENT & CHECKOUT MODAL (PAYPAL & COINBASE) */}
      <CheckoutSettlementModal
        isOpen={isSettlementModalOpen}
        onClose={() => setIsSettlementModalOpen(false)}
        oneTimeTotal={oneTimeTotal}
        upfrontDeposit={upfrontDeposit}
        completionBalance={completionBalance}
        monthlyTotal={monthlyTotal}
        isAnnualContract={isAnnualContract}
        selectedItems={selectedItemsList}
        initialPaymentMethod={selectedPaymentRail}
      />
    </section>
  );
}

export default Pricing;
