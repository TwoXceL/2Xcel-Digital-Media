import React, { useState } from 'react';
import { 
  CheckCircleBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon, 
  StarsBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  CardBoldDuotoneIcon, 
  WalletMoneyBoldDuotoneIcon, 
  GraphUpBoldDuotoneIcon, 
  VideocameraRecordBoldDuotoneIcon, 
  CodeSquareBoldDuotoneIcon, 
  BotBoldDuotoneIcon, 
  GitBranchBoldDuotoneIcon, 
  ServerBoldDuotoneIcon, 
  LayersMinimalisticBoldDuotoneIcon, 
  ChartSquareBoldDuotoneIcon, 
  FileTextBoldDuotoneIcon 
} from '@solar-icons/react';
import { SolarMotionIcon } from './SolarMotionIcon';
import { CheckoutSettlementModal } from './pricing-9-utils/checkout-settlement-modal';
import TextBlockAnimation from './text-block-animation';
import { COMPANY_PHONE, COMPANY_PHONE_TEL } from '../../config/company';

export interface ModularPricingConfiguratorProps {
  onOpenBooking?: (notes?: string) => void;
}

interface PresetServiceItem {
  name: string;
  pillar: 'Attract' | 'Capture' | 'Scale';
}

interface PresetDefinition {
  id: 'attract' | 'capture' | 'scale' | 'full-engine';
  pillLabel: string;
  title: string;
  tagline: string;
  description: string;
  includedServices: PresetServiceItem[];
}

const PRESETS_DATA: Record<'attract' | 'capture' | 'scale' | 'full-engine', PresetDefinition> = {
  'attract': {
    id: 'attract',
    pillLabel: 'Attract',
    title: 'Attract (Traffic & Attention)',
    tagline: 'Daily Video Content & Targeted Paid Advertising',
    description: 'Engineered for businesses that want consistent daily video presence, high-converting video ads, and professional ad management to generate a steady stream of qualified customer inquiries.',
    includedServices: [
      { name: 'Social Media Content Engine (30 Monthly Videos)', pillar: 'Attract' },
      { name: 'Video Creative Starter Pack (3 Tested Angles)', pillar: 'Attract' },
      { name: 'Paid Ad Setup & Campaign Management', pillar: 'Attract' }
    ]
  },
  'capture': {
    id: 'capture',
    pillLabel: 'Capture',
    title: 'Capture (Conversion & Retention)',
    tagline: 'High-Speed Custom Website & 24/7 Phone Answering',
    description: 'A focused conversion system combining our fast custom website, automatic lead routing into your customer database, ongoing maintenance, and 24/7 instant call answering on the first ring.',
    includedServices: [
      { name: 'Custom Website & Lead Capture Engine', pillar: 'Capture' },
      { name: 'Continuous Website Speed & Security Maintenance', pillar: 'Capture' },
      { name: '24/7 AI Voice Agent', pillar: 'Capture' }
    ]
  },
  'scale': {
    id: 'scale',
    pillLabel: 'Scale',
    title: 'Scale (Operations & Profit)',
    tagline: 'Automations & Workflows, Business Intelligence & Executive CMO',
    description: 'Designed for established companies wanting to eliminate manual data entry with custom automations, track true advertising return on investment in a live command portal, and guide expansion under veteran executive leadership.',
    includedServices: [
      { name: 'Automations & Workflows Retainer', pillar: 'Scale' },
      { name: 'Business Intelligence & Competitor Tracking', pillar: 'Scale' },
      { name: 'Fractional CMO Executive Growth Leadership', pillar: 'Scale' }
    ]
  },
  'full-engine': {
    id: 'full-engine',
    pillLabel: 'Full Growth Engine',
    title: 'Complete Growth Engine (Attract, Capture, Scale)',
    tagline: 'Complete 3-Stage Business Growth System',
    description: 'Deploys our complete growth infrastructure across all three stages: daily social media video, high-converting video ads, custom website with automated lead capture, 24/7 phone answering, automated back-office workflows, and executive reporting.',
    includedServices: [
      { name: 'Social Media Content Engine (30 Monthly Videos)', pillar: 'Attract' },
      { name: 'Video Creative Starter Pack (3 Tested Angles)', pillar: 'Attract' },
      { name: 'Custom Website & Lead Capture Engine', pillar: 'Capture' },
      { name: 'Full 3-Agent AI Voice & Chat Suite', pillar: 'Capture' },
      { name: 'Automations & Workflows Retainer', pillar: 'Scale' },
      { name: 'Business Intelligence Command Portal', pillar: 'Scale' }
    ]
  }
};

