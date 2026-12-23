import React, { useState } from 'react';
import { 
  CheckCircleBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon, 
  AltArrowDownBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon,
  BuildingsBoldDuotoneIcon,
  CloseCircleBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  StarsBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { ServicePageSpec, ServiceId } from '../types';
import StickyContentWrapper from './ui/sticky-content-wrapper';
import { ParallaxScrollFeatureSection } from './ui/parallax-scroll-feature-section';
import { VoiceAgentsParallaxSection } from './ui/voice-agents-parallax-section';
import { BusinessIntelligencePortal } from './ui/business-intelligence-portal';
import Dashboard from './ui/dashboard-4';
import { generateAuditPdfReport } from '../utils/pdfGenerator';
import { executeWebsiteScan } from '../utils/scannerService';
import { Carousel07 } from './ui/carousel-07';
import { COMPANY_PHONE, COMPANY_PHONE_TEL } from '../config/company';

interface ServicePageTemplateProps {
  spec: ServicePageSpec;
  onOpenBooking: (serviceId?: ServiceId) => void;
  onNavigateToPricing?: () => void;
}

const AD_VIDEO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1200&auto=format&fit=crop',
    title: 'High-Ticket Service Transformation Story',
    description: 'Direct-response narrative showcasing client results with an instant consultation call to action.',
    badge: 'Video Creative 01',
    youtubeId: 'EngW7tLk63c'
  },
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    title: 'Emergency Service & Trust Verification',
    description: 'High-urgency problem-solving angle proving rapid response times and local customer satisfaction guarantees.',
    badge: 'Video Creative 02',
    youtubeId: 'L_LUpnjgPso'
  },
  {
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    title: 'Founder Insight & Category Leadership',
    description: 'Authentic thought leadership explaining why outdated methods fail and how the new approach wins.',
    badge: 'Video Creative 03',
    youtubeId: '9bZkp7q19f0'
  },
  {
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    title: 'Customer Experience & Walkthrough',
    description: 'Frictionless step-by-step visual demonstration taking prospects through the entire seamless client journey.',
    badge: 'Video Creative 04',
    youtubeId: 'jNQXAC9IVRw'
  }
];

