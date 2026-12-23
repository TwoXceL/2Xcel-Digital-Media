import React from 'react';
import { trackEvent } from '../utils/tracking';
import { 
  AltArrowRightBoldDuotoneIcon, 
  Pulse2BoldDuotoneIcon, 
  CalculatorBoldDuotoneIcon,
  CodeBoldDuotoneIcon,
  BotBoldDuotoneIcon,
  ChartSquareBoldDuotoneIcon,
  VideocameraRecordBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  LayersMinimalisticBoldDuotoneIcon,
  GitBranchBoldDuotoneIcon,
  ServerBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { ServiceId } from '../types';
import { SERVICES_DATA, GLOBAL_RATE_ANCHOR, CASE_STUDIES } from '../data/servicesData';
import { PortfolioMarquee } from './PortfolioMarquee';
import { LandingAccordionItem } from './ui/interactive-image-accordion';
import { InteractiveMediaStage } from './ui/InteractiveMediaStage';

interface HomePageViewProps {
  onNavigate?: (view: string) => void;
  onNavigateToService: (serviceId: ServiceId) => void;
  onNavigateToPricing: () => void;
  onNavigateToCaseStudies: () => void;
  onOpenBooking: (
    serviceId?: ServiceId,
    leadData?: { fullName?: string; email?: string; phone?: string; website?: string; }
  ) => void;
}

export const HomePageView: React.FC<HomePageViewProps> = ({
  onNavigate,
  onNavigateToService,
  onNavigateToPricing,
  onNavigateToCaseStudies,
  onOpenBooking
}) => {
  const serviceIcons: Record<string, React.ReactNode> = {
    'custom-web': <SolarMotionIcon icon={CodeBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />,
    'ai-agents': <SolarMotionIcon icon={BotBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="float" />,
    'social-distribution': <SolarMotionIcon icon={ChartSquareBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />,
    'ad-video': <SolarMotionIcon icon={VideocameraRecordBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="float" />,
    'ad-management': <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />,
    'enterprise-strategy': <SolarMotionIcon icon={LayersMinimalisticBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="float" />,
    'automations-workflows': <SolarMotionIcon icon={GitBranchBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />,
    'business-intelligence': <SolarMotionIcon icon={ServerBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />
  };

  return (
    <div className="w-full bg-transparent text-white">
      {/* 1. HERO SECTION (Full-Width Focused Executive Hero) */}
      <section className="relative pt-24 sm:pt-32 md:pt-36 lg:pt-36 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent">
        
        {/* Subtle Cyber Grid Texture */}
        <div className="absolute inset-0 bg-cyber-grid opacity-25 pointer-events-none" />

        {/* Ambient kinetic lighting glows */}
        <div className="absolute top-10 left-1/4 w-[520px] h-[520px] bg-[#071D49] rounded-full blur-[130px] pointer-events-none animate-ambient-float opacity-80" />
        <div className="absolute top-1/2 right-10 w-[480px] h-[480px] bg-[#FE5000]/15 rounded-full blur-[130px] pointer-events-none animate-ambient-float-reverse opacity-75" />

        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-8">
          
          {/* H1 Outcome Headline */}
          <h1 className="hero-headline site-headline-h1 text-white max-w-4xl mx-auto">
            Alberta-Based Digital Agency Engineering Custom Web Development and Growth Systems Worldwide
          </h1>

          {/* Subheadline */}
          <p className="site-subheadline text-[#DFDFE3] max-w-3xl mx-auto font-normal text-center [text-wrap:balance]">
            We engineer custom digital infrastructure, autonomous AI agents, and direct-response media systems for high-growth businesses. By replacing slow templates and disconnected tools with streamlined architecture, we build reliable pipelines that turn traffic into qualified clients.
          </p>

          {/* High-Impact Hero Decision Architecture */}
          <div className="pt-3 flex flex-col items-center justify-center gap-4 w-full">
            <button
              id="home-hero-primary-cta"
              onClick={() => {
                trackEvent('book_strategy_call_hero');
                onOpenBooking();
              }}
              className="btn-glossy-navy w-full sm:w-auto px-10 py-4 rounded-full font-bold text-[18px] flex items-center justify-center gap-2 group active:scale-[0.98] cursor-pointer whitespace-nowrap shadow-xl hover:shadow-[#FE5000]/20"
            >
              <span>Schedule Strategy Call</span>
              <AltArrowRightBoldDuotoneIcon size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Secondary Interactive Pathways */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => onNavigate ? onNavigate('scanner') : (window.location.hash = '#scanner')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/5 hover:bg-[#071D49]/80 border border-white/10 hover:border-[#FE5000]/50 text-[#DFDFE3] hover:text-white font-medium text-[15px] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Pulse2BoldDuotoneIcon size={18} color="#FE6030" />
                <span>Run Free Tech Stack Audit</span>
              </button>

              <button
                onClick={() => onNavigate ? onNavigate('roi-calculator') : (window.location.hash = '#roi-calculator')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-[#DFDFE3] hover:text-white font-medium text-[15px] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalculatorBoldDuotoneIcon size={18} className="text-zinc-400" />
                <span>Simulate Missed Call ROI</span>
              </button>
            </div>
          </div>



        </div>
      </section>

      {/* 2. INTERACTIVE 2XCEL MEDIA & ARCHITECTURE STAGE */}
      <InteractiveMediaStage 
        onNavigateToService={onNavigateToService}
        onOpenBooking={() => onOpenBooking()}
      />

      {/* 3. 7-PILLAR SERVICE ECOSYSTEM */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-transparent relative">
        <div className="max-w-7xl mx-auto">
          <LandingAccordionItem 
            onOpenBooking={() => onOpenBooking()} 
            onNavigateToService={onNavigateToService}
          />
        </div>
      </section>


      {/* 4. CASE STUDIES TEASER */}
      <PortfolioMarquee />


      {/* 5. BOTTOM CONVERSION FUNNEL */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-transparent relative">
        <div className="max-w-5xl mx-auto text-center space-y-6 bg-gradient-to-b from-[#07253D]/80 via-black/85 to-[#07253D]/60 border border-white/10 rounded-3xl p-8 sm:p-14 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] relative z-10">
          <h2 className="site-headline-h2 text-white max-w-4xl mx-auto [text-wrap:balance]">
            Ready to Build a High-Performance <span className="inline-block whitespace-nowrap">Revenue Engine?</span>
          </h2>

          <p className="site-subheadline text-[#DFDFE3] max-w-2xl mx-auto">
            From bespoke web architecture to autonomous AI voice agents and paid media scaling, our engineering team deploys integrated digital systems that generate predictable pipeline.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="home-bottom-cta"
              onClick={() => {
                trackEvent('book_strategy_call_bottom');
                onOpenBooking();
              }}
              className="btn-glossy-navy w-full sm:w-auto px-8 py-4 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 group active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <span>Schedule Call</span>
              <AltArrowRightBoldDuotoneIcon size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
