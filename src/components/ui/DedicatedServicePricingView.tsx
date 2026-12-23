import React, { useState, useEffect } from 'react';
import {
  CheckCircleBoldDuotoneIcon,
  AltArrowRightBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  CardBoldDuotoneIcon,
  PhoneCallingRoundedBoldDuotoneIcon
} from '@solar-icons/react';
import { ArrowRight, PhoneCall, Check, Plus } from 'lucide-react';
import { ServiceId } from '../../types';
import { DEDICATED_SERVICES_PRICING, DedicatedServicePricing } from '../../data/servicePricingData';
import { CheckoutSettlementModal, CartLineItem } from './pricing-9-utils/checkout-settlement-modal';
import { COMPANY_PHONE, COMPANY_PHONE_TEL } from '../../config/company';

interface DedicatedServicePricingViewProps {
  initialServiceId?: ServiceId;
  onOpenBooking?: (notes?: string) => void;
  onSwitchToFullBuilder?: () => void;
}

export const DedicatedServicePricingView: React.FC<DedicatedServicePricingViewProps> = ({
  initialServiceId = 'custom-web',
  onOpenBooking,
  onSwitchToFullBuilder
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(initialServiceId);
  const [maintenanceEnabled, setMaintenanceEnabled] = useState<boolean>(true);
  const [selectedAddonIds, setSelectedAddonIds] = useState<Record<string, boolean>>({});
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);

  // Synchronize when initialServiceId changes from external navigation
  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
      setMaintenanceEnabled(true);
      setSelectedAddonIds({});
    }
  }, [initialServiceId]);

  // Active service definition
  const servicePricing: DedicatedServicePricing = 
    DEDICATED_SERVICES_PRICING[selectedServiceId] || DEDICATED_SERVICES_PRICING['custom-web'];

  // Handle service change
  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    setMaintenanceEnabled(true);
    setSelectedAddonIds({});
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds(prev => ({
      ...prev,
      [addonId]: !prev[addonId]
    }));
  };

  // Calculate totals
  const baseSetup = servicePricing.basePackage.setupPrice;
  const baseMonthly = servicePricing.basePackage.monthlyPrice || 0;

  const maintenanceMonthly = (maintenanceEnabled && servicePricing.optionalMaintenance) 
    ? servicePricing.optionalMaintenance.price 
    : 0;

  let addonsSetup = 0;
  let addonsMonthly = 0;

  servicePricing.recommendedAddons.forEach(addon => {
    if (selectedAddonIds[addon.id]) {
      addonsSetup += addon.setupPrice;
      addonsMonthly += addon.monthlyPrice;
    }
  });

  const totalSetup = baseSetup + addonsSetup;
  const totalMonthly = baseMonthly + maintenanceMonthly + addonsMonthly;

  // Build cart items for checkout modal
  const cartItems: CartLineItem[] = [
    {
      id: `${servicePricing.serviceId}-base`,
      name: servicePricing.basePackage.title,
      type: servicePricing.basePackage.billingType === 'monthly' ? 'monthly' : 'one-time',
      amount: servicePricing.basePackage.billingType === 'monthly' ? (servicePricing.basePackage.monthlyPrice || 0) : servicePricing.basePackage.setupPrice,
      pillar: 'Capture'
    }
  ];

  if (maintenanceEnabled && servicePricing.optionalMaintenance) {
    cartItems.push({
      id: `${servicePricing.serviceId}-maintenance`,
      name: servicePricing.optionalMaintenance.title,
      type: 'monthly',
      amount: servicePricing.optionalMaintenance.price,
      pillar: 'Capture'
    });
  }

  servicePricing.recommendedAddons.forEach(addon => {
    if (selectedAddonIds[addon.id]) {
      if (addon.setupPrice > 0) {
        cartItems.push({
          id: `${addon.id}-setup`,
          name: `${addon.title} (Setup)`,
          type: 'one-time',
          amount: addon.setupPrice,
          pillar: 'Scale'
        });
      }
      if (addon.monthlyPrice > 0) {
        cartItems.push({
          id: `${addon.id}-monthly`,
          name: `${addon.title} (Monthly)`,
          type: 'monthly',
          amount: addon.monthlyPrice,
          pillar: 'Scale'
        });
      }
    }
  });

  const handleBookConsultation = () => {
    const summaryParts: string[] = [
      `Service: ${servicePricing.name}`,
      `Setup Total: $${totalSetup.toLocaleString()}`,
      `Monthly Total: $${totalMonthly.toLocaleString()}/mo`
    ];
    if (maintenanceEnabled && servicePricing.optionalMaintenance) {
      summaryParts.push(`Maintenance: Yes ($${servicePricing.optionalMaintenance.price}/mo)`);
    }
    const selectedAddonNames = servicePricing.recommendedAddons
      .filter(a => selectedAddonIds[a.id])
      .map(a => a.title);
    if (selectedAddonNames.length > 0) {
      summaryParts.push(`Add-ons: ${selectedAddonNames.join(', ')}`);
    }

    if (onOpenBooking) {
      onOpenBooking(summaryParts.join(' | '));
    }
  };

  return (
    <div className="w-full text-white space-y-12">
      
      {/* 1. HORIZONTAL SERVICE SWITCHER TABS */}
      <div className="w-full flex items-center justify-between flex-wrap gap-4 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none max-w-full">
          {Object.values(DEDICATED_SERVICES_PRICING).map((srv) => {
            const isSelected = srv.serviceId === selectedServiceId;
            return (
              <button
                key={srv.serviceId}
                type="button"
                onClick={() => handleSelectService(srv.serviceId)}
                className={`px-5 py-2.5 rounded-full font-bold text-[17px] whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'btn-glossy-orange shadow-lg text-white'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                <span className="font-mono text-xs opacity-75">{srv.orderNumber}</span>
                <span>{srv.shortName}</span>
              </button>
            );
          })}
        </div>

        {onSwitchToFullBuilder && (
          <button
            type="button"
            onClick={onSwitchToFullBuilder}
            className="px-5 py-2.5 rounded-full bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 text-cyan-300 font-bold text-[17px] transition-all cursor-pointer whitespace-nowrap flex items-center gap-2"
          >
            <span>Multi-Service Configurator</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 2. SERVICE HEADLINE & VALUE SUMMARY */}
      <div className="space-y-3">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-exo text-white leading-tight">
          {servicePricing.headline}
        </h2>
        <p className="text-[19px] sm:text-[20px] text-slate-300 max-w-4xl leading-relaxed">
          {servicePricing.subtitle}
        </p>
      </div>

      {/* 3. TWO-COLUMN LAYOUT: DELIVERABLES & ADD-ONS (LEFT) + REAL-TIME INVESTMENT GATEWAY (RIGHT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        
        {/* LEFT COLUMN: BASE PACKAGE, OPTIONAL MAINTENANCE, AND CURATED ADD-ONS (8 COLS) */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          
          {/* A. CORE BASE DELIVERABLES CARD */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#071D49]/30 border border-white/15 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="space-y-1">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-exo text-white">
                  {servicePricing.basePackage.title}
                </h3>
                <div className="text-[17px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                  {servicePricing.basePackage.badge}
                </div>
              </div>

              <div className="text-left sm:text-right shrink-0">
                <div className="text-3xl sm:text-4xl font-extrabold font-exo text-[#FE5000]">
                  {servicePricing.basePackage.setupPriceFormatted}
                </div>
                {servicePricing.basePackage.monthlyPriceFormatted && (
                  <div className="text-[17px] text-slate-300 font-mono">
                    {servicePricing.basePackage.monthlyPriceFormatted}
                  </div>
                )}
              </div>
            </div>

            {/* Core Description */}
            <p className="text-[18px] sm:text-[19px] text-slate-200 leading-relaxed font-normal">
              {servicePricing.basePackage.summary}
            </p>

            {/* Deliverables Checklist */}
            <div className="space-y-3 pt-2">
              <div className="text-[17px] font-bold text-white font-mono uppercase tracking-wider">
                What Is Included in Base Build:
              </div>
              <ul className="grid grid-cols-1 gap-3.5">
                {servicePricing.basePackage.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-[17px] sm:text-[18px] text-slate-200 leading-relaxed">
                    <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-cyan-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* B. OPTIONAL MAINTENANCE & MONITORING CARD */}
          {servicePricing.optionalMaintenance && (
            <div className={`p-8 rounded-3xl border transition-all ${
              maintenanceEnabled 
                ? 'bg-[#FE5000]/10 border-[#FE5000]/50 shadow-[0_0_30px_rgba(254,80,0,0.15)]' 
                : 'bg-white/5 border-white/10 opacity-75'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl sm:text-2xl font-bold font-exo text-white">
                      {servicePricing.optionalMaintenance.title}
                    </h3>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-slate-300">
                      Optional Care
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold font-exo text-[#FE5000]">
                    {servicePricing.optionalMaintenance.priceFormatted}
                  </div>
                </div>

                {/* Interactive Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setMaintenanceEnabled(!maintenanceEnabled)}
                  className={`px-6 py-2.5 rounded-full font-bold text-[17px] transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                    maintenanceEnabled
                      ? 'bg-[#FE5000] text-black font-extrabold shadow-md'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  {maintenanceEnabled ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Included (+$250/mo)</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 stroke-[3]" />
                      <span>Add Maintenance</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[17px] sm:text-[18px] text-slate-300 leading-relaxed pt-2">
                {servicePricing.optionalMaintenance.description}
              </p>

              {maintenanceEnabled && (
                <ul className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[17px] text-slate-200">
                  {servicePricing.optionalMaintenance.deliverables.map((del, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2">
                      <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000] shrink-0" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* C. CURATED HIGH-SYNERGY ADD-ONS */}
          {servicePricing.recommendedAddons.length > 0 && (
            <div className="space-y-4 pt-4">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold font-exo text-white">
                  Frequently Paired With This System
                </h3>
                <p className="text-[17px] text-slate-300">
                  Select recommended add-ons to build your complete, high-converting growth architecture.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {servicePricing.recommendedAddons.map((addon) => {
                  const isChecked = !!selectedAddonIds[addon.id];
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-6 sm:p-7 rounded-2xl border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-[#00B0FF]/10 border-cyan-400/60 shadow-[0_0_25px_rgba(0,176,255,0.15)]'
                          : 'bg-white/5 hover:bg-white/10 border-white/10'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                              isChecked ? 'bg-cyan-400 border-cyan-400 text-black' : 'border-white/30 bg-white/5'
                            }`}>
                              {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                            </div>
                            <h4 className="text-xl font-bold text-white font-exo">
                              {addon.title}
                            </h4>
                          </div>

                          <p className="text-[17px] text-slate-200 leading-relaxed pl-9">
                            {addon.description}
                          </p>

                          <div className="text-[17px] text-cyan-300 font-mono font-medium pl-9">
                            Why add this: {addon.synergyReason}
                          </div>
                        </div>

                        <div className="text-left sm:text-right shrink-0 pl-9 sm:pl-0">
                          <div className="text-xl font-bold font-exo text-white">
                            {addon.priceDisplay}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: STICKY REAL-TIME INVESTMENT GATEWAY (5 COLS / 4 COLS) */}
        <div className="lg:col-span-5 xl:col-span-4 sticky top-28 space-y-6">
          <div className="p-8 rounded-3xl bg-[#071D49]/50 border border-white/20 shadow-2xl space-y-6 text-center">
            
            <div className="space-y-1 pb-4 border-b border-white/10 text-center">
              <h3 className="text-2xl font-extrabold font-exo text-white">
                Investment Summary
              </h3>
              <p className="text-[17px] text-slate-300">
                All pricing in USD. Transparent scope with zero hidden costs.
              </p>
            </div>

            {/* Line items */}
            <div className="space-y-3 text-[17px]">
              <div className="flex items-center justify-between text-slate-200">
                <span>{servicePricing.name} Setup</span>
                <span className="font-bold font-mono text-white">
                  ${baseSetup.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
                </span>
              </div>

              {servicePricing.optionalMaintenance && (
                <div className="flex items-center justify-between text-slate-200">
                  <span>Ongoing Maintenance</span>
                  <span className="font-bold font-mono text-white">
                    {maintenanceEnabled 
                      ? `+$${servicePricing.optionalMaintenance.price.toFixed(2)}/mo USD` 
                      : 'Declined ($0.00 USD)'}
                  </span>
                </div>
              )}

              {servicePricing.recommendedAddons.filter(a => selectedAddonIds[a.id]).map(addon => (
                <div key={addon.id} className="flex items-center justify-between text-cyan-300 text-[17px]">
                  <span className="truncate max-w-[200px]">{addon.title}</span>
                  <span className="font-bold font-mono shrink-0">{addon.priceDisplay}</span>
                </div>
              ))}
            </div>

            {/* Total Highlight Box */}
            <div className="pt-4 border-t border-white/15 space-y-2 bg-black/40 p-5 rounded-2xl border border-white/10 text-center flex flex-col items-center justify-center">
              <div className="w-full flex flex-col items-center justify-center">
                <span className="text-[17px] font-mono text-slate-400">One-Time Setup (USD):</span>
                <span className="text-3xl font-extrabold font-exo text-[#FE5000]">
                  ${totalSetup.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
                </span>
              </div>

              {totalMonthly > 0 && (
                <div className="w-full flex flex-col items-center justify-center pt-2 border-t border-white/10">
                  <span className="text-[17px] font-mono text-slate-400">Monthly Retainer (USD):</span>
                  <span className="text-2xl font-extrabold font-exo text-cyan-400">
                    ${totalMonthly.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo USD
                  </span>
                </div>
              )}
            </div>

            {/* Conversion Buttons */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCheckoutModal(true)}
                className="w-full btn-glossy-orange py-4 rounded-full font-bold text-[18px] flex items-center justify-center gap-2 cursor-pointer shadow-xl group text-center"
              >
                <span>Lock In Project Kickoff</span>
                <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={handleBookConsultation}
                className="w-full py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-[17px] transition-all cursor-pointer flex items-center justify-center gap-2 hover:border-[#FE5000]/50 text-center"
              >
                <span>Schedule Strategy Call</span>
              </button>
            </div>

            {/* Reassurance Trust Points */}
            <div className="pt-4 border-t border-white/10 space-y-2 text-[17px] text-slate-300">
              <div className="flex items-center gap-2.5">
                <ShieldCheckBoldDuotoneIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>100% Client Code &amp; Data Ownership</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>30-Day Post-Launch Warranty Included</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CardBoldDuotoneIcon className="w-5 h-5 text-[#FE5000] shrink-0" />
                <span>PayPal, Bank Wire &amp; Crypto Accepted</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 4. SETTLEMENT CHECKOUT MODAL */}
      {showCheckoutModal && (
        <CheckoutSettlementModal
          isOpen={showCheckoutModal}
          onClose={() => setShowCheckoutModal(false)}
          oneTimeTotal={totalSetup}
          upfrontDeposit={Math.round(totalSetup * 0.5)}
          completionBalance={Math.round(totalSetup * 0.5)}
          monthlyTotal={totalMonthly}
          isAnnualContract={false}
          selectedItems={cartItems}
          onOpenBooking={() => {
            setShowCheckoutModal(false);
            handleBookConsultation();
          }}
        />
      )}

    </div>
  );
};
