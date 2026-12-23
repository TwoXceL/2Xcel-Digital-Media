import React, { useState } from 'react';
import {
  CheckCircleBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  CardBoldDuotoneIcon,
  StarsBoldDuotoneIcon,
  PhoneCallingRoundedBoldDuotoneIcon,
  AltArrowRightBoldDuotoneIcon,
  WalletMoneyBoldDuotoneIcon
} from '@solar-icons/react';
import { ArrowLeft, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { ServiceId } from '../../types';
import { DEDICATED_SERVICES_PRICING, DedicatedServicePricing, DedicatedPackage } from '../../data/servicePricingData';
import { COMPANY_PHONE, COMPANY_PHONE_TEL } from '../../config/company';

export interface CheckoutPackageParams {
  serviceId: ServiceId;
  packageId: string;
  packageName: string;
  setupPrice: number;
  monthlyPrice: number;
  billingType: 'one-time' | 'monthly' | 'hybrid';
  summary: string;
  maintenanceAddon?: {
    title: string;
    price: number;
    description: string;
  };
}

interface SpaceAgeServicePricingSlideProps {
  serviceId: ServiceId;
  onBackToOverview: () => void;
  onOpenBooking: (
    serviceId?: ServiceId,
    leadData?: { fullName?: string; email?: string; phone?: string; website?: string; notes?: string; }
  ) => void;
  onOpenCheckout?: (params: CheckoutPackageParams) => void;
}

export const SpaceAgeServicePricingSlide: React.FC<SpaceAgeServicePricingSlideProps> = ({
  serviceId,
  onBackToOverview,
  onOpenBooking,
  onOpenCheckout
}) => {
  // Active service definition
  const servicePricing: DedicatedServicePricing =
    DEDICATED_SERVICES_PRICING[serviceId] || DEDICATED_SERVICES_PRICING['custom-web'];

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [includeMaintenance, setIncludeMaintenance] = useState<boolean>(false);

  // Streamlined onboarding FAQs
  const onboardingFaqs = [
    {
      q: 'How fast does our project kickoff after completing payment?',
      a: 'Once your kickoff deposit is settled, our automated system generates your official itemized agreement invoice immediately. Your dedicated project architect reaches out within 24 to 48 hours to schedule your kickoff consultation, connect necessary platform credentials, and review brand assets.'
    },
    {
      q: 'Who owns the custom code, design files, and digital assets?',
      a: 'You retain 100% intellectual property ownership of all custom code repositories, design assets, prompts, and marketing materials upon project settlement. We never hold your business hostage with proprietary platform locks.'
    },
    {
      q: 'What is included in the 30-day post-launch warranty?',
      a: 'Every build includes 30 days of complimentary post-launch support. We monitor performance, fix any technical discrepancies, train your team on daily workflows, and verify all automated booking and lead routing pipelines run flawlessly.'
    },
    {
      q: 'How do ongoing monthly retainers and usage overages work?',
      a: 'Our monthly retainers operate on a flexible month-to-month basis with zero long-term lock-in contracts. They cover continuous infrastructure monitoring, carrier reputation, prompt tuning, and support. Any telephony minutes beyond included pools are billed monthly in arrears at transparent fixed rates.'
    }
  ];

  // Primary packages list
  const packagesList: DedicatedPackage[] = servicePricing.packages && servicePricing.packages.length > 0
    ? servicePricing.packages
    : [{ ...servicePricing.basePackage, id: servicePricing.basePackage.id || 'base-pkg' } as DedicatedPackage];

  // Active highlighted package state (defaults to featured, 2nd package, or 1st)
  const [selectedPackageId, setSelectedPackageId] = useState<string>(() => {
    const featured = packagesList.find(p =>
      p.id === 'all-three-agents-bundle' ||
      p.badge?.toLowerCase().includes('flagship') ||
      p.badge?.toLowerCase().includes('popular')
    );
    return featured?.id || packagesList[1]?.id || packagesList[0]?.id;
  });

  // Direct package buy and checkout gateway
  const handleInitiateBuy = (pkg: DedicatedPackage, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedPackageId(pkg.id);

    const maintenanceAddon = (includeMaintenance && servicePricing.optionalMaintenance)
      ? {
          title: servicePricing.optionalMaintenance.title,
          price: servicePricing.optionalMaintenance.price,
          description: servicePricing.optionalMaintenance.description
        }
      : undefined;

    if (onOpenCheckout) {
      onOpenCheckout({
        serviceId,
        packageId: pkg.id,
        packageName: `${servicePricing.name}: ${pkg.title}`,
        setupPrice: pkg.setupPrice,
        monthlyPrice: (pkg.monthlyPrice || 0) + (maintenanceAddon ? maintenanceAddon.price : 0),
        billingType: pkg.billingType,
        summary: pkg.summary,
        maintenanceAddon
      });
    } else {
      onOpenBooking(serviceId, {
        notes: `Immediate Purchase Intent: ${servicePricing.name} - ${pkg.title} ($${pkg.setupPrice.toLocaleString()} USD setup, $${pkg.monthlyPrice.toLocaleString()} USD/mo)${maintenanceAddon ? ` + ${maintenanceAddon.title} ($${maintenanceAddon.price} USD/mo)` : ''}`
      });
    }
  };

  // Secondary consultation gateway
  const handleConsultation = (pkg: DedicatedPackage, e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenBooking(serviceId, {
      notes: `Consultation Inquiry: ${servicePricing.name} - ${pkg.title}`
    });
  };

  return (
    <div
      onWheel={(e) => {
        // Prevent outer slide magnetic lock from interrupting user review of pricing
        e.stopPropagation();
      }}
      id="space-age-pricing-slide" data-inner-scroll="true" className="w-full h-full flex flex-col text-white overflow-y-auto overscroll-y-contain relative scrollbar-thin scrollbar-thumb-white/20 px-2 sm:px-4"
    >
      {/* Space-Age Deep Obsidian Backdrop with Subtle Radial Glow */}
      <div className="absolute inset-0 z-0 bg-[#020617] pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-gradient-to-b from-[#FE5000]/12 via-[#071D49]/30 to-transparent blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:28px_28px] opacity-20" />
      </div>

      {/* 1. TOP BAR: RETURN BUTTON & 2XCEL LOGO */}
      <div className="sticky top-0 z-30 flex items-center justify-between gap-4 pb-4 pt-1 bg-[#01040D]/95 backdrop-blur-md border-b border-white/10 shrink-0">
        <button
          type="button"
          onClick={onBackToOverview}
          className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-[17px] transition-all cursor-pointer flex items-center gap-2 group hover:border-[#FE5000]/50"
        >
          <ArrowLeft className="w-5 h-5 shrink-0 transition-transform group-hover:-translate-x-1 text-[#FE5000]" />
          <span>Back to Overview</span>
        </button>

        {/* 2XceL Brand Logo */}
        <div className="flex items-center">
          <svg viewBox="0 0 320 85" className="h-12 sm:h-16 md:h-20 w-auto filter drop-shadow-[0_2px_12px_rgba(254,80,0,0.15)]">
            <g transform="translate(10, 52)">
              <text
                x="0"
                y="0"
                fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
                fontSize="56"
                fontWeight="900"
                letterSpacing="-1.5"
              >
                <tspan fill="#FE5000">2</tspan>
                <tspan fill="#00B0FF">X</tspan>
                <tspan fill="#FFFFFF">ceL</tspan>
              </text>
              <text
                x="4"
                y="22"
                fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
                fontSize="12.5"
                fontWeight="900"
                letterSpacing="5.5"
                fill="#F8FAFC"
              >
                DIGITAL MEDIA
              </text>
            </g>
          </svg>
        </div>


      </div>

      {/* 2. SECTION HEADER: CRYSTAL-CLEAR TITLE & OUTCOME SUBTITLE */}
      <div className="relative z-10 pt-6 pb-4 text-center max-w-4xl mx-auto space-y-3">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-exo text-white tracking-normal leading-tight">
          {servicePricing.name}
        </h2>
        <p className="text-[17px] sm:text-[19px] text-slate-200 leading-relaxed max-w-3xl mx-auto">
          {servicePricing.subtitle}
        </p>
      </div>

      {/* 3. STREAMLINED TIER COMPARISON GRID (Spacious 2x2 Wide Layout for 4 cards) */}
      <div className={`relative z-10 py-6 mx-auto w-full ${
        packagesList.length === 4 ? 'max-w-6xl' : 'max-w-7xl'
      }`}>
        <div className={`grid grid-cols-1 ${
          packagesList.length === 1 
            ? 'max-w-2xl mx-auto' 
            : packagesList.length === 2 
              ? 'md:grid-cols-2 max-w-5xl mx-auto' 
              : packagesList.length === 4
                ? 'lg:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
        } gap-7 lg:gap-8 items-stretch`}>
          {packagesList.map((pkg, idx) => {
            const isFeatured = 
              pkg.id === 'all-three-agents-bundle' || 
              Boolean(pkg.badge?.toLowerCase().includes('flagship')) || 
              Boolean(pkg.badge?.toLowerCase().includes('popular')) || 
              (packagesList.length === 3 && idx === 1);

            const isSelected = selectedPackageId === pkg.id;

            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackageId(pkg.id)}
                className={`rounded-3xl ${packagesList.length === 4 ? 'p-5 sm:p-8 lg:p-9' : 'p-5 sm:p-7 lg:p-8'} flex flex-col justify-between border transition-all duration-300 relative cursor-pointer box-border mx-auto w-full max-w-full ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#071D49] via-[#041230] to-[#020617] border-2 border-[#FE5000] shadow-[0_0_35px_rgba(254,80,0,0.3)] sm:scale-[1.01] -translate-y-1'
                    : isFeatured
                      ? 'bg-[#071D49]/60 border border-[#FE5000]/50 hover:border-[#FE5000] shadow-xl'
                      : 'bg-[#071D49]/35 border border-white/20 hover:border-white/50 shadow-xl'
                }`}
              >
                {/* Top Center Badge */}
                {pkg.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className={`px-4 py-1 rounded-full font-mono font-bold text-[14px] uppercase tracking-wider shadow-md ${
                      isFeatured || isSelected
                        ? 'bg-[#FE5000] text-black ring-2 ring-black font-extrabold'
                        : 'bg-[#00B0FF] text-black font-bold'
                    }`}>
                      {pkg.badge}
                    </span>
                  </div>
                )}

                {/* Selected Indicator Pill */}
                {isSelected && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FE5000] text-black font-mono font-bold text-xs tracking-wider uppercase shadow-md">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Selected</span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Tier Header: Short, Clean Headline */}
                  <div className="space-y-2 pt-2">
                    <h3 className="text-2xl sm:text-3xl font-bold font-exo text-white leading-tight">
                      {pkg.title}
                    </h3>
                    <p className="text-[17px] text-slate-300 leading-relaxed font-normal">
                      {pkg.summary}
                    </p>
                  </div>

                  {/* Price Block: Single Uniform Line Across All Cards */}
                  <div className="py-4 border-y border-white/10">
                    <div className="flex items-baseline gap-2 sm:gap-2.5 whitespace-nowrap overflow-x-auto scrollbar-none">
                      <span className="text-2xl sm:text-3xl lg:text-4xl font-black font-exo text-white tracking-tight">
                        ${pkg.billingType === 'monthly'
                          ? pkg.monthlyPrice.toLocaleString()
                          : pkg.setupPrice.toLocaleString()}
                      </span>
                      <span className="text-[17px] sm:text-[18px] text-cyan-300 font-mono font-bold">
                        USD{pkg.billingType === 'monthly' ? ' / mo' : pkg.billingType === 'hybrid' ? ' Setup' : ' One-Time'}
                      </span>

                      {pkg.billingType === 'hybrid' && pkg.monthlyPrice > 0 && (
                        <span className="text-[17px] sm:text-[18px] font-mono text-[#FE5000] font-bold">
                          + ${pkg.monthlyPrice.toLocaleString()} USD / mo
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Included Deliverables Checklist with Category Bold Highlights */}
                  <div className="space-y-3">
                    <div className="text-[17px] font-mono font-bold text-white uppercase tracking-wider">
                      Included Capabilities:
                    </div>
                    <ul className="space-y-3.5">
                      {pkg.deliverables.map((item: string, dIdx: number) => {
                        const colonIdx = item.indexOf(': ');
                        const hasCategory = colonIdx !== -1 && colonIdx < 35;
                        const category = hasCategory ? item.slice(0, colonIdx) : null;
                        const description = hasCategory ? item.slice(colonIdx + 2) : item;

                        return (
                          <li key={dIdx} className="flex items-start gap-3.5 text-[17px] text-slate-200 leading-relaxed">
                            <CheckCircleBoldDuotoneIcon className={`w-5 h-5 shrink-0 mt-1 ${
                              isSelected || isFeatured ? 'text-[#FE5000]' : 'text-cyan-400'
                            }`} />
                            <div>
                              {category ? (
                                <>
                                  <strong className="text-white font-bold font-exo">{category}: </strong>
                                  <span>{description}</span>
                                </>
                              ) : (
                                <span>{item}</span>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                {/* Direct Action Gateway: Buy Now OR Consultation */}
                <div className="pt-6 mt-6 border-t border-white/10 space-y-3">
                  <button
                    type="button"
                    onClick={(e) => handleInitiateBuy(pkg, e)}
                    className="btn-glossy-navy w-full py-4 px-6 rounded-full font-extrabold text-[18px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-[0.99] text-white"
                  >
                    <span>Deploy & Buy Now</span>
                    <AltArrowRightBoldDuotoneIcon size={20} />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => handleConsultation(pkg, e)}
                    className="w-full py-2 px-4 rounded-full text-[17px] font-mono text-slate-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer text-center"
                  >
                    Schedule consultation for this tier &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. RECOMMENDED ADD-ON CHECKBOX: ONGOING SPEED & SECURITY MAINTENANCE */}
      {servicePricing.optionalMaintenance && (
        <div
          onClick={() => setIncludeMaintenance(prev => !prev)}
          className={`relative z-10 my-6 max-w-5xl mx-auto w-full p-6 sm:p-7 rounded-3xl border transition-all duration-200 cursor-pointer select-none shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
            includeMaintenance
              ? 'bg-gradient-to-r from-[#071D49] via-[#0B2A6B] to-[#071D49] border-2 border-[#FE5000] shadow-[0_0_35px_rgba(254,80,0,0.3)] ring-1 ring-[#FE5000]'
              : 'bg-[#071D49]/40 border border-white/20 hover:border-white/40 hover:bg-[#071D49]/60'
          }`}
        >
          <div className="flex items-start sm:items-center gap-4">
            {/* Custom Interactive Checkbox */}
            <div
              className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all ${
                includeMaintenance
                  ? 'bg-[#FE5000] border-[#FE5000] text-black shadow-md'
                  : 'bg-white/5 border-white/30 text-transparent'
              }`}
            >
              <Check className="w-5 h-5 stroke-[3]" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#00B0FF] text-black">
                  Recommended Add-On
                </span>
                <h4 className="text-xl sm:text-2xl font-bold font-exo text-white">
                  {servicePricing.optionalMaintenance.title}
                </h4>
              </div>
              <p className="text-[17px] text-slate-200 leading-relaxed font-normal">
                {servicePricing.optionalMaintenance.description}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right shrink-0 pl-11 sm:pl-0 space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold font-exo text-white whitespace-nowrap">
              +${servicePricing.optionalMaintenance.price.toLocaleString()} USD
              <span className="text-[18px] font-mono font-normal text-slate-300"> / mo</span>
            </div>
            <span className={`text-[17px] font-mono font-bold block ${
              includeMaintenance ? 'text-[#FE5000]' : 'text-slate-400'
            }`}>
              {includeMaintenance ? 'Added to order' : 'Click checkbox to add'}
            </span>
          </div>
        </div>
      )}

      {/* 5. ENTERPRISE GUARANTEES BANNER */}
      <div className="relative z-10 py-6 max-w-5xl mx-auto w-full grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
          <span className="font-bold text-white text-[17px] font-sans block">100% Code Ownership</span>
          <span className="text-[17px] text-slate-300 font-normal">Full repository, assets, and design ownership.</span>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
          <span className="font-bold text-white text-[17px] font-sans block">30-Day Launch Warranty</span>
          <span className="text-[17px] text-slate-300 font-normal">Comprehensive post-launch tuning and support.</span>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
          <span className="font-bold text-white text-[17px] font-sans block">Zero Platform Lock-In</span>
          <span className="text-[17px] text-slate-300 font-normal">Month-to-month flexibility with 30-day notice.</span>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
          <span className="font-bold text-white text-[17px] font-sans block">Currency Standard</span>
          <span className="text-[17px] text-slate-300 font-normal">All agreements and invoices billed in USD.</span>
        </div>
      </div>

      {/* 6. STREAMLINED FAQ ACCORDION */}
      <div className="relative z-10 py-6 max-w-4xl mx-auto w-full space-y-4">
        <h3 className="text-2xl sm:text-3xl font-bold font-exo text-white text-center">
          Frequently Answered Questions
        </h3>

        <div className="space-y-3">
          {onboardingFaqs.map((faq, fIdx) => {
            const isOpen = openFaqIndex === fIdx;
            return (
              <div
                key={fIdx}
                className="rounded-2xl border border-white/10 bg-black/40 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                >
                  <span className="text-[18px] font-bold text-white font-exo">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#FE5000] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-[17px] text-slate-200 leading-relaxed font-normal border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
