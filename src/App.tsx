/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { HoverFooter } from './components/ui/TwoXCelFooter';
import { Header } from './components/Header';
// import { Footer } from './components/Footer'; // Commenting out old footer
import { HomePageView } from './components/HomePageView';
import { ServicePageTemplate } from './components/ServicePageTemplate';
// import { PricingCatalogView } from './components/PricingCatalogView'; // Deprecated in favor of Space-Age interactive pricing slides
import { CaseStudiesView } from './components/CaseStudiesView';
import { TechStackAuditHub } from './components/TechStackAuditHub';
import { EnterpriseRoiSimulator } from './components/EnterpriseRoiSimulator';
import { StrategyBookingModal } from './components/StrategyBookingModal';
import { CheckoutSettlementModal, CartLineItem } from './components/ui/pricing-9-utils/checkout-settlement-modal';
import { DigitalStoreView } from './components/DigitalStoreView';
import { SpaceAgePrototypeView } from './components/SpaceAgePrototypeView';
import { CyberAtmosphere } from './components/ui/CyberAtmosphere';
import { ElliotVoiceWidget } from './components/ui/ElliotVoiceWidget';
import { CrmPortalModal } from './components/ui/CrmPortalModal';
import { SERVICES_DATA } from './data/servicesData';
import { ServiceId, AppView } from './types';
import { COMPANY_PHONE_TEL } from './config/company';

// Without this, clearScrollMemory below crashes the page on some first visits.
gsap.registerPlugin(ScrollTrigger);

