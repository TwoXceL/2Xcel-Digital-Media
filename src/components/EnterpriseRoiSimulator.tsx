import React, { useState, useMemo } from 'react';
import {
  BotBoldDuotoneIcon,
  ChartSquareBoldDuotoneIcon,
  CodeBoldDuotoneIcon,
  AltArrowRightBoldDuotoneIcon,
  CopyBoldDuotoneIcon,
  CheckCircleBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  CalendarDateBoldDuotoneIcon,
  StarsBoldDuotoneIcon,
  FileDownloadBoldDuotoneIcon,
  RefreshBoldDuotoneIcon,
  SquareShareLineBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { ServiceId } from '../types';
import { RoiCompoundingPlayer } from './remotion/RoiCompoundingPlayer';
import { generateLostRevenuePdfReport } from '../utils/lostRevenuePdfGenerator';
import { getOrCreateAuditReferenceNumber } from '../utils/scannerService';

interface EnterpriseRoiSimulatorProps {
  onOpenBooking: (
    serviceId?: ServiceId,
    leadData?: { fullName?: string; email?: string; phone?: string; website?: string; notes?: string; }
  ) => void;
  onNavigateToService?: (serviceId: ServiceId) => void;
  onNavigateToPricing?: () => void;
  variant?: 'default' | 'wide';
}

type CalculatorTab = 'ai-voice' | 'social-media' | 'custom-web';

export const EnterpriseRoiSimulator: React.FC<EnterpriseRoiSimulatorProps> = ({
  onOpenBooking,
  onNavigateToService,
  onNavigateToPricing,
  variant = 'default'
}) => {
  // Active module tab
  const [activeTab, setActiveTab] = useState<CalculatorTab>('ai-voice');
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Gated lead capture states
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return Boolean(sessionStorage.getItem('2xcel_lead_calculator_unlocked'));
    } catch {
      return false;
    }
  });

  const [leadName, setLeadName] = useState<string>(() => {
    try {
      return sessionStorage.getItem('2xcel_lead_name') || '';
    } catch {
      return '';
    }
  });
  const [leadEmail, setLeadEmail] = useState<string>(() => {
    try {
      return sessionStorage.getItem('2xcel_lead_email') || '';
    } catch {
      return '';
    }
  });
  const [leadPhone, setLeadPhone] = useState<string>(() => {
    try {
      return sessionStorage.getItem('2xcel_lead_phone') || '';
    } catch {
      return '';
    }
  });
  const [leadFormError, setLeadFormError] = useState<string | null>(null);

  const [showDownloadModal, setShowDownloadModal] = useState<boolean>(false);
  const [copiedPartnerLink, setCopiedPartnerLink] = useState<boolean>(false);

  const handleShareCalculationLink = () => {
    const shareUrl = `${window.location.origin}/#roi-calculator?calls=${weeklyMissedCalls}&value=${avgJobValue}&ref=${encodeURIComponent(referenceNumber)}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedPartnerLink(true);
      setTimeout(() => setCopiedPartnerLink(false), 3000);
    });
  };

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadEmail.trim() || !leadPhone.trim()) {
      setLeadFormError('Please enter your full name, email, and phone number to download your report.');
      return;
    }
    setLeadFormError(null);
    try {
      sessionStorage.setItem('2xcel_lead_calculator_unlocked', 'true');
      sessionStorage.setItem('2xcel_lead_name', leadName);
      sessionStorage.setItem('2xcel_lead_email', leadEmail);
      sessionStorage.setItem('2xcel_lead_phone', leadPhone);

      // Dispatch to CRM
      fetch('/api/crm/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'enterprise_roi_simulator_download',
          leadInfo: {
            fullName: leadName,
            email: leadEmail,
            phone: leadPhone,
            referenceNumber,
            weeklyMissedCalls,
            avgJobValue,
            annualRecapturedRevenue
          }
        })
      }).catch((err) => console.warn('[CRM ROI Dispatch Notice]', err));
    } catch {
      // safe fallback
    }
    setIsUnlocked(true);
    setShowDownloadModal(false);

    // Proceed to generate and download PDF immediately
    try {
      setIsGeneratingPdf(true);
      setPdfError(null);
      await generateLostRevenuePdfReport({
        leadName: leadName.trim(),
        leadEmail: leadEmail.trim(),
        leadPhone: leadPhone.trim(),
        referenceNumber,
        weeklyMissedCalls,
        monthlyMissedInquiries,
        avgJobValue,
        monthlyLostCustomers,
        monthlyLostRevenue,
        annualLostRevenue,
        annualRecapturedRevenue,
        simplePaybackDays,
      });
    } catch (err) {
      console.error('PDF generation error:', err);
      setPdfError('Could not render PDF report. Please try again or book directly.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Super Stupid Simple Lead Recovery Inputs:
  // Lost Revenue Audit State:
  const [referenceNumber] = useState<string>(() => {
    return getOrCreateAuditReferenceNumber('2xcel_lost_revenue_ref');
  });
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const [weeklyMissedCalls, setWeeklyMissedCalls] = useState<number>(4);
  const [avgJobValue, setAvgJobValue] = useState<number>(1500);

  // Derived calculations:
  const monthlyMissedInquiries = weeklyMissedCalls * 4;
  const monthlyLostCustomers = Math.max(1, Math.round(monthlyMissedInquiries * 0.25));
  const monthlyLostRevenue = monthlyLostCustomers * avgJobValue;
  const annualLostRevenue = monthlyLostRevenue * 12;
  const annualRecapturedRevenue = annualLostRevenue;
  const simplePaybackDays = Math.max(7, Math.round(1999 / ((annualRecapturedRevenue / 12) / 30)));

  const handleDownloadExecutiveReportPdf = async () => {
    if (!leadName.trim() || !leadEmail.trim()) {
      setShowDownloadModal(true);
      return;
    }

    try {
      setIsGeneratingPdf(true);
      setPdfError(null);
      await generateLostRevenuePdfReport({
        leadName: leadName || 'Valued Business Owner',
        leadEmail: leadEmail || 'Direct Lead',
        leadPhone: leadPhone || 'Direct Client',
        referenceNumber,
        weeklyMissedCalls,
        monthlyMissedInquiries,
        avgJobValue,
        monthlyLostCustomers,
        monthlyLostRevenue,
        annualLostRevenue,
        annualRecapturedRevenue,
        simplePaybackDays,
      });
    } catch (err) {
      console.error('PDF generation error:', err);
      setPdfError('Could not render PDF report. Please try again or book directly.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleBookWithRecapturedData = () => {
    const notes = `Lost Revenue Audit (Ref #${referenceNumber}) for ${leadName || 'Website Lead'}:
- Missed Inquiries: ${weeklyMissedCalls} calls/wk (${monthlyMissedInquiries} calls/mo)
- Average Customer Value: $${avgJobValue.toLocaleString()}
- Monthly Estimated Lost Revenue: $${monthlyLostRevenue.toLocaleString()} / mo
- Annual Recaptured Revenue Potential: $${annualRecapturedRevenue.toLocaleString()} / yr
- Estimated Payback Speed: Under ${simplePaybackDays} days`;

    onOpenBooking('ai-agents', {
      fullName: leadName,
      email: leadEmail,
      phone: leadPhone,
      notes
    });
  };

  // ---------------------------------------------------------------------------
  // Module 1: AI Voice & Outbound Sales (Inbound Call Answering + High-Ticket Sales Calls)
  // ---------------------------------------------------------------------------
  const [voiceMissedCallsPerMonth, setVoiceMissedCallsPerMonth] = useState<number>(12);
  const [voiceAvgJobValue, setVoiceAvgJobValue] = useState<number>(850);
  const voiceInboundCloseRatePercent = 25; // 25% close rate on answered customer inquiries

  const [voiceOutboundCallsPerMonth, setVoiceOutboundCallsPerMonth] = useState<number>(60);
  const [voiceOutboundDealValue, setVoiceOutboundDealValue] = useState<number>(2800);
  const voiceOutboundCloseRatePercent = 10; // 10% close rate on quote follow-ups & warm reactivation dials

  // ---------------------------------------------------------------------------
  // Module 2: Social Media Content Engine (Realistic SMB: Inbound Organic & Video Pipeline)
  // ---------------------------------------------------------------------------
  const [socialLeadsPerMonth, setSocialLeadsPerMonth] = useState<number>(12);
  const [socialAvgCustomerValue, setSocialAvgCustomerValue] = useState<number>(1500);
  const [socialMonthlyRetainer, setSocialMonthlyRetainer] = useState<number>(999);
  const [socialCloseRatePercent, setSocialCloseRatePercent] = useState<number>(25);
  const SOCIAL_TIER_PRESETS = [499, 999, 1999] as const;
  const socialTierIndex = socialMonthlyRetainer === 499 ? 0 : socialMonthlyRetainer === 1999 ? 2 : 1;
  const socialTierLabel = socialMonthlyRetainer === 499 ? 'Starter' : socialMonthlyRetainer === 1999 ? 'Scale' : 'Growth';

  // ---------------------------------------------------------------------------
  // Module 3: Custom Web Architecture (Realistic SMB: 1k to 25k visitors)
  // ---------------------------------------------------------------------------
  const [webMonthlyVisitors, setWebMonthlyVisitors] = useState<number>(4000);
  const [webCurrentConvRate, setWebCurrentConvRate] = useState<number>(1.5);
  const [webAvgDealValue, setWebAvgDealValue] = useState<number>(850);

  // ---------------------------------------------------------------------------
  // Calculations: Module 1 (AI Voice: 24/7 Inbound Answering + Outbound Sales)
  // ---------------------------------------------------------------------------
  const voiceCalculations = useMemo(() => {
    // 1. Inbound call answering
    const monthlyMissedCalls = voiceMissedCallsPerMonth;
    const annualMissedCalls = monthlyMissedCalls * 12;

    const monthlyInboundJobs = Math.round(monthlyMissedCalls * (voiceInboundCloseRatePercent / 100));
    const annualInboundJobs = monthlyInboundJobs * 12;

    const annualLostRevenue = annualInboundJobs * voiceAvgJobValue;
    const annualInboundRevenue = annualLostRevenue;

    // 2. Outbound sales calls (speed-to-lead, quote follow-up, past client reactivation)
    const monthlyOutboundDeals = Math.round(voiceOutboundCallsPerMonth * (voiceOutboundCloseRatePercent / 100));
    const annualOutboundDeals = monthlyOutboundDeals * 12;
    const annualOutboundRevenue = annualOutboundDeals * voiceOutboundDealValue;

    // Total gross revenue generated
    const annualTotalVoiceRevenue = annualInboundRevenue + annualOutboundRevenue;

    // Platform & usage cost ($1,500 base + ~$0.18/min for inbound & outbound)
    const estimatedMinutesPerMonth = (monthlyMissedCalls * 3.0) + (voiceOutboundCallsPerMonth * 3.5);
    const monthlyUsageCost = estimatedMinutesPerMonth * 0.18;
    const aiAnnualCost = 1500 + (monthlyUsageCost * 12);

    const annualNetRecapturedRevenue = Math.max(0, annualTotalVoiceRevenue - aiAnnualCost);
    const paybackDays = annualTotalVoiceRevenue > 0 ? Math.max(5, Math.round((aiAnnualCost / (annualTotalVoiceRevenue / 365)))) : 30;
    const recoveryMultiplier = aiAnnualCost > 0 ? Number((annualTotalVoiceRevenue / aiAnnualCost).toFixed(1)) : 15.0;

    return {
      monthlyMissedCalls,
      annualMissedCalls,
      monthlyInboundJobs,
      annualInboundJobs,
      annualLostRevenue,
      annualInboundRevenue,
      monthlyOutboundDeals,
      annualOutboundDeals,
      annualOutboundRevenue,
      annualTotalVoiceRevenue,
      aiAnnualCost,
      annualNetRecapturedRevenue,
      paybackDays,
      recoveryMultiplier
    };

  }, [
    voiceMissedCallsPerMonth,
    voiceAvgJobValue,
    voiceOutboundCallsPerMonth,
    voiceOutboundDealValue
  ]);

  // ---------------------------------------------------------------------------
  // Calculations: Module 2 (Social Media Engine & Organic Inbound Pipeline)
  // ---------------------------------------------------------------------------
  const socialMediaCalculations = useMemo(() => {
    const annualLeads = socialLeadsPerMonth * 12;
    const monthlyCustomers = Math.round(socialLeadsPerMonth * (socialCloseRatePercent / 100));
    const annualCustomers = monthlyCustomers * 12;

    const annualGrossSocialRevenue = annualCustomers * socialAvgCustomerValue;
    const annualRetainerCost = socialMonthlyRetainer * 12;
    const annualNetSocialProfit = Math.max(0, annualGrossSocialRevenue - annualRetainerCost);

    const paybackDays = annualGrossSocialRevenue > 0 ? Math.max(14, Math.round((annualRetainerCost / (annualGrossSocialRevenue / 365)))) : 60;
    const roiMultiplier = annualRetainerCost > 0 ? Number((annualGrossSocialRevenue / annualRetainerCost).toFixed(1)) : 4.5;

    return {
      monthlyLeads: socialLeadsPerMonth,
      annualLeads,
      monthlyCustomers,
      annualCustomers,
      annualGrossSocialRevenue,
      annualRetainerCost,
      annualNetSocialProfit,
      paybackDays,
      roiMultiplier
    };

  }, [socialLeadsPerMonth, socialAvgCustomerValue, socialMonthlyRetainer]);

  // ---------------------------------------------------------------------------
  // Calculations: Module 3 (Custom Web Conversion Velocity)
  // ---------------------------------------------------------------------------
  const webCalculations = useMemo(() => {
    const monthlyConversions = Math.round(webMonthlyVisitors * (webCurrentConvRate / 100));
    const annualConversions = monthlyConversions * 12;
    const baselineAnnualRevenue = annualConversions * webAvgDealValue;

    // Sub-second speed lift: loading under 1s yields +22% more inquiries
    const optimizedConvRate = Number((webCurrentConvRate * 1.22).toFixed(2));
    const monthlyIncrementalConversions = Math.round(monthlyConversions * 0.22);
    const annualIncrementalConversions = Math.round(annualConversions * 0.22);
    const annualWebRevenueLift = annualIncrementalConversions * webAvgDealValue;

    // 2XceL Custom Web Design: $4,500 one-time architecture fee
    const webArchitectureCost = 4500;
    const netWebFirstYearLift = Math.max(0, annualWebRevenueLift - webArchitectureCost);
    const paybackDays = annualWebRevenueLift > 0 ? Math.max(14, Math.round((webArchitectureCost / (annualWebRevenueLift / 365)))) : 60;
    const roiMultiplier = webArchitectureCost > 0 ? Number((annualWebRevenueLift / webArchitectureCost).toFixed(1)) : 4.5;

    return {
      monthlyConversions,
      annualConversions,
      baselineAnnualRevenue,
      optimizedConvRate,
      monthlyIncrementalConversions,
      annualIncrementalConversions,
      annualWebRevenueLift,
      webArchitectureCost,
      netWebFirstYearLift,
      paybackDays,
      roiMultiplier
    };

  }, [webMonthlyVisitors, webCurrentConvRate, webAvgDealValue]);

  // ---------------------------------------------------------------------------
  // Consolidated 3-Pillar Growth Portfolio
  // ---------------------------------------------------------------------------
  const consolidatedMetrics = useMemo(() => {
    const totalAnnualRecaptured = voiceCalculations.annualNetRecapturedRevenue;
    const totalAnnualGrossLift = socialMediaCalculations.annualNetSocialProfit + webCalculations.netWebFirstYearLift;
    const totalCombinedImpact = totalAnnualRecaptured + totalAnnualGrossLift;

    const totalYear1Investment =
      voiceCalculations.aiAnnualCost +
      socialMediaCalculations.annualRetainerCost +
      webCalculations.webArchitectureCost;

    const dailyImpact = totalCombinedImpact / 365;
    const paybackDays = dailyImpact > 0 ? Math.max(7, Math.round(totalYear1Investment / dailyImpact)) : 30;
    const roiMultiple = totalYear1Investment > 0 ? Number((totalCombinedImpact / totalYear1Investment).toFixed(1)) : 6.5;

    return {
      totalAnnualRecaptured,
      totalAnnualGrossLift,
      totalCombinedImpact,
      totalYear1Investment,
      paybackDays,
      roiMultiple
    };

  }, [voiceCalculations, socialMediaCalculations, webCalculations]);

  // Copy Executive Summary
  const handleCopySummary = () => {
    const summaryText = `2XceL Business ROI & Growth Projection:
- AI Voice (Inbound Answering + Outbound Sales): $${Math.round(voiceCalculations.annualNetRecapturedRevenue).toLocaleString()} / yr
- Social Media Engine Net Profit Lift: $${Math.round(socialMediaCalculations.annualNetSocialProfit).toLocaleString()} / yr
- Fast Website New Revenue Lift: $${Math.round(webCalculations.netWebFirstYearLift).toLocaleString()} / yr
- Combined 3-System Annual Net Impact: $${Math.round(consolidatedMetrics.totalCombinedImpact).toLocaleString()} / yr
- Estimated Portfolio Payback Period: ${consolidatedMetrics.paybackDays} days (${consolidatedMetrics.roiMultiple}x ROI)`;

    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };


  // Export Case to Booking Modal
  const handleExportCfoCase = () => {
    const activeImpact =
      activeTab === 'ai-voice'
        ? voiceCalculations.annualNetRecapturedRevenue
        : activeTab === 'social-media'
        ? socialMediaCalculations.annualNetSocialProfit
        : webCalculations.netWebFirstYearLift;

    const summaryNotes = `Business Growth Projection:
- Active System: ${activeTab === 'ai-voice' ? 'AI Voice & Outbound Sales Engine' : activeTab === 'social-media' ? 'Social Media Content & Distribution' : 'High-Speed Custom Website'}
- System Projected Net Impact: $${Math.round(activeImpact).toLocaleString()} / yr
- Full 3-System Portfolio Impact: $${Math.round(consolidatedMetrics.totalCombinedImpact).toLocaleString()} / yr
- Portfolio Payback Period: ${consolidatedMetrics.paybackDays} days (${consolidatedMetrics.roiMultiple}x ROI)`;

    onOpenBooking(
      activeTab === 'ai-voice' ? 'ai-agents' : activeTab === 'social-media' ? 'social-distribution' : 'custom-web',
      { notes: summaryNotes }
    );
  };


  // Dynamic Deployment Roadmaps for each specific service tab
  const deploymentRoadmaps = {
    'ai-voice': {
      title: 'How We Deploy AI Voice & Outbound Sales',
      description: 'A structured three-stage rollout designed for rapid call capture and high-ticket sales follow-up with zero disruption to your daily operations.',
      stages: [
        {
          stage: 'Stage 1: Custom Setup',
          badge: 'Completed in 7 business days',
          icon: BotBoldDuotoneIcon,
          iconColor: 'text-[#FE5000]',
          bullets: [
            'AI trained on your exact services, pricing, and FAQ.',
            'Connected to your live calendar for instant appointment bookings.',
            'Custom scripts crafted for high-ticket outbound quote follow-ups.'
          ]
        },
        {
          stage: 'Stage 2: Live Testing',
          badge: 'Zero downtime for your team',
          icon: CalendarDateBoldDuotoneIcon,
          iconColor: 'text-[#00F5D4]',
          bullets: [
            'Complete end-to-end phone route and call quality verification.',
            'Your existing business phone numbers stay exactly the same.',
            'Safety net kicks in automatically when lines are busy or after hours.'
          ]
        },
        {
          stage: 'Stage 3: Ongoing Growth',
          badge: 'Weekly reporting and support',
          icon: ChartSquareBoldDuotoneIcon,
          iconColor: 'text-[#FE5000]',
          bullets: [
            'Transparent audio recordings and transcripts for every call.',
            'Continuous script tuning to maximize appointment close rates.',
            'Automated re-engagement of dormant quotes and past customers.'
          ]
        }
      ]
    },
    'social-media': {
      title: 'How We Deploy Your Social Media Engine',
      description: 'A structured three-stage rollout designed to build multi-platform authority, generate consistent organic leads, and keep your brand top-of-mind.',
      stages: [
        {
          stage: 'Stage 1: Content Strategy',
          badge: 'Completed in 5 business days',
          icon: ChartSquareBoldDuotoneIcon,
          iconColor: 'text-[#FE5000]',
          bullets: [
            'Brand visual style, typography, and palette guidelines established.',
            'Core content pillars and high-converting topic angles mapped out.',
            'Multi-platform publishing accounts and scheduling queues linked.'
          ]
        },
        {
          stage: 'Stage 2: Production & Launch',
          badge: 'Turnkey weekly creation',
          icon: StarsBoldDuotoneIcon,
          iconColor: 'text-[#00F5D4]',
          bullets: [
            'Custom graphic carousels and vertical short-form reels engineered.',
            'Engaging, authority-building hooks written for your target audience.',
            'Automated queue distribution across your social networks.'
          ]
        },
        {
          stage: 'Stage 3: Audience Scaling',
          badge: 'Ongoing monthly growth',
          icon: ChartSquareBoldDuotoneIcon,
          iconColor: 'text-[#FE5000]',
          bullets: [
            'Monthly analytics tracking profile impressions and inbound inquiries.',
            'Doubling down on highest-performing formats to accelerate follower growth.',
            'Consistent posting cadence keeping your business top-of-mind 365 days a year.'
          ]
        }
      ]
    },
    'custom-web': {
      title: 'How We Deploy Your High-Speed Custom Website',
      description: 'A structured three-stage build designed for sub-second load times, higher conversion rates, and total IP code ownership.',
      stages: [
        {
          stage: 'Stage 1: Architecture & Design',
          badge: 'Completed in 2 to 3 weeks',
          icon: CodeBoldDuotoneIcon,
          iconColor: 'text-[#FE5000]',
          bullets: [
            'Bespoke mobile-first design tailored to your specific brand.',
            'Conversion-focused layouts engineered to turn visitors into inquiries.',
            'Zero sluggish site builder bloat or fragile third-party plugins.'
          ]
        },
        {
          stage: 'Stage 2: Speed & Launch',
          badge: 'Zero downtime migration',
          icon: StarsBoldDuotoneIcon,
          iconColor: 'text-[#00F5D4]',
          bullets: [
            'Sub-second load times verified across mobile and desktop devices.',
            'Seamless domain transfer with full SEO preservation.',
            'Inquiry forms and click-to-call routes thoroughly verified.'
          ]
        },
        {
          stage: 'Stage 3: Long-Term Performance',
          badge: 'Ongoing uptime and security',
          icon: ChartSquareBoldDuotoneIcon,
          iconColor: 'text-[#FE5000]',
          bullets: [
            '100% full ownership of your code, design assets, and host.',
            'Continuous Core Web Vitals monitoring for top Google rankings.',
            'Lightning-fast global hosting with 99.99% reliability.'
          ]
        }
      ]
    }
  };

  if (variant === 'wide') {
    return (
      <div className="w-full max-w-[1560px] mx-auto h-full flex flex-col justify-between py-2 sm:py-3 space-y-4 animate-fadeIn select-none relative">
        
        {/* Top Header: Unlocked Status & Lead Attribution */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-exo text-white tracking-normal leading-tight">
              Lost Revenue Audit &amp; Recovery Simulator
            </h2>
            <p className="text-[17px] text-slate-300 font-normal leading-relaxed">
              {leadName ? (
                <>Custom executive assessment prepared for <strong className="text-white">{leadName}</strong> ({leadEmail})</>
              ) : (
                <>Adjust your missed customer inquiries and average job value to calculate your recoverable annual revenue.</>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-[17px] font-mono-code font-bold text-cyan-300 shadow-sm">
              REF #: {referenceNumber}
            </span>
            <button
              type="button"
              onClick={handleShareCalculationLink}
              className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-[17px] font-mono text-slate-300 hover:text-white transition-all cursor-pointer self-start sm:self-auto shrink-0 flex items-center gap-1.5"
            >
              <SolarMotionIcon icon={copiedPartnerLink ? CheckCircleBoldDuotoneIcon : SquareShareLineBoldDuotoneIcon} size={16} motion="pulse" className="text-cyan-400" />
              <span>{copiedPartnerLink ? 'Copied Link!' : 'Share with Partner'}</span>
            </button>
            {isUnlocked && (
              <button
                type="button"
                onClick={() => setShowDownloadModal(true)}
                className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-[17px] font-mono text-slate-300 hover:text-white transition-all cursor-pointer self-start sm:self-auto shrink-0"
              >
                Update Contact Info
              </button>
            )}
          </div>
        </div>

        {/* 2-Column Main Cockpit: Left Inputs (Dead Space Eliminated) & Right Instant Big Numbers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
          
          {/* Left Column (6 cols): Two Simple Foolproof Inputs */}
          <div className="lg:col-span-6 p-6 sm:p-7 rounded-3xl bg-[#071D49]/40 border border-white/20 shadow-2xl flex flex-col justify-between space-y-6">
            
            <div className="space-y-1 pb-4 border-b border-white/10">
              <h3 className="text-xl sm:text-2xl font-bold font-exo text-white">
                Step 1: Your Business Numbers
              </h3>
              <p className="text-[17px] text-slate-300 leading-relaxed font-normal">
                Select your missed calls and average job value. Numbers update instantly.
              </p>
            </div>

            {/* Input 1: Missed Calls per Week */}
            <div className="p-5 rounded-2xl bg-black/60 border border-white/15 space-y-3">
              <div className="flex justify-between items-baseline gap-2 flex-wrap">
                <span className="text-lg font-bold text-white font-sans">
                  Missed Calls / Leads Per Week
                </span>
                <span className="text-xl font-mono font-extrabold text-[#FE5000]">
                  {weeklyMissedCalls} calls / wk ({monthlyMissedInquiries} / mo)
                </span>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="1"
                max="25"
                step="1"
                value={weeklyMissedCalls}
                onChange={(e) => setWeeklyMissedCalls(Number(e.target.value))}
                className="w-full accent-[#FE5000] cursor-pointer h-2.5 bg-slate-800 rounded-lg"
              />

              {/* 4 Big Foolproof Preset Buttons */}
              <div className="grid grid-cols-4 gap-2 pt-1">
                {[2, 5, 10, 20].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setWeeklyMissedCalls(preset)}
                    className={`py-2 px-1 rounded-xl text-[17px] font-mono font-bold transition-all cursor-pointer text-center ${
                      weeklyMissedCalls === preset
                        ? 'bg-[#FE5000] text-black shadow-md shadow-[#FE5000]/30'
                        : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                    }`}
                  >
                    {preset} / wk
                  </button>
                ))}
              </div>
            </div>

            {/* Input 2: Average Customer or Job Value */}
            <div className="p-5 rounded-2xl bg-black/60 border border-white/15 space-y-3">
              <div className="flex justify-between items-baseline gap-2 flex-wrap">
                <span className="text-lg font-bold text-white font-sans">
                  Average Customer / Job Value
                </span>
                <span className="text-xl font-mono font-extrabold text-cyan-400">
                  ${avgJobValue.toLocaleString()} USD
                </span>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="300"
                max="8000"
                step="100"
                value={avgJobValue}
                onChange={(e) => setAvgJobValue(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-2.5 bg-slate-800 rounded-lg"
              />

              {/* 4 Big Foolproof Preset Buttons */}
              <div className="grid grid-cols-4 gap-2 pt-1">
                {[500, 1500, 3000, 5000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAvgJobValue(preset)}
                    className={`py-2 px-1 rounded-xl text-[17px] font-mono font-bold transition-all cursor-pointer text-center ${
                      avgJobValue === preset
                        ? 'bg-cyan-400 text-black shadow-md shadow-cyan-400/30'
                        : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                    }`}
                  >
                    ${preset.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {/* Practical Takeaway Note */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-[17px] text-slate-300 leading-relaxed font-normal">
              Every customer inquiry that goes to voicemail after hours or when lines are busy calls a competitor. Answering in under 60 seconds captures those opportunities.
            </div>

          </div>

          {/* Right Column (6 cols): Clear, Unmistakable Financial Outcome & One Big Action */}
          <div className="lg:col-span-6 p-6 sm:p-7 rounded-3xl bg-slate-950/90 border border-white/20 shadow-2xl flex flex-col justify-between space-y-6">
            
            <div className="space-y-1 pb-4 border-b border-white/10">
              <h3 className="text-xl sm:text-2xl font-bold font-exo text-white">
                Step 2: Financial Impact Analysis
              </h3>
              <p className="text-[17px] text-slate-300 leading-relaxed font-normal">
                Calculated based on your weekly volume and conservative conversion benchmarks.
              </p>
            </div>

            {/* Big Lost Revenue Highlight */}
            <div className="p-5 rounded-2xl bg-red-950/40 border border-red-500/30 space-y-1 text-center sm:text-left">
              <span className="text-[17px] font-mono text-red-400 uppercase tracking-wide block font-bold">
                Estimated Current Lost Revenue (Left on Table)
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold font-exo text-red-300 tabular-nums">
                -${monthlyLostRevenue.toLocaleString()} / mo
              </div>
              <p className="text-[17px] text-slate-300 font-normal pt-1">
                Approx. ${annualLostRevenue.toLocaleString()} / yr in lost customer bookings going uncaptured.
              </p>
            </div>

            {/* Big Recaptured Revenue Highlight */}
            <div className="p-6 rounded-2xl bg-emerald-950/40 border-2 border-emerald-500/50 shadow-lg shadow-emerald-500/10 space-y-1 text-center sm:text-left">
              <span className="text-[17px] font-mono text-emerald-400 uppercase tracking-wide block font-bold">
                Recoverable Annual Revenue With 2XceL
              </span>
              <div className="text-4xl sm:text-5xl font-black font-exo text-emerald-300 tabular-nums drop-shadow-md">
                +${annualRecapturedRevenue.toLocaleString()} / yr
              </div>
              <p className="text-[17px] text-slate-200 font-normal pt-1">
                Estimated payback achieved in under <strong className="text-white font-mono">{simplePaybackDays} days</strong> with 24/7 instant answering.
              </p>
            </div>

            {/* Action Buttons: Download Executive Report (PDF) & Schedule Strategy Call */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadExecutiveReportPdf}
                disabled={isGeneratingPdf}
                className="w-full py-3.5 px-6 rounded-full font-extrabold text-[17px] transition-all flex items-center justify-center gap-2 cursor-pointer border border-[#FE5000]/60 bg-[#FE5000]/15 hover:bg-[#FE5000]/30 text-white shadow-lg active:scale-[0.99] disabled:opacity-60"
              >
                {isGeneratingPdf ? (
                  <>
                    <RefreshBoldDuotoneIcon size={20} className="animate-spin text-[#FE5000]" />
                    <span>Generating Executive PDF Report...</span>
                  </>
                ) : (
                  <>
                    <FileDownloadBoldDuotoneIcon size={20} className="text-[#FE5000]" />
                    <span>Download Lost Revenue Audit (PDF)</span>
                  </>
                )}
              </button>

              {pdfError && (
                <p className="text-[17px] text-red-400 font-mono text-center">
                  {pdfError}
                </p>
              )}

              <button
                type="button"
                onClick={handleBookWithRecapturedData}
                className="btn-glossy-navy w-full py-4 px-6 rounded-full font-extrabold text-[18px] text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl hover:scale-[1.01] active:scale-[0.99] text-center"
              >
                <span>Schedule Call to Recapture ${annualRecapturedRevenue.toLocaleString()}/yr</span>
                <AltArrowRightBoldDuotoneIcon size={20} />
              </button>

              <div className="flex items-center justify-center gap-2 text-[17px] font-mono text-slate-300 text-center flex-wrap">
                <span className="flex items-center gap-1.5">
                  <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span>REF #{referenceNumber} attached</span>
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-300">Instant PDF download</span>
              </div>
            </div>

          </div>

        </div>

        {/* Modal: Download Lost Revenue Audit PDF */}
        {showDownloadModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#071D49] border-2 border-[#FE5000]/60 shadow-[0_0_50px_rgba(254,80,0,0.3)] space-y-5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-exo text-white">
                    Download Your Lost Revenue Audit Report (PDF)
                  </h3>
                  <p className="text-[17px] text-slate-200 mt-1">
                    Where should we send your official calculation and reference certificate?
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDownloadModal(false)}
                  className="text-slate-400 hover:text-white text-2xl p-1 cursor-pointer"
                >
                  &times;
                </button>
              </div>

              <form onSubmit={handleUnlockSubmit} className="space-y-4">
                <div>
                  <label className="block text-[17px] font-bold text-slate-200 mb-1.5 font-sans">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/20 text-white text-[17px] focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-[17px] font-bold text-slate-200 mb-1.5 font-sans">
                    Business Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/20 text-white text-[17px] focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-[17px] font-bold text-slate-200 mb-1.5 font-sans">
                    Direct Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="(403) 555-0199"
                    className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/20 text-white text-[17px] focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                {leadFormError && (
                  <p className="text-[17px] text-red-400 font-mono text-center">
                    {leadFormError}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDownloadModal(false)}
                    className="px-5 py-3 rounded-full text-[17px] font-mono text-slate-300 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isGeneratingPdf}
                    className="btn-glossy-navy py-3.5 px-6 rounded-full font-extrabold text-[17px] text-white transition-all shadow-xl flex items-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isGeneratingPdf ? (
                      <>
                        <RefreshBoldDuotoneIcon size={20} className="animate-spin text-[#FE5000]" />
                        <span>Generating PDF...</span>
                      </>
                    ) : (
                      <>
                        <FileDownloadBoldDuotoneIcon size={20} className="text-[#FE5000]" />
                        <span>Download Audit Report</span>
                      </>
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
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12 animate-fadeIn">
      {/* 1. Page Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="site-headline-h1 font-exo text-white tracking-tight">
          Return on Investment (ROI) &amp; Revenue Growth Calculator
        </h1>
        <p className="text-[18px] sm:text-[20px] text-zinc-200 leading-relaxed">
          See the exact financial impact of 24/7 call answering, turnkey social media content, and a fast-loading custom website on your bottom line.
        </p>
      </section>

      {/* 2. THE MASTER CARD: Everything in One Unified, Spacious Card */}
      <div className="p-7 sm:p-10 rounded-3xl bg-[#071D49]/70 border border-white/15 shadow-2xl backdrop-blur-md space-y-8">
        
        {/* Card Header & Tab Selector */}
        <div className="space-y-6 pb-6 border-b border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                Interactive Growth Simulator
              </h2>
              <p className="text-[17px] text-zinc-300 mt-1">
                Select a growth system to adjust your numbers and view its standalone return
              </p>
            </div>

            <div className="flex items-center gap-2 text-[17px] text-[#00F5D4] font-medium self-start sm:self-auto">
              <ShieldCheckBoldDuotoneIcon size={20} className="shrink-0" />
              <span>Full Code & IP Ownership</span>
            </div>
          </div>

          {/* 3 Pillar Segmented Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-1.5 rounded-2xl bg-black/40 border border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab('ai-voice')}
              className={`flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-[17px] font-bold transition-all cursor-pointer ${
                activeTab === 'ai-voice'
                  ? 'bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/25'
                  : 'text-zinc-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <BotBoldDuotoneIcon size={20} className="shrink-0" />
              <span>AI Voice & Outbound Sales</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('social-media')}
              className={`flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-[17px] font-bold transition-all cursor-pointer ${
                activeTab === 'social-media'
                  ? 'bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/25'
                  : 'text-zinc-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <ChartSquareBoldDuotoneIcon size={20} className="shrink-0" />
              <span>Social Media Engine</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('custom-web')}
              className={`flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-[17px] font-bold transition-all cursor-pointer ${
                activeTab === 'custom-web'
                  ? 'bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/25'
                  : 'text-zinc-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <CodeBoldDuotoneIcon size={20} className="shrink-0" />
              <span>Fast Custom Website</span>
            </button>
          </div>
        </div>

        {/* Interactive Sliders (Text Above Boxed Number, Box Centered, Uniform 1-Line Layout) */}
        <div className="space-y-4">
          <div className={`grid gap-6 ${activeTab === 'ai-voice' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 lg:grid-cols-3'}`}>
            
            {/* TAB 1: VOICE INPUTS (Inbound Answering + High-Ticket Outbound Sales) */}
            {activeTab === 'ai-voice' && (
              <>
                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4 flex flex-col justify-between text-center min-h-[210px]">
                  <div className="space-y-2.5">
                    <span className="text-[17px] font-bold text-white block text-center">
                      Missed Calls
                    </span>
                    <div className="flex justify-center">
                      <span className="px-4 py-1.5 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[17px] whitespace-nowrap tabular-nums">
                        {voiceMissedCallsPerMonth} calls / mo
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="range"
                      min={3}
                      max={40}
                      step={1}
                      value={voiceMissedCallsPerMonth}
                      onChange={(e) => setVoiceMissedCallsPerMonth(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400 px-1">
                      <span>3</span>
                      <span>12</span>
                      <span>40</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4 flex flex-col justify-between text-center min-h-[210px]">
                  <div className="space-y-2.5">
                    <span className="text-[17px] font-bold text-white block text-center">
                      Inbound Job Value
                    </span>
                    <div className="flex justify-center">
                      <span className="px-4 py-1.5 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[17px] whitespace-nowrap tabular-nums">
                        ${voiceAvgJobValue.toLocaleString()} per job
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="range"
                      min={200}
                      max={3000}
                      step={50}
                      value={voiceAvgJobValue}
                      onChange={(e) => setVoiceAvgJobValue(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400 px-1">
                      <span>$200</span>
                      <span>$850</span>
                      <span>$3,000</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4 flex flex-col justify-between text-center min-h-[210px]">
                  <div className="space-y-2.5">
                    <span className="text-[17px] font-bold text-white block text-center">
                      Outbound Calls
                    </span>
                    <div className="flex justify-center">
                      <span className="px-4 py-1.5 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[17px] whitespace-nowrap tabular-nums">
                        {voiceOutboundCallsPerMonth} calls / mo
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="range"
                      min={15}
                      max={200}
                      step={5}
                      value={voiceOutboundCallsPerMonth}
                      onChange={(e) => setVoiceOutboundCallsPerMonth(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400 px-1">
                      <span>15</span>
                      <span>60</span>
                      <span>200</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4 flex flex-col justify-between text-center min-h-[210px]">
                  <div className="space-y-2.5">
                    <span className="text-[17px] font-bold text-white block text-center">
                      Outbound Sale Value
                    </span>
                    <div className="flex justify-center">
                      <span className="px-4 py-1.5 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[17px] whitespace-nowrap tabular-nums">
                        ${voiceOutboundDealValue.toLocaleString()} per sale
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="range"
                      min={1000}
                      max={10000}
                      step={100}
                      value={voiceOutboundDealValue}
                      onChange={(e) => setVoiceOutboundDealValue(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400 px-1">
                      <span>$1k</span>
                      <span>$2.8k</span>
                      <span>$10k</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: SOCIAL MEDIA INPUTS (Inbound Organic & Short-Form Video Pipeline) */}
            {activeTab === 'social-media' && (
              <>
                <div className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-5 flex flex-col justify-between text-center min-h-[220px]">
                  <div className="space-y-3">
                    <span className="text-[18px] sm:text-[19px] font-bold text-white block truncate">
                      Monthly Inbound Leads
                    </span>
                    <div className="flex justify-center">
                      <span className="px-5 py-2 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[18px] whitespace-nowrap tabular-nums">
                        {socialLeadsPerMonth} leads / mo
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="range"
                      min={4}
                      max={50}
                      step={1}
                      value={socialLeadsPerMonth}
                      onChange={(e) => setSocialLeadsPerMonth(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400">
                      <span>4</span>
                      <span>15</span>
                      <span>50</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-5 flex flex-col justify-between text-center min-h-[220px]">
                  <div className="space-y-3">
                    <span className="text-[18px] sm:text-[19px] font-bold text-white block truncate">
                      Average Client Value
                    </span>
                    <div className="flex justify-center">
                      <span className="px-5 py-2 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[18px] whitespace-nowrap tabular-nums">
                        ${socialAvgCustomerValue.toLocaleString()} per client
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="range"
                      min={300}
                      max={5000}
                      step={100}
                      value={socialAvgCustomerValue}
                      onChange={(e) => setSocialAvgCustomerValue(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400">
                      <span>$300</span>
                      <span>$1,500</span>
                      <span>$5,000</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-5 flex flex-col justify-between text-center min-h-[220px]">
                  <div className="space-y-3">
                    <span className="text-[18px] sm:text-[19px] font-bold text-white block truncate">
                      Monthly Retainer Tier
                    </span>
                    <div className="flex justify-center">
                      <span className="px-5 py-2 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[18px] whitespace-nowrap tabular-nums">
                        ${socialMonthlyRetainer.toLocaleString()} / mo ({socialTierLabel})
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="range"
                      min={0}
                      max={2}
                      step={1}
                      value={socialTierIndex}
                      onChange={(e) => setSocialMonthlyRetainer(SOCIAL_TIER_PRESETS[Number(e.target.value)])}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400">
                      <span>$499</span>
                      <span>$999</span>
                      <span>$1,999</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* TAB 3: CUSTOM WEB INPUTS (Realistic SMB 1k to 25k visitors) */}
            {activeTab === 'custom-web' && (
              <>
                <div className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-5 flex flex-col justify-between text-center min-h-[220px]">
                  <div className="space-y-3">
                    <span className="text-[18px] sm:text-[19px] font-bold text-white block truncate">
                      Monthly Site Visitors
                    </span>
                    <div className="flex justify-center">
                      <span className="px-5 py-2 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[18px] whitespace-nowrap tabular-nums">
                        {webMonthlyVisitors.toLocaleString()} / mo
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="range"
                      min={1000}
                      max={25000}
                      step={500}
                      value={webMonthlyVisitors}
                      onChange={(e) => setWebMonthlyVisitors(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400">
                      <span>1,000</span>
                      <span>12,500</span>
                      <span>25,000</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-5 flex flex-col justify-between text-center min-h-[220px]">
                  <div className="space-y-3">
                    <span className="text-[18px] sm:text-[19px] font-bold text-white block truncate">
                      Current Conversion Rate
                    </span>
                    <div className="flex justify-center">
                      <span className="px-5 py-2 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[18px] whitespace-nowrap tabular-nums">
                        {webCurrentConvRate.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="range"
                      min={0.8}
                      max={4.0}
                      step={0.1}
                      value={webCurrentConvRate}
                      onChange={(e) => setWebCurrentConvRate(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400">
                      <span>0.8%</span>
                      <span>2.0%</span>
                      <span>4.0%</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-5 flex flex-col justify-between text-center min-h-[220px]">
                  <div className="space-y-3">
                    <span className="text-[18px] sm:text-[19px] font-bold text-white block truncate">
                      Average Deal Value
                    </span>
                    <div className="flex justify-center">
                      <span className="px-5 py-2 rounded-xl bg-[#071D49] border border-white/20 text-white font-mono font-bold text-[18px] whitespace-nowrap tabular-nums">
                        ${webAvgDealValue.toLocaleString()} per deal
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="range"
                      min={200}
                      max={5000}
                      step={50}
                      value={webAvgDealValue}
                      onChange={(e) => setWebAvgDealValue(Number(e.target.value))}
                      className="w-full cyber-slider cursor-pointer my-1"
                    />
                    <div className="flex justify-between text-[17px] font-mono text-zinc-400">
                      <span>$200</span>
                      <span>$2,500</span>
                      <span>$5,000</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Visual Progress Bar Breakdown (Full Width & Reactive to Active Tab) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-black/50 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[18px] font-bold text-white">
              {activeTab === 'ai-voice' && 'Annual Lost Revenue vs. Inbound & Outbound Voice Revenue:'}
              {activeTab === 'social-media' && 'Lost Inbound Potential vs. Active Social Media Revenue:'}
              {activeTab === 'custom-web' && 'Current Website Revenue vs. Sub-Second Speed Lift:'}
            </span>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[17px]">
                <span className="text-red-300 font-medium">
                  {activeTab === 'ai-voice' && 'Lost to Voicemail (Unanswered Inbound Calls):'}
                  {activeTab === 'social-media' && 'Lost Inbound Revenue (Zero Consistent Social Presence):'}
                  {activeTab === 'custom-web' && 'Current Website Revenue (Slow Load Times):'}
                </span>
                <span className="font-mono font-bold tabular-nums text-red-400">
                  {activeTab === 'ai-voice' && `-$${voiceCalculations.annualLostRevenue.toLocaleString()} / yr`}
                  {activeTab === 'social-media' && `-$${socialMediaCalculations.annualGrossSocialRevenue.toLocaleString()} / yr`}
                  {activeTab === 'custom-web' && `$${webCalculations.baselineAnnualRevenue.toLocaleString()} / yr`}
                </span>
              </div>

              <div className="w-full bg-zinc-900 rounded-full h-3 overflow-hidden p-0.5 border border-white/10">
                <div
                  className="h-full rounded-full transition-all duration-300 bg-red-500"
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[17px]">
                <span className="text-white font-bold">
                  {activeTab === 'ai-voice' && 'Total Voice Revenue (Inbound Answering + Outbound Sales):'}
                  {activeTab === 'social-media' && 'Gross Social Pipeline (Turnkey Content Engine):'}
                  {activeTab === 'custom-web' && 'High-Speed Website Pipeline (+22% Lift):'}
                </span>
                <span className="font-mono text-[#00F5D4] font-bold tabular-nums">
                  {activeTab === 'ai-voice' && `+$${voiceCalculations.annualTotalVoiceRevenue.toLocaleString()} / yr`}
                  {activeTab === 'social-media' && `+$${socialMediaCalculations.annualGrossSocialRevenue.toLocaleString()} / yr`}
                  {activeTab === 'custom-web' && `+$${Math.round(webCalculations.baselineAnnualRevenue + webCalculations.annualWebRevenueLift).toLocaleString()} / yr`}
                </span>
              </div>

              <div className="w-full bg-zinc-900 rounded-full h-3 overflow-hidden p-0.5 border border-white/10">
                <div className="bg-[#00F5D4] h-full rounded-full transition-all duration-300" style={{ width: '100%' }} />
              </div>

              <div className="flex items-center justify-end pt-1">
                <span className="text-[17px] font-mono text-[#00F5D4] font-bold">
                  {activeTab === 'ai-voice' && `+${voiceCalculations.annualInboundJobs} Inbound & +${voiceCalculations.annualOutboundDeals} Outbound Deals / Year`}
                  {activeTab === 'social-media' && `+${socialMediaCalculations.annualCustomers} Paying Clients Generated / Year`}
                  {activeTab === 'custom-web' && `+${webCalculations.optimizedConvRate}% Projected Conversion`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* HERO BOTTOM-LINE IMPACT BANNER (Updates Dynamically to the Active Tab!) */}
        <div className="p-6 sm:p-8 rounded-2xl bg-black/80 border-2 border-[#FE5000]/60 shadow-xl shadow-[#FE5000]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[18px] font-mono font-bold text-[#FE5000] uppercase tracking-wide block">
              {activeTab === 'ai-voice' && 'AI Voice & Outbound Sales Net Annual Impact:'}
              {activeTab === 'social-media' && 'Social Media Engine Net Annual Profit Lift:'}
              {activeTab === 'custom-web' && 'Fast Custom Web Net Annual Revenue Lift:'}
            </span>
            <span className="text-[17px] text-zinc-200 block">
              {activeTab === 'ai-voice' && 'Net annual profit from 24/7 call answering and proactive outbound sales, after all usage costs.'}
              {activeTab === 'social-media' && 'Net annual profit generated from consistent multi-platform content, after all retainer fees.'}
              {activeTab === 'custom-web' && 'Net Year 1 extra revenue generated after the one-time build fee.'}
            </span>
          </div>

          <span className="text-4xl sm:text-5xl font-extrabold font-mono text-[#FE5000] tabular-nums whitespace-nowrap self-start md:self-auto">
            {activeTab === 'ai-voice' && `+$${Math.round(voiceCalculations.annualNetRecapturedRevenue).toLocaleString()} / yr`}
            {activeTab === 'social-media' && `+$${Math.round(socialMediaCalculations.annualNetSocialProfit).toLocaleString()} / yr`}
            {activeTab === 'custom-web' && `+$${Math.round(webCalculations.netWebFirstYearLift).toLocaleString()} / yr`}
          </span>
        </div>

        {/* 4 Supporting Financial Metrics (2-cols on mobile, 4-cols on desktop for perfect balance) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {activeTab === 'ai-voice' && (
            <>
              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Inbound Saved</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  +{voiceCalculations.annualInboundJobs} / yr
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Outbound Won</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  +{voiceCalculations.annualOutboundDeals} / yr
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Payback Period</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  {voiceCalculations.paybackDays} Days
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Return Multiple</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-[#00F5D4] block truncate tabular-nums">
                  {voiceCalculations.recoveryMultiplier}x ROI
                </span>
              </div>
            </>
          )}

          {activeTab === 'social-media' && (
            <>
              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Monthly Leads</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  +{socialMediaCalculations.monthlyLeads} / mo
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">New Clients</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  +{socialMediaCalculations.annualCustomers} / yr
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Payback Period</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  {socialMediaCalculations.paybackDays} Days
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Return Multiple</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-[#00F5D4] block truncate tabular-nums">
                  {socialMediaCalculations.roiMultiplier}x ROI
                </span>
              </div>
            </>
          )}

          {activeTab === 'custom-web' && (
            <>
              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">New Inquiries</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  +{webCalculations.monthlyIncrementalConversions} / mo
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">New Clients</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  +{webCalculations.annualIncrementalConversions} / yr
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Payback Period</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-white block truncate tabular-nums">
                  {webCalculations.paybackDays} Days
                </span>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-1.5 sm:space-y-2 flex flex-col justify-center">
                <span className="text-[17px] text-zinc-300 font-medium block truncate">Return Multiple</span>
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-mono text-[#00F5D4] block truncate tabular-nums">
                  {webCalculations.roiMultiplier}x ROI
                </span>
              </div>
            </>
          )}
        </div>

        {/* SERVICE-SPECIFIC ACCELERATION ROW (Tailored specifically to active tab) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#051332] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 service-acceleration-card transition-all">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              {activeTab === 'ai-voice' && <SolarMotionIcon icon={BotBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="float" />}
              {activeTab === 'social-media' && <SolarMotionIcon icon={ChartSquareBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />}
              {activeTab === 'custom-web' && <SolarMotionIcon icon={CodeBoldDuotoneIcon} size={22} color="#FE5000" secondaryColor="#DFDFE3" motionType="pulse" />}
              <span className="text-[18px] font-bold text-white">
                {activeTab === 'ai-voice' && 'Total Inbound Answering + Outbound Sales Capture:'}
                {activeTab === 'social-media' && 'Turnkey Social Media & Multi-Platform Growth Engine:'}
                {activeTab === 'custom-web' && 'Sub-Second Custom Web Architecture & Conversion Lift:'}
              </span>
            </div>

            <p className="text-[17px] text-zinc-300">
              {activeTab === 'ai-voice' && 'Every missed call picked up in under 2 rings plus proactive high-ticket outbound sales follow-up.'}
              {activeTab === 'social-media' && 'Consistent high-authority video reels and graphics distributed across your social networks.'}
              {activeTab === 'custom-web' && 'Mobile-first, lightning-fast architecture turning existing site traffic into confirmed inquiries.'}
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-[#00F5D4] tabular-nums whitespace-nowrap block">
              {activeTab === 'ai-voice' && `+$${Math.round(voiceCalculations.annualNetRecapturedRevenue).toLocaleString()} / yr`}
              {activeTab === 'social-media' && `+$${Math.round(socialMediaCalculations.annualNetSocialProfit).toLocaleString()} / yr`}
              {activeTab === 'custom-web' && `+$${Math.round(webCalculations.netWebFirstYearLift).toLocaleString()} / yr`}
            </span>
            <span className="text-[17px] font-mono text-zinc-400 block">
              {activeTab === 'ai-voice' && `${voiceCalculations.paybackDays} Day Payback • ${voiceCalculations.recoveryMultiplier}x Return`}
              {activeTab === 'social-media' && `${socialMediaCalculations.paybackDays} Day Payback • ${socialMediaCalculations.roiMultiplier}x Return`}
              {activeTab === 'custom-web' && `${webCalculations.paybackDays} Day Payback • ${webCalculations.roiMultiplier}x Return`}
            </span>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleExportCfoCase}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#FE5000] text-black font-extrabold text-[18px] hover:bg-[#FE5000]/90 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg shadow-[#FE5000]/25 active:scale-[0.98]"
          >
            <span>Book 30-Min Strategy Call with This Estimate</span>
            <AltArrowRightBoldDuotoneIcon size={20} className="shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-[17px] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
          >
            {copiedSummary ? (
              <>
                <CheckCircleBoldDuotoneIcon size={20} className="text-[#00F5D4] shrink-0" />
                <span className="text-[#00F5D4]">Estimate Copied to Clipboard</span>
              </>
            ) : (
              <>
                <CopyBoldDuotoneIcon size={20} className="text-zinc-300 shrink-0" />
                <span>Copy Financial Summary</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3. Implementation Roadmap (Dynamic 3 Stages matching the Active Service) */}
      <section className="p-8 sm:p-10 rounded-3xl bg-[#071D49]/40 border border-white/15 backdrop-blur-md space-y-8">
        <div className="border-b border-white/10 pb-5 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            {deploymentRoadmaps[activeTab].title}
          </h2>
          <p className="text-[17px] sm:text-[18px] text-zinc-200 mt-2 leading-relaxed">
            {deploymentRoadmaps[activeTab].description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deploymentRoadmaps[activeTab].stages.map((stageItem, index) => {
            const IconComponent = stageItem.icon;
            return (
              <div key={index} className="p-6 sm:p-7 rounded-2xl bg-black/50 border border-white/10 space-y-4 flex flex-col">
                <div className={`w-12 h-12 rounded-xl bg-white/10 border border-white/15 ${stageItem.iconColor} flex items-center justify-center font-bold mx-auto`}>
                  <SolarMotionIcon icon={IconComponent} size={26} color="currentColor" motionType="float" />
                </div>

                <div className="text-center pb-3 border-b border-white/10">
                  <h3 className="text-xl font-bold font-heading text-white">
                    {stageItem.stage}
                  </h3>
                  <span className="text-[17px] text-[#00F5D4] font-semibold mt-1 block">
                    {stageItem.badge}
                  </span>
                </div>

                <ul className="space-y-3 text-[17px] text-zinc-200 text-left pt-1 flex-1">
                  {stageItem.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <CheckCircleBoldDuotoneIcon size={18} className="text-[#FE5000] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
