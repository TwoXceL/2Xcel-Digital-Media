import React, { useState, useRef, useEffect } from 'react';
import { 
  BotBoldDuotoneIcon, 
  CodeBoldDuotoneIcon, 
  VideocameraRecordBoldDuotoneIcon, 
  GitBranchBoldDuotoneIcon,
  LayersMinimalisticBoldDuotoneIcon,
  ChartSquareBoldDuotoneIcon,
  PhoneCallingRoundedBoldDuotoneIcon,
  AltArrowDownBoldDuotoneIcon,
  AltArrowRightBoldDuotoneIcon,
  HamburgerMenuBoldDuotoneIcon,
  CloseCircleBoldDuotoneIcon,
  Sun2BoldDuotoneIcon,
  MoonStarsBoldDuotoneIcon,
  StarsBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  CalculatorBoldDuotoneIcon,
  ServerBoldDuotoneIcon,
  BagBoldDuotoneIcon,
  HomeBoldDuotoneIcon,
  Pulse2BoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { ServiceId } from '../types';
import { COMPANY_PHONE_TEL } from '../config/company';
import logoHorizontalDark from '@/assets/brand/2xcel-logo-horizontal-dark.svg';
import logoHorizontalLight from '@/assets/brand/2xcel-logo-horizontal-light.svg';
import faviconMark from '@/assets/brand/2xcel-favicon.svg';

interface NavServiceItem {
  id: ServiceId;
  label: string;
  tagline: string;
  icon: React.ReactNode;
}

const NAV_SERVICES: NavServiceItem[] = [
  {
    id: 'custom-web',
    label: 'Custom Website',
    tagline: 'High-performance React web systems & custom codebases',
    icon: <SolarMotionIcon icon={CodeBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />
  },
  {
    id: 'ai-agents',
    label: 'AI Voice & Chat Agents',
    tagline: '24/7 missed call answering & high-ticket outbound sales',
    icon: <SolarMotionIcon icon={BotBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="float" />
  },
  {
    id: 'social-distribution',
    label: 'Social Media Management',
    tagline: 'Organic multi-channel content engine & scheduled publishing',
    icon: <SolarMotionIcon icon={ChartSquareBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />
  },
  {
    id: 'ad-video',
    label: 'Video and AD Management',
    tagline: 'High-converting video creative & scalable ad campaigns',
    icon: <SolarMotionIcon icon={VideocameraRecordBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="float" />
  },
  {
    id: 'automations-workflows',
    label: 'Automations and Workflows',
    tagline: 'Custom CRM middleware, API syncs & lead workflows',
    icon: <SolarMotionIcon icon={GitBranchBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />
  },
  {
    id: 'enterprise-strategy',
    label: 'Marketing and Fractional CMO',
    tagline: 'Full-funnel offer strategy & executive growth steering',
    icon: <SolarMotionIcon icon={LayersMinimalisticBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="float" />
  },
  {
    id: 'business-intelligence',
    label: 'Business Intelligence',
    tagline: 'Unified marketing command centers & real-time reporting',
    icon: <SolarMotionIcon icon={ServerBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />
  }
];

interface HeaderProps {
  currentView: string;
  selectedServiceId?: ServiceId;
  onNavigate: (view: string, serviceId?: ServiceId) => void;
  onOpenBooking: (serviceId?: ServiceId) => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onOpenVoice?: () => void;
  onOpenCrm?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  selectedServiceId,
  onNavigate,
  onOpenBooking,
  theme = 'dark',
  onToggleTheme,
  onOpenVoice,
  onOpenCrm
}) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isLight = theme === 'light';

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdown on escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleServiceClick = (serviceId: ServiceId) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate('service', serviceId);
  };

  return (
    <header className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[94vw] sm:w-[96vw] max-w-7xl">
      {/* MOBILE HEADER (Hamburger Collapsed / Expanded) */}
      <div className="xl:hidden">
        {!mobileMenuOpen ? (
          /* Collapsed Mobile Bar */
          <div className="flex items-center justify-between gap-3 rounded-full bg-black/90 backdrop-blur-xl border border-white/20 px-4 py-3 shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex items-center gap-2.5 text-[16px] font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all active:scale-95 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <SolarMotionIcon icon={HamburgerMenuBoldDuotoneIcon} size={20} color="#FE5000" motionType="bounce" />
              <span className="font-mono-code uppercase tracking-wider">Menu</span>
            </button>

            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
              aria-label="2XceL Home"
            >
              <img 
                src={faviconMark} 
                alt="2XceL Logo" 
                className="w-8 h-8 rounded-lg shadow-sm"
              />
              <span className="font-black text-[20px] tracking-tight text-white font-exo">
                2XceL
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              {/* Mobile Light/Dark Toggle Switch */}
              {onToggleTheme && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={isLight}
                  aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                  onClick={onToggleTheme}
                  className="theme-toggle-track relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-white/20 bg-white/10 p-0.5 transition-colors duration-300 hover:border-[#FE5000]/60"
                >
                  <span className="sr-only">Toggle theme</span>
                  <span className="flex w-full items-center justify-between px-1.5 pointer-events-none">
                    <MoonStarsBoldDuotoneIcon size={14} className="text-zinc-400" />
                    <Sun2BoldDuotoneIcon size={14} className="text-[#FE5000]" />
                  </span>
                  <span
                    className={`theme-toggle-thumb absolute left-0.5 top-0.5 flex h-6.5 w-6.5 items-center justify-center rounded-full bg-[#FE5000] text-black shadow-md transition-transform duration-300 ${
                      isLight ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  >
                    {isLight ? (
                      <Sun2BoldDuotoneIcon size={16} className="text-black" />
                    ) : (
                      <MoonStarsBoldDuotoneIcon size={16} className="text-black" />
                    )}
                  </span>
                </button>
              )}

              {onOpenVoice && (
                <button
                  type="button"
                  onClick={onOpenVoice}
                  aria-label="Talk to Elliot - Live Voice Concierge"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#071D49] border border-[#FE5000] text-[#FE5000] hover:text-white transition-all cursor-pointer shadow-md active:scale-95 shrink-0"
                >
                  <BotBoldDuotoneIcon size={16} />
                  <span className="font-exo font-bold text-white text-[13px]">Elliot</span>
                </button>
              )}
              <button
                onClick={() => onOpenBooking()}
                className="btn-glossy-navy px-4 py-2 rounded-full font-bold text-[15px] flex items-center gap-1.5 justify-center cursor-pointer"
              >
                <PhoneCallingRoundedBoldDuotoneIcon size={18} className="shrink-0" />
                <span>Schedule Call</span>
              </button>
            </div>
          </div>
        ) : (
          /* Expanded Mobile Menu Drawer */
          <div className="flex flex-col gap-4 rounded-3xl bg-[#000000]/95 backdrop-blur-2xl border border-white/20 p-5 shadow-2xl max-h-[85vh] overflow-y-auto animate-in fade-in slide-in-from-top-3 duration-200">
            {/* Header row */}
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2.5">
                <img 
                  src={faviconMark} 
                  alt="2XceL Logo" 
                  className="w-7 h-7 rounded-lg"
                />
                <span className="text-[17px] font-mono-code font-bold uppercase tracking-wider text-[#FE5000]">
                  2XceL Digital Architecture
                </span>
              </div>
              <div className="flex items-center gap-3">
                {onToggleTheme && (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isLight}
                    aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                    onClick={onToggleTheme}
                    className="theme-toggle-track relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-white/20 bg-white/10 p-0.5 transition-colors duration-300 hover:border-[#FE5000]/60"
                  >
                    <span className="flex w-full items-center justify-between px-1.5 pointer-events-none">
                      <MoonStarsBoldDuotoneIcon size={14} className="text-zinc-400" />
                      <Sun2BoldDuotoneIcon size={14} className="text-[#FE5000]" />
                    </span>
                    <span
                      className={`theme-toggle-thumb absolute left-0.5 top-0.5 flex h-6.5 w-6.5 items-center justify-center rounded-full bg-[#FE5000] text-black shadow-md transition-transform duration-300 ${
                        isLight ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    >
                      {isLight ? (
                        <Sun2BoldDuotoneIcon size={16} className="text-black" />
                      ) : (
                        <MoonStarsBoldDuotoneIcon size={16} className="text-black" />
                      )}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all cursor-pointer"
                  aria-label="Close menu"
                >
                  <CloseCircleBoldDuotoneIcon size={20} />
                </button>
              </div>
            </div>

            {/* Primary Nav Links */}
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-[17px] font-bold transition-all text-left ${
                  currentView === 'home'
                    ? 'bg-[#FE5000] text-black shadow-md shadow-[#FE5000]/20'
                    : 'text-zinc-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <HomeBoldDuotoneIcon size={20} className="shrink-0" />
                <span>Home</span>
              </button>

              <button
                onClick={() => {
                  onNavigate('scanner');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-[17px] font-bold transition-all text-left ${
                  currentView === 'scanner'
                    ? 'bg-[#FE5000] text-black shadow-md shadow-[#FE5000]/20'
                    : 'text-zinc-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Pulse2BoldDuotoneIcon size={20} className="shrink-0" />
                <span>Audit Hub</span>
              </button>

              <button
                onClick={() => {
                  onNavigate('roi-calculator');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-[17px] font-bold transition-all text-left ${
                  currentView === 'roi-calculator'
                    ? 'bg-[#FE5000] text-black shadow-md shadow-[#FE5000]/20'
                    : 'text-zinc-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <CalculatorBoldDuotoneIcon size={20} className="shrink-0" />
                <span>ROI Calculator</span>
              </button>

              {/* Mobile Services Accordion */}
              <div className="border-t border-b border-white/10 py-1 my-1">
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between w-full px-4 py-2.5 text-[17px] font-bold text-white hover:text-[#FE5000] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <LayersMinimalisticBoldDuotoneIcon size={20} color="#FE5000" />
                    <span>Services</span>
                  </span>
                  <AltArrowDownBoldDuotoneIcon className={`w-5 h-5 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#FE5000]' : 'text-zinc-400'}`} />
                </button>

                {mobileServicesOpen && (
                  <div className="grid grid-cols-1 gap-1 pt-1 pl-2">
                    {NAV_SERVICES.map((service) => {
                      const isSelected = currentView === 'service' && selectedServiceId === service.id;
                      return (
                        <button
                          key={service.id}
                          onClick={() => handleServiceClick(service.id)}
                          className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-[16px] font-semibold text-left transition-all ${
                            isSelected
                              ? 'bg-[#FE5000]/20 text-white font-bold border border-[#FE5000]/50'
                              : 'text-zinc-300 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          <div className="p-1.5 rounded-md bg-white/5 shrink-0">
                            {service.icon}
                          </div>
                          <span className="truncate">{service.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  onNavigate('pricing', selectedServiceId);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-[17px] font-bold transition-all text-left ${
                  currentView === 'pricing'
                    ? 'bg-[#FE5000] text-black shadow-md shadow-[#FE5000]/20'
                    : 'text-zinc-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <BoltBoldDuotoneIcon size={20} className="shrink-0" />
                <span>Pricing</span>
              </button>

              <button
                onClick={() => {
                  onNavigate('store');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-[17px] font-bold transition-all text-left ${
                  currentView === 'store'
                    ? 'bg-[#FE5000] text-black shadow-md shadow-[#FE5000]/20'
                    : 'text-zinc-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <BagBoldDuotoneIcon size={20} className="shrink-0" />
                <span>Digital Store</span>
              </button>

              <button
                onClick={() => {
                  onNavigate('prototype');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl text-[17px] font-bold transition-all text-left ${
                  currentView === 'prototype'
                    ? 'bg-[#FE5000] text-black shadow-md shadow-[#FE5000]/20'
                    : 'text-zinc-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <StarsBoldDuotoneIcon size={20} className="shrink-0 text-[#FE5000]" />
                <span>Space-Age Concept</span>
              </button>
            </div>

            {/* Talk to Elliot CTA in mobile menu */}
            {onOpenVoice && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenVoice();
                  }}
                  className="w-full py-3 rounded-full font-bold text-[16px] flex items-center justify-center gap-2 cursor-pointer bg-[#071D49] border border-[#FE5000] text-white hover:bg-[#FE5000] hover:text-black transition-all shadow-md active:scale-95"
                >
                  <BotBoldDuotoneIcon size={18} className="text-[#FE5000]" />
                  <span>Talk to Elliot (Live Concierge)</span>
                </button>
              </div>
            )}

            {/* Schedule Call CTA at bottom of mobile menu */}
            <div className="pt-3 border-t border-white/15">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="btn-glossy-navy w-full py-3.5 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCallingRoundedBoldDuotoneIcon size={20} className="shrink-0" />
                <span>Schedule Call</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP HEADER (Full Navigation with Clear Text Labels) */}
      <nav className="hidden xl:flex items-center justify-between gap-3 rounded-full bg-black/90 backdrop-blur-xl border border-white/20 px-6 py-3 shadow-2xl">
        {/* Brand / Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 pr-4 border-r border-white/15 cursor-pointer shrink-0 transition-transform hover:scale-[1.02] active:scale-[0.98]"
          aria-label="2XceL Home"
        >
          <img 
            src={isLight ? logoHorizontalLight : logoHorizontalDark} 
            alt="2XceL Digital Media" 
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </button>

        {/* Primary Desktop Nav Links with Visible Text */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* 1. Home */}
          <button
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[17px] font-semibold transition-all cursor-pointer ${
              currentView === 'home'
                ? 'bg-[#FE5000] text-black font-bold shadow-[0_0_15px_rgba(254,80,0,0.4)]'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <HomeBoldDuotoneIcon size={18} className="shrink-0" />
            <span>Home</span>
          </button>

          {/* 2. Audit Hub */}
          <button
            onClick={() => onNavigate('scanner')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[17px] font-semibold transition-all cursor-pointer ${
              currentView === 'scanner'
                ? 'bg-[#FE5000] text-black font-bold shadow-[0_0_15px_rgba(254,80,0,0.4)]'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <Pulse2BoldDuotoneIcon size={18} className="shrink-0 text-[#FE5000]" />
            <span>Audit Hub</span>
          </button>

          {/* 3. ROI Calculator */}
          <button
            onClick={() => onNavigate('roi-calculator')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[17px] font-semibold transition-all cursor-pointer ${
              currentView === 'roi-calculator'
                ? 'bg-[#FE5000] text-black font-bold shadow-[0_0_15px_rgba(254,80,0,0.4)]'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <CalculatorBoldDuotoneIcon size={18} className="shrink-0 text-[#FE5000]" />
            <span>ROI Calculator</span>
          </button>

          {/* 4. Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[17px] font-semibold transition-all cursor-pointer ${
                currentView === 'service' || servicesOpen
                  ? 'bg-white/15 text-white font-bold'
                  : 'text-zinc-300 hover:text-white hover:bg-white/10'
              }`}
              aria-expanded={servicesOpen}
            >
              <LayersMinimalisticBoldDuotoneIcon size={18} className="shrink-0 text-[#FE5000]" />
              <span>Services</span>
              <AltArrowDownBoldDuotoneIcon size={16} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-[#FE5000]' : 'text-zinc-400'}`} />
            </button>

            {servicesOpen && (
              <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-[720px] bg-black/95 backdrop-blur-2xl border border-white/20 rounded-3xl p-4 shadow-2xl z-50 grid grid-cols-2 gap-2.5 animate-in fade-in slide-in-from-top-2 duration-150">
                {NAV_SERVICES.map((service) => {
                  const isSelected = currentView === 'service' && selectedServiceId === service.id;
                  return (
                    <button
                      key={service.id}
                      onClick={() => handleServiceClick(service.id)}
                      className={`flex items-start gap-3 p-3.5 rounded-2xl text-left transition-all cursor-pointer group ${
                        isSelected
                          ? 'bg-[#FE5000]/20 border border-[#FE5000]/50'
                          : 'bg-white/[0.03] hover:bg-white/10 border border-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 shrink-0 mt-0.5 group-hover:border-[#FE5000]/50 transition-colors">
                        {service.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[17px] font-bold text-white group-hover:text-[#FE5000] leading-tight transition-colors">
                          {service.label}
                        </div>
                        <div className="text-[14px] text-zinc-400 leading-snug line-clamp-1 mt-1 font-normal">
                          {service.tagline}
                        </div>
                      </div>
                    </button>
                  );
                })}

                {/* 8th Balanced Cell: Complete Tri-Channel Architecture Card */}
                <button
                  onClick={() => {
                    setServicesOpen(false);
                    onNavigate('pricing');
                  }}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-[#071D49] to-[#040E24] border border-[#FE5000]/40 hover:border-[#FE5000] text-left transition-all cursor-pointer group shadow-lg"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-2.5 rounded-xl bg-[#FE5000]/20 border border-[#FE5000]/50 shrink-0 mt-0.5 text-[#FE5000]">
                      <StarsBoldDuotoneIcon size={22} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[17px] font-bold text-white group-hover:text-[#FE5000] leading-tight transition-colors flex items-center gap-1.5">
                        <span>All 8 Services & Pricing</span>
                      </div>
                      <div className="text-[14px] text-[#00F5D4] leading-snug line-clamp-1 mt-1 font-semibold">
                        View interactive service modules
                      </div>
                    </div>
                  </div>
                  <div className="p-2 rounded-xl bg-white/10 group-hover:bg-[#FE5000] group-hover:text-black transition-colors shrink-0">
                    <AltArrowRightBoldDuotoneIcon size={18} className="text-white group-hover:text-black transition-colors" />
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* 5. Pricing */}
          <button
            onClick={() => onNavigate('pricing', selectedServiceId)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[17px] font-semibold transition-all cursor-pointer ${
              currentView === 'pricing'
                ? 'bg-[#FE5000] text-black font-bold shadow-[0_0_15px_rgba(254,80,0,0.4)]'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <BoltBoldDuotoneIcon size={18} className="shrink-0 text-[#FE5000]" />
            <span>Pricing</span>
          </button>

          {/* 6. Digital Store */}
          <button
            onClick={() => onNavigate('store')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[17px] font-semibold transition-all cursor-pointer ${
              currentView === 'store'
                ? 'bg-[#FE5000] text-black font-bold shadow-[0_0_15px_rgba(254,80,0,0.4)]'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <BagBoldDuotoneIcon size={18} className="shrink-0 text-[#FE5000]" />
            <span>Digital Store</span>
          </button>

          {/* 7. Space-Age Concept Sandbox */}
          <button
            onClick={() => onNavigate('prototype')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-[17px] font-semibold transition-all cursor-pointer ${
              currentView === 'prototype'
                ? 'bg-[#FE5000] text-black font-bold shadow-[0_0_15px_rgba(254,80,0,0.4)]'
                : 'text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <StarsBoldDuotoneIcon size={18} className="shrink-0 text-[#FE5000]" />
            <span>Space-Age Concept</span>
          </button>
        </div>

        {/* Right Section: Light / Dark Toggle & Schedule Call CTA */}
        <div className="flex items-center gap-3 shrink-0 pl-3 border-l border-white/15">
          {onToggleTheme && (
            <div className="relative group shrink-0 flex items-center">
              <button
                id="navbar-theme-toggle"
                type="button"
                role="switch"
                aria-checked={isLight}
                aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                onClick={onToggleTheme}
                className="theme-toggle-track relative inline-flex h-9 w-16 shrink-0 cursor-pointer items-center rounded-full border border-white/20 bg-white/10 p-0.5 transition-all duration-300 hover:border-[#FE5000]/60 focus:outline-none"
              >
                <span className="sr-only">Toggle light and dark mode</span>
                <span className="flex w-full items-center justify-between px-2 pointer-events-none">
                  <MoonStarsBoldDuotoneIcon size={16} className="text-zinc-400" />
                  <Sun2BoldDuotoneIcon size={16} className="text-[#FE5000]" />
                </span>
                <span
                  className={`theme-toggle-thumb absolute left-0.5 top-0.5 flex h-7.5 w-7.5 items-center justify-center rounded-full bg-[#FE5000] text-black shadow-[0_0_12px_rgba(254,80,0,0.6)] transition-transform duration-300 ${
                    isLight ? 'translate-x-7' : 'translate-x-0'
                  }`}
                >
                  {isLight ? (
                    <Sun2BoldDuotoneIcon size={18} className="text-black" />
                  ) : (
                    <MoonStarsBoldDuotoneIcon size={18} className="text-black" />
                  )}
                </span>
              </button>
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-black/90 border border-white/10 text-white text-[13px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                {isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              </div>
            </div>
          )}

          {onOpenVoice && (
            <button
              type="button"
              onClick={onOpenVoice}
              aria-label="Talk to Elliot - Live Voice Concierge"
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all cursor-pointer hover:scale-[1.03] active:scale-95 shrink-0 ${
                isLight
                  ? 'bg-white border-[#FE5000] text-slate-900 shadow-[0_0_15px_rgba(254,80,0,0.25)] hover:shadow-[0_0_25px_rgba(254,80,0,0.45)]'
                  : 'bg-[#071D49] border-[#FE5000] text-white shadow-[0_0_15px_rgba(254,80,0,0.35)] hover:shadow-[0_0_25px_rgba(254,80,0,0.65)]'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <BotBoldDuotoneIcon size={18} className="text-[#FE5000]" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse border border-black" />
              </div>
              <span className={`font-exo font-bold text-[15px] whitespace-nowrap ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Elliot
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#00F5D4]/15 text-[#00F5D4] text-[10px] font-mono font-bold tracking-wider uppercase border border-[#00F5D4]/40">
                Live
              </span>
            </button>
          )}

          <button
            onClick={() => onOpenBooking()}
            className="btn-glossy-navy px-6 py-2.5 rounded-full font-bold text-[17px] shrink-0 whitespace-nowrap flex items-center gap-2 cursor-pointer"
          >
            <PhoneCallingRoundedBoldDuotoneIcon size={18} className="shrink-0" />
            <span>Schedule Call</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