const RELATED_SERVICES_MAP: Record<string, { id: ServiceId; title: string; outcome: string; link: string }[]> = {
  'custom-web': [
    {
      id: 'ai-agents',
      title: '24/7 AI Voice Receptionists',
      outcome: 'Answer incoming calls around the clock on the first ring, eliminate missed voicemail leads, and book consultations directly onto your calendar.',
      link: '/services/ai-agents'
    },
    {
      id: 'automations-workflows',
      title: '60-Second Lead Response Automations',
      outcome: 'Send new website inquiries an instant two-way text response in under 60 seconds to increase conversation rates up to 391%.',
      link: '/services/automations-workflows'
    }
  ],
  'ai-agents': [
    {
      id: 'custom-web',
      title: 'Custom Web Design & Marketing Backend',
      outcome: 'Sub-second mobile websites connected directly to your calendar booking and customer tracking systems with zero recurring seat fees.',
      link: '/services/custom-web'
    },
    {
      id: 'automations-workflows',
      title: '60-Second Lead Response Automations',
      outcome: 'Connect website forms, phone lines, and SMS follow-up workflows so every prospect receives an immediate response.',
      link: '/services/automations-workflows'
    }
  ],
  'social-distribution': [
    {
      id: 'ad-video',
      title: 'Direct-Response Video Ad Production',
      outcome: 'Scroll-stopping video ads with high-converting three-second hooks engineered to lower cost per lead across Meta, YouTube, and TikTok.',
      link: '/services/ad-video'
    },
    {
      id: 'ad-management',
      title: 'Paid Search & Social Ad Management',
      outcome: 'Managed Google and Meta advertising campaigns with daily budget optimization and high-intent local audience targeting.',
      link: '/services/ad-management'
    }
  ],
  'ad-video': [
    {
      id: 'ad-management',
      title: 'Paid Search & Social Ad Management',
      outcome: 'Deploy high-converting video creative into targeted Google, Meta, and YouTube campaigns with continuous split-testing.',
      link: '/services/ad-management'
    },
    {
      id: 'social-distribution',
      title: 'Done-For-You Social Media Authority Engine',
      outcome: 'Turn one monthly 60-minute interview into 30 short-form video reels and daily organic distribution across all major platforms.',
      link: '/services/social-distribution'
    }
  ],
  'ad-management': [
    {
      id: 'custom-web',
      title: 'Custom Web Design & Marketing Backend',
      outcome: 'Route paid ad traffic to custom landing pages built for sub-second speed and seamless calendar booking to maximize return on ad spend.',
      link: '/services/custom-web'
    },
    {
      id: 'business-intelligence',
      title: 'Real-Time Revenue & ROI Dashboards',
      outcome: 'Unify ad spend, phone calls, and closed CRM revenue on one live Looker Studio screen to track exact cost per client acquisition.',
      link: '/services/business-intelligence'
    }
  ],
  'enterprise-strategy': [
    {
      id: 'custom-web',
      title: 'Custom Web Design & Marketing Backend',
      outcome: 'Back executive offer packaging with high-converting digital infrastructure that validates premium pricing and commands market trust.',
      link: '/services/custom-web'
    },
    {
      id: 'business-intelligence',
      title: 'Real-Time Revenue & ROI Dashboards',
      outcome: 'Track executive KPIs, marketing margins, and pipeline velocity on unified executive dashboards with live 15-minute data sync.',
      link: '/services/business-intelligence'
    }
  ],
  'automations-workflows': [
    {
      id: 'ai-agents',
      title: '24/7 AI Voice Receptionists',
      outcome: 'Pair instant text follow-up with intelligent voice receptionists to capture every incoming phone call and after-hours inquiry.',
      link: '/services/ai-agents'
    },
    {
      id: 'custom-web',
      title: 'Custom Web Design & Marketing Backend',
      outcome: 'Connect automated workflows directly into a fast, custom web platform with built-in customer tracking and zero seat fees.',
      link: '/services/custom-web'
    }
  ],
  'business-intelligence': [
    {
      id: 'ad-management',
      title: 'Paid Search & Social Ad Management',
      outcome: 'Combine live dashboard tracking with daily campaign optimization to focus advertising capital on the most profitable keywords.',
      link: '/services/ad-management'
    },
    {
      id: 'automations-workflows',
      title: '60-Second Lead Response Automations',
      outcome: 'Monitor response velocity and pipeline conversion while automated sequences handle immediate client follow-up.',
      link: '/services/automations-workflows'
    }
  ]
};