export function ModularPricingConfigurator({ onOpenBooking }: ModularPricingConfiguratorProps) {
  // Preset state: default to 'custom' so no preset is selected on load
  const [activePreset, setActivePreset] = useState<'custom' | 'attract' | 'capture' | 'scale' | 'full-engine'>('custom');

  // Annual billing toggle for monthly services (15% discount)
  const [isAnnual, setIsAnnual] = useState<boolean>(true);

  // Settlement Modal state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [initialPaymentMethod, setInitialPaymentMethod] = useState<'paypal' | 'coinbase'>('paypal');

  // Pillar 1: Attract (All default to false/off)
  const [socialEnabled, setSocialEnabled] = useState<boolean>(false);
  const [socialTier, setSocialTier] = useState<'starter' | 'growth' | 'pro'>('growth');
  const [socialContract, setSocialContract] = useState<'annual' | 'monthly'>('annual');

  const [videoEnabled, setVideoEnabled] = useState<boolean>(false);
  const [videoBillingMode, setVideoBillingMode] = useState<'onetime' | 'monthly'>('onetime');
  const [videoPack, setVideoPack] = useState<'3-hook' | '9-hook' | 'cinema'>('3-hook');
  const [videoMonthlyTier, setVideoMonthlyTier] = useState<'refresh' | 'scale'>('refresh');
  const [adManagementEnabled, setAdManagementEnabled] = useState<boolean>(false);

  // Pillar 2: Capture (All default to false/off)
  const [webEnabled, setWebEnabled] = useState<boolean>(false);
  const [webTier, setWebTier] = useState<'core' | 'enterprise'>('core');
  const [webRetainer, setWebRetainer] = useState<boolean>(false);

  const [aiAgentsEnabled, setAiAgentsEnabled] = useState<boolean>(false);
  const [aiAgentsType, setAiAgentsType] = useState<'inbound' | 'outbound' | 'bundle'>('bundle');

  // Pillar 3: Scale (All default to false/off)
  const [automationsEnabled, setAutomationsEnabled] = useState<boolean>(false);
  const [automationsPlan, setAutomationsPlan] = useState<'monthly' | 'yearly'>('monthly');

  const [biEnabled, setBiEnabled] = useState<boolean>(false);
  const [biTier, setBiTier] = useState<'core' | 'growth' | 'executive'>('core');

  const [cmoEnabled, setCmoEnabled] = useState<boolean>(false);
  const [cmoType, setCmoType] = useState<'blueprint' | 'retainer'>('blueprint');

  // Clear all modules
  const clearAllModules = () => {
    setSocialEnabled(false);
    setVideoEnabled(false);
    setVideoBillingMode('onetime');
    setVideoPack('3-hook');
    setVideoMonthlyTier('refresh');
    setAdManagementEnabled(false);
    setWebEnabled(false);
    setWebRetainer(false);
    setAiAgentsEnabled(false);
    setAutomationsEnabled(false);
    setAutomationsPlan('monthly');
    setBiEnabled(false);
    setCmoEnabled(false);
    setActivePreset('custom');
  };

  // Presets Handlers
  const applyPreset = (preset: 'attract' | 'capture' | 'scale' | 'full-engine') => {
    setActivePreset(preset);
    if (preset === 'attract') {
      setSocialEnabled(true);
      setSocialTier('growth');
      setVideoEnabled(true);
      setVideoBillingMode('onetime');
      setVideoPack('3-hook');
      setAdManagementEnabled(true);
      setWebEnabled(false);
      setWebRetainer(false);
      setAiAgentsEnabled(false);
      setAutomationsEnabled(false);
      setBiEnabled(false);
      setCmoEnabled(false);
    } else if (preset === 'capture') {
      setSocialEnabled(false);
      setVideoEnabled(false);
      setAdManagementEnabled(false);
      setWebEnabled(true);
      setWebTier('core');
      setWebRetainer(true);
      setAiAgentsEnabled(true);
      setAiAgentsType('inbound');
      setAutomationsEnabled(false);
      setBiEnabled(false);
      setCmoEnabled(false);
    } else if (preset === 'scale') {
      setSocialEnabled(false);
      setVideoEnabled(false);
      setAdManagementEnabled(false);
      setWebEnabled(false);
      setWebRetainer(false);
      setAiAgentsEnabled(false);
      setAutomationsEnabled(true);
      setAutomationsPlan('monthly');
      setBiEnabled(true);
      setBiTier('growth');
      setCmoEnabled(true);
      setCmoType('retainer');
    } else if (preset === 'full-engine') {
      setSocialEnabled(true);
      setSocialTier('growth');
      setVideoEnabled(true);
      setVideoBillingMode('onetime');
      setVideoPack('3-hook');
      setAdManagementEnabled(false);
      setWebEnabled(true);
      setWebTier('core');
      setWebRetainer(true);
      setAiAgentsEnabled(true);
      setAiAgentsType('bundle');
      setAutomationsEnabled(true);
      setAutomationsPlan('yearly');
      setBiEnabled(true);
      setBiTier('core');
      setCmoEnabled(false);
    }
  };

  const handlePresetToggle = (preset: 'attract' | 'capture' | 'scale' | 'full-engine') => {
    if (activePreset === preset) {
      clearAllModules();
    } else {
      applyPreset(preset);
    }
  };

  // Base Fee Calculations
  let rawOneTime = 0;
  let rawMonthly = 0;
  const selectedItemList: { 
    serviceName: string; 
    category: string; 
    name: string; 
    type: string; 
    desc?: string 
  }[] = [];

  // Pillar 1 calculations
  if (socialEnabled) {
    const prices = { starter: 499, growth: 999, pro: 1999 };
    const monthlyRate = prices[socialTier];
    rawMonthly += monthlyRate;
    const isSocialAnnual = socialContract === 'annual';
    const socialLabels = { starter: 'Starter Authority', growth: 'Growth Omnipresence', pro: 'Category Domination' };
    selectedItemList.push({
      serviceName: socialLabels[socialTier],
      category: 'Monthly Retainer',
      name: `Social Media Content Engine (${socialLabels[socialTier]})`,
      type: 'Monthly Retainer',
      desc: isSocialAnnual ? `$${monthlyRate}/mo (1-Year Contract, 3 Months Free)` : `$${monthlyRate}/mo (Month-to-Month)`
    });
  }

  if (videoEnabled) {
    if (videoBillingMode === 'onetime') {
      const packPrices = { '3-hook': 1949, '9-hook': 4499, 'cinema': 12499 };
      const oneTimeRate = packPrices[videoPack];
      rawOneTime += oneTimeRate;
      const packLabels = { '3-hook': '3-Hook Starter Pack', '9-hook': '9-Hook Scaled Pack', cinema: 'Cinema Commercial Pack' };
      selectedItemList.push({
        serviceName: packLabels[videoPack],
        category: 'One-Time Build',
        name: `Video Creative Pack (${packLabels[videoPack]})`,
        type: 'One-Time Build',
        desc: `$${oneTimeRate.toLocaleString()} one-time (50% deposit / 50% delivery)`
      });
    } else {
      const monthlyPrices = { refresh: 1449, scale: 2749 };
      const monthlyRate = monthlyPrices[videoMonthlyTier];
      rawMonthly += monthlyRate;
      const monthlyLabels = { refresh: 'Monthly Creative Refresh', scale: 'Scale Video Engine' };
      selectedItemList.push({
        serviceName: monthlyLabels[videoMonthlyTier],
        category: 'Monthly Retainer',
        name: `Video Creative Retainer (${monthlyLabels[videoMonthlyTier]})`,
        type: 'Monthly Retainer',
        desc: `$${monthlyRate.toLocaleString()}/mo continuous creative iteration`
      });
    }
  }

  if (adManagementEnabled) {
    const adFee = 499;
    rawMonthly += adFee;
    selectedItemList.push({
      serviceName: 'Paid Ad Management',
      category: 'Monthly Retainer',
      name: 'Paid Ad Setup & Campaign Management',
      type: 'Monthly Retainer',
      desc: '$499/mo + 12% of managed ad spend'
    });
  }

  // Pillar 2 calculations
  if (webEnabled) {
    const webRates = { core: 3499, enterprise: 6499 };
    const webCost = webRates[webTier];
    rawOneTime += webCost;
    selectedItemList.push({
      serviceName: webTier === 'core' ? 'Custom Multi-Page Website' : 'Enterprise Multi-Page Website',
      category: 'One-Time Build',
      name: `Custom Multi-Page Website & Built-In AI CRM (${webTier === 'core' ? 'Custom Multi-Page' : 'Enterprise Multi-Page'})`,
      type: 'One-Time Build',
      desc: `$${webCost.toLocaleString()} one-time build (Includes Built-In Autonomous AI CRM Backend)`
    });

    if (webRetainer) {
      rawMonthly += 249;
      selectedItemList.push({
        serviceName: 'Continuous Web Maintenance',
        category: 'Monthly Retainer',
        name: 'Continuous Web Speed & Security Retainer',
        type: 'Monthly Retainer',
        desc: '$249/mo continuous maintenance'
      });
    }
  }

  if (aiAgentsEnabled) {
    if (aiAgentsType === 'inbound') {
      rawOneTime += 2499;
      rawMonthly += 249;
      selectedItemList.push({
        serviceName: '24/7 AI Voice Agent',
        category: 'Setup + Monthly',
        name: 'Inbound AI Voice Agent',
        type: 'Setup + Monthly',
        desc: '$2,499 setup + $249/mo'
      });
    } else if (aiAgentsType === 'outbound') {
      rawOneTime += 2499;
      rawMonthly += 249;
      selectedItemList.push({
        serviceName: 'Outbound AI Sales Agent',
        category: 'Setup + Monthly',
        name: 'High-Throughput Outbound AI Sales Agent',
        type: 'Setup + Monthly',
        desc: '$2,499 setup + $249/mo'
      });
    } else {
      rawOneTime += 1999;
      rawMonthly += 249;
      selectedItemList.push({
        serviceName: 'Website Hybrid Voice Agent',
        category: 'Setup + Monthly',
        name: 'Website Hybrid Voice Agent',
        type: 'Setup + Monthly',
        desc: '$1,999 setup + $249/mo'
      });
    }
  }

  // Pillar 3 calculations
  if (automationsEnabled) {
    if (automationsPlan === 'monthly') {
      rawMonthly += 499;
      selectedItemList.push({
        serviceName: 'Automations & Workflows (Single-Stream)',
        category: 'Monthly Retainer',
        name: 'Automations & Workflows (Single-Stream Queue)',
        type: 'Monthly Retainer',
        desc: '$499/mo month-to-month retainer (cancellable anytime)'
      });
    } else {
      rawOneTime += 4999;
      selectedItemList.push({
        serviceName: 'Automations & Workflows (Flexible Retainer)',
        category: '$4,999 Upfront',
        name: 'Automations & Workflows (Flexible Annual Retainer)',
        type: 'Annual Upfront Retainer',
        desc: '$4,999 paid upfront for the full year (Zero monthly retainer, saves $989/year)'
      });
    }
  }

  if (biEnabled) {
    rawOneTime += 999;
    const biRate = biTier === 'core' ? 349 : (biTier === 'growth' ? 749 : 1499);
    rawMonthly += biRate;
    selectedItemList.push({
      serviceName: biTier === 'core' 
        ? 'Core Intelligence Portal' 
        : biTier === 'growth' 
          ? 'Growth BI & Competitor Tracking' 
          : 'Full-Stack Executive BI Services',
      category: 'Setup + Monthly',
      name: `Business Intelligence (${biTier === 'core' ? 'Core Portal' : biTier === 'growth' ? 'Growth BI' : 'Executive BI'})`,
      type: 'Setup + Monthly',
      desc: `$999 setup + $${biRate}/mo`
    });
  }

  if (cmoEnabled) {
    if (cmoType === 'blueprint') {
      rawOneTime += 7499;
      selectedItemList.push({
        serviceName: 'Strategic Growth Blueprint',
        category: 'One-Time Build',
        name: 'Executive Strategic Growth Blueprint',
        type: 'One-Time Build',
        desc: '$7,499 complete offer restructuring'
      });
    } else {
      rawMonthly += 4499;
      selectedItemList.push({
        serviceName: 'Fractional CMO Leadership',
        category: 'Monthly Retainer',
        name: 'Fractional CMO Executive Growth Leadership',
        type: 'Monthly Retainer',
        desc: '$4,499/mo active strategic steering'
      });
    }
  }

  // Count active pillars to calculate Multi-Pillar Synergy Discount
  let activePillarsCount = 0;
  const pillar1Active = socialEnabled || videoEnabled || adManagementEnabled;
  const pillar2Active = webEnabled || aiAgentsEnabled;
  const pillar3Active = automationsEnabled || biEnabled || cmoEnabled;

  if (pillar1Active) activePillarsCount += 1;
  if (pillar2Active) activePillarsCount += 1;
  if (pillar3Active) activePillarsCount += 1;

  const pillar1Count = (socialEnabled ? 1 : 0) + (videoEnabled ? 1 : 0) + (adManagementEnabled ? 1 : 0);
  const pillar2Count = (webEnabled ? 1 : 0) + (aiAgentsEnabled ? 1 : 0);
  const pillar3Count = (automationsEnabled ? 1 : 0) + (biEnabled ? 1 : 0) + (cmoEnabled ? 1 : 0);

  let discountMultiplier = 1;
  let discountLabel = '';

  if (activePillarsCount === 3 && selectedItemList.length >= 3) {
    discountMultiplier = 0.85; // 15% discount for full 3-stage synergy
    discountLabel = '15% Complete Growth Engine Discount';
  } else if (activePillarsCount === 2 && selectedItemList.length >= 2) {
    discountMultiplier = 0.90; // 10% discount for 2-stage cross-flow
    discountLabel = '10% Multi-Stage Bundle Discount';
  }

  const finalOneTime = Math.round(rawOneTime * discountMultiplier);
  const finalMonthly = Math.round(rawMonthly * discountMultiplier);
  const oneTimeSavings = rawOneTime - finalOneTime;
  const monthlySavings = rawMonthly - finalMonthly;

  const upfrontDeposit = Math.round(finalOneTime * 0.5);
  const completionBalance = finalOneTime - upfrontDeposit;

  const handleOpenCheckoutWithMethod = (method: 'paypal' | 'coinbase') => {
    setInitialPaymentMethod(method);
    setIsCheckoutOpen(true);
  };

  const handleScheduleConsultation = () => {
    const summaryNotes = `Configured Modules (${selectedItemList.length}): ` +
      selectedItemList.map(item => item.name).join(', ') + 
      `. Calculated Monthly: $${finalMonthly}/mo, Calculated One-Time: $${finalOneTime}.`;
    if (onOpenBooking) {
      onOpenBooking(summaryNotes);
    }
  };

  return (
    <div className="w-full space-y-10">
      
      {/* 1. FULL-WIDTH ARCHITECTURE PRESET COMMAND BOX */}
      <div className="relative w-full p-6 sm:p-8 rounded-3xl bg-[#071D49]/90 border border-white/10 space-y-6 shadow-xl overflow-hidden">
        {/* Background Cyber Grid Texture */}
        <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none" />
        
        {/* Top Control Bar: Centered Extra Large Glowing Headline, Subheadline & Preset Buttons */}
        <div className="relative text-center space-y-4 pb-6 border-b border-white/10">
          {/* Animated ambient backdrop glow */}
          <div className="absolute -top-6 inset-x-0 flex items-center justify-center pointer-events-none opacity-40">
            <div className="w-80 sm:w-[500px] h-28 bg-[#FE5000]/20 blur-3xl rounded-full animate-pulse-glow" />
          </div>

          <div className="space-y-2">
            <h3 className="relative text-3xl sm:text-4xl md:text-5xl font-extrabold font-exo tracking-tight text-white">
              {activePreset !== 'custom' ? PRESETS_DATA[activePreset].title : 'Custom Growth Plan'}
            </h3>
            <p className="relative text-[18px] sm:text-[20px] text-[#DFDFE3] max-w-2xl mx-auto leading-relaxed">
              {activePreset !== 'custom' ? PRESETS_DATA[activePreset].tagline : 'Tailored service configuration'}
            </p>
          </div>

          {/* Preset Buttons Centered Below Text */}
          <div className="relative flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-2">
            {(['attract', 'capture', 'scale', 'full-engine'] as const).map((presetKey) => {
              const preset = PRESETS_DATA[presetKey];
              const isSelected = activePreset === presetKey;

              return (
                <button
                  key={presetKey}
                  type="button"
                  onClick={() => handlePresetToggle(presetKey)}
                  className={`px-5 py-2.5 rounded-full text-[17px] font-bold transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                    isSelected
                      ? 'bg-[#FE5000] text-black shadow-[0_0_20px_rgba(254,80,0,0.5)]'
                      : 'bg-black/60 hover:bg-black text-[#DFDFE3] hover:text-white border border-white/10 hover:border-white/20'
                  }`}
                >
                  <span>{preset.pillLabel}</span>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-black/25 flex items-center justify-center text-xs font-mono-code font-bold">
                      ✕
                    </span>
                  )}
                </button>
              );
            })}

            {selectedItemList.length > 0 && (
              <button
                type="button"
                onClick={clearAllModules}
                className="px-4 py-2.5 rounded-full text-[17px] font-medium text-[#DFDFE3] hover:text-white hover:bg-white/10 transition-colors cursor-pointer border border-white/10 shrink-0"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Architectural Winged Divider */}
          <div className="relative pt-3 flex items-center justify-center gap-3 w-full max-w-sm mx-auto">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/50" />
            <div className="w-2 h-2 rounded-full bg-[#FE5000] shadow-[0_0_8px_#FE5000] animate-pulse" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/50" />
          </div>
        </div>

        {/* Dynamic Preset Content Body */}
        {activePreset !== 'custom' ? (
          <div className="space-y-6">
            <p className="text-[17px] text-[#DFDFE3] leading-relaxed max-w-3xl mx-auto text-center">
              {PRESETS_DATA[activePreset].description}
            </p>

            <div className="space-y-3 pt-1">
              <span className="text-[17px] font-bold text-white block text-center">
                Deliverables Included in this Plan:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {PRESETS_DATA[activePreset].includedServices.map((svc, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-[17px] text-white"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <div className="w-5 h-5 rounded-full bg-[#FE5000]/15 flex items-center justify-center shrink-0">
                        <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-[#FE5000]" />
                      </div>
                      <span className="font-medium truncate">{svc.name}</span>
                    </div>
                    <span className="text-[13px] font-mono-code font-bold uppercase tracking-wider text-[#FE5000] px-2 py-0.5 rounded bg-[#FE5000]/10 border border-[#FE5000]/20 shrink-0">
                      {svc.pillar}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[17px] text-[#DFDFE3] pt-2 border-t border-white/5 text-center">
              Want to customize? Toggle any individual service switch below to tailor your exact scope.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                {selectedItemList.length > 0 
                  ? `${selectedItemList.length} services currently configured. Select a pre-built plan above or customize each stage below:` 
                  : 'Select a pre-built plan above, or build your custom growth infrastructure across the three stages below:'}
              </p>
              {selectedItemList.length > 0 && (
                <span className="px-4 py-1.5 rounded-full bg-black/60 text-[#FE5000] border border-[#FE5000]/30 font-bold font-mono-code text-[17px] shrink-0 self-start sm:self-auto">
                  {selectedItemList.length} Active Service{selectedItemList.length !== 1 ? 's' : ''}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
              {/* Stage 1: Attract */}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('pillar-attract');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`p-4 sm:p-5 rounded-2xl border transition-all text-left block group cursor-pointer ${
                  pillar1Count > 0
                    ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000]/40 shadow-[0_0_20px_rgba(254,80,0,0.15)]'
                    : 'bg-black/50 border-white/10 hover:border-white/25 hover:bg-black/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xl font-bold font-exo text-white group-hover:text-[#FE5000] transition-colors">
                    1. Attract
                  </span>
                  <span className={`text-[17px] font-mono-code font-bold ${
                    pillar1Count > 0 ? 'text-[#FE5000]' : 'text-[#DFDFE3]/50'
                  }`}>
                    {pillar1Count > 0 ? `${pillar1Count}/3 Active` : '0/3 Active'}
                  </span>
                </div>
                <div className="relative pt-2 flex items-center justify-center gap-2 w-full mx-auto">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/40" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shadow-[0_0_6px_#FE5000] animate-pulse" />
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/40" />
                </div>
                <p className="text-[17px] text-[#DFDFE3] mt-2 leading-relaxed">
                  Daily Video Content, Creative Production & Paid Ads
                </p>
              </button>

              {/* Stage 2: Capture */}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('pillar-capture');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`p-4 sm:p-5 rounded-2xl border transition-all text-left block group cursor-pointer ${
                  pillar2Count > 0
                    ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000]/40 shadow-[0_0_20px_rgba(254,80,0,0.15)]'
                    : 'bg-black/50 border-white/10 hover:border-white/25 hover:bg-black/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xl font-bold font-exo text-white group-hover:text-[#FE5000] transition-colors">
                    2. Capture
                  </span>
                  <span className={`text-[17px] font-mono-code font-bold ${
                    pillar2Count > 0 ? 'text-[#FE5000]' : 'text-[#DFDFE3]/50'
                  }`}>
                    {pillar2Count > 0 ? `${pillar2Count}/2 Active` : '0/2 Active'}
                  </span>
                </div>
                <div className="relative pt-2 flex items-center justify-center gap-2 w-full mx-auto">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/40" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shadow-[0_0_6px_#FE5000] animate-pulse" />
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/40" />
                </div>
                <p className="text-[17px] text-[#DFDFE3] mt-2 leading-relaxed">
                  Fast Custom Website & 24/7 AI Voice Call Answering
                </p>
              </button>

              {/* Stage 3: Scale */}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('pillar-scale');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`p-4 sm:p-5 rounded-2xl border transition-all text-left block group cursor-pointer ${
                  pillar3Count > 0
                    ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000]/40 shadow-[0_0_20px_rgba(254,80,0,0.15)]'
                    : 'bg-black/50 border-white/10 hover:border-white/25 hover:bg-black/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xl font-bold font-exo text-white group-hover:text-[#FE5000] transition-colors">
                    3. Scale
                  </span>
                  <span className={`text-[17px] font-mono-code font-bold ${
                    pillar3Count > 0 ? 'text-[#FE5000]' : 'text-[#DFDFE3]/50'
                  }`}>
                    {pillar3Count > 0 ? `${pillar3Count}/3 Active` : '0/3 Active'}
                  </span>
                </div>
                <div className="relative pt-2 flex items-center justify-center gap-2 w-full mx-auto">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/40" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shadow-[0_0_6px_#FE5000] animate-pulse" />
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/40" />
                </div>
                <p className="text-[17px] text-[#DFDFE3] mt-2 leading-relaxed">
                  Automations & Workflows, Business Intelligence & Fractional CMO
                </p>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 2. MAIN 2-COLUMN CONFIGURATOR GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* LEFT COLUMN: THE 7 MODULAR ENGINES (7 Cols) */}
        <div className="lg:col-span-7 space-y-12">
          
          {/* ATTRACT */}
          <div id="pillar-attract" className="space-y-8 scroll-mt-24">
            <div className="relative text-center py-8 sm:py-10 px-6 sm:px-10 rounded-3xl bg-gradient-to-b from-[#071D49]/80 via-[#071D49]/40 to-black/80 border border-white/10 shadow-2xl overflow-hidden space-y-3">
              {/* Background Cyber Grid */}
              <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

              {/* Giant Stage Watermark Numeral */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-8xl sm:text-9xl font-black font-mono-code text-white/[0.04] tracking-widest">
                  01
                </span>
              </div>

              {/* Animated ambient backdrop glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <div className="w-80 sm:w-[480px] h-32 bg-[#FE5000]/20 blur-3xl rounded-full animate-pulse-glow" />
              </div>

              {/* Top Accent Beam */}
              <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#FE5000] to-transparent shadow-[0_0_12px_#FE5000]" />

              {/* Large Headline with TextBlockAnimation */}
              <TextBlockAnimation blockColor="#FE5000" duration={0.6} stagger={0.08} animateOnScroll={true}>
                <h3 className="relative text-4xl sm:text-5xl lg:text-6xl font-extrabold font-exo tracking-tight text-white">
                  Attract
                </h3>
              </TextBlockAnimation>

              {/* Centered Subheadline with TextBlockAnimation */}
              <TextBlockAnimation blockColor="#199FF8" delay={0.1} duration={0.65} stagger={0.06} animateOnScroll={true}>
                <p className="relative text-[18px] sm:text-[20px] text-[#DFDFE3] max-w-2xl mx-auto leading-relaxed">
                  Generate qualified attention, organic authority, and direct-response paid traffic.
                </p>
              </TextBlockAnimation>

              {/* Architectural Winged Divider */}
              <div className="relative pt-2 flex items-center justify-center gap-3 w-full max-w-xs mx-auto">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/50" />
                <div className="w-2 h-2 rounded-full bg-[#FE5000] shadow-[0_0_8px_#FE5000] animate-pulse" />
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/50" />
              </div>
            </div>

            {/* Module 1: Social Media Management */}
            <div className="py-4 border-b border-white/10 space-y-5">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-1 flex-1">
                  <h4 className="text-xl font-bold font-exo text-white">
                    Social Media Content Engine
                  </h4>
                  <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                    Turn 60 minutes of monthly recording into 30 daily authority videos scheduled across 5 networks.
                  </p>
                </div>

                {/* Custom Toggle Switch */}
                <button
                  type="button"
                  onClick={() => {
                    setSocialEnabled(!socialEnabled);
                    setActivePreset('custom');
                  }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${
                    socialEnabled ? 'bg-[#FE5000]' : 'bg-white/20'
                  }`}
                >
                  <div className={`bg-black w-6 h-6 rounded-full shadow-md transform transition-transform duration-200 ${
                    socialEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {socialEnabled && (
                <div className="pt-2 space-y-4">
                  
                  {/* Contract Toggle (1-Year Contract vs Month-to-Month) */}
                  <div className="flex items-center justify-center">
                    <div className="inline-flex items-center p-1 rounded-full bg-white/5 border border-white/10">
                      <button
                        type="button"
                        onClick={() => setSocialContract('annual')}
                        className={`px-4 py-2 rounded-full text-[17px] font-bold transition-all cursor-pointer ${
                          socialContract === 'annual'
                            ? 'bg-[#FE5000] text-black shadow-md'
                            : 'text-[#DFDFE3] hover:text-white'
                        }`}
                      >
                        1-Year Contract
                      </button>

                      <button
                        type="button"
                        onClick={() => setSocialContract('monthly')}
                        className={`px-4 py-2 rounded-full text-[17px] font-bold transition-all cursor-pointer ${
                          socialContract === 'monthly'
                            ? 'bg-[#FE5000] text-black shadow-md'
                            : 'text-[#DFDFE3] hover:text-white'
                        }`}
                      >
                        Month-to-Month
                      </button>
                    </div>
                  </div>

                  {/* Promotion Banner */}
                  {socialContract === 'annual' && (
                    <div className="py-2.5 px-4 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/30 text-center text-[15px] sm:text-[16px] xl:text-[17px] text-white whitespace-nowrap overflow-hidden">
                      <span>
                        <strong className="text-[#FE5000]">SPECIAL PROMOTION ACTIVE:</strong> Receive First 3 Months FREE when signing up for a 1-year contract!
                      </span>
                    </div>
                  )}

                  {/* 3 Tier Rows (Starter Authority, Growth Omnipresence, Category Domination) */}
                  <div className="space-y-3">
                    {[
                      { 
                        id: 'starter', 
                        label: 'Starter Authority', 
                        subtitle: 'Foundational Brand Presence & Content Engine',
                        price: '$499/mo', 
                        desc: '12 monthly brand authority assets, multi-platform publishing, and consistent audience routing.' 
                      },
                      { 
                        id: 'growth', 
                        label: 'Growth Omnipresence', 
                        subtitle: 'Multi-Channel Traffic & Lead Acceleration',
                        price: '$999/mo', 
                        desc: '30 monthly short-form videos and graphics, daily syndication across 5 networks, and active audience engagement.' 
                      },
                      { 
                        id: 'pro', 
                        label: 'Category Domination', 
                        subtitle: 'Enterprise Omnipresence & Production',
                        price: '$1,999/mo', 
                        desc: '60+ monthly multi-format assets, high-converting video hooks, dedicated content strategy, and multi-network category leadership.' 
                      }
                    ].map((tier) => {
                      const isSelected = socialTier === tier.id;
                      return (
                        <div
                          key={tier.id}
                          onClick={() => {
                            setSocialTier(tier.id as any);
                            setActivePreset('custom');
                          }}
                          className={`p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                            isSelected
                              ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_20px_rgba(254,80,0,0.2)]'
                              : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                          }`}
                        >
                          {/* Left: Radio Selector + Title + Subtitle + Deliverable */}
                          <div className="flex items-start gap-3.5 flex-1 min-w-0">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                              isSelected ? 'bg-[#FE5000] text-black' : 'border border-white/30'
                            }`}>
                              {isSelected && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                            </div>
                            <div className="space-y-1 min-w-0">
                              <div className="flex items-baseline gap-2.5 flex-wrap">
                                <span className="text-xl font-bold font-exo text-white">
                                  {tier.label}
                                </span>
                                <span className="text-[17px] text-[#FE5000] font-medium">
                                  ({tier.subtitle})
                                </span>
                              </div>
                              <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                                {tier.desc}
                              </p>
                            </div>
                          </div>

                          {/* Right: Pricing & Contract Promo Badge */}
                          <div className="flex md:flex-col items-baseline md:items-end justify-between md:justify-center gap-1.5 shrink-0 md:pl-5 md:border-l md:border-white/10">
                            <span className="text-2xl font-bold font-mono-code text-white">
                              {tier.price}
                            </span>
                            {socialContract === 'annual' ? (
                              <span className="text-[17px] font-bold font-mono-code text-[#FE5000] bg-[#FE5000]/15 border border-[#FE5000]/30 px-3 py-1 rounded-lg">
                                3 Months Free
                              </span>
                            ) : (
                              <span className="text-[17px] text-[#DFDFE3]">
                                Month-to-Month
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              )}
            </div>

            {/* Module 2: Video Production & Paid Media Management */}
            <div className="py-4 border-b border-white/10 space-y-4">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-1 flex-1">
                  <h4 className="text-xl font-bold font-exo text-white">
                    Video & Paid Media Management
                  </h4>
                  <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                    Direct-response video creative production engineered to command attention on mobile feeds, paired with targeted ad setup and campaign management.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setVideoEnabled(!videoEnabled);
                    setActivePreset('custom');
                  }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${
                    videoEnabled ? 'bg-[#FE5000]' : 'bg-white/20'
                  }`}
                >
                  <div className={`bg-black w-6 h-6 rounded-full shadow-md transform transition-transform duration-200 ${
                    videoEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {videoEnabled && (
                <div className="pt-2 space-y-4">
                  {/* Mode Toggle: One-Time Packs vs Monthly Retainer */}
                  <div className="flex items-center justify-center">
                    <div className="inline-flex items-center p-1 rounded-full bg-white/5 border border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          setVideoBillingMode('onetime');
                          setActivePreset('custom');
                        }}
                        className={`px-4 py-2 rounded-full text-[17px] font-bold transition-all cursor-pointer ${
                          videoBillingMode === 'onetime'
                            ? 'bg-[#FE5000] text-black shadow-md'
                            : 'text-[#DFDFE3] hover:text-white'
                        }`}
                      >
                        One-Time Creative Packs
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setVideoBillingMode('monthly');
                          setActivePreset('custom');
                        }}
                        className={`px-4 py-2 rounded-full text-[17px] font-bold transition-all cursor-pointer ${
                          videoBillingMode === 'monthly'
                            ? 'bg-[#FE5000] text-black shadow-md'
                            : 'text-[#DFDFE3] hover:text-white'
                        }`}
                      >
                        Monthly Creative Retainer
                      </button>
                    </div>
                  </div>

                  {/* Mode 1: One-Time Creative Packs */}
                  {videoBillingMode === 'onetime' ? (
                    <div className="space-y-3">
                      {[
                        { 
                          id: '3-hook', 
                          label: '3-Hook Starter Pack', 
                          subtitle: '1 Core Angle + 3 Test Variations',
                          price: '$1,949', 
                          desc: '1 core angle with 3 distinct hook variations for initial ad testing.' 
                        },
                        { 
                          id: '9-hook', 
                          label: '9-Hook Scaled Pack', 
                          subtitle: '3 Core Angles + 9 Performance Variations',
                          price: '$4,499', 
                          desc: '3 core angles with 9 creative hook variations and fast-cut mobile edits.' 
                        },
                        { 
                          id: 'cinema', 
                          label: 'Cinema Commercial Pack', 
                          subtitle: 'Flagship Brand Commercial',
                          price: '$12,499', 
                          desc: 'High-production flagship brand commercial.' 
                        }
                      ].map((pack) => {
                        const isSelected = videoPack === pack.id;
                        return (
                          <div
                            key={pack.id}
                            onClick={() => {
                              setVideoPack(pack.id as any);
                              setActivePreset('custom');
                            }}
                            className={`p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                              isSelected
                                ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_20px_rgba(254,80,0,0.2)]'
                                : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                            }`}
                          >
                            <div className="flex items-start gap-3.5 flex-1 min-w-0">
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                                isSelected ? 'bg-[#FE5000] text-black' : 'border border-white/30'
                              }`}>
                                {isSelected && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                              </div>
                              <div className="space-y-1 min-w-0">
                                <div className="flex items-baseline gap-2.5 flex-wrap">
                                  <span className="text-xl font-bold font-exo text-white">
                                    {pack.label}
                                  </span>
                                  <span className="text-[17px] text-[#FE5000] font-medium">
                                    ({pack.subtitle})
                                  </span>
                                </div>
                                <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                                  {pack.desc}
                                </p>
                              </div>
                            </div>

                            <div className="flex md:flex-col items-baseline md:items-end justify-between md:justify-center gap-1.5 shrink-0 md:pl-5 md:border-l md:border-white/10">
                              <span className="text-2xl font-bold font-mono-code text-white">
                                {pack.price}
                              </span>
                              <span className="text-[17px] font-mono-code text-[#FE5000]">
                                One-Time Build
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* Mode 2: Monthly Creative Retainer */
                    <div className="space-y-3">
                      {[
                        { 
                          id: 'refresh', 
                          label: 'Monthly Creative Refresh', 
                          subtitle: '4 Fresh Variations / Month',
                          price: '$1,449/mo', 
                          desc: '4 fresh high-converting video variations produced and delivered every 30 days to defeat ad fatigue.' 
                        },
                        { 
                          id: 'scale', 
                          label: 'Scale Video Engine', 
                          subtitle: '8 Fresh Variations + Weekly Reviews',
                          price: '$2,749/mo', 
                          desc: '8 fresh video variations, weekly hook performance reviews, and rapid creative iteration.' 
                        }
                      ].map((tier) => {
                        const isSelected = videoMonthlyTier === tier.id;
                        return (
                          <div
                            key={tier.id}
                            onClick={() => {
                              setVideoMonthlyTier(tier.id as any);
                              setActivePreset('custom');
                            }}
                            className={`p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                              isSelected
                                ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_20px_rgba(254,80,0,0.2)]'
                                : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                            }`}
                          >
                            <div className="flex items-start gap-3.5 flex-1 min-w-0">
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                                isSelected ? 'bg-[#FE5000] text-black' : 'border border-white/30'
                              }`}>
                                {isSelected && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                              </div>
                              <div className="space-y-1 min-w-0">
                                <div className="flex items-baseline gap-2.5 flex-wrap">
                                  <span className="text-xl font-bold font-exo text-white">
                                    {tier.label}
                                  </span>
                                  <span className="text-[17px] text-[#FE5000] font-medium">
                                    ({tier.subtitle})
                                  </span>
                                </div>
                                <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                                  {tier.desc}
                                </p>
                              </div>
                            </div>

                            <div className="flex md:flex-col items-baseline md:items-end justify-between md:justify-center gap-1.5 shrink-0 md:pl-5 md:border-l md:border-white/10">
                              <span className="text-2xl font-bold font-mono-code text-white">
                                {tier.price}
                              </span>
                              <span className="text-[17px] font-mono-code text-[#FE5000]">
                                Monthly Retainer
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Add-on: Paid Ad Setup & Campaign Management */}
                  <div
                    onClick={() => {
                      setAdManagementEnabled(!adManagementEnabled);
                      setActivePreset('custom');
                    }}
                    className={`p-4 sm:p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      adManagementEnabled
                        ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_20px_rgba(254,80,0,0.2)]'
                        : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-1 ${
                        adManagementEnabled ? 'bg-[#FE5000] text-black' : 'border border-white/30'
                      }`}>
                        {adManagementEnabled && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />}
                      </div>
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="text-xl font-bold font-exo text-white">
                            Add Paid Ad Setup & Campaign Management
                          </span>
                          <span className="text-[17px] text-[#FE5000] font-medium">
                            (Meta, Google & YouTube)
                          </span>
                        </div>
                        <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                          Full ad campaign build, conversion tracking verification, audience targeting, and weekly performance optimization.
                        </p>
                      </div>
                    </div>

                    <div className="flex md:flex-col items-baseline md:items-end justify-between md:justify-center gap-1.5 shrink-0 md:pl-5 md:border-l md:border-white/10">
                      <span className="text-2xl font-bold font-mono-code text-white">
                        +$499/mo
                      </span>
                      <span className="text-[17px] font-mono-code text-[#DFDFE3]">
                        + 12% of managed ad spend
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CAPTURE */}
          <div id="pillar-capture" className="space-y-8 scroll-mt-24">
            <div className="relative text-center py-8 sm:py-10 px-6 sm:px-10 rounded-3xl bg-gradient-to-b from-[#071D49]/80 via-[#071D49]/40 to-black/80 border border-white/10 shadow-2xl overflow-hidden space-y-3">
              {/* Background Cyber Grid */}
              <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

              {/* Giant Stage Watermark Numeral */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-8xl sm:text-9xl font-black font-mono-code text-white/[0.04] tracking-widest">
                  02
                </span>
              </div>

              {/* Animated ambient backdrop glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <div className="w-80 sm:w-[480px] h-32 bg-[#FE5000]/20 blur-3xl rounded-full animate-pulse-glow" />
              </div>

              {/* Top Accent Beam */}
              <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#FE5000] to-transparent shadow-[0_0_12px_#FE5000]" />

              {/* Large Headline with TextBlockAnimation */}
              <TextBlockAnimation blockColor="#199FF8" duration={0.6} stagger={0.08} animateOnScroll={true}>
                <h3 className="relative text-4xl sm:text-5xl lg:text-6xl font-extrabold font-exo tracking-tight text-white">
                  Capture
                </h3>
              </TextBlockAnimation>

              {/* Centered Subheadline with TextBlockAnimation */}
              <TextBlockAnimation blockColor="#FFFFFF" delay={0.1} duration={0.65} stagger={0.06} animateOnScroll={true}>
                <p className="relative text-[18px] sm:text-[20px] text-[#DFDFE3] max-w-2xl mx-auto leading-relaxed">
                  Fast-loading digital platforms and 24/7 instant call answering that convert visitors into paying customers.
                </p>
              </TextBlockAnimation>

              {/* Architectural Winged Divider */}
              <div className="relative pt-2 flex items-center justify-center gap-3 w-full max-w-xs mx-auto">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/50" />
                <div className="w-2 h-2 rounded-full bg-[#FE5000] shadow-[0_0_8px_#FE5000] animate-pulse" />
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/50" />
              </div>
            </div>

            {/* Module 3: Custom Web Architecture */}
            <div className="py-4 border-b border-white/10 space-y-4">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-1 flex-1">
                  <h4 className="text-xl font-bold font-exo text-white">
                    Custom Website & Intelligent Lead Capture
                  </h4>
                  <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                    Custom built for rapid loading, seamless mobile viewing, and automatic lead capture into your customer database.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setWebEnabled(!webEnabled);
                    setActivePreset('custom');
                  }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${
                    webEnabled ? 'bg-[#FE5000]' : 'bg-white/20'
                  }`}
                >
                  <div className={`bg-black w-6 h-6 rounded-full shadow-md transform transition-transform duration-200 ${
                    webEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {webEnabled && (
                <div className="pt-2 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setWebTier('core');
                        setActivePreset('custom');
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        webTier === 'core'
                          ? 'bg-[#FE5000]/15 border-[#FE5000] text-white shadow-sm'
                          : 'bg-white/5 border-white/10 text-[#DFDFE3] hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[17px] font-bold text-white block">Custom Multi-Page Website</span>
                        <span className="text-[17px] font-bold font-mono-code text-[#FE5000]">$3,499</span>
                      </div>
                      <span className="text-[17px] text-[#DFDFE3] block mt-1">High-speed multi-page conversion platform. Built-in autonomous AI CRM backend included.</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setWebTier('enterprise');
                        setActivePreset('custom');
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        webTier === 'enterprise'
                          ? 'bg-[#FE5000]/15 border-[#FE5000] text-white shadow-sm'
                          : 'bg-white/5 border-white/10 text-[#DFDFE3] hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[17px] font-bold text-white block">Enterprise Multi-Page Website</span>
                        <span className="text-[17px] font-bold font-mono-code text-[#FE5000]">$6,499</span>
                      </div>
                      <span className="text-[17px] text-[#DFDFE3] block mt-1">Scalable multi-page sales funnel with easy content management. Built-in autonomous AI CRM backend included.</span>
                    </button>
                  </div>

                  {/* Built-In Autonomous AI CRM Feature Card (Included in Both Builds) */}
                  <div className="p-4 sm:p-6 rounded-xl bg-[#071D49]/40 border border-[#FE5000]/40 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#FE5000]/10 border border-[#FE5000]/30 flex items-center justify-center text-[#FE5000] shrink-0">
                        <ServerBoldDuotoneIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="text-[19px] sm:text-[20px] font-bold text-white font-exo">
                          Built-In Autonomous AI CRM Backend (Included in Both Packages)
                        </h5>
                        <p className="text-[17px] text-[#FE5000] font-medium">
                          Zero recurring software fees. Zero seat licenses. 100% built into your website codebase.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-1">
                      {/* Column 1: Core Engine Specs */}
                      <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3 flex flex-col">
                        <div className="flex items-center gap-2.5 text-white font-bold text-[18px]">
                          <SolarMotionIcon icon={BotBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                          <span>Autonomous Engine Specs</span>
                        </div>
                        <ul className="space-y-2.5 text-[17px] text-[#DFDFE3] leading-relaxed">
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">18 Authored Tools & 4 Skills:</strong> Custom toolsets programmed specifically for verified lead investigation and background research.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">1 Autonomous Work Schedule:</strong> Runs continuously on its own work queue. Close your browser and the agent keeps working.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">Runs in a Secure Sandbox:</strong> Operates in an isolated, private execution environment protecting all customer data.</span>
                          </li>
                        </ul>
                      </div>

                      {/* Column 2: 7-Step Autonomous Research Cycle */}
                      <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3 flex flex-col">
                        <div className="flex items-center gap-2.5 text-white font-bold text-[18px]">
                          <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                          <span>7-Step Fact Verification</span>
                        </div>
                        <ul className="space-y-2.5 text-[17px] text-[#DFDFE3] leading-relaxed">
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">1. Reads CRM History:</strong> Scans past interactions to prevent duplicate outreach.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">2. Searches & Identifies:</strong> Matches incoming records against verified business contacts.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">3. Researches & Enriches:</strong> Investigates the person, company size, industry, and role.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">4. Records Facts & Schedules:</strong> Logs observable evidence with zero guessed data, then queues freshness rechecks.</span>
                          </li>
                        </ul>
                      </div>

                      {/* Column 3: AI Voice & Sales Cohort */}
                      <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3 flex flex-col">
                        <div className="flex items-center gap-2.5 text-white font-bold text-[18px]">
                          <SolarMotionIcon icon={StarsBoldDuotoneIcon} size={20} motion="glow" className="text-[#FE5000] shrink-0" />
                          <span>Voice & Sales Cohort</span>
                        </div>
                        <ul className="space-y-2.5 text-[17px] text-[#DFDFE3] leading-relaxed">
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">Works with Voice Agents:</strong> Connects directly with your 24/7 AI voice agents in a synchronized cohort.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">Complete Intake Capture:</strong> Organizes caller details: who, what, when, where, why, phone, email, and full names.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                            <span><strong className="text-white">Outbound Sales Handoff:</strong> Forwards enriched dossiers to sales agents so reps have verified context before following up.</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Add-on: Retainer */}
                  <label className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                    <div className="space-y-0.5">
                      <span className="text-[17px] font-bold text-white block">
                        Add Ongoing Speed & Security Maintenance
                      </span>
                      <span className="text-[17px] text-[#DFDFE3] block">
                        +$249/month (Includes 2 hours of monthly updates, 24/7 uptime monitoring, and security backups)
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={webRetainer}
                      onChange={(e) => {
                        setWebRetainer(e.target.checked);
                        setActivePreset('custom');
                      }}
                      className="w-5 h-5 accent-[#FE5000] cursor-pointer"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Module 4: AI Voice & Chat Agents */}
            <div className="py-4 border-b border-white/10 space-y-4">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-1 flex-1">
                  <h4 className="text-xl font-bold font-exo text-white">
                    24/7 AI Voice & Chat Answering
                  </h4>
                  <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                    Answers every call on the first ring, answers common customer questions, and books appointments on your calendar 24/7.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAiAgentsEnabled(!aiAgentsEnabled);
                    setActivePreset('custom');
                  }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${
                    aiAgentsEnabled ? 'bg-[#FE5000]' : 'bg-white/20'
                  }`}
                >
                  <div className={`bg-black w-6 h-6 rounded-full shadow-md transform transition-transform duration-200 ${
                    aiAgentsEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {aiAgentsEnabled && (
                <div className="pt-2 space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'inbound', label: 'Inbound AI Voice Agent', price: '$2,499 + $249/mo', desc: '24/7 phone intake, live lead qualification & calendar booking' },
                      { id: 'outbound', label: 'Outbound AI Sales Agent', price: '$2,499 + $249/mo', desc: '10x concurrent speed, follow-the-sun timezone routing' },
                      { id: 'bundle', label: 'Website Hybrid Voice Agent', price: '$1,999 + $249/mo', desc: 'On-screen browser WebRTC voice & text chat widget' }
                    ].map((agent) => (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => {
                          setAiAgentsType(agent.id as any);
                          setActivePreset('custom');
                        }}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          aiAgentsType === agent.id
                            ? 'bg-[#FE5000]/15 border-[#FE5000] text-white shadow-sm'
                            : 'bg-white/5 border-white/10 text-[#DFDFE3] hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[17px] font-bold text-white block">{agent.label}</span>
                        </div>
                        <span className="text-[17px] font-bold font-mono-code text-[#FE5000] block mt-1">{agent.price}</span>
                        <span className="text-[17px] text-[#DFDFE3] block mt-1">{agent.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* SCALE */}
          <div id="pillar-scale" className="space-y-8 scroll-mt-24">
            <div className="relative text-center py-8 sm:py-10 px-6 sm:px-10 rounded-3xl bg-gradient-to-b from-[#071D49]/80 via-[#071D49]/40 to-black/80 border border-white/10 shadow-2xl overflow-hidden space-y-3">
              {/* Background Cyber Grid */}
              <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

              {/* Giant Stage Watermark Numeral */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-8xl sm:text-9xl font-black font-mono-code text-white/[0.04] tracking-widest">
                  03
                </span>
              </div>

              {/* Animated ambient backdrop glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <div className="w-80 sm:w-[480px] h-32 bg-[#FE5000]/20 blur-3xl rounded-full animate-pulse-glow" />
              </div>

              {/* Top Accent Beam */}
              <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#FE5000] to-transparent shadow-[0_0_12px_#FE5000]" />

              {/* Large Headline with TextBlockAnimation */}
              <TextBlockAnimation blockColor="#FFFFFF" duration={0.6} stagger={0.08} animateOnScroll={true}>
                <h3 className="relative text-4xl sm:text-5xl lg:text-6xl font-extrabold font-exo tracking-tight text-white">
                  Scale
                </h3>
              </TextBlockAnimation>

              {/* Centered Subheadline with TextBlockAnimation */}
              <TextBlockAnimation blockColor="#FE5000" delay={0.1} duration={0.65} stagger={0.06} animateOnScroll={true}>
                <p className="relative text-[18px] sm:text-[20px] text-[#DFDFE3] max-w-2xl mx-auto leading-relaxed">
                  Streamline operations, automate software syncs, and steer company growth with executive clarity.
                </p>
              </TextBlockAnimation>

              {/* Architectural Winged Divider */}
              <div className="relative pt-2 flex items-center justify-center gap-3 w-full max-w-xs mx-auto">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/50" />
                <div className="w-2 h-2 rounded-full bg-[#FE5000] shadow-[0_0_8px_#FE5000] animate-pulse" />
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/50" />
              </div>
            </div>

            {/* Module 5: Automations & Workflows */}
            <div className="py-4 border-b border-white/10 space-y-4">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-1 flex-1">
                  <h4 className="text-xl font-bold font-exo text-white">
                    Automations & Workflows
                  </h4>
                  <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                    Dedicated automation engineering for your business. We connect, build, monitor, and adapt your custom software pipelines as your operations expand. We engineer and maintain the code while your business retains 100% direct tool ownership and billing of your underlying SaaS and API accounts.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAutomationsEnabled(!automationsEnabled);
                    setActivePreset('custom');
                  }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${
                    automationsEnabled ? 'bg-[#FE5000]' : 'bg-white/20'
                  }`}
                >
                  <div className={`bg-black w-6 h-6 rounded-full shadow-md transform transition-transform duration-200 ${
                    automationsEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {automationsEnabled && (
                <div className="pt-2 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* OPTION 1: Single-Stream Queue (Month-to-Month) */}
                    <div
                      onClick={() => {
                        setAutomationsPlan('monthly');
                        setActivePreset('custom');
                      }}
                      className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        automationsPlan === 'monthly'
                          ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_25px_rgba(254,80,0,0.25)]'
                          : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="text-xl font-bold font-exo text-white block">
                              Single-Stream Queue
                            </span>
                            <span className="text-[17px] text-[#DFDFE3] font-medium block">
                              Month-to-Month Retainer
                            </span>
                          </div>
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
                            automationsPlan === 'monthly' ? 'border-[#FE5000] bg-[#FE5000]' : 'border-white/30 bg-transparent'
                          }`}>
                            {automationsPlan === 'monthly' && <div className="w-2.5 h-2.5 rounded-full bg-black" />}
                          </div>
                        </div>

                        <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                          Unlimited backlog, actively built, tested, and deployed one automation at a time. Billed monthly with a standard 30-day cancellation notice.
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
                        <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-[#FE5000]">
                          $499 <span className="text-[17px] text-[#DFDFE3] font-normal font-sans">/ mo</span>
                        </span>
                        <span className="text-[17px] font-mono-code text-[#DFDFE3]">
                          Month-to-Month
                        </span>
                      </div>
                    </div>

                    {/* OPTION 2: Flexible Retainer (Annual Commitment) */}
                    <div
                      onClick={() => {
                        setAutomationsPlan('yearly');
                        setActivePreset('custom');
                      }}
                      className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        automationsPlan === 'yearly'
                          ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_25px_rgba(254,80,0,0.25)]'
                          : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <span className="text-xl font-bold font-exo text-white block">
                              Flexible Retainer
                            </span>
                            <span className="text-[17px] text-[#DFDFE3] font-medium block">
                              Yearly Subscription
                            </span>
                          </div>
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
                            automationsPlan === 'yearly' ? 'border-[#FE5000] bg-[#FE5000]' : 'border-white/30 bg-transparent'
                          }`}>
                            {automationsPlan === 'yearly' && <div className="w-2.5 h-2.5 rounded-full bg-black" />}
                          </div>
                        </div>

                        <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                          Unlimited backlog, prioritized engineering queue, and 12 continuous months of pipeline maintenance.
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
                        <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-[#FE5000]">
                          $4,999 <span className="text-[17px] text-[#DFDFE3] font-normal font-sans">/ year upfront</span>
                        </span>
                        <span className="text-[17px] font-mono-code text-[#DFDFE3]">
                          Year Upfront
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Module 6: Business Intelligence */}
            <div className="py-4 border-b border-white/10 space-y-4">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-1 flex-1">
                  <h4 className="text-xl font-bold font-exo text-white">
                    Business Intelligence
                  </h4>
                  <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                    Replace manual spreadsheets and disconnected dashboard tabs with a dedicated command portal under your domain. Connect your ad accounts, search rankings, call tracking, and CRM into one real-time dashboard that proves your true marketing return on investment.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBiEnabled(!biEnabled);
                    setActivePreset('custom');
                  }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${
                    biEnabled ? 'bg-[#FE5000]' : 'bg-white/20'
                  }`}
                >
                  <div className={`bg-black w-6 h-6 rounded-full shadow-md transform transition-transform duration-200 ${
                    biEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Core Deliverable Breakdown Bullets */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#FE5000]/10 border border-[#FE5000]/20 text-[#FE5000] shrink-0 mt-0.5">
                    <SolarMotionIcon icon={ChartSquareBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000]" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[17px] font-bold text-white block">Unified Marketing Analytics</span>
                    <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                      Connect Google Ads, Meta Ads, web traffic, and call tracking into one live screen to track exact cost per lead and blended return on ad spend.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#FE5000]/10 border border-[#FE5000]/20 text-[#FE5000] shrink-0 mt-0.5">
                    <SolarMotionIcon icon={FileTextBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000]" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[17px] font-bold text-white block">Automated Reporting Workflows</span>
                    <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                      Clean executive PDF performance summaries automatically generated and emailed to stakeholders weekly or monthly with zero manual data entry.
                    </p>
                  </div>
                </div>
              </div>

              {biEnabled && (
                <div className="pt-2 space-y-3">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* TIER 1: Core Intelligence Portal */}
                    <div
                      onClick={() => {
                        setBiTier('core');
                        setActivePreset('custom');
                      }}
                      className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        biTier === 'core'
                          ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_25px_rgba(254,80,0,0.25)]'
                          : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1.5">
                            <span className="text-xl sm:text-2xl font-bold font-exo text-white block">
                              Core Intelligence Portal
                            </span>
                            <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                              Dedicated and branded client portal providing 24/7 access to baseline marketing metrics
                            </p>
                          </div>
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
                            biTier === 'core' ? 'border-[#FE5000] bg-[#FE5000]' : 'border-white/30 bg-transparent'
                          }`}>
                            {biTier === 'core' && <div className="w-2.5 h-2.5 rounded-full bg-black" />}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/10 space-y-2">
                          <span className="text-[17px] font-mono-code font-bold text-[#FE5000] uppercase tracking-wider block">
                            Included Deliverables:
                          </span>
                          <ul className="space-y-2.5 text-[17px] text-[#DFDFE3] leading-relaxed">
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Dedicated and branded client portal providing 24/7 access to baseline marketing metrics</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Website traffic data connection</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Search engine rankings integration</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Primary lead sources compiled into a single daily dashboard</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex items-baseline justify-between flex-wrap gap-2">
                        <div className="space-y-0.5">
                          <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-[#FE5000] block">
                            $999
                          </span>
                          <span className="text-[17px] font-mono-code text-[#DFDFE3] block">
                            Setup Fee
                          </span>
                        </div>
                        <div className="space-y-0.5 text-right">
                          <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-white block">
                            +$349
                          </span>
                          <span className="text-[17px] font-mono-code text-[#DFDFE3] block">
                            / month
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* TIER 2: Growth BI & Competitor Tracking */}
                    <div
                      onClick={() => {
                        setBiTier('growth');
                        setActivePreset('custom');
                      }}
                      className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        biTier === 'growth'
                          ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_25px_rgba(254,80,0,0.25)]'
                          : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1.5">
                            <span className="text-xl sm:text-2xl font-bold font-exo text-white block">
                              Growth BI & Competitor Tracking
                            </span>
                            <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                              Comprehensive tracking across active paid and organic channels with competitor monitoring
                            </p>
                          </div>
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
                            biTier === 'growth' ? 'border-[#FE5000] bg-[#FE5000]' : 'border-white/30 bg-transparent'
                          }`}>
                            {biTier === 'growth' && <div className="w-2.5 h-2.5 rounded-full bg-black" />}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/10 space-y-2">
                          <span className="text-[17px] font-mono-code font-bold text-[#FE5000] uppercase tracking-wider block">
                            Included Deliverables:
                          </span>
                          <ul className="space-y-2.5 text-[17px] text-[#DFDFE3] leading-relaxed">
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Everything included in the Core Intelligence Portal</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Comprehensive tracking across active paid and organic channels</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Aggregated social media engagement and ad spend return on investment metrics</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Keyword movement monitoring alongside direct competitor tracking</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Automated weekly reporting detailing high-return budget allocation</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex items-baseline justify-between flex-wrap gap-2">
                        <div className="space-y-0.5">
                          <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-[#FE5000] block">
                            $999
                          </span>
                          <span className="text-[17px] font-mono-code text-[#DFDFE3] block">
                            Setup Fee
                          </span>
                        </div>
                        <div className="space-y-0.5 text-right">
                          <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-white block">
                            +$749
                          </span>
                          <span className="text-[17px] font-mono-code text-[#DFDFE3] block">
                            / month
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* TIER 3: Full-Stack Executive BI Services */}
                    <div
                      onClick={() => {
                        setBiTier('executive');
                        setActivePreset('custom');
                      }}
                      className={`p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        biTier === 'executive'
                          ? 'bg-[#071D49] border-[#FE5000] ring-1 ring-[#FE5000] shadow-[0_0_25px_rgba(254,80,0,0.25)]'
                          : 'bg-black/50 border-white/10 hover:border-white/20 hover:bg-black/70'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1.5">
                            <span className="text-xl sm:text-2xl font-bold font-exo text-white block">
                              Full-Stack Executive BI Services
                            </span>
                            <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                              Complete enterprise data centralization across all operating channels and executive reporting
                            </p>
                          </div>
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
                            biTier === 'executive' ? 'border-[#FE5000] bg-[#FE5000]' : 'border-white/30 bg-transparent'
                          }`}>
                            {biTier === 'executive' && <div className="w-2.5 h-2.5 rounded-full bg-black" />}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/10 space-y-2">
                          <span className="text-[17px] font-mono-code font-bold text-[#FE5000] uppercase tracking-wider block">
                            Included Deliverables:
                          </span>
                          <ul className="space-y-2.5 text-[17px] text-[#DFDFE3] leading-relaxed">
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Everything included in both the Core Intelligence Portal and Growth BI tiers</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Complete enterprise data centralization across all operating channels</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Integration of every ad account, CRM pipeline, and email engine into an executive dashboard</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Live data access paired with custom strategic reporting</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0 mt-1" />
                              <span>Bottleneck identification to direct quarterly growth targets</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex items-baseline justify-between flex-wrap gap-2">
                        <div className="space-y-0.5">
                          <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-[#FE5000] block">
                            $999
                          </span>
                          <span className="text-[17px] font-mono-code text-[#DFDFE3] block">
                            Setup Fee
                          </span>
                        </div>
                        <div className="space-y-0.5 text-right">
                          <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-white block">
                            +$1,499
                          </span>
                          <span className="text-[17px] font-mono-code text-[#DFDFE3] block">
                            / month
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Module 7: Fractional CMO & Offer Strategy */}
            <div className="py-4 space-y-4">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-1 flex-1">
                  <h4 className="text-xl font-bold font-exo text-white">
                    Executive Marketing Strategy & Fractional CMO
                  </h4>
                  <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                    Work directly with an experienced marketing executive to refine your core offers, customer pricing, and marketing execution.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCmoEnabled(!cmoEnabled);
                    setActivePreset('custom');
                  }}
                  className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 shrink-0 ${
                    cmoEnabled ? 'bg-[#FE5000]' : 'bg-white/20'
                  }`}
                >
                  <div className={`bg-black w-6 h-6 rounded-full shadow-md transform transition-transform duration-200 ${
                    cmoEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {cmoEnabled && (
                <div className="pt-2 space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setCmoType('blueprint');
                        setActivePreset('custom');
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        cmoType === 'blueprint'
                          ? 'bg-[#FE5000]/15 border-[#FE5000] text-white shadow-sm'
                          : 'bg-white/5 border-white/10 text-[#DFDFE3] hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[17px] font-bold text-white block">Strategic Growth Blueprint</span>
                        <span className="text-[17px] font-bold font-mono-code text-[#FE5000]">$7,499</span>
                      </div>
                      <span className="text-[17px] text-[#DFDFE3] block mt-1">Full business audit, offer restructuring, and step-by-step growth roadmap</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCmoType('retainer');
                        setActivePreset('custom');
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        cmoType === 'retainer'
                          ? 'bg-[#FE5000]/15 border-[#FE5000] text-white shadow-sm'
                          : 'bg-white/5 border-white/10 text-[#DFDFE3] hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[17px] font-bold text-white block">Fractional CMO Leadership</span>
                        <span className="text-[17px] font-bold font-mono-code text-[#FE5000]">$4,499/mo</span>
                      </div>
                      <span className="text-[17px] text-[#DFDFE3] block mt-1">Ongoing monthly strategic direction, weekly reviews, and team guidance</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: STICKY PLAN SUMMARY & DIRECT PURCHASE (5 Cols) */}
        <div className="lg:col-span-5 sticky top-28 space-y-6">
          <div className="p-7 rounded-3xl bg-gradient-to-b from-[#071D49] to-[#041230] border-2 border-[#FE5000]/50 shadow-[0_0_40px_-5px_rgba(254,80,0,0.25)] space-y-6">
            
            {/* Top Plan Header (Centered) */}
            <div className="space-y-2 pb-4 border-b border-white/10 text-center">
              <span className="text-[17px] font-bold font-mono-code text-[#FE5000] uppercase tracking-wider block">
                Your Engineered Plan
              </span>
              <p className="text-[17px] text-[#DFDFE3] font-worksans">
                {selectedItemList.length} active module{selectedItemList.length !== 1 ? 's' : ''} configured
              </p>
              {/* Architectural Winged Divider */}
              <div className="relative pt-1 flex items-center justify-center gap-3 w-full max-w-xs mx-auto">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/50" />
                <div className="w-2 h-2 rounded-full bg-[#FE5000] shadow-[0_0_8px_#FE5000] animate-pulse" />
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/50" />
              </div>
            </div>

            {/* Price Tallies (Inverted: One-Time First, Monthly Second. Price on Right) */}
            <div className="space-y-4">
              
              {/* 1. One-Time Build & Setup (First) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[17px] font-mono-code text-[#DFDFE3] uppercase block">
                    One-Time Build & Setup:
                  </span>
                  <div className="flex items-baseline gap-1.5 shrink-0 text-right">
                    <span className="text-3xl sm:text-4xl font-extrabold font-mono-code text-white">
                      {finalOneTime > 0 ? `$${finalOneTime.toLocaleString()}` : '$0'}
                    </span>
                    <span className="text-[17px] text-[#DFDFE3] font-mono-code">one-time</span>
                  </div>
                </div>

                {oneTimeSavings > 0 && (
                  <div className="text-right pt-1">
                    <span className="text-[17px] font-bold font-mono-code text-[#FE5000]">
                      Saving ${oneTimeSavings.toLocaleString()} on build fees
                    </span>
                  </div>
                )}
              </div>

              {/* 2. Ongoing Monthly Retainer (Second) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[17px] font-mono-code text-[#DFDFE3] uppercase block">
                    Ongoing Monthly Retainer:
                  </span>
                  <div className="flex items-baseline gap-1.5 shrink-0 text-right">
                    <span className="text-3xl sm:text-4xl font-extrabold font-mono-code text-white">
                      {finalMonthly > 0 ? `$${finalMonthly.toLocaleString()}` : '$0'}
                    </span>
                    <span className="text-[17px] text-[#DFDFE3] font-mono-code">/ month</span>
                  </div>
                </div>

                {monthlySavings > 0 && (
                  <div className="text-right pt-1">
                    <span className="text-[17px] font-bold font-mono-code text-[#FE5000]">
                      Saving ${monthlySavings.toLocaleString()}/mo with Multi-Stage Bundle
                    </span>
                  </div>
                )}
              </div>

            </div>

            {/* Itemized Receipt (Service Name & Category) */}
            {selectedItemList.length > 0 && (
              <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 space-y-3 font-mono-code">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-[14px] uppercase tracking-wider text-[#DFDFE3]/70 font-bold">
                  <span>Service Name</span>
                  <span>Category</span>
                </div>
                <div className="space-y-2.5">
                  {selectedItemList.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-[17px] gap-4">
                      <span className="text-white font-medium truncate">{item.serviceName}</span>
                      <span className="text-[#FE5000] shrink-0 text-right font-bold">{item.category}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Multi-Pillar Savings Pill */}
            {discountLabel && (
              <div className="p-3 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/30 flex items-center gap-2 text-[17px] text-[#FE5000] font-bold font-mono-code">
                <SolarMotionIcon icon={StarsBoldDuotoneIcon} size={20} motion="glow" className="shrink-0 text-[#FE5000]" />
                <span>{discountLabel} Active!</span>
              </div>
            )}

            {/* Universal Billing & Payment Terms Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5">
              <span className="text-[17px] font-bold font-mono-code text-white uppercase tracking-wider block">
                Billing Terms:
              </span>
              <div className="space-y-2 text-[17px] text-[#DFDFE3] leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0 mt-0.5" />
                  <span><strong>One-Time Builds:</strong> Paid 50% upfront to initiate work, remaining 50% upon project completion.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0 mt-0.5" />
                  <span><strong>Month-to-Month Services:</strong> Paid in full at the start of each service cycle.</span>
                </div>
              </div>
            </div>

            {/* Direct Checkout & Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => handleOpenCheckoutWithMethod('paypal')}
                className="w-full py-4 px-6 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold text-[17px] transition-all shadow-[0_0_30px_-5px_rgba(254,80,0,0.5)] flex items-center justify-center gap-2 group active:scale-[0.98] cursor-pointer btn-shimmer"
              >
                <CardBoldDuotoneIcon className="w-5 h-5" />
                <span>Purchase with PayPal</span>
                <AltArrowRightBoldDuotoneIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => handleOpenCheckoutWithMethod('coinbase')}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0052FF]/20 hover:bg-[#0052FF]/30 text-white font-bold text-[17px] border border-[#0052FF]/40 transition-all flex items-center justify-center gap-2 group cursor-pointer card-hover-elevate"
              >
                <WalletMoneyBoldDuotoneIcon className="w-5 h-5 text-[#0052FF]" />
                <span>Purchase with Crypto (USDC, BTC, ETH, SOL)</span>
              </button>

              <button
                type="button"
                onClick={handleScheduleConsultation}
                className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-[#DFDFE3] hover:text-white font-medium text-[17px] border border-white/10 transition-colors flex items-center justify-center gap-2 cursor-pointer card-hover-elevate"
              >
                <span>Prefer to talk first? Schedule Strategy Call</span>
              </button>
            </div>

            {/* Onboarding Expectation Callout */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
              <span className="text-[17px] font-bold text-white block">
                What happens after purchase:
              </span>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                Your project slot is locked immediately. Our team will contact you within 24 hours to schedule your onboarding call and confirm project details.
              </p>
            </div>

            {/* Always Included Institutional Standards */}
            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <span className="text-[17px] font-bold font-mono-code text-white uppercase tracking-wider block">
                Always Included with 2XceL:
              </span>
              <ul className="space-y-2">
                {[
                  '100% Client Code & Asset Ownership (Zero vendor lock-in)',
                  'Zero Recurring Software Seat Markups',
                  'Instant Loading Speed & Performance Guarantee',
                  '30-Day Post-Launch Warranty & Support',
                  'Private & Secure Client Data Storage'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[17px] text-[#DFDFE3]">
                    <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>



          </div>
        </div>

      </div>

      {/* 3. SETTLEMENT CHECKOUT MODAL (PAYPAL & COINBASE CRYPTO) */}
      <CheckoutSettlementModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        oneTimeTotal={finalOneTime}
        upfrontDeposit={upfrontDeposit}
        completionBalance={completionBalance}
        monthlyTotal={finalMonthly}
        isAnnualContract={isAnnual}
        selectedItems={selectedItemList}
        initialPaymentMethod={initialPaymentMethod}
      />

    </div>
  );
}
