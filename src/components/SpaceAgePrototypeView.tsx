import React, { useState, useEffect, useRef } from 'react';
import { 
  AltArrowRightBoldDuotoneIcon, 
  FileDownloadBoldDuotoneIcon,
  CloseCircleBoldDuotoneIcon,
  CheckCircleBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  ServerBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  ClockCircleBoldDuotoneIcon,
  RoundAltArrowDownBoldDuotoneIcon,
  LayersMinimalisticBoldDuotoneIcon,
  VideocameraRecordBoldDuotoneIcon,
  Pulse2BoldDuotoneIcon,
  StarsBoldDuotoneIcon,
  BagBoldDuotoneIcon,
  PhoneCallingRoundedBoldDuotoneIcon,
  CodeBoldDuotoneIcon,
  BotBoldDuotoneIcon,
  LayersBoldDuotoneIcon,
  ChartSquareBoldDuotoneIcon,
  GitBranchBoldDuotoneIcon,
  GlobeBoldDuotoneIcon,
  AltArrowDownBoldDuotoneIcon,
  Sun2BoldDuotoneIcon,
  MoonStarsBoldDuotoneIcon
} from '@solar-icons/react';
import { ArrowUpRight, ArrowRight, PhoneCall } from 'lucide-react';
import { ServiceLivingArtPlayer } from './remotion/ServiceLivingArtPlayer';
import { ZenAtmosphericShaderCanvas } from './ui/ZenAtmosphericShaderCanvas';
import { CapabilityLanesMarquee } from './ui/CapabilityLanesMarquee';
import { OurWorkShowcase } from './ui/OurWorkShowcase';
import { TechStackAuditHub } from './TechStackAuditHub';
import { SpaceAgeServicePricingSlide } from './ui/SpaceAgeServicePricingSlide';
import { HexagonDigitalToolsSection, StorefrontInteractiveHexCanvas } from './ui/HexagonDigitalToolsSection';
import { ServiceId } from '../types';
import { DIGITAL_PRODUCTS } from '../data/digitalStoreData';
import {
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  COMPANY_EMAIL,
  COMPANY_LOCATION,
} from '../config/company';
import {
  SUPPORTED_LANGUAGES,
  getStoredLanguage,
  setWebsiteLanguage,
} from '../utils/languageService';

// Space-age background images
import smartSitesImg from '../assets/images/smart_sites_improved_1789974204762.jpg';
import voiceAgentsImg from '../assets/images/voice_agents_1789973989924.jpg';
import socialMediaEngineImg from '../assets/images/social_media_engine_1789974340115.jpg';
import digitalMediaImg from '../assets/images/digital_media_v2_1789975600_1789975584140.jpg';
import customAgentsImg from '../assets/images/service_05_ad_management.jpg';
import marketingPlansImg from '../assets/images/service_06_digital_marketing.jpg';
import automationWorkflowsImg from '../assets/images/service_07_automations_workflows.jpg';
import businessIntelligenceImg from '../assets/images/service_08_business_intelligence.jpg';

interface SpaceAgePrototypeViewProps {
  onOpenCheckout?: (params: { serviceId: ServiceId; packageId: string; packageName: string; setupPrice: number; monthlyPrice: number; billingType: 'one-time' | 'monthly' | 'hybrid'; summary: string; maintenanceAddon?: { title: string; price: number; description: string; }; }) => void;
  onOpenBooking: (
    serviceId?: ServiceId,
    leadData?: { fullName?: string; email?: string; phone?: string; website?: string; notes?: string; }
  ) => void;
  onNavigateToService?: (serviceId: ServiceId) => void;
  onNavigateToPricing?: (serviceId?: ServiceId) => void;
  onNavigateToStore?: () => void;
  onReturnToHome?: () => void;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onOpenVoice?: () => void;
  onOpenCrm?: () => void;
}

interface ServiceChapter {
  id: ServiceId;
  number: string;
  title: string;
  headline: string;
  visionTagline: string;
  overview: string;
  howItOperates: string;
  theOutcome: string;
  scopeChips: string[];
  useRemotion: boolean;
  bgImage: string | null;
  whatWeDo: string;
  howWeDoIt: string[];
  deliverables: string[];
  techStack: string;
  timeline: string;
  sla: string;
}

const MODULE_TO_SERVICE: Record<string, string> = {
  'module-01': 'custom-web',
  'module-02': 'ai-agents',
  'module-03': 'social-distribution',
  'module-04': 'ad-video',
  'module-05': 'ad-management',
  'module-06': 'enterprise-strategy',
  'module-07': 'automations-workflows',
  'module-08': 'business-intelligence',
};