export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  spec,
  onOpenBooking,
  onNavigateToPricing
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="w-full bg-transparent text-white">
      
      {/* 1. EXECUTIVE HERO SECTION */}
      <section className="relative pt-24 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#071D49] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-80 h-80 bg-[#FE5000]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-5xl space-y-6">
            <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-[17px] text-[#A2A2A8]">
              <a href="/" className="hover:text-white transition-colors cursor-pointer">
                Home
              </a>
              <span className="text-[#64748B] text-[15px]" aria-hidden="true">&gt;</span>
              <a href="/services" className="hover:text-white transition-colors cursor-pointer">
                Services
              </a>
              <span className="text-[#64748B] text-[15px]" aria-hidden="true">&gt;</span>
              <span className="text-[#FE5000] font-medium" aria-current="page">
                {spec.shortTitle || spec.title}
              </span>
            </nav>

            <h1 className="hero-headline site-headline-h1 text-white max-w-4xl">
              {spec.heroOutcomeHeadline}
            </h1>

            <p className="site-subheadline text-[#DFDFE3] max-w-3xl">
              {spec.heroTwoSentenceValueProp}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id={`hero-call-now-${spec.id}`}
                onClick={() => onOpenBooking(spec.id)}
                className="btn-glossy-navy px-8 py-4 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 group active:scale-[0.98] whitespace-nowrap w-full sm:w-auto cursor-pointer"
              >
                <span>Schedule Call</span>
                <AltArrowRightBoldDuotoneIcon size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('pricing');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-glossy-navy px-8 py-4 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
              >
                <span>View Pricing Tiers</span>
              </button>

              <a
                href={COMPANY_PHONE_TEL}
                className="px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-[17px] border border-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto font-mono-code card-hover-elevate"
              >
                <PhoneCallingRoundedBoldDuotoneIcon size={18} color="#FE6030" />
                <span>Call {COMPANY_PHONE}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE MILESTONE-DRIVEN EXECUTION PROCESS (RIGHT BELOW HERO) */}
      <section className="bg-transparent relative">
        <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-4">
          <h2 className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 font-extrabold font-exo tracking-tight text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-tight">
            <span>Discovery</span>
            <span className="text-[#FE5000] font-normal">&rarr;</span>
            <span>Architecture</span>
            <span className="text-[#FE5000] font-normal">&rarr;</span>
            <span>Deployment</span>
            <span className="text-[#FE5000] font-normal">&rarr;</span>
            <span>Optimization</span>
          </h2>
          <p className="text-[17px] sm:text-lg md:text-xl font-worksans text-[#DFDFE3] max-w-4xl mx-auto leading-relaxed">
            A disciplined, milestone-driven execution process engineered for complete transparency, zero guesswork, and absolute scope control from kickoff to final launch.
          </p>
        </div>

        {/* For custom-web: Sticky Interactive Process with Bespoke Architecture & Killer CRM Engine */}
        {spec.id === 'custom-web' ? (
          <div className="pb-16">
            <StickyContentWrapper />
          </div>
        ) : (
          <div className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {spec.executionSteps.map((step, idx) => (
                <div 
                  key={idx} 
                  className="p-7 rounded-2xl bg-[#071D49] border border-white/10 hover:border-[#FE5000]/60 transition-all duration-300 flex flex-col justify-between group hover:shadow-[0_0_30px_rgba(254,80,0,0.15)] hover:-translate-y-1 h-full"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <span className="text-[17px] font-bold font-mono-code px-3 py-1 rounded bg-[#FE5000]/10 text-[#FE5000] border border-[#FE5000]/20 uppercase tracking-wider shrink-0">
                        Step 0{idx + 1}
                      </span>
                      <span className="text-[17px] font-mono-code px-3 py-1 rounded bg-[#000000] text-[#DFDFE3] border border-white/10 shrink-0 whitespace-nowrap">
                        {step.duration}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold font-exo text-white leading-snug group-hover:text-[#FE5000] transition-colors min-h-[58px] flex items-center">
                      {step.title}
                    </h3>

                    <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans min-h-[78px]">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-white/10 space-y-3">
                    <span className="text-[17px] font-bold font-mono-code text-[#FE5000] uppercase tracking-wider block">
                      Deliverables:
                    </span>
                    <ul className="space-y-2">
                      {step.deliverables.map((d, i) => (
                        <li key={i} className="text-[17px] text-white flex items-start gap-2.5">
                          <CheckCircleBoldDuotoneIcon size={18} className="text-[#FE5000] shrink-0 mt-0.5" />
                          <span className="leading-relaxed text-[#DFDFE3] group-hover:text-white transition-colors">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 3. INTERACTIVE VISUAL SHOWCASE (FOR SERVICES WITH LIVE DEMOS) */}
      {spec.id === 'ai-agents' && (
        <section className="bg-transparent relative">
          <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <Dashboard 
              onOpenBooking={() => onOpenBooking(spec.id)} 
              onDownloadPDF={async (domain) => {
                const target = domain || '2XceL.net';
                const scan = await executeWebsiteScan(target);
                await generateAuditPdfReport(scan);
              }} 
            />
          </div>
          <VoiceAgentsParallaxSection />
        </section>
      )}

      {spec.id === 'social-distribution' && (
        <section className="bg-transparent relative">
          <ParallaxScrollFeatureSection />
        </section>
      )}

      {spec.id === 'ad-video' && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="site-headline-h2 text-white">
                Performance Video Creative That Converts
              </h2>
              <p className="site-subheadline text-[#DFDFE3]">
                Direct-response video angles engineered to command attention on mobile feeds, build instant trust, and lower customer acquisition costs.
              </p>
            </div>
            <Carousel07 slides={AD_VIDEO_SLIDES} className="max-w-6xl mx-auto" />
          </div>
        </section>
      )}

      {spec.id === 'business-intelligence' && (
        <section className="bg-transparent relative">
          <BusinessIntelligencePortal />
        </section>
      )}

      {/* 4. REAL-WORLD INDUSTRY PLAYBOOKS (THE SEAL-THE-DEAL ENGINE) */}
      {spec.playbooks && spec.playbooks.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative">
          <div className="max-w-7xl mx-auto space-y-14">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="site-headline-h2 text-white">
                Proven Industry Playbooks: Real Scenarios That Deliver Results
              </h2>
              <p className="site-subheadline text-[#DFDFE3]">
                Explore how organizations in demanding industries deploy this system to capture market share, increase customer conversion, and drive bottom-line profit.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {spec.playbooks.map((playbook, idx) => (
                <div
                  key={idx}
                  className="p-7 sm:p-8 rounded-2xl bg-gradient-to-b from-[#071D49] to-[#041230] border border-white/10 hover:border-[#FE5000]/50 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-[0_0_30px_rgba(254,80,0,0.15)] h-full"
                >
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/10 min-h-[76px]">
                      <div className="p-2.5 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/20 text-[#FE5000] shrink-0">
                        <SolarMotionIcon icon={BuildingsBoldDuotoneIcon} size={24} color="#FE6030" motionType="float" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-exo text-white leading-snug">
                        {playbook.industry}
                      </h3>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[17px] font-bold font-mono-code text-[#FE5000] uppercase tracking-wider block">
                        The Operational Challenge:
                      </span>
                      <p className="text-[17px] sm:text-lg text-[#DFDFE3] leading-relaxed font-worksans min-h-[84px]">
                        {playbook.scenario}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <span className="text-[17px] font-bold font-mono-code text-white uppercase tracking-wider block">
                        The 2XceL Deployment:
                      </span>
                      <p className="text-[17px] sm:text-lg text-white font-medium leading-relaxed font-worksans min-h-[84px]">
                        {playbook.howItWorks}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="p-4 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/30 space-y-1.5">
                      <span className="text-[17px] font-mono-code font-bold text-[#FE5000] uppercase tracking-wider block">
                        Measurable Result:
                      </span>
                      <p className="text-[17px] sm:text-lg font-bold text-white font-worksans leading-snug">
                        {playbook.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Transparent Pricing Callout Card */}
            <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#071D49] via-[#041230] to-[#071D49] border border-[#FE5000]/40 shadow-[0_0_35px_rgba(254,80,0,0.15)] flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center lg:text-left max-w-2xl">
                <h3 className="text-2xl sm:text-3xl font-bold font-exo text-white">
                  Transparent Pricing Built For Measurable Growth
                </h3>
                <p className="text-[17px] sm:text-lg text-[#DFDFE3] leading-relaxed font-worksans">
                  All 8 services feature transparent pricing tiers, bundled savings, and custom ROI modeling on our dedicated pricing page.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('pricing');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-glossy-navy w-full sm:w-auto px-7 py-4 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>View Pricing Tiers Below</span>
                  <AltArrowRightBoldDuotoneIcon size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onOpenBooking(spec.id)}
                  className="btn-glossy-navy w-full sm:w-auto px-7 py-4 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Schedule Call</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. OPERATIONAL TRANSFORMATION MATRIX */}
      {spec.transformation && spec.transformation.length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#000000] relative">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="site-headline-h2 text-white">
                Operational Transformation: Previous Friction vs. The 2XceL System
              </h2>
              <p className="site-subheadline text-[#DFDFE3]">
                Compare the everyday operational bottlenecks in this category against our engineered architecture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {spec.transformation.map((item, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-2xl bg-[#071D49]/70 border border-white/10 flex flex-col justify-between space-y-6 card-hover-elevate h-full"
                >
                  <div className="space-y-4">
                    <div className="space-y-2 pb-4 border-b border-white/10">
                      <div className="flex items-center gap-2 text-rose-400 font-bold text-[17px]">
                        <CloseCircleBoldDuotoneIcon size={20} className="shrink-0" />
                        <span>Previous Limitation</span>
                      </div>
                      <h3 className="text-xl font-bold font-exo text-white leading-snug">
                        {item.beforeStatus}
                      </h3>
                      <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans">
                        {item.beforePain}
                      </p>
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2 text-[#FE5000] font-bold text-[17px]">
                        <CheckCircleBoldDuotoneIcon size={20} className="shrink-0" />
                        <span>2XceL Engineered Outcome</span>
                      </div>
                      <h3 className="text-xl font-bold font-exo text-white leading-snug">
                        {item.afterStatus}
                      </h3>
                      <p className="text-[17px] text-white font-medium leading-relaxed font-worksans">
                        {item.afterGain}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. DEDICATED SERVICE PRICING TIERS */}
      {spec.pricingTiers && spec.pricingTiers.length > 0 && (
        <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#000000] relative scroll-mt-24">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="site-headline-h2 text-white">
                Transparent Pricing Tiers & Deliverables
              </h2>
              <p className="site-subheadline text-[#DFDFE3]">
                Clear deliverables, dedicated engineering support, and zero hidden platform markups.
              </p>
            </div>

            <div className={`grid grid-cols-1 ${spec.pricingTiers.length === 2 ? 'md:grid-cols-2 max-w-4xl' : 'md:grid-cols-2 lg:grid-cols-3'} gap-8 items-stretch mx-auto`}>
              {spec.pricingTiers.map((tier, idx) => {
                const isHighlight = tier.isPopular;
                return (
                  <div
                    key={idx}
                    className={`p-8 rounded-2xl flex flex-col justify-between border transition-all duration-300 card-hover-elevate ${
                      isHighlight
                        ? 'bg-gradient-to-b from-[#071D49] to-[#041230] border-[#FE5000]/60 shadow-[0_0_35px_rgba(254,80,0,0.2)]'
                        : 'bg-[#071D49]/70 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold font-exo text-white">
                          {tier.name}
                        </h3>
                        {tier.unitDescription && (
                          <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans">
                            {tier.unitDescription}
                          </p>
                        )}
                      </div>

                      {/* Pricing Display */}
                      <div className="py-4 border-y border-white/10 space-y-1">
                        {tier.flatFee ? (
                          <div className="space-y-0.5">
                            <span className="text-3xl sm:text-4xl font-extrabold font-exo text-white">
                              ${tier.flatFee.toLocaleString()}
                            </span>
                            <span className="block text-[17px] text-[#DFDFE3] font-medium">
                              One-time investment
                            </span>
                          </div>
                        ) : tier.setupFee !== undefined && tier.monthlyFee !== undefined ? (
                          <div className="space-y-1">
                            <div className="flex items-baseline gap-2">
                              <span className="text-3xl sm:text-4xl font-extrabold font-exo text-white">
                                +${tier.monthlyFee.toLocaleString()}
                              </span>
                              <span className="text-[17px] text-[#DFDFE3]">/ month</span>
                            </div>
                            <span className="block text-[17px] text-[#FE5000] font-semibold">
                              ${tier.setupFee.toLocaleString()} setup fee
                            </span>
                          </div>
                        ) : tier.monthlyFee ? (
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl sm:text-4xl font-extrabold font-exo text-white">
                              ${tier.monthlyFee.toLocaleString()}
                            </span>
                            <span className="text-[17px] text-[#DFDFE3]">/ month</span>
                          </div>
                        ) : (
                          <span className="text-2xl font-extrabold font-exo text-white">
                            Custom Retainer
                          </span>
                        )}
                      </div>

                      {/* Deliverables Checklist */}
                      <div className="space-y-3">
                        <span className="text-[17px] font-bold font-mono-code text-[#FE5000] uppercase tracking-wider block">
                          Included Deliverables:
                        </span>
                        <ul className="space-y-3">
                          {tier.features.slice(0, 6).map((feat, fIdx) => (
                            <li key={fIdx} className="text-[17px] text-white flex items-start gap-3">
                              <CheckCircleBoldDuotoneIcon size={20} className="text-[#FE5000] shrink-0 mt-0.5" />
                              <span className="leading-relaxed text-[#DFDFE3]">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-8 mt-6 border-t border-white/10">
                      <button
                        onClick={() => onOpenBooking(spec.id)}
                        className={`w-full py-4 px-6 rounded-xl font-bold text-[17px] transition-all flex items-center justify-center gap-2 cursor-pointer ${
                          isHighlight
                            ? 'bg-[#FE5000] hover:bg-[#FE5000]/90 text-[#000000] shadow-[0_0_25px_-5px_rgba(254,80,0,0.4)] btn-shimmer'
                            : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                        }`}
                      >
                        <span>{tier.ctaText || 'Select Plan & Schedule Kickoff'}</span>
                        <AltArrowRightBoldDuotoneIcon size={20} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. FAQ ACCORDION (OBJECTION HANDLING) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="site-headline-h2 text-white">
              Frequently Asked Questions
            </h2>
            <p className="site-subheadline text-[#DFDFE3]">
              Direct answers to the most common questions leaders ask before moving forward.
            </p>
          </div>

          <div className="space-y-4">
            {spec.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx} 
                  className="rounded-2xl bg-[#071D49] border border-white/10 overflow-hidden transition-all hover:border-[#FE5000]/40"
                >
                  <button
                    id={`faq-accordion-btn-${spec.id}-${idx}`}
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span className="font-extrabold font-exo text-white text-lg sm:text-xl leading-snug">
                      {faq.question}
                    </span>
                    <AltArrowDownBoldDuotoneIcon className={`w-6 h-6 text-[#FE5000] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 text-[17px] sm:text-lg font-worksans text-[#DFDFE3] leading-relaxed border-t border-white/5 animate-in fade-in duration-150 whitespace-pre-line">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CONNECTED GROWTH SOLUTIONS (INTERNAL LINK EQUITY & TOPICAL AUTHORITY) */}
      {RELATED_SERVICES_MAP[spec.id] && RELATED_SERVICES_MAP[spec.id].length > 0 && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative border-t border-white/5">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="text-center space-y-3">
              <h2 className="site-headline-h2 text-white">
                Connected Growth Systems
              </h2>
              <p className="site-subheadline text-[#DFDFE3] max-w-2xl mx-auto">
                Explore complementary growth engines designed to connect directly with your core operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {RELATED_SERVICES_MAP[spec.id].map((related) => (
                <a
                  key={related.id}
                  href={related.link}
                  className="p-8 rounded-2xl bg-[#071D49] border border-white/10 hover:border-[#FE5000]/50 transition-all group flex flex-col justify-between space-y-4 cursor-pointer card-hover-elevate"
                >
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-bold font-exo text-white group-hover:text-[#FE5000] transition-colors flex items-center justify-between">
                      <span>{related.title}</span>
                      <AltArrowRightBoldDuotoneIcon size={22} className="text-[#FE5000] group-hover:translate-x-1 transition-transform shrink-0" />
                    </h3>
                    <p className="text-[17px] font-worksans text-[#DFDFE3] leading-relaxed">
                      {related.outcome}
                    </p>
                  </div>
                  <div className="pt-2 text-[17px] font-bold text-[#FE5000] flex items-center gap-2">
                    <span>Explore System Specifications</span>
                    <AltArrowRightBoldDuotoneIcon size={18} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. HIGH-CONVERTING BOTTOM CONVERSION BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="site-headline-h2 text-white leading-tight text-center mx-auto">
            {spec.conversionHeadline}
          </h2>

          <p className="site-subheadline text-[#DFDFE3] max-w-2xl mx-auto leading-relaxed">
            {spec.conversionSubtext}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id={`bottom-book-strategy-${spec.id}`}
              onClick={() => onOpenBooking(spec.id)}
              className="btn-glossy-navy w-full sm:w-auto px-8 py-4 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 group active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <span>Schedule Call</span>
              <AltArrowRightBoldDuotoneIcon size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('pricing');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-glossy-navy w-full sm:w-auto px-8 py-4 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>View Pricing Tiers</span>
            </button>

            <a
              href={COMPANY_PHONE_TEL}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-[17px] border border-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer font-mono-code card-hover-elevate"
            >
              <PhoneCallingRoundedBoldDuotoneIcon size={18} color="#FE6030" />
              <span>Call {COMPANY_PHONE}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
