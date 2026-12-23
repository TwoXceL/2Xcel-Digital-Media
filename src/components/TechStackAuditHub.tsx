import React, { useState, useMemo, useEffect } from 'react';
import {
  GlobalBoldDuotoneIcon,
  MagnifierBoldDuotoneIcon,
  RefreshBoldDuotoneIcon,
  DangerTriangleBoldDuotoneIcon,
  CheckCircleBoldDuotoneIcon,
  FileDownloadBoldDuotoneIcon,
  Pulse2BoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  ServerBoldDuotoneIcon,
  CpuBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  AltArrowRightBoldDuotoneIcon,
  AltArrowDownBoldDuotoneIcon,
  AltArrowUpBoldDuotoneIcon,
  LockKeyholeBoldDuotoneIcon,
  LinkBoldDuotoneIcon,
  DollarBoldDuotoneIcon,
  ShareBoldDuotoneIcon,
  StarsBoldDuotoneIcon,
  BotBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { WebAuditCommandPlayer } from './remotion/WebAuditCommandPlayer';
import { WebAuditPillarPlayer } from './remotion/WebAuditPillarPlayer';
import { executeWebsiteScan } from '../utils/scannerService';
import { generateAuditPdfReport } from '../utils/pdfGenerator';
import { ScanResult, ClientLeadInfo, calculateWebsiteGrade } from '../types/scanner';
import { ServiceId } from '../types';
import { EnterpriseRoiSimulator } from './EnterpriseRoiSimulator';

interface TechStackAuditHubProps {
  onOpenBooking: (
    serviceId?: ServiceId,
    leadData?: { fullName?: string; email?: string; phone?: string; website?: string; }
  ) => void;
  onNavigateToService?: (serviceId: ServiceId) => void;
  onNavigateToPricing?: () => void;
  variant?: 'default' | 'wide';
}

interface RemediationItem {
  id: string;
  title: string;
  severity: 'critical' | 'warning' | 'advisory' | 'passing';
  monthlyRevenueImpact: string;
  category: string;
  serviceId: ServiceId;
  serviceTitle: string;
  rootCause: string;
  engineeringFix: string;
}

interface GasPumpCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  triggerKey?: any;
}

const GasPumpCounter: React.FC<GasPumpCounterProps> = ({
  value,
  duration = 1500,
  prefix = '',
  suffix = '',
  className = '',
  triggerKey
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animId: number;
    setDisplayValue(0);

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      // Easing curve (easeOutCubic) for fast start and smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * value);
      setDisplayValue(current);

      if (progress < 1) {
        animId = requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [value, duration, triggerKey]);

  return (
    <span className={`tabular-nums font-mono-code ${className}`}>
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  );
};

const useGasPumpNumber = (value: number, duration: number = 1500, triggerKey?: any) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animId: number;
    setDisplayValue(0);

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * value);
      setDisplayValue(current);

      if (progress < 1) {
        animId = requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [value, duration, triggerKey]);

  return displayValue;
};