// Clean URL Route Parser supporting HTML5 Pathnames & Hash Fallbacks
function parseCurrentRoute(): { view: AppView; serviceId?: ServiceId; rawPath: string } {
  if (typeof window === 'undefined') return { view: 'home', rawPath: '/' };

  // 1. Check HTML5 pathname first
  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '').trim().toLowerCase();

  // 2. Fall back to hash route for backward compatibility (e.g., #store)
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();

  const target = pathname || rawHash;
  const [routePath] = target.split('?');
  const normalized = routePath.toLowerCase();

  const serviceMap: Record<string, ServiceId> = {
    'custom-web': 'custom-web',
    'web': 'custom-web',
    'smart-sites': 'custom-web',
    'ai-agents': 'ai-agents',
    'voice-agents': 'ai-agents',
    'ai-voice-agents': 'ai-agents',
    'social-distribution': 'social-distribution',
    'social': 'social-distribution',
    'ad-video': 'ad-video',
    'video': 'ad-video',
    'ad-management': 'ad-management',
    'enterprise-strategy': 'enterprise-strategy',
    'marketing-plan': 'enterprise-strategy',
    'marketing-plans': 'enterprise-strategy',
    'strategy': 'enterprise-strategy',
    'fractional-cmo': 'enterprise-strategy',
    'automations-workflows': 'automations-workflows',
    'automations': 'automations-workflows',
    'automation': 'automations-workflows',
    'workflows': 'automations-workflows',
    'business-intelligence': 'business-intelligence',
    'bi': 'business-intelligence',
  };

  if (!normalized || normalized === 'home' || normalized === 'prototype' || normalized === 'concept' || normalized === 'space-age') {
    return { view: 'home', rawPath: '/' };
  }

  if (normalized === 'what-we-do' || normalized === 'services' || normalized === 'core-services') {
    return { view: 'home', serviceId: 'custom-web', rawPath: '/what-we-do' };
  }

  if (normalized === 'our-work' || normalized === 'case-studies' || normalized === 'portfolio') {
    return { view: 'case-studies', rawPath: '/our-work' };
  }

  if (normalized === 'tech-stack' || normalized === 'audit' || normalized === 'scanner' || normalized === 'diagnostic') {
    return { view: 'scanner', rawPath: '/audit' };
  }

  if (normalized === 'digital-store' || normalized === 'store' || normalized === 'tools') {
    return { view: 'store', rawPath: '/store' };
  }

  if (normalized === 'roi-calculator' || normalized === 'roi' || normalized === 'calculator' || normalized === 'growth-simulator') {
    return { view: 'roi-calculator', rawPath: '/roi-calculator' };
  }

  if (normalized.startsWith('pricing/') || normalized.startsWith('prices/')) {
    const rawId = normalized.replace(/^prices?\//, '');
    const mapped = serviceMap[rawId] || 'custom-web';
    return { view: 'home', serviceId: mapped, rawPath: `/pricing/${mapped}` };
  }
  if (normalized === 'pricing' || normalized === 'prices' || normalized.startsWith('pillar-')) {
    return { view: 'home', rawPath: '/pricing' };
  }

  if (normalized.startsWith('services/') || normalized.startsWith('service/')) {
    const rawId = normalized.replace(/^services?\//, '');
    if (serviceMap[rawId]) {
      return { view: 'service', serviceId: serviceMap[rawId], rawPath: `/services/${serviceMap[rawId]}` };
    }
  }

  if (normalized === 'checkout' || normalized === 'pay') {
    return { view: 'home', rawPath: '/checkout' };
  }

  if (normalized === 'crm' || normalized === 'crm-portal') {
    return { view: 'home', rawPath: '/crm' };
  }

  if (normalized === 'legacy' || normalized === 'classic') {
    return { view: 'legacy', rawPath: '/legacy' };
  }

  return { view: 'home', rawPath: '/' };
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(() => {
    return parseCurrentRoute().view;
  });
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(() => {
    return parseCurrentRoute().serviceId || 'ai-agents';
  });
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [isCrmPortalOpen, setIsCrmPortalOpen] = useState<boolean>(false);
  const [isElliotOpen, setIsElliotOpen] = useState<boolean>(false);
  const [bookingPreselectedService, setBookingPreselectedService] = useState<ServiceId | undefined>(undefined);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
  const [checkoutData, setCheckoutData] = useState<{
    oneTimeTotal: number;
    upfrontDeposit: number;
    completionBalance: number;
    monthlyTotal: number;
    isAnnualContract: boolean;
    selectedItems: CartLineItem[];
    settlementType: 'service_contract' | 'digital_product';
  }>({
    oneTimeTotal: 0,
    upfrontDeposit: 0,
    completionBalance: 0,
    monthlyTotal: 0,
    isAnnualContract: false,
    selectedItems: [],
    settlementType: 'service_contract'
  });

  const handleOpenCheckout = (params: {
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
  }) => {
    let upfrontDeposit = 0;
    let completionBalance = 0;
    let oneTimeTotal = 0;
    let monthlyTotal = 0;
    if (params.billingType === 'one-time') {
      oneTimeTotal = params.setupPrice;
      upfrontDeposit = Math.round(params.setupPrice * 0.5 * 100) / 100;
      completionBalance = Math.round(params.setupPrice * 0.5 * 100) / 100;
      monthlyTotal = 0;
    } else if (params.billingType === 'hybrid') {
      oneTimeTotal = params.setupPrice;
      upfrontDeposit = params.setupPrice;
      completionBalance = 0;
      monthlyTotal = params.monthlyPrice;
    } else {
      oneTimeTotal = 0;
      upfrontDeposit = params.monthlyPrice;
      completionBalance = 0;
      monthlyTotal = params.monthlyPrice;
    }

    const selectedItems = [
      {
        name: params.packageName,
        type: params.billingType === 'one-time'
          ? 'Architecture Build (50% Upfront Kickoff Deposit)'
          : params.billingType === 'hybrid'
            ? 'Engineering Setup & Deployment (Upfront Kickoff Deposit)'
            : 'Monthly Retainer Activation (First Month Upfront)',
        desc: params.summary,
        amount: upfrontDeposit
      }
    ];

    if (params.maintenanceAddon) {
      selectedItems.push({
        name: params.maintenanceAddon.title,
        type: 'Recommended Monthly Retainer Add-On',
        desc: params.maintenanceAddon.description,
        amount: params.maintenanceAddon.price
      });
      monthlyTotal += params.maintenanceAddon.price;
    }

    setCheckoutData({
      oneTimeTotal,
      upfrontDeposit,
      completionBalance,
      monthlyTotal,
      isAnnualContract: false,
      selectedItems,
      settlementType: 'service_contract'
    });
    setIsCheckoutModalOpen(true);
  };
  const [bookingLeadInfo, setBookingLeadInfo] = useState<{
    fullName?: string;
    email?: string;
    phone?: string;
    website?: string;
    notes?: string;
  } | undefined>(undefined);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('2xcel_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  // Disable browser auto scroll restoration so hash changes / reloads don't force mid-page scrolls
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      ScrollTrigger.clearScrollMemory('manual');
    }
  }, []);

    // Synchronize route from URL pathname & history events (with hash backwards-compatibility)
  useEffect(() => {
    const syncRoute = () => {
      const rawTarget = (window.location.pathname.replace(/^\/+|\/+$/g, '') || window.location.hash.replace(/^#\/?/, '')).toLowerCase();
      if (rawTarget === 'crm' || rawTarget === 'crm-portal') {
        setIsCrmPortalOpen(true);
      }
      if (rawTarget === 'checkout' || rawTarget === 'pay') {
        setIsBookingModalOpen(true);
      }
      const parsed = parseCurrentRoute();
      setCurrentView(parsed.view);
      if (parsed.serviceId) {
        setSelectedServiceId(parsed.serviceId);
      }

      // Smoothly scroll to section if landing on deep link routes
      if (rawTarget === 'what-we-do' || rawTarget === 'services') {
        setTimeout(() => {
          const el = document.getElementById('module-01') || document.getElementById('anchor-module-01');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else if (rawTarget === 'pricing') {
        setTimeout(() => {
          const el = document.getElementById('module-01') || document.getElementById('anchor-module-01');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else if (rawTarget === 'store' || rawTarget === 'digital-store' || rawTarget === 'tools') {
        setTimeout(() => {
          const el = document.getElementById('digital-store') || document.getElementById('anchor-digital-store');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else if (rawTarget === 'audit' || rawTarget === 'tech-stack' || rawTarget === 'scanner') {
        setTimeout(() => {
          const el = document.getElementById('audit-hub') || document.getElementById('anchor-audit-hub');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else if (rawTarget === 'our-work' || rawTarget === 'case-studies') {
        setTimeout(() => {
          const el = document.getElementById('our-work') || document.getElementById('anchor-our-work');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    };

    syncRoute();
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Dynamically update document title per discrete page view for SEO
  useEffect(() => {
    const titles: Record<string, string> = {
      'home': '2XceL Digital Media - Digital Architecture, AI Voice Agents & Marketing Systems',
      'case-studies': 'Our Work & Case Studies - 2XceL Digital Media',
      'scanner': 'Tech Stack & Lost Revenue Audit - 2XceL Digital Media',
      'store': 'Enterprise Digital Growth Tools - 2XceL Digital Media',
      'roi-calculator': 'Executive ROI & Revenue Simulator - 2XceL Digital Media',
      'service': `${SERVICES_DATA[selectedServiceId]?.shortTitle || 'Core Service'} - 2XceL Digital Media`,
      'legacy': 'Architecture Overview - 2XceL Digital Media',
    };
    document.title = titles[currentView] || titles.home;
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      const cleanPath = window.location.pathname.replace(/\/+$/, '') || '';
      canonicalLink.setAttribute('href', `https://2xcel.net${cleanPath}`);
    }
  }, [currentView, selectedServiceId]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-mode');
    } else {
      root.classList.remove('light-mode');
    }
    try {
      localStorage.setItem('2xcel_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Instant scroll to top whenever view or selected service changes
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    if (document.body) {
      document.body.scrollTop = 0;
    }
    // Refresh ScrollTrigger cleanly from top of the page
    const timer = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(timer);
  }, [currentView, selectedServiceId]);

  // Handle direct audit / checkout links from generated PDFs
  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const auditNum = searchParams.get('audit');
      const addService = searchParams.get('add');
      const payMode = searchParams.get('pay');
      const amount = searchParams.get('amt') || searchParams.get('total') || searchParams.get('price');

      if (auditNum || addService || payMode || amount) {
        let mappedService: ServiceId = 'ai-agents';
        if (addService === 'catalog-web-crm') mappedService = 'custom-web';
        else if (addService === 'catalog-social-engine') mappedService = 'social-distribution';
        else if (addService === 'catalog-hybrid-agent') mappedService = 'ai-agents';

        setBookingPreselectedService(mappedService);
        setBookingLeadInfo({
          fullName: auditNum ? `Audit Client #${auditNum}` : undefined,
          website: auditNum ? `Audit Ref: #${auditNum}` : undefined,
        });
        setIsBookingModalOpen(true);
      }
    } catch {
      // Safe fallback
    }
  }, []);

    const handleNavigate = (view: string, serviceId?: ServiceId) => {
    let targetPath = '/';

    if (view === 'service' && serviceId) {
      setSelectedServiceId(serviceId);
      setCurrentView('service');
      targetPath = `/services/${serviceId}`;
    } else if (view === 'home' || view === 'prototype') {
      setCurrentView('home');
      targetPath = '/';
    } else if (view === 'what-we-do' || view === 'services') {
      setCurrentView('home');
      targetPath = '/what-we-do';
      setTimeout(() => {
        const el = document.getElementById('module-01') || document.getElementById('anchor-module-01');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else if (view === 'pricing') {
      const targetService = serviceId || selectedServiceId || 'custom-web';
      setSelectedServiceId(targetService);
      setCurrentView('home');
      targetPath = '/pricing';
      const moduleMap: Record<string, string> = {
        'custom-web': 'module-01',
        'ai-agents': 'module-02',
        'social-distribution': 'module-03',
        'ad-video': 'module-04',
        'ad-management': 'module-05',
        'enterprise-strategy': 'module-06',
        'automations-workflows': 'module-07',
        'business-intelligence': 'module-08',
      };
      const targetModule = moduleMap[targetService] || 'module-01';
      setTimeout(() => {
        const el = document.getElementById(targetModule) || document.getElementById(`anchor-${targetModule}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else if (view === 'checkout' || view === 'pay') {
      setCurrentView('home');
      setIsBookingModalOpen(true);
      targetPath = '/checkout';
    } else if (view === 'store' || view === 'digital-store') {
      setCurrentView('store');
      targetPath = '/store';
      setTimeout(() => {
        const el = document.getElementById('digital-store') || document.getElementById('anchor-digital-store');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else if (view === 'case-studies' || view === 'our-work') {
      setCurrentView('case-studies');
      targetPath = '/our-work';
    } else if (view === 'scanner' || view === 'tech-stack' || view === 'audit') {
      setCurrentView('scanner');
      targetPath = '/audit';
    } else if (view === 'roi-calculator' || view === 'calculator') {
      setCurrentView('roi-calculator');
      targetPath = '/roi-calculator';
    } else if (view === 'legacy') {
      setCurrentView('legacy');
      targetPath = '/legacy';
    }

    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view, serviceId }, '', targetPath);
    }
    // Clean up hash if any
    if (window.location.hash) {
      window.history.replaceState({ view, serviceId }, '', targetPath);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (
    serviceId?: ServiceId,
    leadData?: { fullName?: string; email?: string; phone?: string; website?: string; notes?: string; },
    forceModal?: boolean
  ) => {

    setBookingPreselectedService(serviceId || selectedServiceId);
    setBookingLeadInfo(leadData);
    setIsBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingModalOpen(false);
  };

  const isSpaceAgeHome = currentView === 'home' || currentView === 'prototype';

    return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col selection:bg-[#FE5000] selection:text-[#000000] transition-colors duration-300 relative">
      <div className="relative z-10 flex flex-col min-h-screen w-full bg-transparent">
        {/* Main View Outlet: The Published Space-Age Interactive Architecture */}
        <main className="flex-grow relative z-10">
          <SpaceAgePrototypeView
            onOpenBooking={handleOpenBooking}
            onOpenCheckout={handleOpenCheckout}
            onOpenCrm={() => setIsCrmPortalOpen(true)}
            onNavigateToStore={() => {
              const el = document.getElementById('digital-store') || document.getElementById('anchor-digital-store');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onOpenVoice={() => setIsElliotOpen(true)}
          />
        </main>

        {/* Strategy Session Booking Modal */}
        <StrategyBookingModal 
          isOpen={isBookingModalOpen} 
          onClose={handleCloseBooking} 
          preselectedServiceId={bookingPreselectedService}
          initialLeadData={bookingLeadInfo}
        />

        {/* Dual-Rail Settlement Checkout Modal */}
        <CheckoutSettlementModal
          isOpen={isCheckoutModalOpen}
          onClose={() => setIsCheckoutModalOpen(false)}
          onSuccess={(orderId) => {
            console.log('Production settlement completed:', orderId);
            setIsCheckoutModalOpen(false);
          }}
          oneTimeTotal={checkoutData.oneTimeTotal}
          upfrontDeposit={checkoutData.upfrontDeposit}
          completionBalance={checkoutData.completionBalance}
          monthlyTotal={checkoutData.monthlyTotal}
          isAnnualContract={checkoutData.isAnnualContract}
          lineItems={checkoutData.selectedItems}
          settlementType={checkoutData.settlementType}
        />

        {/* Unified CRM Command Center Portal Modal */}
        <CrmPortalModal
          isOpen={isCrmPortalOpen}
          onClose={() => setIsCrmPortalOpen(false)}
          onOpenBooking={(leadData) => {
            setIsCrmPortalOpen(false);
            handleOpenBooking('custom-web', leadData);
          }}
          onLaunchCrmWorkspace={() => {
            window.location.href = 'https://crm.2xcel.net';
          }}
        />

        {/* Elliot 2XceL Senior Growth Concierge Live Voice & Text Widget */}
        <ElliotVoiceWidget
          isOpen={isElliotOpen}
          onOpenChange={setIsElliotOpen}
          theme={theme}
        />
      </div>
    </div>
  );
}

