import React, { useState, useEffect } from 'react';
import { 
  PhoneCallingRoundedBoldDuotoneIcon
} from '@solar-icons/react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { trackEvent } from '../utils/tracking';
import { ServiceId } from '../types';
import { ModularPricingConfigurator } from './ui/modular-pricing-configurator';
import { DedicatedServicePricingView } from './ui/DedicatedServicePricingView';
import { COMPANY_PHONE, COMPANY_PHONE_TEL } from '../config/company';

interface PricingCatalogViewProps {
  initialServiceId?: ServiceId;
  onNavigateToService: (serviceId: ServiceId) => void;
  onOpenBooking: (serviceId?: ServiceId, leadData?: { fullName?: string; email?: string; phone?: string; website?: string; notes?: string; }) => void;
}

export const PricingCatalogView: React.FC<PricingCatalogViewProps> = ({
  initialServiceId,
  onNavigateToService,
  onOpenBooking
}) => {
  const [activeMode, setActiveMode] = useState<'service' | 'full'>(() => {
    return initialServiceId ? 'service' : 'service';
  });

  const [activeServiceId, setActiveServiceId] = useState<ServiceId>(() => {
    return initialServiceId || 'custom-web';
  });

  useEffect(() => {
    if (initialServiceId) {
      setActiveServiceId(initialServiceId);
      setActiveMode('service');
    }
  }, [initialServiceId]);

  return (
    <div className="w-full bg-transparent text-white pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl mx-auto space-y-12">
        
        {/* 1. HEADER SECTION */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="hero-headline site-headline-h1 text-white [text-wrap:balance]">
            {activeMode === 'service' ? 'Dedicated Service Pricing & Scope' : 'Build Your Growth System'}
          </h1>

          <p className="site-subheadline text-[#DFDFE3] max-w-3xl mx-auto text-center [text-wrap:balance]">
            {activeMode === 'service' 
              ? 'Transparent scope and pricing for each individual system. Select recommended service add-ons or switch to our full multi-service builder.' 
              : 'Build your custom growth system across Attract, Capture, and Scale. Purchase directly with PayPal or Crypto to lock in your project kickoff, or schedule a strategy consultation.'
            }
          </p>

          {/* Mode Switcher Pills */}
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveMode('service')}
              className={`px-6 py-2.5 rounded-full font-bold text-[17px] transition-all cursor-pointer ${
                activeMode === 'service'
                  ? 'btn-glossy-navy shadow-lg text-white'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
              }`}
            >
              Single-Service Pricing
            </button>

            <button
              type="button"
              onClick={() => setActiveMode('full')}
              className={`px-6 py-2.5 rounded-full font-bold text-[17px] transition-all cursor-pointer ${
                activeMode === 'full'
                  ? 'btn-glossy-navy shadow-lg text-white'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
              }`}
            >
              Full Multi-Service Configurator
            </button>
          </div>
        </div>

        {/* 2. PRICING CONTENT ACCORDING TO ACTIVE MODE */}
        {activeMode === 'service' ? (
          <DedicatedServicePricingView
            initialServiceId={activeServiceId}
            onOpenBooking={(notes) => onOpenBooking(undefined, notes ? { notes } : undefined)}
            onSwitchToFullBuilder={() => setActiveMode('full')}
          />
        ) : (
          <ModularPricingConfigurator 
            onOpenBooking={(notes) => onOpenBooking(undefined, notes ? { notes } : undefined)} 
          />
        )}

        {/* 3. DIRECT STRATEGY BANNER */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#071D49]/40 border border-white/10 text-center space-y-6">
          <h2 className="site-headline-h2 text-white [text-wrap:balance]">
            Need a Tailored Growth Blueprint or Custom Enterprise Scope?
          </h2>
          <p className="site-subheadline text-[#DFDFE3] max-w-3xl mx-auto text-center [text-wrap:balance]">
            Book a strategy consultation. Our senior team will review your existing customer journey and design a tailored growth plan for your business.
          </p>

          {/* Architectural Winged Divider */}
          <div className="relative pt-1 flex items-center justify-center gap-3 w-full max-w-xs mx-auto">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/50" />
            <div className="w-2 h-2 rounded-full bg-[#FE5000] shadow-[0_0_8px_#FE5000] animate-pulse" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/50" />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                trackEvent('book_strategy_call_bottom');
                onOpenBooking();
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FE5000] text-[#000000] font-bold text-[17px] hover:bg-[#FE5000]/90 transition-all inline-flex items-center justify-center gap-2 shadow-[0_0_25px_-5px_rgba(254,80,0,0.4)] cursor-pointer group"
            >
              <span>Schedule Call</span>
              <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href={COMPANY_PHONE_TEL}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-[17px] border border-white/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer font-mono-code"
            >
              <PhoneCallingRoundedBoldDuotoneIcon size={18} color="#FE6030" />
              <span>Call {COMPANY_PHONE}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