export const TechStackAuditHub: React.FC<TechStackAuditHubProps> = ({
  onOpenBooking,
  onNavigateToService,
  onNavigateToPricing,
  variant = 'default'
}) => {
  // Input & scan states
  const [urlInput, setUrlInput] = useState('');
  const [protocolVerified, setProtocolVerified] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [storyPhase, setStoryPhase] = useState<'auto' | 'scan' | 'leaks' | 'remediated'>('auto');

  // Active view: Website Performance Audit or Lead & Revenue Recovery Calculator
  const [activeHubView, setActiveHubView] = useState<'audit' | 'recovery'>('audit');

  // Accordion state
  const [expandedLeakId, setExpandedLeakId] = useState<string | null>('leak-1');

  // Lead capture modal / form states for PDF download
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Protocol indicator updates dynamically as user types
  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUrlInput(val);
    if (val.startsWith('http://')) {
      setProtocolVerified(false);
    } else {
      setProtocolVerified(true);
    }
  };

  // Run full diagnostic sequence
  const startDiagnostic = async (overrideUrl?: string) => {
    const target = overrideUrl || urlInput;
    if (!target.trim()) {
      setErrorMessage('Please enter a target domain (e.g. acme-enterprises.com).');
      return;
    }

    setErrorMessage(null);
    setIsScanning(true);
    setScanProgress(15);
    setScanResult(null);

    const progressTimer = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + 20;
      });
    }, 350);

    try {
      const result = await executeWebsiteScan(target, {
        firstName: firstName || 'Executive',
        lastName: lastName || 'Prospect',
        email: email || 'audit@client.com',
        phone: phone || '555-0199'
      });

      setTimeout(() => {
        clearInterval(progressTimer);
        setScanProgress(100);
        setScanResult(result);
        setIsScanning(false);
      }, 1500);
    } catch {
      setTimeout(() => {
        clearInterval(progressTimer);
        setIsScanning(false);
        setErrorMessage('Failed to connect to target domain. Please verify spelling and try again.');
      }, 1500);
    }
  };

  // PDF Generation handler
  const handleConfirmLeadAndDownloadPdf = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setFormError('Please enter your first and last name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setFormError('Please enter a valid business email.');
      return;
    }
    if (!phone.trim()) {
      setFormError('Please enter your direct phone number for report verification.');
      return;
    }

    setFormError(null);
    setIsGeneratingPdf(true);

    if (scanResult) {
      const lead: ClientLeadInfo = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim()
      };

      try {
        await generateAuditPdfReport({
          ...scanResult,
          leadInfo: lead
        });
        setIsGeneratingPdf(false);
        setShowLeadModal(false);
      } catch (err) {
        console.error('PDF generation error:', err);
        setIsGeneratingPdf(false);
        setFormError('Could not render PDF. Please retry or schedule directly with an engineer.');
      }
    }
  };

  // Dynamic Remediation Backlog generator derived directly from verified diagnostic telemetry
  const remediationItems = useMemo<RemediationItem[]>(() => {
    if (!scanResult) {
      return [
        {
          id: 'bench-1',
          title: 'Lost Ad Leads Due to Mobile & Browser Privacy Blockers',
          severity: 'critical',
          monthlyRevenueImpact: '+$6,800/mo',
          category: 'Customer Tracking & Ad Recovery',
          serviceId: 'ad-video',
          serviceTitle: 'Paid Advertising & Conversion Tracking',
          rootCause: 'Standard tracking pixels fail when visitors browse on iPhones or use ad blockers. Between 30% and 40% of customer purchases and lead forms never get reported back to Facebook or TikTok, making your ads seem less profitable than they really are.',
          engineeringFix: 'We configure direct server-to-server tracking so every single lead, call, and sale is recorded reliably without being blocked by browser extensions or phone privacy settings.'
        },
        {
          id: 'bench-2',
          title: 'Slow Mobile Loading Speed Costing Customer Calls',
          severity: 'critical',
          monthlyRevenueImpact: '+$4,200/mo',
          category: 'Website Speed & Mobile Experience',
          serviceId: 'custom-web',
          serviceTitle: 'Custom High-Speed Website Design',
          rootCause: 'Large image files and unoptimized scripts delay your page on cell phones. Over 28% of mobile visitors immediately tap "back" if a page takes more than 3 seconds to load.',
          engineeringFix: 'We compress all imagery into modern lightweight formats, clean up unnecessary code, and host your pages on lightning-fast global servers so your site opens in under 1 second on any smartphone.'
        },
        {
          id: 'bench-3',
          title: 'Missed After-Hours Inquiries Going to Voicemail',
          severity: 'warning',
          monthlyRevenueImpact: '+$3,500/mo',
          category: '24/7 AI Voice Agents',
          serviceId: 'ai-agents',
          serviceTitle: 'Autonomous 24/7 Voice Agents',
          rootCause: 'When a potential client calls or messages after business hours, their inquiry sits in an inbox or voicemail. Research shows 78% of customers buy from whichever business responds first.',
          engineeringFix: 'We deploy an intelligent 24/7 AI voice agent that answers immediately, answers frequent questions, quotes standard pricing, and books appointments directly onto your calendar.'
        },
        {
          id: 'bench-4',
          title: 'Invisible to AI Search Engines (ChatGPT, Claude & Perplexity)',
          severity: 'advisory',
          monthlyRevenueImpact: '+$1,900/mo',
          category: 'Google & AI Search Visibility',
          serviceId: 'enterprise-strategy',
          serviceTitle: 'Search Engine Strategy & AI Visibility',
          rootCause: 'Your website is missing structured business data. When potential customers ask AI tools or Google for top local service providers, your company gets overlooked because the AI cannot easily read your verified services and pricing.',
          engineeringFix: 'We inject standardized business information that clearly communicates your verified business hours, address, services, and reviews to Google, Apple Maps, and AI answer engines.'
        }
      ];
    }

    const items: RemediationItem[] = [];

    // 1. SSL / TLS Security
    if (!scanResult.isHttps) {
      items.push({
        id: 'leak-ssl',
        title: 'Unsecured Website Warning (Missing Security Padlock)',
        severity: 'critical',
        monthlyRevenueImpact: '+$9,500/mo',
        category: 'Security & Customer Trust',
        serviceId: 'custom-web',
        serviceTitle: 'Custom High-Speed Website Design',
        rootCause: 'Your website lacks a security certificate, triggering a bright "Not Secure" warning in visitors\' browsers. Customers will not submit contact details or make payments on an unsecured site.',
        engineeringFix: 'We install an SSL security certificate and set up automatic redirection so all visitors always connect safely through encrypted HTTPS.'
      });
    }

    // 2. Mobile Viewport & Core Web Vitals
    if (!scanResult.mobileResponsive) {
      items.push({
        id: 'leak-mobile',
        title: 'Website Not Formatted for Smartphones',
        severity: 'critical',
        monthlyRevenueImpact: '+$5,400/mo',
        category: 'Mobile Experience & Readability',
        serviceId: 'custom-web',
        serviceTitle: 'Custom High-Speed Website Design',
        rootCause: 'Your site does not adapt properly to phone screens, forcing mobile visitors to pinch and zoom to read your text. Most visitors leave immediately.',
        engineeringFix: 'We re-format your page layout into a modern responsive design so it looks sharp, reads clearly, and navigates effortlessly on all smartphones and tablets.'
      });
    } else if (scanResult.ttfbMs > 750) {
      items.push({
        id: 'leak-ttfb-high',
        title: `Severe Server Delay: Page Takes ${(scanResult.ttfbMs / 1000).toFixed(1)}s Just to Start Loading`,
        severity: 'critical',
        monthlyRevenueImpact: '+$4,200/mo',
        category: 'Website Speed & Performance',
        serviceId: 'custom-web',
        serviceTitle: 'Custom High-Speed Website Design',
        rootCause: `Your hosting server takes ${(scanResult.ttfbMs / 1000).toFixed(1)} seconds (${scanResult.ttfbMs}ms) just to send the first byte of your page. Visitors perceive your site as frozen or sluggish and abandon before it finishes loading.`,
        engineeringFix: 'We deploy global high-speed edge caching and streamline server requests so your page begins loading in under 0.3 seconds anywhere in the world.'
      });
    } else if (scanResult.ttfbMs > 450) {
      items.push({
        id: 'leak-ttfb-mod',
        title: `Moderate Server Delay (${scanResult.ttfbMs}ms Load Time)`,
        severity: 'warning',
        monthlyRevenueImpact: '+$1,800/mo',
        category: 'Website Speed & Performance',
        serviceId: 'custom-web',
        serviceTitle: 'Custom High-Speed Website Design',
        rootCause: `Your hosting response time is ${scanResult.ttfbMs}ms, which is slower than modern customer expectations (under 400ms).`,
        engineeringFix: 'We turn on page caching and distribute your static assets across global servers to deliver near-instant loading.'
      });
    } else {
      items.push({
        id: 'leak-speed-pass',
        title: `Lightning Fast Page Speed (${scanResult.ttfbMs}ms Response)`,
        severity: 'passing',
        monthlyRevenueImpact: '$0 Leak (Passing)',
        category: 'Website Speed & Performance',
        serviceId: 'custom-web',
        serviceTitle: 'Custom High-Speed Website Design',
        rootCause: `Your website loads very quickly on cell phones and desktop computers (${scanResult.ttfbMs}ms), passing top performance standards.`,
        engineeringFix: 'Keep your fast hosting and image compression settings active to maintain this speed advantage.'
      });
    }

    // 3. Attribution & CAPI Tracking
    const hasMeta = scanResult.telemetry?.hasMetaPixel;
    const hasTikTok = scanResult.telemetry?.hasTikTokPixel;
    if (hasMeta || hasTikTok) {
      items.push({
        id: 'leak-attribution-capi',
        title: 'Lost Ad Leads Due to Mobile & Browser Privacy Blockers',
        severity: 'critical',
        monthlyRevenueImpact: '+$6,800/mo',
        category: 'Customer Tracking & Ad Recovery',
        serviceId: 'ad-video',
        serviceTitle: 'Paid Advertising & Conversion Tracking',
        rootCause: 'Standard tracking pixels fail when visitors browse on iPhones or use ad blockers. Between 30% and 40% of customer purchases and lead forms never get reported back to Facebook or TikTok, making your ads seem less profitable than they really are.',
        engineeringFix: 'We configure direct server-to-server tracking so every single lead, call, and sale is recorded reliably without being blocked by browser extensions or phone privacy settings.'
      });
    } else {
      items.push({
        id: 'leak-attribution-missing',
        title: 'No Customer Lead or Ad Tracking Detected',
        severity: 'warning',
        monthlyRevenueImpact: '+$3,800/mo',
        category: 'Customer Tracking & Analytics',
        serviceId: 'ad-video',
        serviceTitle: 'Paid Advertising & Conversion Tracking',
        rootCause: 'Your website has no active tracking installed to measure where your inquiries and calls come from. You cannot tell which marketing campaigns are actually making you money.',
        engineeringFix: 'We set up Google Analytics and conversion tracking so you can see exactly which ads, search terms, and social posts generate paying customers.'
      });
    }

    // 4. Image Accessibility & Alt Attributes
    if (scanResult.seoCounts?.missingAltCount && scanResult.seoCounts.missingAltCount > 0) {
      items.push({
        id: 'leak-alt-tags',
        title: `${scanResult.seoCounts.missingAltCount} Pictures Missing Descriptions for Google Search`,
        severity: scanResult.seoCounts.missingAltCount > 15 ? 'critical' : 'warning',
        monthlyRevenueImpact: '+$1,500/mo',
        category: 'Google Search & Accessibility',
        serviceId: 'custom-web',
        serviceTitle: 'Custom High-Speed Website Design',
        rootCause: `${scanResult.seoCounts.missingAltCount} out of ${scanResult.seoCounts.totalImages} images on your site lack descriptive text labels. Search engines cannot "see" what these pictures show, hurting your rankings on Google Image search.`,
        engineeringFix: 'We add clear, descriptive labels to your photos so Google understands your work and ranks your site higher in search results.'
      });
    }

    // 5. Semantic Schema / AI Readiness (JSON-LD)
    const hasJsonLd = scanResult.telemetry?.hasJsonLd;
    if (!hasJsonLd) {
      items.push({
        id: 'leak-schema-missing',
        title: 'Invisible to AI Search Engines (ChatGPT, Claude & Perplexity)',
        severity: 'warning',
        monthlyRevenueImpact: '+$2,400/mo',
        category: 'Google & AI Search Visibility',
        serviceId: 'enterprise-strategy',
        serviceTitle: 'Search Engine Strategy & AI Visibility',
        rootCause: 'Your website is missing structured business data. When potential customers ask AI tools or Google for top local service providers, your company gets overlooked because the AI cannot easily read your verified services and pricing.',
        engineeringFix: 'We inject standardized business information that clearly communicates your verified business hours, address, services, and reviews to Google, Apple Maps, and AI answer engines.'
      });
    } else {
      items.push({
        id: 'leak-schema-pass',
        title: 'Verified Business Data Active for Google & AI Search',
        severity: 'passing',
        monthlyRevenueImpact: '$0 Leak (Passing)',
        category: 'Google & AI Search Visibility',
        serviceId: 'enterprise-strategy',
        serviceTitle: 'Search Engine Strategy & AI Visibility',
        rootCause: 'Your website contains structured business data that helps Google and AI assistants identify your brand and services.',
        engineeringFix: 'Continue updating your service list and FAQs so AI search tools have fresh information to recommend.'
      });
    }

    // 6. Conversational AI & Autonomous Voice (High leverage opportunity)
    items.push({
      id: 'leak-ai-agents',
      title: 'Missed After-Hours Inquiries Going to Voicemail',
      severity: 'warning',
      monthlyRevenueImpact: '+$3,500/mo',
      category: '24/7 AI Voice Agents',
      serviceId: 'ai-agents',
      serviceTitle: 'Autonomous 24/7 Voice Agents',
      rootCause: 'When a potential client calls or messages after business hours, their inquiry sits in an inbox or voicemail. Research shows 78% of customers buy from whichever business responds first.',
      engineeringFix: 'We deploy an intelligent 24/7 AI voice agent that answers immediately, answers frequent questions, quotes standard pricing, and books appointments directly onto your calendar.'
    });

    return items;
  }, [scanResult]);

  // Grade computation & Animated Gas Pump Counter
  const targetScore = scanResult ? scanResult.overallScore : storyPhase === 'leaks' ? 58 : 96;
  const animatedScore = useGasPumpNumber(targetScore, 1500, scanResult || storyPhase);
  const gradeDef = calculateWebsiteGrade(targetScore);

  // Synchronized Remotion Telemetry Mode & Computed Impact
  const remotionMode: 'story' | 'scanning' | 'result' = isScanning
    ? 'scanning'
    : scanResult
    ? 'result'
    : 'story';

  const isStoryLeakPhase = !scanResult && storyPhase === 'leaks';
  const monthlyRevenueOpportunity = scanResult
    ? Math.max(1450, scanResult.hourlyRepairsTotal > 0 ? scanResult.hourlyRepairsTotal * 4 : 6800)
    : 16400;

  // SVG circular gauge math dynamically linked to animatedScore
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * animatedScore) / 100;

  // Helper to animate revenue dollar impacts like a gas pump meter
  const renderRevenueImpact = (impact: string) => {
    const match = impact.match(/\+?\$?([0-9,]+)/);
    if (match) {
      const num = parseInt(match[1].replace(/,/g, ''), 10);
      if (!isNaN(num) && num > 0) {
        return (
          <GasPumpCounter
            value={num}
            prefix="+$"
            suffix="/mo"
            triggerKey={scanResult}
          />
        );
      }
    }
    return <span>{impact}</span>;
  };

  if (variant === 'wide') {
    return (
      <div className="w-full max-w-[1560px] mx-auto h-full max-h-full overflow-hidden flex flex-col justify-between gap-2.5 sm:gap-3 animate-fadeIn select-none">
        
        {/* VIEW SELECTOR: WEBSITE PERFORMANCE AUDIT vs LEAD & REVENUE RECOVERY CALCULATOR */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 shrink-0 gap-4 flex-wrap">
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-slate-900/90 border border-white/15 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setActiveHubView('audit')}
              className={`px-5 py-2 rounded-full font-bold text-[17px] transition-all cursor-pointer flex items-center gap-2 ${
                activeHubView === 'audit'
                  ? 'btn-glossy-navy text-white'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Pulse2BoldDuotoneIcon size={18} />
              <span>Website Performance Audit</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveHubView('recovery')}
              className={`px-5 py-2 rounded-full font-bold text-[17px] transition-all cursor-pointer flex items-center gap-2 ${
                activeHubView === 'recovery'
                  ? 'btn-glossy-navy text-white'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <DollarBoldDuotoneIcon size={18} />
              <span>Lost Revenue Audit</span>
            </button>
          </div>

          
        </div>

        {activeHubView === 'recovery' ? (
          <div 
            data-inner-scroll="true" 
            className="flex-1 w-full overflow-y-auto overscroll-contain pr-1 scrollbar-thin scrollbar-thumb-white/20 min-h-0"
          >
            <EnterpriseRoiSimulator
              onOpenBooking={onOpenBooking}
              onNavigateToService={onNavigateToService}
              onNavigateToPricing={onNavigateToPricing}
              variant="wide"
            />
          </div>
        ) : (
          <div
            id="audit-hub-scroll-container"
            data-inner-scroll="true"
            className="flex-1 w-full overflow-y-auto overscroll-contain pr-1 pb-24 lg:pb-0 scrollbar-thin scrollbar-thumb-white/20 min-h-0 flex flex-col gap-3"
          >
            {/* 1. TOP BAR: Centered 3-Word Headline, 2-Line Balanced Sub-Headline & Centered Website URL Scanner */}
            <div className="flex flex-col items-center text-center gap-2 border-b border-white/10 pb-2.5 shrink-0">
          <div className="flex flex-col items-center space-y-1.5 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold font-exo text-white tracking-normal leading-tight [text-wrap:balance]">
              Website Performance Audit
            </h2>
            <p className="text-[15px] sm:text-[17px] text-slate-200 font-normal leading-snug max-w-2xl mx-auto text-center [text-wrap:balance]">
              Inspect your website for mobile speed, ad tracking, search visibility, and security in seconds.
            </p>
          </div>

          {/* Centered Website URL Input Bar */}
          <div className="w-full max-w-2xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                startDiagnostic();
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 bg-[#071D49]/75 border-2 border-[#FE5000]/80 rounded-2xl shadow-[0_0_30px_rgba(254,80,0,0.22)] backdrop-blur-md focus-within:border-[#A855F7] focus-within:shadow-[0_0_35px_rgba(168,85,247,0.28)] transition-all"
            >
              <div className="flex items-center flex-1 gap-2 bg-black/65 border border-white/15 rounded-xl px-3.5 py-2">
                <div className="flex items-center gap-1.5 pr-2.5 border-r border-white/15 text-[17px] font-mono-code shrink-0">
                  <LockKeyholeBoldDuotoneIcon size={18} className="text-[#FE5000]" />
                  <span className="text-[#FE5000] font-bold">https://</span>
                </div>

                <input
                  type="text"
                  value={urlInput}
                  onChange={handleUrlChange}
                  placeholder="Enter your website URL here (e.g. yourcompany.com)"
                  aria-label="Enter your website URL to audit"
                  className="w-full bg-transparent text-white text-lg font-medium outline-none font-sans placeholder:text-slate-300"
                  disabled={isScanning}
                />
              </div>

              <button
                type="submit"
                disabled={isScanning}
                className="btn-glossy-navy px-6 py-2.5 rounded-full text-white font-extrabold text-[17px] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {isScanning ? (
                  <>
                    <RefreshBoldDuotoneIcon size={18} className="animate-spin" />
                    <span>Auditing Site...</span>
                  </>
                ) : (
                  <>
                    <Pulse2BoldDuotoneIcon size={18} />
                    <span>Analyze Website</span>
                  </>
                )}
              </button>
            </form>

            {isScanning && (
              <div className="mt-1.5 space-y-1 text-left">
                <div className="flex items-center justify-between text-[17px] font-mono-code text-zinc-300">
                  <span>Testing loading speed, mobile layout, Google SEO &amp; security...</span>
                  <span className="text-[#FE5000] font-bold">{scanProgress}%</span>
                </div>
                <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden border border-white/10">
                  <div className="bg-[#FE5000] h-full transition-all duration-300 rounded-full" style={{ width: `${scanProgress}%` }} />
                </div>
              </div>
            )}

            {errorMessage && (
              <p className="mt-1.5 text-[17px] text-red-400 font-mono-code flex items-center justify-center gap-1.5">
                <DangerTriangleBoldDuotoneIcon size={16} />
                <span>{errorMessage}</span>
              </p>
            )}
          </div>
        </div>

        {/* 2. MAIN DASHBOARD: 12-COLUMN FULL-CARD REMOTION BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-3.5 items-stretch flex-1 min-h-0">
          
          {/* Left Column (4 cols): Full-Card Remotion Orbital Command Center */}
          <div className="lg:col-span-4 p-3 rounded-2xl bg-[#071D49]/35 border border-white/20 flex flex-col justify-between gap-2.5 relative overflow-hidden shadow-2xl min-h-0 h-full">
            
            {/* Full-Card Remotion 3-Act Visual Storyteller & Live Reactor */}
            <WebAuditCommandPlayer
              className="w-full flex-1 min-h-0 rounded-xl border border-white/15 bg-[#020617] shadow-inner"
              mode={remotionMode}
              storyPhaseOverride="auto"
              domain={scanResult?.domain || urlInput || 'yourcompany.com'}
              overallScore={scanResult?.overallScore ?? 96}
              grade={scanResult?.grade ?? 'A'}
              themeColor={scanResult ? gradeDef.themeColor : '#22C55E'}
              ttfbMs={scanResult?.ttfbMs ?? 210}
              speedScore={scanResult?.telemetry?.speedScore ?? 98}
              attributionScore={scanResult?.telemetry?.attributionScore ?? 97}
              aiScore={scanResult?.telemetry?.aiScore ?? 95}
              securityScore={scanResult?.telemetry?.securityScore ?? 99}
              revenueImpactMonthly={monthlyRevenueOpportunity}
              trackingNumber={scanResult?.trackingNumber || 'XL-LIVE'}
              scanProgress={scanProgress}
              mobileResponsive={scanResult?.mobileResponsive ?? true}
              hasGoogleAnalytics={scanResult ? scanResult.telemetry?.hasGoogleAnalytics : true}
              hasMetaPixel={scanResult ? scanResult.telemetry?.hasMetaPixel : true}
              hasJsonLd={scanResult ? scanResult.telemetry?.hasJsonLd : true}
              hasDescription={scanResult ? scanResult.seoCounts.descriptionLength > 0 : true}
              isHttps={scanResult ? scanResult.isHttps : true}
            />

            <button
              onClick={() => {
                if (!scanResult) {
                  setErrorMessage('Enter your website URL in the orange scanner bar above to generate your custom PDF report.');
                  return;
                }
                setShowLeadModal(true);
              }}
              className="btn-glossy-navy w-full py-2 px-4 rounded-full font-bold text-[16px] text-white transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <FileDownloadBoldDuotoneIcon size={18} />
              <span>{scanResult ? `Download ${scanResult.domain} PDF` : 'Download Executive Report PDF'}</span>
            </button>
          </div>

          {/* Right Column (8 cols): 4 Full-Card Remotion Bento Tiles in a 2x2 Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 grid-rows-2 gap-3 sm:gap-3.5 min-h-0 h-full">
            
            {/* Bento Tile 1: Speed & Mobile Experience */}
            <div className="p-3 rounded-2xl bg-black/60 border border-white/20 flex flex-col justify-between gap-2 shadow-xl min-h-0 h-full">
              <div className="flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <SolarMotionIcon icon={CpuBoldDuotoneIcon} size={22} color="#FE6030" motionType="pulse" />
                  <h4 className="font-exo text-white text-lg sm:text-xl font-bold leading-none">Speed &amp; Mobile</h4>
                </div>
                <span className={`text-[17px] font-mono-code px-2.5 py-0.5 rounded font-bold ${
                  scanResult
                    ? scanResult.ttfbMs < 500
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-amber-500/20 text-amber-400'
                    : 'bg-emerald-500/15 text-emerald-400'
                }`}>
                  {scanResult ? `${scanResult.ttfbMs}ms Load` : 'Live Speed Telemetry'}
                </span>
              </div>

              <WebAuditPillarPlayer
                pillar="speed"
                mode={remotionMode}
                storyPhaseOverride="auto"
                domain={scanResult?.domain || urlInput || 'yourcompany.com'}
                ttfbMs={scanResult?.ttfbMs ?? 210}
                mobileResponsive={scanResult?.mobileResponsive ?? true}
                h1Count={scanResult?.seoCounts?.h1Count ?? 1}
                totalImages={scanResult?.seoCounts?.totalImages ?? 18}
                missingAltCount={scanResult?.seoCounts?.missingAltCount ?? 0}
                className="w-full flex-1 min-h-0"
              />
            </div>

            {/* Bento Tile 2: Customer Tracking & Ads */}
            <div className="p-3 rounded-2xl bg-black/60 border border-white/20 flex flex-col justify-between gap-2 shadow-xl min-h-0 h-full">
              <div className="flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <SolarMotionIcon icon={Pulse2BoldDuotoneIcon} size={22} color="#00B0FF" motionType="pulse" />
                  <h4 className="font-exo text-white text-lg sm:text-xl font-bold leading-none">Tracking &amp; Ads</h4>
                </div>
                <span className={`text-[17px] font-mono-code px-2.5 py-0.5 rounded font-bold ${
                  scanResult
                    ? scanResult.telemetry?.hasGoogleAnalytics
                      ? 'bg-cyan-500/15 text-cyan-400'
                      : 'bg-red-500/20 text-red-400'
                    : 'bg-cyan-500/15 text-cyan-400'
                }`}>
                  {scanResult
                    ? scanResult.telemetry?.hasGoogleAnalytics
                      ? 'Tracking Live'
                      : 'Pixels Missing'
                    : 'Ad Pixel & CRM Router'}
                </span>
              </div>

              <WebAuditPillarPlayer
                pillar="tracking"
                mode={remotionMode}
                storyPhaseOverride="auto"
                domain={scanResult?.domain || urlInput || 'yourcompany.com'}
                hasGoogleAnalytics={scanResult ? scanResult.telemetry?.hasGoogleAnalytics : true}
                hasMetaPixel={scanResult ? scanResult.telemetry?.hasMetaPixel : true}
                hasTikTokPixel={scanResult ? scanResult.telemetry?.hasTikTokPixel : true}
                isHttps={scanResult ? scanResult.isHttps : true}
                className="w-full flex-1 min-h-0"
              />
            </div>

            {/* Bento Tile 3: Google Search Visibility & SEO */}
            <div className="p-3 rounded-2xl bg-black/60 border border-white/20 flex flex-col justify-between gap-2 shadow-xl min-h-0 h-full">
              <div className="flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <SolarMotionIcon icon={MagnifierBoldDuotoneIcon} size={22} color="#A855F7" motionType="pulse" />
                  <h4 className="font-exo text-white text-lg sm:text-xl font-bold leading-none">Search &amp; AI SEO</h4>
                </div>
                <span data-pillar="seo-badge" className={`text-[17px] font-mono-code px-2.5 py-0.5 rounded font-bold border transition-colors ${
                  scanResult
                    ? scanResult.seoCounts.titleLength > 0 && scanResult.seoCounts.descriptionLength > 0
                      ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30'
                      : 'bg-amber-500/20 text-amber-700 dark:text-amber-400 border-amber-500/30'
                    : 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30'
                }`}>
                  {scanResult ? 'Search Audited' : 'Google & AI Indexing'}
                </span>
              </div>

              <WebAuditPillarPlayer
                pillar="seo"
                mode={remotionMode}
                storyPhaseOverride="auto"
                domain={scanResult?.domain || urlInput || '2xcel.net'}
                hasJsonLd={scanResult ? scanResult.telemetry?.hasJsonLd : true}
                titleText={scanResult?.seoCounts?.title || '2XceL Digital Media · Growth Architecture'}
                hasDescription={scanResult ? scanResult.seoCounts.descriptionLength > 0 : true}
                className="w-full flex-1 min-h-0"
              />
            </div>

            {/* Bento Tile 4: Security & Safety */}
            <div className="p-3 rounded-2xl bg-black/60 border border-white/20 flex flex-col justify-between gap-2 shadow-xl min-h-0 h-full">
              <div className="flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={22} color="#10B981" motionType="pulse" />
                  <h4 className="font-exo text-white text-lg sm:text-xl font-bold leading-none">Security &amp; SSL</h4>
                </div>
                <span className={`text-[17px] font-mono-code px-2.5 py-0.5 rounded font-bold ${
                  scanResult
                    ? scanResult.isHttps
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-red-500/20 text-red-400'
                    : 'bg-emerald-500/15 text-emerald-400'
                }`}>
                  {scanResult ? (scanResult.isHttps ? '256-Bit SSL' : 'Warning') : '256-Bit Edge Shield'}
                </span>
              </div>

              <WebAuditPillarPlayer
                pillar="security"
                mode={remotionMode}
                storyPhaseOverride="auto"
                domain={scanResult?.domain || urlInput || 'yourcompany.com'}
                isHttps={scanResult ? scanResult.isHttps : true}
                hasHsts={scanResult ? scanResult.telemetry?.hasHsts : true}
                className="w-full flex-1 min-h-0"
              />
            </div>

          </div>

        </div>
          </div>
        )}

        {/* Lead Capture Modal for PDF Download */}
        {showLeadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="w-full max-w-lg p-6 sm:p-8 rounded-2xl bg-[#020617] border border-white/20 shadow-2xl space-y-6 text-white relative">
              <div className="space-y-2 border-b border-white/10 pb-4">
                <h3 className="text-2xl font-black font-exo text-white">Download Full Technical Audit Report</h3>
                <p className="text-[17px] text-zinc-300">
                  Where should we send your executive PDF report for <strong className="text-white">{scanResult?.domain}</strong>?
                </p>
              </div>

              <form onSubmit={handleConfirmLeadAndDownloadPdf} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[17px] text-zinc-300 mb-1.5 font-medium">First Name</label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Jane"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white text-[17px] focus:border-[#FE5000] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[17px] text-zinc-300 mb-1.5 font-medium">Last Name</label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Doe"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white text-[17px] focus:border-[#FE5000] outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[17px] text-zinc-300 mb-1.5 font-medium">Work Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@yourcompany.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white text-[17px] focus:border-[#FE5000] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[17px] text-zinc-300 mb-1.5 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 000-0000"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white text-[17px] focus:border-[#FE5000] outline-none"
                  />
                </div>

                {formError && (
                  <p className="text-[17px] text-red-400 font-mono-code">{formError}</p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowLeadModal(false)}
                    className="px-5 py-2.5 rounded-xl text-[17px] font-mono-code text-zinc-300 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isGeneratingPdf}
                    className="btn-glossy-navy px-6 py-3 rounded-full text-white font-extrabold text-[17px] uppercase font-mono-code transition-all flex items-center gap-2 disabled:opacity-60 cursor-pointer"
                  >
                    {isGeneratingPdf ? (
                      <>
                        <RefreshBoldDuotoneIcon size={16} className="animate-spin" />
                        <span>Generating PDF...</span>
                      </>
                    ) : (
                      <span>Download PDF Now</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 animate-fadeIn">
      {/* 1. Header Stage */}
      <section className="text-center space-y-6 max-w-4xl mx-auto">
        <h1 className="site-headline-h1 font-exo text-white tracking-tight [text-wrap:balance]">
          Instant Website Health & Performance Check
        </h1>
        <p className="site-subheadline text-[#DFDFE3] max-w-3xl mx-auto text-[18px] leading-relaxed text-center [text-wrap:balance]">
          Audit your website in under 10 seconds. Check real loading speeds on smartphones, Google search visibility, customer lead tracking, and safety protocols in plain English.
        </p>

        {/* Full-width scanner input bar */}
        <div className="pt-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              startDiagnostic();
            }}
            className="flex flex-col sm:flex-row items-center gap-3 p-2 bg-[#071D49]/30 border border-white/15 rounded-2xl shadow-2xl backdrop-blur-md focus-within:border-[#FE5000] transition-all"
          >
            {/* Protocol verification indicator */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs font-mono-code text-zinc-300 shrink-0">
              {protocolVerified ? (
                <>
                  <LockKeyholeBoldDuotoneIcon size={14} className="text-[#FE5000]" />
                  <span className="text-[#FE5000] font-semibold">https://</span>
                </>
              ) : (
                <>
                  <DangerTriangleBoldDuotoneIcon size={14} className="text-amber-400" />
                  <span className="text-amber-400 font-semibold">http://</span>
                </>
              )}
            </div>

            {/* Target domain input */}
            <input
              type="text"
              value={urlInput}
              onChange={handleUrlChange}
              placeholder="Enter your website address (e.g. yourcompany.com)"
              className="w-full bg-transparent text-white px-3 py-2 text-base outline-none font-sans placeholder:text-zinc-500"
              disabled={isScanning}
            />

            {/* Run Diagnostic Button */}
            <button
              type="submit"
              disabled={isScanning}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FE5000] text-black font-bold text-sm hover:bg-[#FE5000]/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#FE5000]/25 disabled:opacity-60 whitespace-nowrap"
            >
              {isScanning ? (
                <>
                  <RefreshBoldDuotoneIcon size={16} className="animate-spin" />
                  <span>Auditing Your Website...</span>
                </>
              ) : (
                <>
                  <Pulse2BoldDuotoneIcon size={16} />
                  <span>Analyze Website</span>
                </>
              )}
            </button>
          </form>

          {/* Scan Progress Indicator */}
          {isScanning && (
            <div className="mt-4 max-w-xl mx-auto space-y-2">
              <div className="flex items-center justify-between text-xs font-mono-code text-zinc-400">
                <span className="flex items-center gap-2">
                  <RefreshBoldDuotoneIcon size={14} className="animate-spin text-[#FE5000]" />
                  <span>Testing loading speed, mobile layout, Google SEO & security...</span>
                </span>
                <span className="text-[#FE5000] font-bold">{scanProgress}%</span>
              </div>
              <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden border border-white/10">
                <div
                  className="bg-[#FE5000] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
            </div>
          )}

          {errorMessage && (
            <p className="mt-3 text-sm text-red-400 font-mono-code flex items-center justify-center gap-1.5">
              <DangerTriangleBoldDuotoneIcon size={16} />
              <span>{errorMessage}</span>
            </p>
          )}
        </div>
      </section>

      {/* 3. Interactive Analysis Matrix: Real-time 4-Pillar Circular Telemetry Gauges */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <h2 className="site-headline-h2 font-exo text-white">
              Website Health & Performance Breakdown
            </h2>
            <p className="site-body-secondary text-[#DFDFE3] mt-1 text-[17px]">
              A transparent look at how your website performs for everyday customers, search engines, and modern smartphones.
            </p>
          </div>
          {scanResult && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-code text-[16px] px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20 font-bold tracking-wide">
                TARGET: {scanResult.domain.toUpperCase()}
              </span>
              <span className="font-mono-code text-[16px] px-4 py-2 rounded-xl bg-[#FE5000]/20 text-[#FE5000] border border-[#FE5000]/40 font-extrabold tracking-wide">
                REF: {scanResult.trackingNumber}
              </span>
            </div>
          )}
        </div>

        {/* Composite Score Card + 4 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Composite Grade Pillar with Remotion Command Center */}
          <div className="lg:col-span-4 p-6 sm:p-7 rounded-2xl bg-[#071D49]/40 border border-white/20 flex flex-col items-center justify-between text-center space-y-5 relative overflow-hidden shadow-2xl">
            <div className="w-full h-64 sm:h-72 rounded-xl overflow-hidden border border-white/15 bg-[#020617] shadow-inner relative">
              <WebAuditCommandPlayer
                className="w-full h-full"
                mode={remotionMode}
                storyPhaseOverride={storyPhase}
                domain={scanResult?.domain || urlInput || 'yourcompany.com'}
                overallScore={scanResult?.overallScore ?? (isStoryLeakPhase ? 58 : 96)}
                grade={scanResult?.grade ?? (isStoryLeakPhase ? 'D' : 'A')}
                themeColor={scanResult ? gradeDef.themeColor : isStoryLeakPhase ? '#FE5000' : '#22C55E'}
                ttfbMs={scanResult?.ttfbMs ?? (isStoryLeakPhase ? 1180 : 210)}
                speedScore={scanResult?.telemetry?.speedScore ?? (isStoryLeakPhase ? 52 : 98)}
                attributionScore={scanResult?.telemetry?.attributionScore ?? (isStoryLeakPhase ? 48 : 97)}
                aiScore={scanResult?.telemetry?.aiScore ?? (isStoryLeakPhase ? 55 : 95)}
                securityScore={scanResult?.telemetry?.securityScore ?? (isStoryLeakPhase ? 78 : 99)}
                revenueImpactMonthly={monthlyRevenueOpportunity}
                trackingNumber={scanResult?.trackingNumber || 'XL-LIVE'}
                scanProgress={scanProgress}
              />
            </div>

            <div className="space-y-2.5">
              <h3 className="site-card-title font-exo text-white text-2xl sm:text-3xl font-extrabold leading-tight">
                {scanResult ? gradeDef.label : 'Live 4-Pillar Telemetry Scanner'}
              </h3>
              <p className="site-body-secondary text-[#DFDFE3] text-[17px] leading-relaxed max-w-sm mx-auto font-normal">
                {scanResult 
                  ? gradeDef.explanation 
                  : 'Enter your website address above to see your customized score, plain-English breakdown, and recommendations.'}
              </p>
            </div>

            <button
              id="audit-download-btn"
              onClick={() => {
                if (!scanResult) {
                  setErrorMessage('Please enter a target domain and execute a diagnostic first.');
                  return;
                }
                setShowLeadModal(true);
              }}
              className={`w-full py-4 px-6 rounded-xl font-black text-[17px] transition-all flex items-center justify-center gap-2.5 cursor-pointer ${
                scanResult 
                  ? 'bg-[#FE5000] text-black shadow-[0_0_30px_rgba(254,80,0,0.8)] animate-pulse hover:animate-none hover:bg-[#FE5000]/90 active:scale-[0.98]' 
                  : 'bg-white/10 hover:bg-white/20 border border-white/20 text-white'
              }`}
            >
              <FileDownloadBoldDuotoneIcon size={20} className="text-current shrink-0" />
              <span>Download</span>
            </button>
          </div>

          {/* 4 Pillars Breakdown (Right Grid) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Pillar 1: Website Speed & Mobile Experience */}
            <div className="p-6 sm:p-7 rounded-2xl bg-black/60 border border-white/20 space-y-4 hover:border-[#FE5000]/60 transition-all shadow-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={CpuBoldDuotoneIcon} size={24} color="#FE6030" motionType="pulse" />
                  <h4 className="site-card-title font-exo text-white text-xl sm:text-2xl font-bold">
                    Speed &amp; Mobile Experience
                  </h4>
                </div>
                <span className={`text-sm font-mono-code px-3 py-1 rounded-md font-bold whitespace-nowrap shrink-0 ${
                  scanResult ? (scanResult.ttfbMs < 500 ? 'bg-[#FE5000]/15 text-[#FE5000]' : 'bg-amber-500/20 text-amber-400') : 'bg-emerald-500/15 text-emerald-400'
                }`}>
                  {scanResult ? (
                    <GasPumpCounter value={scanResult.ttfbMs} suffix="ms Load Time" triggerKey={scanResult} />
                  ) : '210ms Edge'}
                </span>
              </div>
              <WebAuditPillarPlayer
                pillar="speed"
                mode={remotionMode}
                storyPhaseOverride={storyPhase}
                domain={scanResult?.domain || urlInput || 'yourcompany.com'}
                ttfbMs={scanResult?.ttfbMs ?? (isStoryLeakPhase ? 1180 : 210)}
                mobileResponsive={scanResult?.mobileResponsive ?? !isStoryLeakPhase}
                h1Count={scanResult?.seoCounts?.h1Count ?? 1}
                totalImages={scanResult?.seoCounts?.totalImages ?? 18}
                missingAltCount={scanResult?.seoCounts?.missingAltCount ?? 0}
                className="w-full h-[112px]"
              />
              <div className="space-y-3 text-[17px]">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Initial Page Load Time</span>
                  <span className={`font-bold ${scanResult && scanResult.ttfbMs < 500 ? 'text-[#FE5000]' : 'text-amber-400'}`}>
                    {scanResult ? (
                      <>
                        <GasPumpCounter value={scanResult.ttfbMs} suffix="ms" triggerKey={scanResult} />
                        {' '}({scanResult.ttfbMs < 400 ? 'Fast' : 'Slow'})
                      </>
                    ) : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Mobile Phone Friendly</span>
                  <span className={`font-bold ${scanResult?.mobileResponsive ? 'text-[#FE5000]' : 'text-red-400'}`}>
                    {scanResult ? (scanResult.mobileResponsive ? 'Yes (Adapts to All Phones)' : 'No (Needs Mobile Fix)') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Main Page Headline (H1)</span>
                  <span className={`font-bold ${scanResult && scanResult.seoCounts.h1Count > 0 ? 'text-[#FE5000]' : 'text-amber-400'}`}>
                    {scanResult ? (
                      <>
                        <GasPumpCounter value={scanResult.seoCounts.h1Count} suffix=" Found" triggerKey={scanResult} />
                        {' '}({scanResult.seoCounts.h1Count > 0 ? 'Clear & Present' : 'Missing'})
                      </>
                    ) : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-[#DFDFE3] font-normal">Photo Descriptions for Google</span>
                  <span className={`font-bold ${scanResult && scanResult.seoCounts.missingAltCount === 0 ? 'text-[#FE5000]' : 'text-amber-400'}`}>
                    {scanResult ? (
                      <>
                        <GasPumpCounter 
                          value={scanResult.seoCounts.totalImages - scanResult.seoCounts.missingAltCount} 
                          triggerKey={scanResult} 
                        />
                        {' of '}
                        <GasPumpCounter 
                          value={scanResult.seoCounts.totalImages} 
                          suffix=" Labeled" 
                          triggerKey={scanResult} 
                        />
                      </>
                    ) : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Pillar 2: Customer Tracking & Ad Analytics */}
            <div className="p-6 sm:p-7 rounded-2xl bg-black/60 border border-white/20 space-y-4 hover:border-[#FE5000]/60 transition-all shadow-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={ShareBoldDuotoneIcon} size={24} color="#FE6030" motionType="float" />
                  <h4 className="site-card-title font-exo text-white text-xl sm:text-2xl font-bold">
                    Customer Tracking &amp; Ads
                  </h4>
                </div>
                <span className={`text-sm font-mono-code px-3 py-1 rounded-md font-bold whitespace-nowrap shrink-0 ${
                  scanResult?.telemetry?.hasGoogleAnalytics || scanResult?.telemetry?.hasMetaPixel ? 'bg-[#FE5000]/15 text-[#FE5000]' : 'bg-cyan-500/15 text-cyan-400'
                }`}>
                  {scanResult ? (scanResult.telemetry?.hasGoogleAnalytics || scanResult.telemetry?.hasMetaPixel ? 'Tracking Active' : 'Missing Tracking') : 'CAPI Router'}
                </span>
              </div>
              <WebAuditPillarPlayer
                pillar="tracking"
                mode={remotionMode}
                storyPhaseOverride={storyPhase}
                domain={scanResult?.domain || urlInput || 'yourcompany.com'}
                hasGoogleAnalytics={scanResult ? scanResult.telemetry?.hasGoogleAnalytics : !isStoryLeakPhase}
                hasMetaPixel={scanResult ? scanResult.telemetry?.hasMetaPixel : !isStoryLeakPhase}
                hasTikTokPixel={scanResult ? scanResult.telemetry?.hasTikTokPixel : !isStoryLeakPhase}
                isHttps={scanResult ? scanResult.isHttps : true}
                className="w-full h-[112px]"
              />
              <div className="space-y-3 text-[17px]">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Google Analytics (GA4)</span>
                  <span className={`font-bold ${scanResult?.telemetry?.hasGoogleAnalytics ? 'text-[#FE5000]' : 'text-zinc-400'}`}>
                    {scanResult ? (scanResult.telemetry?.hasGoogleAnalytics ? 'Connected & Tracking' : 'Not Detected') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Facebook &amp; Instagram Pixel</span>
                  <span className={`font-bold ${scanResult?.telemetry?.hasMetaPixel ? 'text-[#FE5000]' : 'text-zinc-400'}`}>
                    {scanResult ? (scanResult.telemetry?.hasMetaPixel ? 'Connected' : 'Not Detected') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">TikTok Ad Tracking</span>
                  <span className={`font-bold ${scanResult?.telemetry?.hasTikTokPixel ? 'text-[#FE5000]' : 'text-zinc-400'}`}>
                    {scanResult ? (scanResult.telemetry?.hasTikTokPixel ? 'Connected' : 'Not Detected') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-[#DFDFE3] font-normal">Ad Budget Lead Protection</span>
                  <span className={`font-bold ${scanResult?.telemetry?.hasGoogleAnalytics ? 'text-[#FE5000]' : 'text-amber-400'}`}>
                    {scanResult ? (scanResult.telemetry?.hasGoogleAnalytics ? 'Protected (Leads Counted)' : 'At Risk (Lost to Ad Blockers)') : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Pillar 3: Google & AI Search Visibility */}
            <div className="p-6 sm:p-7 rounded-2xl bg-black/60 border border-white/20 space-y-4 hover:border-[#FE5000]/60 transition-all shadow-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={BotBoldDuotoneIcon} size={24} color="#FE6030" motionType="float" />
                  <h4 className="site-card-title font-exo text-white text-xl sm:text-2xl font-bold">
                    Google &amp; AI Search
                  </h4>
                </div>
                <span className={`text-sm font-mono-code px-3 py-1 rounded-md font-bold whitespace-nowrap shrink-0 ${
                  scanResult?.telemetry?.hasJsonLd ? 'bg-[#FE5000]/15 text-[#FE5000]' : 'bg-[#071D49] text-white'
                }`}>
                  {scanResult ? (scanResult.telemetry?.hasJsonLd ? 'Verified Profile' : 'Basic Profile') : 'AI Schema'}
                </span>
              </div>
              <WebAuditPillarPlayer
                pillar="seo"
                mode={remotionMode}
                storyPhaseOverride={storyPhase}
                domain={scanResult?.domain || urlInput || '2xcel.net'}
                hasJsonLd={scanResult ? scanResult.telemetry?.hasJsonLd : !isStoryLeakPhase}
                titleText={scanResult?.seoCounts?.title || '2XceL Digital Media · Growth Architecture'}
                hasDescription={scanResult ? scanResult.seoCounts.descriptionLength > 0 : !isStoryLeakPhase}
                className="w-full h-[112px]"
              />
              <div className="space-y-3 text-[17px]">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Business Profile Data (Schema)</span>
                  <span className={`font-bold ${scanResult?.telemetry?.hasJsonLd ? 'text-[#FE5000]' : 'text-amber-400'}`}>
                    {scanResult ? (scanResult.telemetry?.hasJsonLd ? 'Verified (Readable by AI)' : 'Missing Business Data') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Social Sharing Link Preview</span>
                  <span className={`font-bold ${scanResult?.seoCounts.hasOgTags ? 'text-[#FE5000]' : 'text-amber-400'}`}>
                    {scanResult ? (scanResult.seoCounts.hasOgTags ? 'Rich Preview with Photo' : 'Basic Link Only') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Twitter / X Card Preview</span>
                  <span className={`font-bold ${scanResult?.telemetry?.hasTwitterCard ? 'text-[#FE5000]' : 'text-zinc-400'}`}>
                    {scanResult ? (scanResult.telemetry?.hasTwitterCard ? 'Configured' : 'Not Set') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-[#DFDFE3] font-normal">AI Search Assistants (ChatGPT)</span>
                  <span className="text-[#FE5000] font-bold">Allowed to Recommend Business</span>
                </div>
              </div>
            </div>

            {/* Pillar 4: Website Security & Safety */}
            <div className="p-6 sm:p-7 rounded-2xl bg-black/60 border border-white/20 space-y-4 hover:border-[#FE5000]/60 transition-all shadow-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={24} color="#FE6030" motionType="pulse" />
                  <h4 className="site-card-title font-exo text-white text-xl sm:text-2xl font-bold">
                    Security &amp; Customer Safety
                  </h4>
                </div>
                <span className={`text-sm font-mono-code px-3 py-1 rounded-md font-bold whitespace-nowrap shrink-0 ${
                  scanResult?.isHttps ? 'bg-[#FE5000]/15 text-[#FE5000]' : 'bg-emerald-500/15 text-emerald-400'
                }`}>
                  {scanResult ? (scanResult.isHttps ? 'Grade A (Secure)' : 'Grade F (Insecure)') : '256-Bit TLS'}
                </span>
              </div>
              <WebAuditPillarPlayer
                pillar="security"
                mode={remotionMode}
                storyPhaseOverride={storyPhase}
                domain={scanResult?.domain || urlInput || 'yourcompany.com'}
                isHttps={scanResult ? scanResult.isHttps : !isStoryLeakPhase}
                hasHsts={scanResult ? scanResult.telemetry?.hasHsts : !isStoryLeakPhase}
                className="w-full h-[112px]"
              />
              <div className="space-y-3 text-[17px]">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Security Lock (SSL Certificate)</span>
                  <span className={`font-bold ${scanResult?.isHttps ? 'text-[#FE5000]' : 'text-red-400'}`}>
                    {scanResult ? (scanResult.isHttps ? 'Secure & Encrypted (HTTPS)' : 'Insecure (Shows Warnings)') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Automatic Secure Redirect</span>
                  <span className={`font-bold ${scanResult?.telemetry?.hasHsts ? 'text-[#FE5000]' : 'text-zinc-400'}`}>
                    {scanResult ? (scanResult.telemetry?.hasHsts ? 'Enforced (Always Safe)' : 'Standard') : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-[#DFDFE3] font-normal">Hosting &amp; Delivery Network</span>
                  <span className="text-white font-bold">
                    {scanResult?.telemetry?.serverHeader || 'Fast Global Edge Network'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-[#DFDFE3] font-normal">Website Script Protection</span>
                  <span className={`font-bold ${scanResult?.telemetry?.hasCsp ? 'text-[#FE5000]' : 'text-zinc-400'}`}>
                    {scanResult ? (scanResult.telemetry?.hasCsp ? 'Protected' : 'Standard') : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Actionable Remediation Backlog: Interactive Accordion */}
      <section className="space-y-6">
        <div className="border-b border-white/10 pb-4">
          <h2 className="site-headline-h2 font-exo text-white">
            Prioritized Action Plan: Fixes & Growth Opportunities
          </h2>
          <p className="site-body-secondary text-[#DFDFE3] mt-1 text-[17px]">
            {scanResult 
              ? `Specific recommendations for ${scanResult.domain} to stop losing leads, improve rankings, and speed up your website.`
              : 'Actionable fixes mapped directly to monthly revenue recovery potential, explained in plain English.'}
          </p>
        </div>

        <div className="space-y-3">
          {remediationItems.map((item) => {
            const isExpanded = expandedLeakId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isExpanded
                    ? 'bg-[#071D49]/40 border-[#FE5000]/60 shadow-lg shadow-[#FE5000]/10'
                    : 'bg-black/40 border-white/10 hover:border-white/20'
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  type="button"
                  onClick={() => setExpandedLeakId(isExpanded ? null : item.id)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        item.severity === 'critical'
                          ? 'bg-red-500 animate-pulse'
                          : item.severity === 'warning'
                          ? 'bg-amber-400'
                          : item.severity === 'passing'
                          ? 'bg-[#FE5000]'
                          : 'bg-white'
                      }`}
                    />
                    <div className="truncate">
                      <h3 className="site-card-title font-exo text-white text-xl sm:text-2xl font-bold">
                        {item.title}
                      </h3>
                      <p className="site-body-secondary text-sm text-[#FE5000] font-mono-code font-bold mt-0.5">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right hidden sm:block">
                      <span className="text-xs text-zinc-400 uppercase font-mono-code block font-bold">
                        {item.severity === 'passing' ? 'Current Status' : 'Est. Monthly Value'}
                      </span>
                      <span className="text-lg font-bold font-mono-code text-[#FE5000]">
                        {renderRevenueImpact(item.monthlyRevenueImpact)}
                      </span>
                    </div>

                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-300">
                      {isExpanded ? (
                        <AltArrowUpBoldDuotoneIcon size={20} color="#FE6030" />
                      ) : (
                        <AltArrowDownBoldDuotoneIcon size={20} />
                      )}
                    </div>
                  </div>
                </button>

                {/* Accordion Expandable Content */}
                {isExpanded && (
                  <div className="p-5 sm:p-6 pt-0 border-t border-white/10 space-y-5 animate-fadeIn">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                      <div className="p-5 rounded-xl bg-black/60 border border-white/10 space-y-2">
                        <span className={`text-sm font-mono-code font-bold uppercase tracking-wider block ${
                          item.severity === 'passing' ? 'text-[#FE5000]' : 'text-red-400'
                        }`}>
                          {item.severity === 'passing' ? 'Inspection Result' : 'Why This Matters to Your Business'}
                        </span>
                        <p className="site-body-secondary text-[17px] text-[#DFDFE3] leading-relaxed font-normal">
                          {item.rootCause}
                        </p>
                      </div>

                      <div className="p-5 rounded-xl bg-[#071D49]/40 border border-white/15 space-y-2">
                        <span className="text-sm font-mono-code text-[#FE5000] font-bold uppercase tracking-wider block">
                          {item.severity === 'passing' ? 'Recommended Optimization' : 'How 2XceL Solves This'}
                        </span>
                        <p className="site-body-secondary text-[17px] text-[#DFDFE3] leading-relaxed font-normal">
                          {item.engineeringFix}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                      <div className="text-[16px] font-mono-code text-zinc-300">
                        Recommended Service: <span className="text-white font-bold">{item.serviceTitle}</span>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        {onNavigateToService && (
                          <button
                            onClick={() => onNavigateToService(item.serviceId)}
                            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-sm font-bold font-mono-code transition-all cursor-pointer"
                          >
                            Learn More About This Service
                          </button>
                        )}
                        <button
                          onClick={() => onOpenBooking(item.serviceId, { website: urlInput || 'client-domain.com' })}
                          className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#FE5000] text-black text-sm font-extrabold font-mono-code hover:bg-[#FE5000]/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#FE5000]/20"
                        >
                          <span>{item.severity === 'passing' ? 'Explore Upgrades' : 'Fix This for My Site'}</span>
                          <AltArrowRightBoldDuotoneIcon size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Lead Capture & Deliverable Call to Action Banner */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#071D49] to-black border border-white/20 relative overflow-hidden shadow-2xl text-center">
        <div className="relative z-10 max-w-3xl mx-auto space-y-6 text-center">
          <h2 className="site-headline-h2 font-exo text-white text-2xl sm:text-4xl font-extrabold text-center">
            Download Your Complete Website Action Plan (PDF)
          </h2>

          <p className="site-body text-[#DFDFE3] text-[17px] leading-relaxed max-w-2xl mx-auto text-center">
            Get an easy-to-read, itemized summary with plain-English fixes, estimated costs, revenue recovery projections, and an optional 50/50 milestone sprint plan.
          </p>

          {/* Architectural Winged Divider */}
          <div className="relative flex items-center justify-center gap-3 w-full max-w-xs mx-auto">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FE5000]/50" />
            <div className="w-2 h-2 rounded-full bg-[#FE5000] shadow-[0_0_8px_#FE5000] animate-pulse" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FE5000]/50" />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setShowLeadModal(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FE5000] text-black font-extrabold text-[17px] hover:bg-[#FE5000]/90 transition-all cursor-pointer shadow-xl shadow-[#FE5000]/25 flex items-center justify-center gap-2.5 active:scale-[0.98]"
            >
              <FileDownloadBoldDuotoneIcon size={20} className="shrink-0" />
              <span>Download</span>
            </button>

            <button
              onClick={() => onOpenBooking(undefined, { website: urlInput || 'client-domain.com' })}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-[17px] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Schedule a 30-Min Strategy Call</span>
              <AltArrowRightBoldDuotoneIcon size={20} color="#FE6030" />
            </button>
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE MODAL FOR OFFICIAL PDF GENERATION */}
      {showLeadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#000000] border border-white/20 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="site-card-title font-exo text-white text-xl">
                  Download Your Audit Report (PDF)
                </h3>
                <p className="site-body-secondary text-xs text-zinc-400 mt-0.5">
                  Where should we send your itemized breakdown and promotional repair credits?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLeadModal(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleConfirmLeadAndDownloadPdf} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-bold font-mono-code text-zinc-200 mb-1.5">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Alex"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#071D49]/30 border border-white/15 text-white text-base focus:border-[#FE5000] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold font-mono-code text-zinc-200 mb-1.5">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Morgan"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#071D49]/30 border border-white/15 text-white text-base focus:border-[#FE5000] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold font-mono-code text-zinc-200 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#071D49]/30 border border-white/15 text-white text-base focus:border-[#FE5000] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold font-mono-code text-zinc-200 mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(403) 555-0199"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#071D49]/30 border border-white/15 text-white text-base focus:border-[#FE5000] outline-none"
                />
              </div>

              {formError && (
                <p className="text-sm text-red-400 font-mono-code">
                  {formError}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowLeadModal(false)}
                  className="px-5 py-2.5 rounded-lg text-sm font-mono-code text-zinc-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGeneratingPdf}
                  className="px-6 py-3 rounded-lg bg-[#FE5000] text-black font-extrabold text-sm uppercase font-mono-code hover:bg-[#FE5000]/90 transition-all flex items-center gap-2 disabled:opacity-60 cursor-pointer shadow-lg shadow-[#FE5000]/30"
                >
                  {isGeneratingPdf ? (
                    <>
                      <RefreshBoldDuotoneIcon size={16} className="animate-spin" />
                      <span>Generating PDF...</span>
                    </>
                  ) : (
                    <span>Download</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