export const SpaceAgePrototypeView: React.FC<SpaceAgePrototypeViewProps> = ({
  onOpenBooking,
  onOpenCheckout,
  onNavigateToPricing,
  onNavigateToStore,
  theme = 'dark',
  onToggleTheme,
  onOpenVoice,
  onOpenCrm,
}) => {
  // Flagship store products for the bottom launchpad
  const flagshipProducts = DIGITAL_PRODUCTS.slice(0, 4);

  // Active section tracking for navigation
  const [activeSectionId, setActiveSectionId] = useState<string>('hero');

  // Interactive narrative phase tracking for each service card (0: Vision, 1: Architecture, 2: Outcome & Scope)
  const [activeCardBeats, setActiveCardBeats] = useState<Record<string, number>>({});
  const lastBeatScrollTimeRef = useRef<number>(0);

  const setCardBeat = (serviceId: string, beatIndex: number) => {
    setActiveCardBeats((prev) => ({
      ...prev,
      [serviceId]: Math.max(0, Math.min(2, beatIndex)),
    }));
  };

  // Full specifications deep-dive modal state
  const [inspectingService, setInspectingService] = useState<ServiceChapter | null>(null);

  // Active pricing sweep slide state (sweeps slide left to reveal dedicated pricing)
  const [activePricingSlide, setActivePricingSlide] = useState<ServiceId | null>(null);

  // Card hover state to pause auto-advancing text when user is reading
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);

  // Slide 02 (#about) Large Center Hexagon Story Context State
  const [aboutHexIndex, setAboutHexIndex] = useState<number>(0);
  const [isAboutHexHovered, setIsAboutHexHovered] = useState<boolean>(false);

  const aboutHexContexts = [
    {
      tabLabel: 'Unified System',
      headline: 'Connected From Click to Close',
      body: 'Mismatched tools and disjointed agencies cost you momentum. We eliminate the gaps by building your entire digital operation in-house, fully unified, deeply custom, and built to perform.',
      primaryStroke: '#FE5000',
      secondaryStroke: '#00B0FF',
      glowColor: 'rgba(254, 80, 0, 0.55)',
    },
    {
      tabLabel: 'Built In-House',
      headline: 'One Dedicated Team Under One Roof',
      body: 'Other agencies hand your project off to disconnected freelancers and generic templates. We custom-build your website, paid ads, voice reception, and follow-up workflows together so every part drives revenue.',
      primaryStroke: '#00B0FF',
      secondaryStroke: '#FE5000',
      glowColor: 'rgba(0, 176, 255, 0.55)',
    },
    {
      tabLabel: '60-Second Response',
      headline: 'Every Lead Answered in Seconds',
      body: 'Ad spend is wasted when calls go to voicemail or web forms sit overnight. Our systems greet callers after hours, reply to inquiries in under 60 seconds, and book qualified appointments directly onto your calendar.',
      primaryStroke: '#38BDF8',
      secondaryStroke: '#FE5000',
      glowColor: 'rgba(56, 189, 248, 0.55)',
    },
    {
      tabLabel: 'Proven ROI',
      headline: 'Measured by Booked Clients and Sales',
      body: 'You never have to guess which marketing dollars are working. We track every ad click, phone call, and form submission all the way to closed revenue inside one live dashboard you own completely.',
      primaryStroke: '#FE5000',
      secondaryStroke: '#38BDF8',
      glowColor: 'rgba(254, 80, 0, 0.55)',
    },
  ];

  useEffect(() => {
    if (isAboutHexHovered || activeSectionId !== 'about') return;
    const timer = window.setInterval(() => {
      setAboutHexIndex((prev) => (prev + 1) % aboutHexContexts.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [isAboutHexHovered, activeSectionId, aboutHexContexts.length]);

  // Auto-advance service card story beats every 5.5 seconds (pauses on hover)
  useEffect(() => {
    const activeServiceId = MODULE_TO_SERVICE[activeSectionId];
    if (!activeServiceId || isCardHovered || activePricingSlide !== null) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveCardBeats((prev) => {
        const curr = prev[activeServiceId] || 0;
        return {
          ...prev,
          [activeServiceId]: (curr + 1) % 3,
        };
      });
    }, 5500);

    return () => window.clearInterval(timer);
  }, [activeSectionId, isCardHovered, activePricingSlide]);

  // Footer governance modal & multi-language selector state
  const [activeLegalModal, setActiveLegalModal] = useState<string | null>(null);
  const [languageMenuOpen, setLanguageMenuOpen] = useState<boolean>(false);
  const [currentLang, setCurrentLang] = useState<string>(() => getStoredLanguage());
  const activeLanguageObj =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  const handleSelectLanguage = (langCode: string) => {
    setCurrentLang(langCode);
    setLanguageMenuOpen(false);
    setWebsiteLanguage(langCode);
  };

  const footerLegalDocs: Record<string, { title: string; content: string[] }> = {
    privacy: {
      title: 'Privacy & Data Protection Policy',
      content: [
        '2XceL Digital Media operates with a strict commitment to client privacy and customer data protection.',
        'We never sell, rent, or share your business records, lead lists, or customer inquiries with third parties.',
        'All customer form submissions and ad conversion events are encrypted before transmission.',
        'Your website, CRM connections, and AI voice agents run inside dedicated accounts owned by your business.',
      ],
    },
    terms: {
      title: 'Terms of Service & Retainers',
      content: [
        'Clear Project Milestones: Custom website builds operate under fixed project scopes with a 50% kickoff deposit and 50% upon approved launch.',
        'Dedicated Monthly Retainers: Monthly growth and automation retainers renew every 30 days and can be canceled anytime with standard 30-day written notice.',
        'Direct Platform Ownership: You maintain direct ownership and billing control over your own software accounts (such as your domain, CRM, Google Ads, or Meta Ads).',
      ],
    },
    trust: {
      title: 'Client Ownership & Transparency',
      content: [
        'Code & Asset Ownership: Upon final payment, your business owns your website code, video creative, ad accounts, and workflows outright with zero agency lock-in.',
        'Live Reporting Transparency: Clients receive 24/7 access to live Looker Studio dashboards showing ad spend, phone calls, and booked appointments.',
        'Speed & Reliability: Websites are hosted on global edge servers built for fast mobile loading speeds.',
      ],
    },
    security: {
      title: 'Security & Compliance Standards',
      content: [
        'End-to-End Encryption: Every website and customer booking form is protected by strict HTTPS security certificates and firewall protection.',
        'Protected Account Access: Client logins and software keys are stored in isolated, encrypted environments with strict access controls.',
        'Privacy Law Alignment: All websites, call recording disclosures, and SMS follow-ups are configured to comply with modern consumer privacy standards.',
      ],
    },
  };

  // Brand Color Rotation for Text Block Animation across Service Chapters
  const serviceHeadlineColors = [
    '#199FF8', // 01 Web Design: Azure Blue
    '#FE5000', // 02 Voice Agents: Orange
    '#FFFFFF', // 03 Social Media: White
    '#199FF8', // 04 Video Production: Azure Blue
    '#FE5000', // 05 Ad Management: Orange
    '#FFFFFF', // 06 Digital Marketing: White
    '#199FF8', // 07 Automations: Azure Blue
    '#FE5000', // 08 Business Intelligence: Orange
  ];

  // The 8 Full-Page Service Modules: Holistic Strategic Positioning & Unified Scope Architecture
  const serviceChapters: ServiceChapter[] = [
    {
      id: 'custom-web',
      number: '01',
      title: 'Custom Web Design & CRM Integration',
      headline: 'Custom Web Design',
      visionTagline: 'Collaborative Bespoke Design & Brand Elevation',
      overview: 'Your website is the digital flagship of your business. We take the time to listen and deeply understand your vision, your market, and your ideal clients, translating your goals into a bespoke, visually stunning web application. Every layout is custom-designed from scratch to elevate your market authority, reflect your brand identity, and make an unforgettable first impression.',
      howItOperates: 'World-class visual design must be matched with flawless execution. We engineer fast, intuitive experiences where every interaction feels natural and effortless. From responsive layouts that look immaculate on any smartphone to sub-second nationwide loading and instant calendar bookings, your site functions as a high-performance business engine.',
      theOutcome: 'You gain a premium digital asset that your team is proud to share and that prospects trust immediately, turning everyday visitors into high-value client relationships with zero technical friction.',
      scopeChips: [
        'Bespoke Visual Identity',
        'Sub-Second React Architecture',
        'Direct CRM & Calendar Sync',
        'Automated Text Confirmations'
      ],
      useRemotion: false,
      bgImage: smartSitesImg,
      whatWeDo: 'We design bespoke, high-speed digital flagships tailored to your exact vision and customer journey.',
      howWeDoIt: [
        'Collaborative Blueprint: We align on your brand identity, ideal clients, and primary conversion path.',
        'Custom Web Architecture: Hand-coded in React for sub-second mobile speed and responsive elegance.',
        'Frictionless CRM Integration: Inquiries connect directly to your calendar with automated confirmations.'
      ],
      deliverables: [
        'Custom React and Vite website with zero slow third-party plugins',
        'Fast loading speed nationwide on mobile and desktop',
        'Direct connection to your CRM and calendar (GoHighLevel, HubSpot, Salesforce)',
        'Automated text and email lead confirmations with instant sales alerts'
      ],
      techStack: 'React, TypeScript, Tailwind CSS, Vite, Cloudflare Global Edge, Make.com',
      timeline: '14 to 21 Business Days from blueprint approval',
      sla: 'Sub-1.0s Load Speed and priority launch support'
    },
    {
      id: 'ai-agents',
      number: '02',
      title: '24/7 AI Voice Agents',
      headline: 'AI Voice Agents',
      visionTagline: 'Polished 24/7 Brand Ambassador Trained On Your Exact Business Voice',
      overview: 'First impressions define your close rate. We build and deploy intelligent, natural-sounding voice agents trained on your exact business voice, services, pricing ranges, and common customer questions, ensuring every prospective client speaks to a polished, knowledgeable brand ambassador day or night.',
      howItOperates: 'Connected seamlessly to your existing business phone numbers, your voice agent answers on the first ring with natural conversation. It qualifies callers, books confirmed appointments directly onto your team calendar, and transfers high-priority urgent calls to your staff with live text summaries.',
      theOutcome: 'You permanently eliminate missed calls, busy signals, and voicemail drop-offs, capturing every high-intent lead after hours and during peak call volume while your team stays focused on core operations.',
      scopeChips: [
        'Custom Brand Voice Training',
        '24/7 First-Ring Phone Coverage',
        'Real-Time Calendar Booking',
        'Live Priority Call Transfer'
      ],
      useRemotion: false,
      bgImage: voiceAgentsImg,
      whatWeDo: 'We train intelligent, natural voice agents that represent your brand and capture leads around the clock.',
      howWeDoIt: [
        'Voice & Brand Training: Configured with your exact service knowledge base and qualifying criteria.',
        'Live Calendar Routing: Callers schedule confirmed bookings directly into your team calendars.',
        'Emergency Transfer: High-value opportunities route straight to your mobile devices with summaries.'
      ],
      deliverables: [
        'Custom voice agent trained on your services, pricing, and FAQs',
        'Seamless connection to your existing business phone number',
        'Real-time Google, Outlook, and CRM calendar appointment booking',
        'Live call transfer protocol for urgent inquiries with text transcript'
      ],
      techStack: 'Vapi, Retell AI, ElevenLabs Natural Voices, Business Phone Routing, CRM Sync',
      timeline: '10 to 14 Business Days including voice training and testing',
      sla: 'Natural conversational flow, call recording, and 24/7 line monitoring'
    },
    {
      id: 'social-distribution',
      number: '03',
      title: 'Done-For-You Social Media Authority Engine',
      headline: 'Social Media Engine',
      visionTagline: 'Done-For-You Brand Omnipresence & Market Leadership',
      overview: 'Inconsistent posting and generic graphics weaken your brand authority and lose market share. We partner with you to extract your real expertise, client wins, and industry insights, transforming your knowledge into high-production video assets that position you as the undisputed authority in your market.',
      howItOperates: 'From a single 60-minute recorded interview each month, our creative team scripts, edits, captions, and designs 30 vertical video reels and branded multi-slide carousels. We handle end-to-end scheduling and distribution across Instagram, TikTok, YouTube Shorts, Facebook, and LinkedIn with zero daily hassle for you.',
      theOutcome: 'Your brand stays top-of-mind with prospective clients in your market every single day of the month, establishing deep authority while requiring only one hour of your leadership team.',
      scopeChips: [
        'One Monthly Executive Recording',
        '30 Polished Vertical Video Reels',
        'Branded Multi-Slide Carousels',
        'Turnkey Multi-Platform Publishing'
      ],
      useRemotion: false,
      bgImage: socialMediaEngineImg,
      whatWeDo: 'We engineer turnkey content engines that keep your brand omnipresent and build authentic industry leadership.',
      howWeDoIt: [
        'Strategic Monthly Interview: One 60-minute executive session captures a full month of authority content.',
        'Cinematic Polish & Motion: Vertical reels styled with dynamic captions, sound design, and custom brand graphics.',
        'Multi-Channel Distribution: Daily publishing synchronized across all major video and professional platforms.'
      ],
      deliverables: [
        '30 vertical short-form video reels with dynamic captions and audio polish',
        '8 branded multi-slide carousels designed for saves and local shares',
        'Full monthly scheduling across Instagram, TikTok, YouTube, Facebook, and LinkedIn',
        'Monthly growth report tracking reach, profile visits, and inbound inquiries'
      ],
      techStack: 'Adobe Premiere Pro, After Effects, Multi-Channel Publishing Suite, Notion Hub',
      timeline: 'Monthly recurring sprint starting within 5 days of recording',
      sla: '30 custom assets delivered and scheduled every month'
    },
    {
      id: 'ad-video',
      number: '04',
      title: 'Direct-Response Video Ad Production',
      headline: 'Video Ad Production',
      visionTagline: 'Cinematic Creative Engineered For Immediate Buyer Action',
      overview: 'Flat, generic advertisements get scrolled past without making an impression or driving action. We script, produce, and polish cinema-grade video advertisements designed to stop the scroll, articulate your unique value proposition, and compel prospective clients to take immediate action.',
      howItOperates: 'We write multiple psychological opening hooks per campaign to capture buyer attention in the first three seconds. Every creative asset combines proof-driven scripting with cinematic color grading, custom sound design, dynamic captions, and licensed commercial audio, delivered in vertical and widescreen formats for all platforms.',
      theOutcome: 'You substantially lower your customer acquisition costs and build immediate trust with cold audiences, turning casual viewers into high-intent sales inquiries.',
      scopeChips: [
        'Multi-Hook Direct-Response Scripts',
        '4K Cinema Color & Sound Grading',
        'Vertical (9:16) & Widescreen (16:9)',
        'High-Converting Thumbnail Packs'
      ],
      useRemotion: false,
      bgImage: digitalMediaImg,
      whatWeDo: 'We produce high-impact direct-response video assets built to capture buyer attention and drive conversions.',
      howWeDoIt: [
        'Psychological Ad Hooks: Five tailored opening hooks per campaign to capture targeted market interest.',
        'Proof-Driven Narratives: Clear problem-solving scripts with compelling demonstrations and direct calls to action.',
        'Platform-Ready Exports: Full delivery in 9:16 vertical and 16:9 widescreen formats for Meta, YouTube, and TikTok.'
      ],
      deliverables: [
        '5 direct-response video ads with alternate 3-second opening hooks',
        'Vertical (9:16) and widescreen (16:9) exports for all ad platforms',
        'Licensed commercial audio, captions, and custom sound design',
        'High-contrast thumbnail variations built to boost click-through rates'
      ],
      techStack: '4K Cinema Production Suite, Frame.io Review Portal, Color Grading Suite',
      timeline: '7 to 10 Business Days per creative batch',
      sla: 'Includes two revision rounds and full commercial broadcast rights'
    },
    {
      id: 'ad-management',
      number: '05',
      title: 'Paid Search & Social Ad Management',
      headline: 'Paid Ad Management',
      visionTagline: 'Precision Acquisition Architecture Built For Predictable ROAS',
      overview: 'Unoptimized campaigns and untracked ad budgets burn capital without delivering predictable growth. We architect, launch, and actively manage targeted digital advertising systems across Google Search, Meta, and YouTube built strictly around qualified lead acquisition and scalable return on investment.',
      howItOperates: 'We put your offers directly in front of buyers actively searching for your services today, routing every ad click to dedicated, high-converting offer pages. Our team monitors and tunes campaigns daily, cutting wasted keyword spend, testing new creatives, and doubling down on winning audiences.',
      theOutcome: 'You establish a dependable customer acquisition pipeline with transparent cost-per-lead economics, giving you the confidence to scale ad spend profitably.',
      scopeChips: [
        'High-Intent Buyer Search Targeting',
        'Dedicated Offer Landing Pages',
        'Daily Bid & Budget Optimization',
        'End-to-End CRM Revenue Tracking'
      ],
      useRemotion: false,
      bgImage: customAgentsImg,
      whatWeDo: 'We manage high-precision paid advertising campaigns focused strictly on qualified acquisition and measurable ROI.',
      howWeDoIt: [
        'High-Intent Targeting: Positioning your services in front of active in-market buyers ready to hire.',
        'Dedicated Conversion Pages: Custom landing pages crafted to turn ad clicks into booked calls.',
        'Daily Performance Optimization: Constant monitoring to eliminate wasted spend and scale winning ad sets.'
      ],
      deliverables: [
        'Full Google Search campaign build with negative keyword protection',
        'Meta and YouTube conversion campaigns with retargeting audiences',
        'End-to-end call and form tracking connected directly to your CRM',
        'Weekly executive summary showing cost per lead and booked sales'
      ],
      techStack: 'Google Ads, Meta Business Manager, Call & Lead Tracking, Looker Studio',
      timeline: 'Campaign launch in 7 days followed by daily optimization',
      sla: 'Daily budget monitoring and active creative optimization'
    },
    {
      id: 'enterprise-strategy',
      number: '06',
      title: 'Fractional CMO & Offer Strategy',
      headline: 'Fractional CMO Strategy',
      visionTagline: 'Executive Growth Leadership & High-Ticket Offer Architecture',
      overview: 'Fragmented marketing tactics fail to build real brand equity or enterprise value. We step into your business to provide senior marketing leadership, aligning your market positioning, service packaging, pricing models, and client touchpoints into a unified engine built for high-margin expansion.',
      howItOperates: 'We conduct an exhaustive audit of your client journey, restructure your core packages to command premium contract values, and lead your team through focused 90-day growth sprints. You receive bi-weekly executive strategy sessions, KPI scorecards, and continuous Slack leadership guidance.',
      theOutcome: 'You gain decisive senior marketing direction, stronger pricing leverage, and a clear execution roadmap that increases revenue and profit margins without hiring an expensive full-time executive.',
      scopeChips: [
        '90-Day Executive Growth Roadmap',
        'Premium Offer & Pricing Restructure',
        'Bi-Weekly Strategy KPI Reviews',
        'Direct Leadership Slack Channel'
      ],
      useRemotion: false,
      bgImage: marketingPlansImg,
      whatWeDo: 'We provide senior marketing leadership, package restructuring, and executive direction to accelerate revenue growth.',
      howWeDoIt: [
        'Full Funnel Audit: Comprehensive review of your close rates, margins, and acquisition bottlenecks.',
        'High-Value Packaging: Restructuring your services into commanding, premium-priced packages.',
        '90-Day Sprints: Clear bi-weekly execution priorities aligning marketing and sales to financial targets.'
      ],
      deliverables: [
        'Complete 90-Day Growth Roadmap with weekly revenue milestones',
        'Restructured service packages, pricing tiers, and sales scripts',
        'Bi-weekly executive strategy and KPI review sessions',
        'Direct Slack or Teams channel for ongoing leadership guidance'
      ],
      techStack: 'Miro Strategy Boards, Executive KPI Scorecards, Revenue Modeling',
      timeline: 'Onboarding immediately with 90-day roadmap delivered in 10 days',
      sla: 'Direct executive communication during business hours'
    },
    {
      id: 'automations-workflows',
      number: '07',
      title: '60-Second Lead Follow-Up Automations',
      headline: 'Workflow Automations',
      visionTagline: 'Frictionless Operational Pipelines Connecting Lead To Close',
      overview: 'Repetitive manual work and slow responses waste valuable hours and lose deals to competitors. We architect seamless backend automation pipelines that bridge your website, phone lines, scheduling tools, and CRM, ensuring every prospect is engaged and processed in real time.',
      howItOperates: 'The moment a new inquiry arrives, our system dispatches a personalized two-way text confirmation within 60 seconds, schedules automated reminder sequences to eliminate appointment no-shows, and syncs all lead data directly to your sales team with instant mobile notifications.',
      theOutcome: 'Responding within 60 seconds increases lead conversion by up to 391%, while your team saves hours of manual follow-up and data entry every week.',
      scopeChips: [
        'Sub-60-Second Lead Autoresponder',
        'Automated Calendar Reminders',
        'Real-Time CRM Data Synchronization',
        'Instant Mobile Sales Alerts'
      ],
      useRemotion: false,
      bgImage: automationWorkflowsImg,
      whatWeDo: 'We build frictionless automation pipelines that bridge your tools, automate follow-ups, and accelerate lead conversion.',
      howWeDoIt: [
        'Bottleneck Identification: Pinpointing manual handoffs and inquiry delays that risk lost revenue.',
        'Instant Multi-Channel Texting: Automated two-way text responses triggered within 60 seconds of inquiry.',
        'Show-Up Optimization: Reliable calendar confirmation and reminder sequences preventing cancellations.'
      ],
      deliverables: [
        'Turnkey Make.com multi-step lead routing and follow-up workflows',
        'Instant two-way text auto-responder triggered in under 60 seconds',
        'Automated calendar confirmation, reminder, and reschedule sequences',
        'Full CRM pipeline synchronization with instant team notifications'
      ],
      techStack: 'Make.com Enterprise, Business SMS Routing, CRM Connectors, Google Workspace',
      timeline: 'Built and live-tested within 7 to 10 Business Days',
      sla: 'Sub-60-second lead response speed with automated system alerts'
    },
    {
      id: 'business-intelligence',
      number: '08',
      title: 'Real-Time Revenue & ROI Dashboards',
      headline: 'Business Intelligence',
      visionTagline: 'Unified Executive Command Dashboards Built For Clear Decisions',
      overview: 'Operating without unified data leads to blind decisions and wasted capital. We build custom, real-time executive analytics dashboards in Looker Studio that bring your advertising channels, website metrics, phone tracking, and closed bank revenue together under one clean command center.',
      howItOperates: 'We link Google Ads, Meta Ads, GA4, call tracking, and your CRM into automated data conduits that refresh every 15 minutes. Every closed client deal is attributed back to the exact campaign, ad creative, and search term that generated it, accessible anywhere on desktop or mobile.',
      theOutcome: 'You eliminate marketing guesswork and gain complete financial transparency, knowing exactly which channels generate profit so you can scale with total confidence.',
      scopeChips: [
        'Single-Screen Executive Dashboard',
        'Automated Ad & Analytics Pipelines',
        'Click-to-Close Revenue Attribution',
        '15-Minute Real-Time Data Refresh'
      ],
      useRemotion: false,
      bgImage: businessIntelligenceImg,
      whatWeDo: 'We build real-time executive analytics dashboards that unify your marketing metrics and bank revenue on one screen.',
      howWeDoIt: [
        'Unified Data Connectors: Linking ads, website analytics, call logs, and CRM into one live pipeline.',
        'Closed-Loop Attribution: Matching actual revenue deposits directly to originating campaigns and keywords.',
        'Single-Screen Command: Live 15-minute refreshing executive summaries built for rapid decision-making.'
      ],
      deliverables: [
        'Custom single-screen Looker Studio executive revenue dashboard',
        'Automated connections to Google Ads, Meta Ads, GA4, and your CRM',
        'Closed-deal attribution matching bank revenue to specific ad campaigns',
        'Mobile-ready executive view for checking daily performance anywhere'
      ],
      techStack: 'Looker Studio, Google BigQuery, Automated Ad Connectors, CRM Sync',
      timeline: 'Configured and verified within 10 to 14 Business Days',
      sla: '15-minute automatic refresh rate and real-time revenue tracking'
    }
  ];

  // All scrollable section IDs for intersection tracking
  const allSectionIds = [
    'hero',
    'about',
    'our-work',
    'audit-hub',
    'module-01',
    'module-02',
    'module-03',
    'module-04',
    'module-05',
    'module-06',
    'module-07',
    'module-08',
    'digital-store',
    'site-footer',
  ];

  // Main Page Sets for the Scalloped Left Vertical Navbar (with Solar Icons)
  // Note: The 2X Favicon at the top serves as the Homepage ('hero') button.
  const primaryPageSets = [
    { id: 'about', label: 'What We Do', icon: LayersMinimalisticBoldDuotoneIcon },
    { id: 'our-work', label: 'Our Work', icon: VideocameraRecordBoldDuotoneIcon },
    { id: 'audit-hub', label: 'Tech Stack Audit', icon: Pulse2BoldDuotoneIcon },
    { id: 'module-01', label: '8 Core Services', icon: StarsBoldDuotoneIcon, isServicesGroup: true },
    { id: 'digital-store', label: 'Digital Store', icon: BagBoldDuotoneIcon },
  ];

  // Individual icons for the 8 Service Modules flyout
  const serviceModuleNavItems = [
    { id: 'module-01', label: '01 · Web Design', icon: CodeBoldDuotoneIcon },
    { id: 'module-02', label: '02 · Voice Agents', icon: BotBoldDuotoneIcon },
    { id: 'module-03', label: '03 · Social Media', icon: LayersBoldDuotoneIcon },
    { id: 'module-04', label: '04 · Video Production', icon: VideocameraRecordBoldDuotoneIcon },
    { id: 'module-05', label: '05 · Ad Management', icon: ChartSquareBoldDuotoneIcon },
    { id: 'module-06', label: '06 · Digital Marketing', icon: ShieldCheckBoldDuotoneIcon },
    { id: 'module-07', label: '07 · Automations', icon: GitBranchBoldDuotoneIcon },
    { id: 'module-08', label: '08 · Business Intelligence', icon: ServerBoldDuotoneIcon },
  ];


  // Clean URL Route Mapping for the Published Space-Age Architecture
  const SECTION_TO_PATH: Record<string, string> = {
    'hero': '/',
    'about': '/what-we-do',
    'our-work': '/our-work',
    'audit-hub': '/audit',
    'module-01': '/services/custom-web',
    'module-02': '/services/ai-agents',
    'module-03': '/services/social-distribution',
    'module-04': '/services/ad-video',
    'module-05': '/services/ad-management',
    'module-06': '/services/enterprise-strategy',
    'module-07': '/services/automations-workflows',
    'module-08': '/services/business-intelligence',
    'digital-store': '/store',
    'site-footer': '/contact',
  };

  const getSectionFromPath = (pathname: string): string => {
    const [pathOnly] = pathname.split('?');
    const clean = pathOnly.replace(/^\/+|\/+$/g, '').trim().toLowerCase();
    if (!clean || clean === 'home' || clean === 'space-age') return 'hero';
    if (clean === 'what-we-do' || clean === 'about') return 'about';
    if (clean === 'our-work' || clean === 'case-studies' || clean === 'portfolio') return 'our-work';
    if (clean === 'audit' || clean === 'tech-stack' || clean === 'scanner' || clean === 'diagnostic' || clean === 'roi-calculator' || clean === 'calculator' || clean === 'roi') return 'audit-hub';
    if (clean === 'store' || clean === 'digital-store' || clean === 'tools') return 'digital-store';
    if (clean === 'services' || clean === 'core-services') return 'module-01';
    if (clean === 'pricing') return 'module-01';
    if (clean.startsWith('services/') || clean.startsWith('service/')) {
      const srvId = clean.replace(/^services?\//, '');
      const srvToModule: Record<string, string> = {
        'custom-web': 'module-01',
        'web': 'module-01',
        'smart-sites': 'module-01',
        'ai-agents': 'module-02',
        'voice-agents': 'module-02',
        'ai-voice-agents': 'module-02',
        'social-distribution': 'module-03',
        'social': 'module-03',
        'ad-video': 'module-04',
        'video': 'module-04',
        'ad-management': 'module-05',
        'enterprise-strategy': 'module-06',
        'marketing-plan': 'module-06',
        'strategy': 'module-06',
        'automations-workflows': 'module-07',
        'automations': 'module-07',
        'automation': 'module-07',
        'business-intelligence': 'module-08',
        'bi': 'module-08',
      };
      return srvToModule[srvId] || 'module-01';
    }
    return 'hero';
  };

  // Ref to prevent scroll listener from overwriting activeSectionId during smooth programmatic scroll
  const programmaticScrollTimeoutRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const rafGlideIdRef = useRef<number | null>(null);
  const targetSectionIdRef = useRef<string>('hero');
  const glideStartTimeRef = useRef<number>(0);
  const glideEndTimeRef = useRef<number>(0);
  const lastGlideDirectionRef = useRef<number>(1);
  const lastWheelEventTimeRef = useRef<number>(0);
  const lastWheelAbsDeltaRef = useRef<number>(0);
  const lastWheelDirectionRef = useRef<number>(1);
  const scrollSettleTimerRef = useRef<number | null>(null);
  const lastRawScrollYRef = useRef<number>(0);
  const lastScrollDirectionRef = useRef<number>(1);
  const isTouchingRef = useRef<boolean>(false);
  const activePricingSlideRef = useRef<ServiceId | null>(activePricingSlide);
  const activeCardBeatsRef = useRef<Record<string, number>>({});
  const activeSectionIdRef = useRef<string>(activeSectionId);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const isVideoModalOpenRef = useRef<boolean>(false);

  useEffect(() => {
    isVideoModalOpenRef.current = isVideoModalOpen;
  }, [isVideoModalOpen]);

  useEffect(() => {
    activePricingSlideRef.current = activePricingSlide;
    if (activePricingSlide !== null) {
      const srv = serviceChapters.find((s) => s.id === activePricingSlide);
      if (srv) {
        const targetId = `module-${srv.number}`;
        const targetTop = getStaticSectionTop(targetId);
        setDocumentScrollY(targetTop);
        targetSectionIdRef.current = targetId;
        setActiveSectionId(targetId);
      }
    }
  }, [activePricingSlide]);

  useEffect(() => {
    activeCardBeatsRef.current = activeCardBeats;
  }, [activeCardBeats]);

  useEffect(() => {
    activeSectionIdRef.current = activeSectionId;
  }, [activeSectionId]);

  const [scrolledServiceColumns, setScrolledServiceColumns] = useState<Record<string, boolean>>({});

  // Compute true static document offset for each sticky section using non-sticky anchor nodes (with cumulative height fallback)
  const getStaticSectionTop = (targetId: string): number => {
    const anchorEl = document.getElementById(`anchor-${targetId}`);
    if (anchorEl && anchorEl.offsetTop >= 0) {
      return anchorEl.offsetTop;
    }
    let accumulatedTop = 0;
    for (const sectionId of allSectionIds) {
      if (sectionId === targetId) {
        return accumulatedTop;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        accumulatedTop += el.offsetHeight;
      }
    }
    return 0;
  };

  const getCurrentScrollY = (): number => {
    return Math.max(
      window.scrollY || 0,
      document.documentElement?.scrollTop || 0,
      document.body?.scrollTop || 0
    );
  };

  const setDocumentScrollY = (y: number) => {
    window.scrollTo(0, y);
    if (document.scrollingElement) {
      document.scrollingElement.scrollTop = y;
    }
    document.documentElement.scrollTop = y;
  };

  // Custom 60fps Silk-Cubic Magnetic Glide Engine (smoothly glides & locks each full-screen section in place)
  const smoothGlideToSection = (targetId: string, customDurationMs?: number) => {
    const targetTop = getStaticSectionTop(targetId);
    const startY = getCurrentScrollY();
    const distance = targetTop - startY;

    targetSectionIdRef.current = targetId;
    setActiveSectionId(targetId);

    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current);
      scrollSettleTimerRef.current = null;
    }

    if (rafGlideIdRef.current !== null) {
      window.cancelAnimationFrame(rafGlideIdRef.current);
      rafGlideIdRef.current = null;
    }

    if (Math.abs(distance) < 3) {
      setDocumentScrollY(targetTop);
      isProgrammaticScrollRef.current = false;
      glideEndTimeRef.current = performance.now();
      return;
    }

    isProgrammaticScrollRef.current = true;
    lastGlideDirectionRef.current = distance >= 0 ? 1 : -1;
    const startTime = performance.now();
    glideStartTimeRef.current = startTime;

    const viewportH = Math.max(1, window.innerHeight);
    const screenSpanRatio = Math.min(2, Math.abs(distance) / viewportH);
    const duration =
      customDurationMs ??
      Math.round(380 + screenSpanRatio * 150);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Silky cubic ease-out: immediate responsive takeoff, cushioned lock-in at exact section top
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const nextY = startY + distance * easeOutCubic;

      setDocumentScrollY(nextY);
      lastRawScrollYRef.current = nextY;

      if (progress < 1) {
        rafGlideIdRef.current = window.requestAnimationFrame(step);
      } else {
        setDocumentScrollY(targetTop);
        lastRawScrollYRef.current = targetTop;
        rafGlideIdRef.current = null;
        isProgrammaticScrollRef.current = false;
        glideEndTimeRef.current = performance.now();
      }
    };

    rafGlideIdRef.current = window.requestAnimationFrame(step);
  };

    // Direct deep-link section glide on initial mount (with hash fallback)
  useEffect(() => {
    const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').trim().toLowerCase()
      || window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    const targetSection = getSectionFromPath(rawPath);

    if (targetSection === 'hero') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
      targetSectionIdRef.current = 'hero';
      setActiveSectionId('hero');
    } else {
      // Allow DOM layout to complete, then glide directly to target section
      const timer = setTimeout(() => {
        smoothGlideToSection(targetSection, 550);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, []);

  // Listen to browser Back and Forward history events (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const targetSection = getSectionFromPath(window.location.pathname);
      smoothGlideToSection(targetSection, 550);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically synchronize clean URL and document title when active section settles
  useEffect(() => {
    const targetPath = SECTION_TO_PATH[activeSectionId] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.replaceState({ sectionId: activeSectionId }, '', targetPath);
    }
    if (window.location.hash) {
      window.history.replaceState({ sectionId: activeSectionId }, '', targetPath);
    }

    // Maintain stable authoritative document title for SEO stability (avoiding scroll-based title churn)
  }, [activeSectionId]);

  // Full-Screen Section Lock & Smooth Glide Controller (Wheel, Trackpad, Touch & Keyboard)
  useEffect(() => {
    const getNearestSectionIndex = (scrollY: number): number => {
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < allSectionIds.length; i++) {
        const top = getStaticSectionTop(allSectionIds[i]);
        const dist = Math.abs(scrollY - top);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return bestIdx;
    };

    const isNavigationLocked = (): boolean => {
      return (
        activePricingSlideRef.current !== null ||
        isVideoModalOpenRef.current ||
        document.body.dataset.videoModalOpen === 'true' ||
        Boolean(document.getElementById('strategy-booking-modal')) ||
        Boolean(document.getElementById('checkout-settlement-modal')) || Boolean(document.getElementById('specification-inspector-modal'))
      );
    };

    const engageMagneticLockOnSettle = () => {
      if (
        isProgrammaticScrollRef.current ||
        isTouchingRef.current ||
        isNavigationLocked()
      ) {
        return;
      }

      const currentScrollY = getCurrentScrollY();
      const tops = allSectionIds.map((id) => ({ id, top: getStaticSectionTop(id) }));

      for (let i = 0; i < tops.length - 1; i++) {
        const curr = tops[i];
        const next = tops[i + 1];
        if (currentScrollY >= curr.top && currentScrollY <= next.top) {
          const span = Math.max(1, next.top - curr.top);
          const ratio = (currentScrollY - curr.top) / span;

          if (ratio <= 0.008) {
            setDocumentScrollY(curr.top);
            targetSectionIdRef.current = curr.id;
            setActiveSectionId(curr.id);
            return;
          }
          if (ratio >= 0.992) {
            setDocumentScrollY(next.top);
            targetSectionIdRef.current = next.id;
            setActiveSectionId(next.id);
            return;
          }

          // Directional magnetic lock: 2.5% threshold so even a light scroll locks forward into the target section
          const scrollingDown = lastScrollDirectionRef.current >= 0;
          if (scrollingDown) {
            const target = ratio >= 0.025 ? next : curr;
            smoothGlideToSection(target.id, 420);
          } else {
            const target = ratio <= 0.975 ? curr : next;
            smoothGlideToSection(target.id, 420);
          }
          return;
        }
      }
    };

    const handleScroll = () => {
      if (isNavigationLocked()) return;

      const currentScrollY = getCurrentScrollY();
      const deltaY = currentScrollY - lastRawScrollYRef.current;
      if (Math.abs(deltaY) > 1) {
        lastScrollDirectionRef.current = deltaY > 0 ? 1 : -1;
      }
      lastRawScrollYRef.current = currentScrollY;

      if (isProgrammaticScrollRef.current) return;

      const scrollPosition = currentScrollY + window.innerHeight * 0.42;
      for (let i = 0; i < allSectionIds.length; i++) {
        const id = allSectionIds[i];
        const el = document.getElementById(id);
        if (!el) continue;

        const top = getStaticSectionTop(id);
        const height = el.offsetHeight || window.innerHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          targetSectionIdRef.current = id;
          setActiveSectionId(id);
          break;
        }
      }

      if (!isTouchingRef.current && !isNavigationLocked()) {
        if (scrollSettleTimerRef.current !== null) {
          window.clearTimeout(scrollSettleTimerRef.current);
        }
        scrollSettleTimerRef.current = window.setTimeout(() => {
          engageMagneticLockOnSettle();
        }, 95);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const targetEl = e.target as HTMLElement | null;

      // When a video modal, pricing drawer, or booking dialog is active:
      // Allow internal scrolling inside the modal or pricing container,
      // but strictly block any page transitions to adjacent sections.
      if (isNavigationLocked()) {
        let scrollableContainer: HTMLElement | null = null;
        let el: HTMLElement | null = targetEl;

        while (el && el !== document.body && el !== document.documentElement) {
          const style = window.getComputedStyle(el);
          const isScrollable =
            el.getAttribute('data-inner-scroll') === 'true' ||
            el.getAttribute('data-modal-scroll') === 'true' ||
            el.classList.contains('overflow-y-auto') ||
            style.overflowY === 'auto' ||
            style.overflowY === 'scroll';

          if (isScrollable && el.scrollHeight > el.clientHeight + 2) {
            scrollableContainer = el;
            break;
          }
          el = el.parentElement;
        }

        if (scrollableContainer) {
          const atTop = scrollableContainer.scrollTop <= 2;
          const atBottom =
            scrollableContainer.scrollTop + scrollableContainer.clientHeight >=
            scrollableContainer.scrollHeight - 2;

          const canScrollDown = e.deltaY > 0 && !atBottom;
          const canScrollUp = e.deltaY < 0 && !atTop;

          if (canScrollDown || canScrollUp) {
            // Container can scroll internally; let browser scroll it without page gliding
            return;
          }
        }

        // Inner container reached scroll boundary or cursor is over backdrop/headers:
        // Prevent default so background page NEVER glides or scrolls to next page
        e.preventDefault();
        return;
      }

      // Check all scrollable ancestors so nested scroll containers never block parent modal scrolling
      let el: HTMLElement | null = targetEl;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const isScrollableY =
          el.getAttribute('data-inner-scroll') === 'true' ||
          el.classList.contains('overflow-y-auto') ||
          style.overflowY === 'auto' ||
          style.overflowY === 'scroll';
        if (isScrollableY && el.scrollHeight > el.clientHeight + 2) {
          const canScrollDown =
            e.deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2;
          const canScrollUp = e.deltaY < 0 && el.scrollTop > 0;
          if (canScrollDown || canScrollUp) {
            return;
          }
        }
        el = el.parentElement;
      }

      // Prevent partial native wheel steps so the page never stops mid-way between sections
      e.preventDefault();

      const absDelta = Math.abs(e.deltaY);
      if (absDelta < 4) return;

      const now = performance.now();
      const direction: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const dt = now - lastWheelEventTimeRef.current;
      const prevAbsDelta = lastWheelAbsDeltaRef.current;
      const isLineWheel = e.deltaMode === 1;
      const isDirectionChange = direction !== lastWheelDirectionRef.current;
      const isPausedBetweenTicks = dt > 105;
      const isAccelerationSpike = absDelta > prevAbsDelta * 1.3 && absDelta >= 22;

      lastWheelEventTimeRef.current = now;
      lastWheelAbsDeltaRef.current = absDelta;
      lastWheelDirectionRef.current = direction;
      lastScrollDirectionRef.current = direction;

      const currentIdx = isProgrammaticScrollRef.current
        ? Math.max(0, allSectionIds.indexOf(targetSectionIdRef.current))
        : getNearestSectionIndex(getCurrentScrollY());

      const nextIdx = Math.max(
        0,
        Math.min(allSectionIds.length - 1, currentIdx + direction)
      );

      if (nextIdx === currentIdx) {
        // Already at very top or very bottom section; ensure locked cleanly
        smoothGlideToSection(allSectionIds[currentIdx], 260);
        return;
      }

      if (isProgrammaticScrollRef.current) {
        const glideElapsed = now - glideStartTimeRef.current;
        if (isDirectionChange) {
          smoothGlideToSection(allSectionIds[nextIdx], 480);
        } else if (
          (isPausedBetweenTicks || isAccelerationSpike || isLineWheel) &&
          glideElapsed >= 260
        ) {
          smoothGlideToSection(allSectionIds[nextIdx], 480);
        }
        return;
      }

      // Absorb leftover inertial trackpad decay right after a glide completes
      const timeSinceGlideEnd = now - glideEndTimeRef.current;
      if (
        timeSinceGlideEnd < 240 &&
        !isDirectionChange &&
        !isPausedBetweenTicks &&
        !isAccelerationSpike &&
        !isLineWheel
      ) {
        return;
      }

      smoothGlideToSection(allSectionIds[nextIdx], 500);
    };

    let touchStartY = 0;
    let touchScrollableContainer: HTMLElement | null = null;

    const handleTouchStart = (e: TouchEvent) => {
      isTouchingRef.current = true;
      if (e.touches && e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
        let el = e.target as HTMLElement | null;
        touchScrollableContainer = null;
        while (el && el !== document.body && el !== document.documentElement) {
          const style = window.getComputedStyle(el);
          const isScrollable =
            el.getAttribute('data-inner-scroll') === 'true' ||
            el.getAttribute('data-modal-scroll') === 'true' ||
            el.classList.contains('overflow-y-auto') ||
            style.overflowY === 'auto' ||
            style.overflowY === 'scroll';
          if (isScrollable && el.scrollHeight > el.clientHeight + 4) {
            touchScrollableContainer = el;
            break;
          }
          el = el.parentElement;
        }
      }
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current);
        scrollSettleTimerRef.current = null;
      }
      if (rafGlideIdRef.current !== null) {
        window.cancelAnimationFrame(rafGlideIdRef.current);
        rafGlideIdRef.current = null;
        isProgrammaticScrollRef.current = false;
      }
    };

    const handleTouchEnd = () => {
      isTouchingRef.current = false;
      if (isNavigationLocked()) return;
      if (touchScrollableContainer) {
        const atTop = touchScrollableContainer.scrollTop <= 4;
        const atBottom =
          touchScrollableContainer.scrollTop + touchScrollableContainer.clientHeight >=
          touchScrollableContainer.scrollHeight - 6;
        if (!atTop && !atBottom) {
          touchScrollableContainer = null;
          return;
        }
      }
      touchScrollableContainer = null;
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
      scrollSettleTimerRef.current = window.setTimeout(() => {
        engageMagneticLockOnSettle();
      }, 90);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isNavigationLocked()) {
        if (
          e.key === 'ArrowDown' ||
          e.key === 'ArrowUp' ||
          e.key === 'PageDown' ||
          e.key === 'PageUp' ||
          e.key === ' '
        ) {
          const target = e.target as HTMLElement | null;
          const isInput =
            target &&
            (target.tagName === 'INPUT' ||
              target.tagName === 'TEXTAREA' ||
              target.tagName === 'SELECT' ||
              target.isContentEditable);
          if (!isInput) {
            const scrollable = target?.closest(
              '[data-inner-scroll="true"], [data-modal-scroll="true"], .overflow-y-auto'
            ) as HTMLElement | null;
            if (!scrollable) {
              e.preventDefault();
            }
          }
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        const currIdx = Math.max(0, allSectionIds.indexOf(targetSectionIdRef.current));
        const nextIdx = Math.min(allSectionIds.length - 1, currIdx + 1);
        if (nextIdx !== currIdx) {
          smoothGlideToSection(allSectionIds[nextIdx], 500);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const currIdx = Math.max(0, allSectionIds.indexOf(targetSectionIdRef.current));
        const prevIdx = Math.max(0, currIdx - 1);
        if (prevIdx !== currIdx) {
          smoothGlideToSection(allSectionIds[prevIdx], 500);
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll, { capture: true } as EventListenerOptions);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleScroll);
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
      if (rafGlideIdRef.current !== null) {
        window.cancelAnimationFrame(rafGlideIdRef.current);
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    if (programmaticScrollTimeoutRef.current) {
      window.clearTimeout(programmaticScrollTimeoutRef.current);
    }
    smoothGlideToSection(id, 620);
  };

  const isInServicesModules = activeSectionId.startsWith('module-');
  const activeServiceNavItem = serviceModuleNavItems.find((m) => m.id === activeSectionId);

  return (
    <div className="relative w-full bg-black text-white selection:bg-[#FE5000] selection:text-black">
      {/* 0. TOP-RIGHT FLOATING ELLIOT VOICE CONCIERGE BUTTON (AVAILABLE ON EVERY VIEW) */}
      {onOpenVoice && (
        <button
          type="button"
          onClick={onOpenVoice}
          aria-label="Talk to Elliot - 2XceL Senior Growth Concierge"
          className={`fixed top-3 right-3 sm:top-5 sm:right-6 z-[95] flex items-center gap-2.5 p-1 sm:pl-3 sm:pr-4 sm:py-2 rounded-full border transition-all duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer backdrop-blur-xl ${
            theme === 'light'
              ? 'bg-white/95 border-[#FE5000] text-slate-950 shadow-[0_8px_24px_rgba(0,0,0,0.12),0_0_18px_rgba(254,80,0,0.25)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.18),0_0_25px_rgba(254,80,0,0.45)]'
              : 'bg-[#071D49]/90 border-[#FE5000] text-white shadow-[0_8px_24px_rgba(0,0,0,0.85),0_0_18px_rgba(254,80,0,0.35)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.95),0_0_25px_rgba(254,80,0,0.65)]'
          }`}
        >
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#FE5000] via-[#FF7300] to-[#00F5D4] p-0.5 shadow-md">
            <div className={`flex h-full w-full items-center justify-center rounded-full ${theme === 'light' ? 'bg-slate-900' : 'bg-black'}`}>
              <BotBoldDuotoneIcon size={16} className="text-[#FE5000]" />
            </div>
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-black bg-emerald-500" />
            </span>
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className={`font-exo font-bold text-[15px] leading-tight ${theme === 'light' ? 'text-slate-950' : 'text-white'}`}>
                Talk to Elliot
              </span>
              <span className={`px-1.5 py-0.5 rounded-full text-[9.5px] font-mono font-bold tracking-wider uppercase border ${
                theme === 'light'
                  ? 'bg-emerald-500/15 text-emerald-700 border-emerald-500/40'
                  : 'bg-[#00F5D4]/15 text-[#00F5D4] border-[#00F5D4]/40'
              }`}>
                Live
              </span>
            </div>
            <span className={`text-[11.5px] font-medium ${theme === 'light' ? 'text-slate-600' : 'text-zinc-300'}`}>
              Senior Growth Concierge
            </span>
          </div>
        </button>
      )}
      
      {/* 0. LEFT-SIDE SCALLOPED VERTICAL NAVBAR (Tablet & Desktop: hidden sm:flex) */}
      <nav
        aria-label="Primary Page Navigation"
        className="fixed left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-[90] hidden sm:flex flex-col items-center select-none pointer-events-auto"
      >
        <div className="flex flex-col items-center">
          
          {/* TOP NODE: 2X FAVICON HOMEPAGE BUTTON */}
          <div
            className={`relative group transition-all duration-200 p-1 rounded-2xl border-[1.5px] ${
              activeSectionId === 'hero'
                ? 'z-40 border-[#FE5000] bg-[#FE5000]/15 shadow-[0_0_25px_rgba(254,80,0,0.65)] scale-105'
                : 'z-30 border-white/25 bg-black/20 shadow-[0_0_20px_rgba(0,0,0,0.8)]'
            }`}
          >
            <button
              onClick={() => {
                scrollToSection('hero');
                if (window.location.pathname !== '/') {
                  window.history.pushState({ sectionId: 'hero' }, '', '/');
                }
              }}
              aria-label="Homepage"
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-200 flex items-center justify-center cursor-pointer shadow-lg ${
                activeSectionId === 'hero'
                  ? 'btn-glossy-orange ring-2 ring-white/90'
                  : 'bg-[#1E2430] hover:bg-[#252D3D]'
              }`}
            >
              <svg viewBox="0 0 64 64" className="w-8 h-8 sm:w-9 sm:h-9">
                <text
                  x="32"
                  y="45"
                  textAnchor="middle"
                  fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
                  fontSize="36"
                  fontWeight="900"
                  letterSpacing="-1.5"
                >
                  <tspan fill={activeSectionId === 'hero' ? '#FFFFFF' : '#FE5000'}>2</tspan>
                  <tspan fill="#00B0FF">X</tspan>
                </text>
              </svg>
            </button>

            {/* Hover Tooltip */}
            <div className="absolute left-full ml-3.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 translate-x-1 group-hover:translate-x-0 whitespace-nowrap px-3.5 py-1.5 rounded-xl bg-slate-950/95 border border-white/20 text-white font-mono text-[17px] font-bold shadow-2xl">
              Homepage
            </div>
          </div>

          {/* SCALLOPED OVERLAPPING CIRCULAR PAGE SET NODES */}
          {primaryPageSets.map((item, idx) => {
            const isActive = item.isServicesGroup
              ? isInServicesModules
              : activeSectionId === item.id;
            const DisplayIcon =
              item.isServicesGroup && activeServiceNavItem
                ? activeServiceNavItem.icon
                : item.icon;
            const activeServiceNumber =
              item.isServicesGroup && isInServicesModules
                ? activeSectionId.replace('module-', '')
                : null;

            return (
              <div
                key={item.id}
                style={{ zIndex: isActive ? 45 : 25 - idx }}
                className={`relative group hover:!z-50 -mt-2.5 flex items-center transition-all duration-200 ${
                  isActive
                    ? 'p-1 rounded-2xl border-[1.5px] border-[#FE5000] bg-[#FE5000]/15 shadow-[0_0_25px_rgba(254,80,0,0.65)] my-0.5'
                    : ''
                }`}
              >
                <button
                  onClick={() => {
                    scrollToSection(item.id);
                    if (item.id === 'digital-store' && onNavigateToStore) {
                      onNavigateToStore();
                    }
                  }}
                  aria-label={item.label}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-200 flex items-center justify-center cursor-pointer ${
                    isActive
                      ? 'btn-glossy-orange text-white ring-2 ring-white/90 scale-105'
                      : 'bg-[#1E2430] hover:bg-[#262F3F] text-slate-300 hover:text-white shadow-[0_6px_16px_rgba(0,0,0,0.65)]'
                  }`}
                >
                  <DisplayIcon
                    color={isActive ? '#FFFFFF' : '#CBD5E1'}
                    className="w-6 h-6 sm:w-7 sm:h-7"
                  />
                </button>

                {/* If Services Group: Flyout Sub-Menu for all 8 Service Modules on Hover */}
                {item.isServicesGroup ? (
                  <div className="absolute left-full pl-3.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 translate-x-1 group-hover:translate-x-0 z-50">
                    <div className="p-2.5 rounded-2xl bg-slate-950/95 border border-white/20 backdrop-blur-2xl shadow-2xl space-y-1.5 min-w-[265px]">
                      {serviceModuleNavItems.map((mod) => {
                        const ModIcon = mod.icon;
                        const isModActive = activeSectionId === mod.id;
                        return (
                          <button
                            key={mod.id}
                            onClick={() => scrollToSection(mod.id)}
                            className={`w-full px-3.5 py-2 rounded-full flex items-center gap-2.5 text-[17px] font-mono transition-all cursor-pointer ${
                              isModActive
                                ? 'btn-glossy-orange text-white font-bold ring-1 ring-white/80 scale-[1.02]'
                                : 'text-slate-200 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <ModIcon
                              color={isModActive ? '#FFFFFF' : '#FE5000'}
                              className="w-5 h-5 shrink-0"
                            />
                            <span className="truncate">{mod.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  /* Standard Hover Tooltip */
                  <div className="absolute left-full ml-3.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 translate-x-1 group-hover:translate-x-0 whitespace-nowrap px-3.5 py-1.5 rounded-xl bg-slate-950/95 border border-white/20 text-white font-mono text-[17px] font-semibold shadow-2xl">
                    {item.label}
                  </div>
                )}
              </div>
            );
          })}

          {/* BOTTOM ACTION NODE: BOOK STRATEGY CALL */}
          <div
            style={{ zIndex: 15 }}
            className="relative group -mt-2.5 flex items-center"
          >
            <button
              onClick={() => onOpenBooking()}
              aria-label="Schedule Call"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1E2430] hover:bg-[#FE5000] text-[#FE5000] hover:text-black transition-all duration-200 flex items-center justify-center cursor-pointer shadow-[0_8px_20px_rgba(0,0,0,0.75)]"
            >
              <PhoneCallingRoundedBoldDuotoneIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            <div className="absolute left-full ml-3.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 translate-x-1 group-hover:translate-x-0 whitespace-nowrap px-3.5 py-1.5 rounded-xl bg-[#FE5000] text-black font-mono text-[17px] font-bold shadow-2xl">
              Book Strategy Call
            </div>
          </div>

          {/* LIVE VOICE CONCIERGE: TALK TO ELLIOT */}
          {onOpenVoice && (
            <div
              style={{ zIndex: 14 }}
              className="relative group mt-2.5 flex items-center"
            >
              <button
                type="button"
                onClick={onOpenVoice}
                aria-label="Talk to Elliot - 2XceL Senior Growth Concierge"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1E2430] border-2 border-[#FE5000] text-[#FE5000] hover:text-black hover:bg-[#FE5000] transition-all duration-300 flex items-center justify-center cursor-pointer shadow-[0_8px_20px_rgba(0,0,0,0.75)] hover:shadow-[0_0_25px_rgba(254,80,0,0.65)] hover:scale-105 active:scale-95"
              >
                <div className="relative flex items-center justify-center">
                  <BotBoldDuotoneIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse border-2 border-black" />
                </div>
              </button>

              <div className="absolute left-full ml-3.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 translate-x-1 group-hover:translate-x-0 whitespace-nowrap px-3.5 py-1.5 rounded-xl bg-[#FE5000] text-black font-mono text-[17px] font-bold shadow-2xl">
                Talk to Elliot (Live Voice)
              </div>
            </div>
          )}

          {/* BOTTOM TOGGLE SWITCH: LIGHT & DARK MODE APPLICATION SWITCH */}
          {onToggleTheme && (
            <div
              style={{ zIndex: 14 }}
              className="relative group mt-2.5 flex items-center"
            >
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-pressed={theme === 'light'}
                className="relative w-12 sm:w-14 h-[76px] rounded-full p-1.5 bg-[#1E2430] border border-white/20 hover:border-[#FE5000]/70 transition-all duration-300 flex flex-col items-center justify-between cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.75)]"
              >
                {/* Sliding Active Thumb Pill */}
                <span
                  className={`absolute left-1.5 right-1.5 h-8 sm:h-9 rounded-full transition-all duration-300 ease-out shadow-md ${
                    theme === 'light'
                      ? 'top-1.5 bg-gradient-to-b from-[#FE5000] to-[#E04600] ring-1 ring-white/80'
                      : 'bottom-1.5 bg-gradient-to-b from-[#00B0FF] to-[#071D49] ring-1 ring-cyan-300/70'
                  }`}
                />

                {/* Top Icon: Sun (Light Mode) */}
                <span className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
                  <Sun2BoldDuotoneIcon
                    color={theme === 'light' ? '#FFFFFF' : '#94A3B8'}
                    className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12"
                  />
                </span>

                {/* Bottom Icon: Moon & Stars (Dark Mode) */}
                <span className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
                  <MoonStarsBoldDuotoneIcon
                    color={theme === 'dark' ? '#FFFFFF' : '#94A3B8'}
                    className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-12"
                  />
                </span>
              </button>

              <div className="absolute left-full ml-3.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 translate-x-1 group-hover:translate-x-0 whitespace-nowrap px-3.5 py-1.5 rounded-xl bg-slate-950/95 border border-white/20 text-white font-mono text-[17px] font-semibold shadow-2xl">
                {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              </div>
            </div>
          )}

        </div>
      </nav>

      {/* 0B. MOBILE COMPACT BOTTOM NAVIGATION DOCK (< 640px: flex sm:hidden) */}
      <nav
        aria-label="Mobile Page Navigation"
        className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[90] flex sm:hidden items-center gap-1.5 px-2.5 py-2 rounded-full bg-slate-950/90 border border-white/20 backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.85)] select-none pointer-events-auto max-w-[96vw]"
      >
        {/* Home 2X Node */}
        <button
          type="button"
          onClick={() => {
                scrollToSection('hero');
                if (window.location.pathname !== '/') {
                  window.history.pushState({ sectionId: 'hero' }, '', '/');
                }
              }}
          aria-label="Homepage"
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
            activeSectionId === 'hero'
              ? 'btn-glossy-orange ring-1 ring-white/80'
              : 'bg-[#1E2430] text-white'
          }`}
        >
          <span className="font-extrabold text-[15px] tracking-tighter">
            <span className={activeSectionId === 'hero' ? 'text-white' : 'text-[#FE5000]'}>2</span>
            <span className="text-[#00B0FF]">X</span>
          </span>
        </button>

        {/* Primary Section Icons */}
        {primaryPageSets.map((item) => {
          const isActive = item.isServicesGroup
            ? isInServicesModules
            : activeSectionId === item.id;
          const DisplayIcon =
            item.isServicesGroup && activeServiceNavItem
              ? activeServiceNavItem.icon
              : item.icon;
          return (
            <button
              key={`mob-${item.id}`}
              type="button"
              onClick={() => {
                scrollToSection(item.id);
                const path = SECTION_TO_PATH[item.id] || '/';
                if (window.location.pathname !== path) {
                  window.history.pushState({ sectionId: item.id }, '', path);
                }
              }}
              aria-label={item.label}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                isActive
                  ? 'btn-glossy-orange text-white ring-1 ring-white/80'
                  : 'bg-[#1E2430] text-slate-300'
              }`}
            >
              <DisplayIcon
                color={isActive ? '#FFFFFF' : '#CBD5E1'}
                className="w-5 h-5"
              />
            </button>
          );
        })}

        {/* Schedule Call */}
        <button
          type="button"
          onClick={() => onOpenBooking()}
          aria-label="Schedule Call"
          className="w-10 h-10 rounded-full bg-[#1E2430] text-[#FE5000] flex items-center justify-center transition-all cursor-pointer shrink-0"
        >
          <PhoneCallingRoundedBoldDuotoneIcon className="w-5 h-5" />
        </button>

        {/* Mobile Elliot Voice Trigger */}
        {onOpenVoice && (
          <button
            type="button"
            onClick={onOpenVoice}
            aria-label="Talk to Elliot"
            className="w-10 h-10 rounded-full bg-[#071D49] border border-[#FE5000] text-[#FE5000] flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-md active:scale-95"
          >
            <BotBoldDuotoneIcon className="w-5 h-5 text-[#FE5000]" />
          </button>
        )}

        {/* Mobile Light / Dark Toggle Switch */}
        {onToggleTheme && (
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 border ${
              theme === 'light'
                ? 'bg-[#FE5000] text-white border-white/80'
                : 'bg-[#1E2430] text-cyan-300 border-white/15'
            }`}
          >
            {theme === 'dark' ? (
              <Sun2BoldDuotoneIcon color="#FDE047" className="w-5 h-5" />
            ) : (
              <MoonStarsBoldDuotoneIcon color="#FFFFFF" className="w-5 h-5" />
            )}
          </button>
        )}
      </nav>

      {/* 1. CINEMATIC FULL-SCREEN HERO WITH INTERACTIVE WEBGL SHADER & CENTER VECTOR LOGO */}
      <div id="anchor-hero" className="w-full h-0 pointer-events-none" />
      <section 
        id="hero"
        style={{ zIndex: 10 }}
        className="w-full h-screen min-h-screen sticky top-0 overflow-hidden flex flex-col justify-between items-center px-4 sm:pl-24 sm:pr-14 lg:px-24 py-10 lg:py-14 text-center border-b border-slate-800"
      >
        {/* INTERACTIVE WEBGL FLUID SHADER BACKDROP */}
        <ZenAtmosphericShaderCanvas />

        {/* Ambient Overlay Vignette */}
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/40 to-black/85 pointer-events-none" />

        <div className="relative z-10 w-full" />

        {/* Center Stage: Super Large Vector Logo with Radiant Backglow & Pill Actions */}
        <div className="relative z-10 max-w-5xl space-y-8 my-auto flex flex-col items-center">
          
          {/* LARGE CENTER VECTOR LOGO WITH RADIANT MULTI-LAYER BACKGLOW */}
          <div className="relative flex items-center justify-center">
            {/* Ambient Multi-Layer Backglow */}
            <div className="absolute w-[380px] h-[240px] sm:w-[620px] sm:h-[340px] rounded-full bg-gradient-to-r from-[#FE5000]/40 via-[#071D49]/70 to-[#00B0FF]/40 blur-3xl -z-10 pointer-events-none animate-pulse-glow" />

            {/* Precision 2XceL Vector Lockup */}
            <div className="w-[320px] sm:w-[520px] lg:w-[680px] xl:w-[760px] max-w-full drop-shadow-[0_0_55px_rgba(254,80,0,0.4)] transition-transform hover:scale-105 duration-700">
              <svg viewBox="0 0 500 240" className="w-full h-auto">
                <g transform="translate(250, 95)">
                  {/* Primary Typographic Brandmark */}
                  <text x="0" y="0" textAnchor="middle" fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif" fontSize="105" fontWeight="900" letterSpacing="-3">
                    <tspan fill="#FE5000">2</tspan>
                    <tspan fill="#00B0FF">X</tspan>
                    <tspan fill="#FFFFFF">ce</tspan>
                    <tspan fill="#FFFFFF" fontWeight="800">L</tspan>
                  </text>

                  {/* Subtitle Stack */}
                  <text x="0" y="58" textAnchor="middle" fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif" fontSize="22" fontWeight="800" letterSpacing="14" fill="#F8FAFC">
                    DIGITAL MEDIA
                  </text>

                  {/* Precision Architectural Divider */}
                  <line x1="-160" y1="86" x2="160" y2="86" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" />

                  {/* Clean Agency Pillars */}
                  <text x="0" y="116" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="13" fontWeight="700" letterSpacing="5" fill="#94A3B8">
                    STRATEGY | AUTOMATION | GROWTH
                  </text>
                </g>
              </svg>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] xl:text-[56px] font-extrabold font-exo tracking-normal text-white leading-[1.18] drop-shadow-md text-center max-w-5xl mx-auto">
            Strategy, Automation, and Growth<br className="hidden sm:inline" /> Built to Scale Your Business
          </h1>

          <p className="text-xl sm:text-2xl lg:text-[24px] text-slate-100 font-normal max-w-3xl mx-auto leading-relaxed text-center [text-wrap:balance] drop-shadow">
            We engineer custom digital systems and intelligent automations that attract high-value clients and streamline operations.
          </p>

          {/* PILL CALL-TO-ACTION BUTTON */}
          <div className="pt-4 flex items-center justify-center">
            <button
              onClick={() => onOpenBooking()}
              className="btn-glossy-navy group px-8 py-4 rounded-full font-bold text-[18px] flex items-center gap-3 cursor-pointer"
            >
              <span>Schedule Call</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        <div className="relative z-10 w-full" />
      </section>

      {/* 2. SLIDE 02: WHAT WE DO & THE 8 SERVICES MARQUEE */}
      <div id="anchor-about" className="w-full h-0 pointer-events-none" />
      <section 
        id="about"
        style={{ zIndex: 11 }}
        className="sticky top-0 w-full h-screen min-h-[100dvh] overflow-hidden flex flex-col justify-between py-10 sm:py-14 bg-[#020617] text-white shadow-2xl border-t border-slate-800/80"
      >
        {/* Living Conduit Flow Background Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          <img
            src="/images/connected-click-to-close-bg.jpg"
            alt="Connected From Click to Close Digital Architecture"
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover object-center animate-slow-kenburns ${
              theme === 'light' ? 'opacity-15' : 'opacity-30'
            }`}
          />

          {/* Radial Center Scrim: Adapts cleanly to Light Mode and Dark Mode for high-contrast text */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                theme === 'light'
                  ? 'radial-gradient(ellipse at 50% 50%, rgba(248, 250, 252, 0.75) 0%, rgba(248, 250, 252, 0.45) 50%, rgba(241, 245, 249, 0.15) 100%)'
                  : 'radial-gradient(ellipse at 50% 42%, rgba(2, 6, 23, 0.94) 0%, rgba(2, 6, 23, 0.74) 48%, rgba(2, 6, 23, 0.28) 100%)',
            }}
          />

          {/* Bottom Horizon Gradient: Grounds the drifting capability pills marquee */}
          <div
            className={`absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t pointer-events-none ${
              theme === 'light'
                ? 'from-[#F4F7FB] via-[#F4F7FB]/70 to-transparent'
                : 'from-[#020617] via-[#020617]/85 to-transparent'
            }`}
          />

          {/* Interactive Brand-Color Honeycomb Background Pattern (Rendered above scrims for full visibility) */}
          <StorefrontInteractiveHexCanvas theme={theme} />
        </div>

        {/* Center Stage: Large Animated Hexagon Framing the Headline & Differentiator Story */}
        <div className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:pl-24 sm:pr-12 flex flex-col items-center justify-center text-center min-h-0 my-auto">
          {(() => {
            const activeAbout = aboutHexContexts[aboutHexIndex] || aboutHexContexts[0];
            return (
              <div
                onMouseEnter={() => setIsAboutHexHovered(true)}
                onMouseLeave={() => setIsAboutHexHovered(false)}
                className="relative w-full max-w-[920px] mx-auto flex items-center justify-center py-6 sm:py-10 px-6 sm:px-16"
              >
                {/* LARGE ANIMATED GEOMETRIC HEXAGON FRAME (Flashes up on context change) */}
                <div
                  key={`hex-frame-${aboutHexIndex}`}
                  className="absolute inset-0 pointer-events-none flex items-center justify-center animate-hexagon-context-flash"
                >
                  {/* Radiant Outer Backglow Pulse */}
                  <div
                    className="absolute w-[82%] h-[78%] rounded-full blur-3xl transition-all duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${activeAbout.glowColor} 0%, rgba(7, 29, 73, 0.25) 60%, transparent 100%)`,
                    }}
                  />

                  <svg
                    viewBox="0 0 1000 540"
                    preserveAspectRatio="none"
                    className="w-full h-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id={`aboutHexGrad-${aboutHexIndex}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={activeAbout.primaryStroke} stopOpacity="1" />
                        <stop offset="50%" stopColor={activeAbout.secondaryStroke} stopOpacity="0.85" />
                        <stop offset="100%" stopColor={activeAbout.primaryStroke} stopOpacity="1" />
                      </linearGradient>
                      <radialGradient id="aboutHexCoreFill" cx="50%" cy="50%" r="65%">
                        <stop
                          offset="0%"
                          stopColor={theme === 'light' ? '#FFFFFF' : '#071D49'}
                          stopOpacity={theme === 'light' ? '0.98' : '0.94'}
                        />
                        <stop
                          offset="100%"
                          stopColor={theme === 'light' ? '#F1F5F9' : '#020617'}
                          stopOpacity={theme === 'light' ? '0.98' : '0.96'}
                        />
                      </radialGradient>
                    </defs>

                    {/* Outer Echo 8-Sided Octagon Ring */}
                    <polygon
                      points="88,10 912,10 990,88 990,452 912,530 88,530 10,452 10,88"
                      fill="none"
                      stroke={activeAbout.primaryStroke}
                      strokeWidth="1.5"
                      strokeOpacity="0.38"
                      strokeDasharray="10 8"
                    />

                    {/* Main Large 8-Sided Octagon Chamber */}
                    <polygon
                      className="about-hex-chamber-polygon transition-colors duration-300"
                      points="96,24 904,24 976,96 976,444 904,516 96,516 24,444 24,96"
                      fill={theme === 'light' ? '#FFFFFF' : '#071D49'}
                      fillOpacity={theme === 'light' ? '0.97' : '0.94'}
                      stroke={`url(#aboutHexGrad-${aboutHexIndex})`}
                      strokeWidth="3.5"
                    />

                    {/* Inner Precision 8-Sided Octagon Facet Line */}
                    <polygon
                      points="106,40 894,40 960,106 960,434 894,500 106,500 40,434 40,106"
                      fill="none"
                      stroke={activeAbout.secondaryStroke}
                      strokeWidth="1.2"
                      strokeOpacity="0.35"
                    />

                    {/* Glowing Vertex Nodes on All 8 Octagon Corners */}
                    {[
                      [96, 24],
                      [904, 24],
                      [976, 96],
                      [976, 444],
                      [904, 516],
                      [96, 516],
                      [24, 444],
                      [24, 96],
                    ].map(([cx, cy], vIdx) => (
                      <g key={vIdx}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r="7"
                          fill={vIdx % 2 === 0 ? activeAbout.primaryStroke : activeAbout.secondaryStroke}
                        />
                        <circle
                          cx={cx}
                          cy={cy}
                          r="13"
                          fill="none"
                          stroke={vIdx % 2 === 0 ? activeAbout.primaryStroke : activeAbout.secondaryStroke}
                          strokeWidth="1.5"
                          strokeOpacity="0.6"
                        />
                      </g>
                    ))}
                  </svg>
                </div>

                {/* HEXAGON INTERIOR CONTENT (Flashes up cleanly with the hexagon, zero buttons) */}
                <div className="relative z-10 flex flex-col items-center justify-center max-w-2xl mx-auto py-8 sm:py-10 px-4 sm:px-10">
                  <div
                    key={`hex-text-${aboutHexIndex}`}
                    onClick={() => setAboutHexIndex((prev) => (prev + 1) % aboutHexContexts.length)}
                    className="space-y-4 cursor-pointer select-none animate-hexagon-text-flash"
                  >
                    <h2
                      className={`about-hex-headline text-3xl sm:text-5xl lg:text-[54px] font-extrabold font-exo tracking-normal leading-[1.12] [text-wrap:balance] ${
                        theme === 'light'
                          ? 'text-[#071D49]'
                          : 'text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]'
                      }`}
                    >
                      {activeAbout.headline}
                    </h2>

                    <p
                      className={`about-hex-body text-[18px] sm:text-[21px] font-normal max-w-2xl mx-auto leading-relaxed text-center [text-wrap:balance] ${
                        theme === 'light'
                          ? 'text-[#071D49]'
                          : 'text-slate-100 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]'
                      }`}
                    >
                      {activeAbout.body}
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Bottom Section: 3 LANES OF FLUID DRIFTING PILLS - Click Any Pill to Jump to Service Page */}
        <div className="relative z-10 w-full px-0 shrink-0">
          <CapabilityLanesMarquee
            className="w-full"
            onSelectService={(moduleId) => scrollToSection(moduleId)}
          />
        </div>
      </section>

      {/* 3. SLIDE 03: OUR WORK SHOWCASE (Sticky Full-Screen Deck Rhythm) */}
      <div id="anchor-our-work" className="w-full h-0 pointer-events-none" />
      <section 
        id="our-work"
        style={{ zIndex: 12 }}
        className="sticky top-0 w-full h-screen min-h-[100dvh] overflow-hidden px-4 sm:pl-24 sm:pr-10 lg:pr-14 py-6 sm:py-8 bg-slate-950 text-white shadow-2xl border-t border-slate-800/80 flex flex-col justify-center relative"
      >
        {/* FULL SECTION MOTHERBOARD CIRCUITRY BACKDROP */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <img
            src="/images/circuit_board_bg.jpg"
            alt="Circuit Board Architecture"
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover object-center ${
              theme === 'light' ? 'opacity-25' : 'opacity-40'
            }`}
          />
          {/* Subtle Radial Vignette for Content Contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                theme === 'light'
                  ? 'radial-gradient(ellipse at 50% 50%, rgba(244, 247, 251, 0.90) 0%, rgba(244, 247, 251, 0.68) 55%, rgba(244, 247, 251, 0.35) 100%)'
                  : 'radial-gradient(ellipse at 50% 50%, rgba(2, 6, 23, 0.85) 0%, rgba(2, 6, 23, 0.58) 55%, rgba(2, 6, 23, 0.20) 100%)',
            }}
          />
        </div>

        <OurWorkShowcase
          onOpenBooking={onOpenBooking}
          theme={theme}
          onModalStateChange={setIsVideoModalOpen}
        />
      </section>

      {/* 4. SLIDE 04: TECH STACK AUDIT HUB (Full Width Interactive Dashboard) */}
      <div id="anchor-audit-hub" className="w-full h-0 pointer-events-none" />
      <section 
        id="audit-hub"
        style={{ zIndex: 13 }}
        className="sticky top-0 w-full h-screen min-h-[100dvh] overflow-hidden px-3.5 sm:pl-24 sm:pr-6 lg:pr-10 py-2 sm:py-3.5 bg-[#020617] text-white shadow-2xl border-t border-slate-800/80 flex flex-col justify-center"
      >
        <TechStackAuditHub 
          onOpenBooking={onOpenBooking} 
          variant="wide"
        />
      </section>

      {/* 5. SLIDES 05 TO 12: THE 8 FULL-SCREEN SERVICE CHAPTERS (Alternating Split-Fade + Living Remotion Artwork) */}
      {serviceChapters.map((service, index) => {
        const isTextOnLeft = index % 2 === 0; // 01, 03, 05, 07: Text Left / Art Right | 02, 04, 06, 08: Art Left / Text Right
        const sectionKey = `module-${service.number}`;
        const isSlideActive = activeSectionId === sectionKey;
        const hasScrolledText = Boolean(scrolledServiceColumns[service.id]);

        return (
          <React.Fragment key={service.id}>
            <div id={`anchor-module-${service.number}`} className="w-full h-0 pointer-events-none" />
            <section
              id={sectionKey}
              style={{ zIndex: 20 + index }}
              className="sticky top-0 w-full h-screen min-h-screen overflow-hidden bg-black text-white shadow-2xl border-t border-slate-800/80"
            >
              {/* TWO-PANEL HORIZONTAL SWEEP TRACK (Transforms -100% on X when Pricing is opened) */}
              <div
                className="w-full h-full flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                style={{
                  transform: activePricingSlide === service.id ? 'translateX(-100%)' : 'translateX(0%)',
                }}
              >
                {/* PANEL 1: FULL-CANVAS LIVING ARTWORK BACKGROUND & SHIFTED OUTER TEXT COLUMN */}
                <div className="w-full shrink-0 h-full relative overflow-hidden flex flex-col justify-between px-4 sm:pl-24 sm:pr-8 lg:pr-12 py-6 lg:py-8">
                  {/* FULL-CANVAS LIVING ARTWORK BACKGROUND (Centered, 100% exposed across entire slide) */}
                  <div className="absolute inset-0 z-0 w-full h-full pointer-events-none select-none overflow-hidden">
                    {service.bgImage && (
                      <ServiceLivingArtPlayer
                        serviceId={service.id}
                        imageSrc={service.bgImage}
                        isActive={isSlideActive}
                        className="w-full h-full"
                      />
                    )}

                    {/* Directional feathering overlay behind the outer text column for crystal-clear readability */}
                    <div
                      className={`absolute inset-0 pointer-events-none ${
                        isTextOnLeft
                          ? 'bg-gradient-to-r from-black/50 via-black/20 to-transparent'
                          : 'bg-gradient-to-l from-black/50 via-black/20 to-transparent'
                      }`}
                    />

                    {/* Subtle top/bottom edge shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />
                  </div>

              {/* TOP SPACING PLACEHOLDER */}
              <div className="relative z-10 w-full hidden sm:block" />

              {/* MAIN STAGE: SHIFTED TO THE OUTSIDE FRAME TO EXPOSE FULL CENTER ARTWORK */}
              <div
                className={`relative z-10 mt-auto mb-16 sm:my-auto flex items-end sm:items-center w-full max-w-[1760px] mx-auto h-full max-h-[calc(100dvh-3.5rem)] px-2 sm:px-4 ${
                  isTextOnLeft ? 'justify-center sm:justify-start' : 'justify-center sm:justify-end'
                }`}
              >
                <div className="relative w-full max-w-[560px] xl:max-w-[620px] 2xl:max-w-[660px] flex flex-col justify-center min-h-0">
                  <div
                    onMouseEnter={() => setIsCardHovered(true)}
                    onMouseLeave={() => setIsCardHovered(false)}
                    className="pt-4 sm:pt-8 pb-5 sm:pb-7 px-4 sm:px-8 rounded-2xl sm:rounded-3xl bg-slate-950/80 sm:bg-slate-950/40 backdrop-blur-md border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col space-y-3 sm:space-y-5"
                  >
                    {/* 1. TOP HEADER: PRIMARY HEADLINE & VISION SUBHEAD (ZERO BADGES, ZERO EYEBROWS) */}
                    <div className="space-y-1 sm:space-y-2 pb-2.5 sm:pb-3.5 border-b border-white/10 shrink-0">
                      <h2 className="text-xl sm:text-3xl xl:text-[36px] font-extrabold font-exo text-white tracking-normal leading-[1.15] [text-wrap:balance] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                        {service.headline}
                      </h2>
                      <p className="text-[17px] sm:text-[19px] font-semibold text-[#FE5000] font-sans leading-snug [text-wrap:pretty] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                        {service.visionTagline}
                      </p>
                    </div>

                    {/* 2. MAIN STORY VIEWPORT (SCROLL-DRIVEN & AUTO-ADVANCING, ZERO BUTTONS, ZERO EYEBROWS, ZERO PILLS) */}
                    {(() => {
                      const currentBeat = activeCardBeats[service.id] || 0;
                      return (
                        <div
                          key={`beat-${currentBeat}`}
                          onClick={() => setCardBeat(service.id, (currentBeat + 1) % 3)}
                          className="py-1 flex-1 flex flex-col justify-center min-h-[140px] sm:min-h-[240px] cursor-pointer select-none space-y-2.5 sm:space-y-3.5 animate-text-flash"
                        >
                          {currentBeat === 0 && (
                            <div className="space-y-2 sm:space-y-3">
                              <h3 className="text-center text-[17px] sm:text-[20px] font-bold font-exo text-[#FE5000] tracking-wide uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                                What We Do
                              </h3>
                              <p className="text-[17px] sm:text-[19px] text-slate-100 leading-relaxed font-normal [text-wrap:pretty] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                                {service.overview}
                              </p>
                            </div>
                          )}

                          {currentBeat === 1 && (
                            <div className="space-y-2 sm:space-y-3">
                              <h3 className="text-center text-[17px] sm:text-[20px] font-bold font-exo text-[#FE5000] tracking-wide uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                                How We Do It
                              </h3>
                              <p className="text-[17px] sm:text-[19px] text-slate-100 leading-relaxed font-normal [text-wrap:pretty] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                                {service.howItOperates}
                              </p>
                            </div>
                          )}

                          {currentBeat === 2 && (
                            <div className="space-y-2 sm:space-y-3">
                              <h3 className="text-center text-[17px] sm:text-[20px] font-bold font-exo text-[#FE5000] tracking-wide uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                                The Outcome
                              </h3>
                              <p className="text-[17px] sm:text-[19px] text-white leading-relaxed font-normal [text-wrap:pretty] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                                {service.theOutcome}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* 3. PRIMARY ACTION GATEWAYS (MATCHING GLOSSY BUTTONS: NAVY BLUE AT REST -> RADIANT ORANGE ON HOVER) */}
                    <div className="pt-3 sm:pt-4 border-t border-white/10 flex flex-row items-center gap-2.5 sm:gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActivePricingSlide(service.id)}
                        className="btn-glossy-navy flex-1 py-2.5 sm:py-3 px-3 sm:px-6 rounded-full font-bold text-[17px] text-center cursor-pointer select-none"
                      >
                        <span>Pricing</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenBooking(service.id)}
                        className="btn-glossy-navy flex-1 py-2.5 sm:py-3 px-3 sm:px-6 rounded-full font-bold text-[17px] text-center cursor-pointer select-none"
                      >
                        <span>Schedule Call</span>
                      </button>
                    </div>

                  </div>
                </div>
              </div>

              {/* BOTTOM SPACING PLACEHOLDER */}
              <div className="relative z-10 w-full hidden sm:block" />
            </div>

            {/* PANEL 2: DEDICATED SPACE-AGE PRICING PAGE (SWEEPS IN FROM RIGHT) */}
            <div className="w-full shrink-0 h-full relative overflow-hidden px-2 sm:px-6 lg:px-12 py-4 sm:py-6 lg:py-8 bg-[#01040D]">
              {(isSlideActive || activePricingSlide === service.id) && (
                <SpaceAgeServicePricingSlide
                  serviceId={service.id}
                  onBackToOverview={() => setActivePricingSlide(null)}
                  onOpenBooking={(srvId, leadData) => onOpenBooking(srvId || service.id, leadData)}
                  onOpenCheckout={onOpenCheckout}
                />
              )}
            </div>
          </div>
        </section>
          </React.Fragment>
        );
      })}

      {/* 7. FINAL FULL-SCREEN SLIDE: THE DIGITAL GROWTH TOOLS HEXAGON MATRIX */}
      <div id="anchor-digital-store" className="w-full h-0 pointer-events-none" />
      <section 
        id="digital-store"
        style={{ zIndex: 35 }}
        className="sticky top-0 w-full min-h-screen lg:h-screen overflow-y-auto lg:overflow-hidden bg-transparent text-white shadow-2xl border-t border-slate-800/80"
      >
        <HexagonDigitalToolsSection onOpenBooking={onOpenBooking} onNavigateToStore={onNavigateToStore} theme={theme} />
      </section>

      {/* 8. FINAL ARCHITECTURAL FOOTER SLIDE (Full-Screen Locked Command Directory) */}
      <div id="anchor-site-footer" className="w-full h-0 pointer-events-none" />
      <footer
        id="site-footer"
        style={{ zIndex: 40 }}
        className="sticky top-0 w-full h-screen min-h-screen overflow-hidden flex flex-col justify-between px-4 sm:pl-24 sm:pr-12 lg:pr-20 py-8 lg:py-12 bg-black text-white shadow-2xl border-t border-slate-800"
      >
        {/* Ambient Space-Age Obsidian & Radiant Glow Backdrop */}
        <div className="absolute inset-0 z-0 bg-[#01040D] pointer-events-none">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[320px] rounded-full bg-gradient-to-r from-[#FE5000]/20 via-[#071D49]/50 to-[#00B0FF]/20 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:32px_32px] opacity-25" />
        </div>

        {/* MAIN ARCHITECTURAL NOTCHED FOOTER CONTAINER */}
        <div className="relative z-10 w-full max-w-[1560px] mx-auto my-auto rounded-3xl bg-slate-950/90 border border-white/15 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden">
          
          {/* Chamfered Top Accent Bar */}
          <div className="relative w-full h-3 bg-gradient-to-r from-[#FE5000]/30 via-cyan-400/30 to-[#FE5000]/30 border-b border-white/10 flex items-center justify-center">
            <div
              className="hidden sm:block absolute -top-px left-1/2 -translate-x-1/2 w-56 h-2.5 bg-black"
              style={{
                clipPath: 'polygon(0 0, 12px 100%, calc(100% - 12px) 100%, 100% 0)',
              }}
            />
          </div>

          <div className="p-6 sm:p-10 lg:p-12 space-y-8 lg:space-y-10">
            
            {/* TOP ROW: BRAND VECTOR LOCKUP + DIRECT CONTACT & PRIMARY ACTIONS */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-8 border-b border-white/10">
              
              {/* Left: Precision 2XceL Vector Brandmark & Tagline */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <button
                  type="button"
                  onClick={() => {
                scrollToSection('hero');
                if (window.location.pathname !== '/') {
                  window.history.pushState({ sectionId: 'hero' }, '', '/');
                }
              }}
                  className="text-left group cursor-pointer shrink-0"
                  aria-label="Back to 2XceL Homepage"
                >
                  <svg viewBox="0 0 360 110" className="h-16 sm:h-20 w-auto">
                    <g transform="translate(10, 62)">
                      <text
                        x="0"
                        y="0"
                        fontFamily="'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif"
                        fontSize="68"
                        fontWeight="900"
                        letterSpacing="-2"
                      >
                        <tspan fill="#FE5000">2</tspan>
                        <tspan fill="#00B0FF">X</tspan>
                        <tspan fill="#FFFFFF">ceL</tspan>
                      </text>
                      <text
                        x="4"
                        y="26"
                        fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
                        fontSize="13"
                        fontWeight="800"
                        letterSpacing="7.5"
                        fill="#CBD5E1"
                      >
                        DIGITAL MEDIA
                      </text>
                      <text
                        x="4"
                        y="44"
                        fontFamily="'Inter', sans-serif"
                        fontSize="10"
                        fontWeight="700"
                        letterSpacing="3"
                        fill="#FE5000"
                      >
                        STRATEGY | AUTOMATION | GROWTH
                      </text>
                    </g>
                  </svg>
                </button>

                <div className="hidden sm:block h-14 w-px bg-white/15 shrink-0" />

                <div className="space-y-1">
                  <div className="text-[19px] font-bold font-exo text-white">
                    Built to Scale Your Business
                  </div>
                  <p className="text-[17px] text-slate-300 max-w-lg leading-snug [text-wrap:balance]">
                    Custom web design, AI voice agents, paid advertising, automations, and live revenue dashboards under one roof.
                  </p>
                </div>
              </div>

              {/* Right: Schedule Call Primary CTA */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="btn-glossy-navy px-8 py-3.5 rounded-full font-bold text-[17px] flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap group"
                >
                  <span>Schedule Call</span>
                  <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* MIDDLE ROW: 4-COLUMN ARCHITECTURAL DIRECTORY WITH + CROSSHAIR DIVIDERS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 items-start">
              
              {/* COLUMN 1: PLATFORM NAVIGATION */}
              <div className="lg:pr-8 space-y-3.5">
                <h3 className="font-bold text-[17px] text-[#FE5000] font-mono uppercase tracking-wider">
                  Platform Directory
                </h3>
                <ul className="space-y-2.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                scrollToSection('hero');
                if (window.location.pathname !== '/') {
                  window.history.pushState({ sectionId: 'hero' }, '', '/');
                }
              }}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      Homepage
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('about')}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      What We Do
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('our-work')}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      Featured Client Work
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('audit-hub')}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      Website Performance Audit
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => { scrollToSection('digital-store'); if (onNavigateToStore) onNavigateToStore(); }}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      Digital Growth Toolkits
                    </button>
                  </li>
                </ul>
              </div>

              {/* COLUMN 2: CORE SERVICES (01 TO 04) */}
              <div className="relative lg:border-l lg:border-white/10 lg:pl-9 lg:pr-8 space-y-3.5">
                <span className="hidden lg:block absolute -top-2.5 -left-1.5 text-cyan-400 font-mono text-sm select-none pointer-events-none">
                  +
                </span>
                <span className="hidden lg:block absolute -bottom-2.5 -left-1.5 text-cyan-400 font-mono text-sm select-none pointer-events-none">
                  +
                </span>

                <h3 className="font-bold text-[17px] text-cyan-400 font-mono uppercase tracking-wider">
                  Systems 01 to 04
                </h3>
                <ul className="space-y-2.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('module-01')}
                      className="text-[17px] text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                    >
                      01 &middot; Custom Web Design
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('module-02')}
                      className="text-[17px] text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                    >
                      02 &middot; AI Voice Agents
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('module-03')}
                      className="text-[17px] text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                    >
                      03 &middot; Daily Social Media
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('module-04')}
                      className="text-[17px] text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                    >
                      04 &middot; Video Advertising
                    </button>
                  </li>
                </ul>
              </div>

              {/* COLUMN 3: CORE SERVICES (05 TO 08) */}
              <div className="relative lg:border-l lg:border-white/10 lg:pl-9 lg:pr-8 space-y-3.5">
                <span className="hidden lg:block absolute -top-2.5 -left-1.5 text-cyan-400 font-mono text-sm select-none pointer-events-none">
                  +
                </span>
                <span className="hidden lg:block absolute -bottom-2.5 -left-1.5 text-cyan-400 font-mono text-sm select-none pointer-events-none">
                  +
                </span>

                <h3 className="font-bold text-[17px] text-cyan-400 font-mono uppercase tracking-wider">
                  Systems 05 to 08
                </h3>
                <ul className="space-y-2.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('module-05')}
                      className="text-[17px] text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                    >
                      05 &middot; Paid Ad Management
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('module-06')}
                      className="text-[17px] text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                    >
                      06 &middot; Digital Marketing Strategy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('module-07')}
                      className="text-[17px] text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                    >
                      07 &middot; 60-Second Automations
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('module-08')}
                      className="text-[17px] text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
                    >
                      08 &middot; Business Intelligence
                    </button>
                  </li>
                </ul>
              </div>

              {/* COLUMN 4: POLICIES & DIRECT CONTACT */}
              <div className="relative lg:border-l lg:border-white/10 lg:pl-9 space-y-3.5">
                <span className="hidden lg:block absolute -top-2.5 -left-1.5 text-[#FE5000] font-mono text-sm select-none pointer-events-none">
                  +
                </span>
                <span className="hidden lg:block absolute -bottom-2.5 -left-1.5 text-[#FE5000] font-mono text-sm select-none pointer-events-none">
                  +
                </span>

                <h3 className="font-bold text-[17px] text-emerald-400 font-mono uppercase tracking-wider">
                  Policies &amp; Contact
                </h3>
                <ul className="space-y-2">
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveLegalModal('terms')}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      Terms of Service
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveLegalModal('trust')}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      Client Ownership
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveLegalModal('privacy')}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveLegalModal('security')}
                      className="text-[17px] text-slate-300 hover:text-white transition-colors text-left cursor-pointer"
                    >
                      Security &amp; Compliance
                    </button>
                  </li>
                </ul>

                <div className="pt-2 border-t border-white/10 space-y-1 text-[17px]">
                  <a
                    href={`mailto:${COMPANY_EMAIL}`}
                    className="block text-cyan-400 hover:text-white transition-colors font-mono"
                  >
                    {COMPANY_EMAIL}
                  </a>
                  <span className="block text-slate-400 text-[17px]">
                    {COMPANY_LOCATION}
                  </span>
                </div>
              </div>

            </div>

            {/* BOTTOM BAR: COPYRIGHT, LANGUAGE SELECTOR, SOCIAL CHANNELS & BACK TO TOP */}
            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              
              {/* Left: Copyright & Language Selector */}
              <div className="flex flex-wrap items-center gap-4 text-[17px] font-mono text-slate-400">
                <span>&copy; {new Date().getFullYear()} 2XceL Digital Media</span>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-[17px] font-sans font-medium transition-all cursor-pointer"
                    aria-expanded={languageMenuOpen}
                    aria-label="Select website language"
                  >
                    <GlobeBoldDuotoneIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{activeLanguageObj.nativeName}</span>
                    <AltArrowDownBoldDuotoneIcon
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        languageMenuOpen ? 'rotate-180 text-[#FE5000]' : ''
                      }`}
                    />
                  </button>

                  {languageMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setLanguageMenuOpen(false)}
                      />
                      <div className="absolute bottom-full mb-2 left-0 w-56 bg-slate-900 rounded-2xl border border-white/20 shadow-2xl p-2 z-50">
                        <div className="max-h-56 overflow-y-auto space-y-1">
                          {SUPPORTED_LANGUAGES.map((lang) => {
                            const isSelected = lang.code === currentLang;
                            return (
                              <button
                                key={lang.code}
                                type="button"
                                onClick={() => handleSelectLanguage(lang.code)}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[17px] text-left transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#FE5000]/20 text-[#FE5000] font-bold'
                                    : 'text-slate-200 hover:bg-white/10'
                                }`}
                              >
                                <span>{lang.nativeName}</span>
                                {isSelected && (
                                  <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Right: Official Social Links & Back to Top */}
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-3 text-slate-400">
                  <a
                    href="https://www.facebook.com/people/2XceL-Digital-Media/61593645290656/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.instagram.com/2xcel_digital_media"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  <a
                    href="https://medium.com/@2xcelmedia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10"
                    aria-label="Medium"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.youtube.com/channel/UCdD8Z8RyUGIj372-fFrDhtQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10"
                    aria-label="YouTube"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                scrollToSection('hero');
                if (window.location.pathname !== '/') {
                  window.history.pushState({ sectionId: 'hero' }, '', '/');
                }
              }}
                  className="px-4 py-2 rounded-full bg-white/5 hover:bg-[#FE5000] text-cyan-400 hover:text-black font-mono text-[17px] font-bold transition-all cursor-pointer"
                >
                  Back to Top &uarr;
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Footer Legal & Governance Modal */}
        {activeLegalModal && footerLegalDocs[activeLegalModal] && (
          <div className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4">
            <div className="bg-slate-950 text-white border border-white/20 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <ShieldCheckBoldDuotoneIcon className="w-6 h-6 text-[#FE5000]" />
                  <h4 className="font-bold font-exo text-xl sm:text-2xl text-white">
                    {footerLegalDocs[activeLegalModal].title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLegalModal(null)}
                  className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <CloseCircleBoldDuotoneIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4 text-slate-200 text-[17px] leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
                {footerLegalDocs[activeLegalModal].content.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2.5" />
                    <p>{point}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveLegalModal(null)}
                  className="btn-glossy-navy px-6 py-3 rounded-full font-bold text-[17px] cursor-pointer"
                >
                  <span>Close Document</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </footer>

      {/* 8. IN-PAGE SPECIFICATION INSPECTOR MODAL (Zero Eyebrows, Minimum 17px Typography) */}
      {inspectingService && (
        <div 
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn"
        >
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-950 border border-slate-700/80 shadow-2xl p-6 sm:p-10 space-y-8 text-white">
            
            {/* Modal Header (Leads directly with primary headline, no eyebrow) */}
            <div className="flex items-start justify-between border-b border-white/10 pb-6">
              <h3 className="text-2xl sm:text-4xl font-bold font-exo text-white">
                {inspectingService.title}
              </h3>

              <button
                onClick={() => setInspectingService(null)}
                aria-label="Close specifications"
                className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <CloseCircleBoldDuotoneIcon className="w-7 h-7" />
              </button>
            </div>

            {/* Core Outcome */}
            <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2">
              <div className="text-[17px] font-mono font-bold text-emerald-400 uppercase">
                Business Outcome
              </div>
              <p className="text-[17px] text-emerald-100 leading-relaxed">
                {inspectingService.theOutcome}
              </p>
            </div>

            {/* Deliverables Checklist */}
            <div className="space-y-3">
              <h4 className="text-xl font-bold font-exo text-white">
                Deliverables &amp; Production Assets
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {inspectingService.deliverables.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                    <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-[17px] text-slate-200 leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Specifications Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-[17px] font-mono font-bold text-[#FE5000]">
                  <ServerBoldDuotoneIcon className="w-5 h-5" />
                  <span>SYSTEM TOOLS</span>
                </div>
                <div className="text-[17px] text-white font-medium">
                  {inspectingService.techStack}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-[17px] font-mono font-bold text-cyan-400">
                  <ClockCircleBoldDuotoneIcon className="w-5 h-5" />
                  <span>LAUNCH TIMELINE</span>
                </div>
                <div className="text-[17px] text-white font-medium">
                  {inspectingService.timeline}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                <div className="flex items-center gap-2 text-[17px] font-mono font-bold text-emerald-400">
                  <ShieldCheckBoldDuotoneIcon className="w-5 h-5" />
                  <span>SERVICE STANDARDS</span>
                </div>
                <div className="text-[17px] text-white font-medium">
                  {inspectingService.sla}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-white/10">
              <button
                onClick={() => setInspectingService(null)}
                className="btn-glossy-navy w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-[17px] cursor-pointer"
              >
                <span>Close Specifications</span>
              </button>
              <button
                onClick={() => {
                  setInspectingService(null);
                  onOpenBooking();
                }}
                className="btn-glossy-navy w-full sm:w-auto px-7 py-3.5 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Schedule Call for this System</span>
                <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};


