import React, { useState, useEffect, useRef } from 'react';
import {
  CodeSquareBoldDuotoneIcon,
  BotBoldDuotoneIcon,
  StarsBoldDuotoneIcon,
  VideocameraRecordBoldDuotoneIcon,
  ChartSquareBoldDuotoneIcon,
  LayersBoldDuotoneIcon,
  GlobeBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  CheckCircleBoldDuotoneIcon,
  RocketBoldDuotoneIcon,
  CpuBoltBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  FileTextBoldDuotoneIcon,
  FileDownloadBoldDuotoneIcon,
  CloseCircleBoldDuotoneIcon,
  CopyBoldDuotoneIcon
} from '@solar-icons/react';
import { ArrowLeft } from 'lucide-react';
import { DIGITAL_PRODUCTS } from '../../data/digitalStoreData';
import { DigitalProduct, DigitalProductCategory, ServiceId } from '../../types';
import { CheckoutSettlementModal } from './pricing-9-utils/checkout-settlement-modal';
import { SolarMotionIcon, SolarMotionType } from './SolarMotionIcon';
import digitalStorefrontBg from '../../assets/images/digital_storefront_bg.jpg';

interface PreviewDeliverable {
  fileName: string;
  format: string;
  size: string;
  description: string;
}

interface ToolPreviewData {
  slug: string;
  title: string;
  categoryLabel: string;
  price: number;
  priceFormatted: string;
  tagline: string;
  description: string;
  features: string[];
  deliverables: PreviewDeliverable[];
  sampleSnippet?: {
    title: string;
    code: string;
  };
  compatibilityTags?: string[];
  icon: React.ComponentType<any>;
  motionType: SolarMotionType;
}

interface HexagonToolShowcase {
  id: string;
  slug: string;
  category: DigitalProductCategory;
  shortTitle: string;
  fullTitle: string;
  price: number;
  priceFormatted: string;
  timeToLaunch: string;
  businessImpact: string;
  whatItDoes: string;
  visualFlow: [string, string, string];
  includedItems: [string, string, string];
  deliverables: PreviewDeliverable[];
  samplePreview: {
    title: string;
    code: string;
  };
  compatibilityTags: string[];
  accentColor: string;
  secondaryColor: string;
  motionType: SolarMotionType;
  icon: React.ComponentType<any>;
}

const HEXAGON_TOOL_PODS: HexagonToolShowcase[] = [
  {
    id: 'hex-web',
    slug: 'local-service-high-speed-landing-page-starter-kit',
    category: 'custom-web',
    shortTitle: 'Website Conversion Kit',
    fullTitle: 'High-Speed Business Website & Lead Capture Kit',
    price: 97,
    priceFormatted: '$97',
    timeToLaunch: 'Launches in 60 Mins',
    businessImpact: '2.8x More Booked Calls',
    whatItDoes: 'A ready-to-launch business website layout engineered to load in under a second, capture visitor contact details automatically, and route every new inquiry straight to your phone and calendar.',
    visualFlow: ['Visitor Lands on Page', 'Instant Lead Form Capture', 'Auto-Texts Your Team'],
    includedItems: [
      'Complete Multi-Section Conversion Website Layout',
      'Pre-Built Lead Intake Form & Calendar Booking Page',
      '45-Point Website Conversion & Speed Checklist'
    ],
    deliverables: [
      {
        fileName: '2XceL-High-Speed-Website-Template.zip',
        format: 'ZIP Package',
        size: '4.2 MB',
        description: 'Complete multi-page conversion website layout with mobile-first responsive sections and lead forms.'
      },
      {
        fileName: '45-Point-Website-Conversion-Checklist.pdf',
        format: 'PDF Guide',
        size: '1.8 MB',
        description: 'Step-by-step audit checklist to fix slow pages, weak headlines, and form drop-offs.'
      },
      {
        fileName: 'Instant-Lead-Notification-Setup-Guide.pdf',
        format: 'PDF Blueprint',
        size: '940 KB',
        description: 'Walkthrough for connecting your website form directly to your phone, email, and calendar.'
      }
    ],
    samplePreview: {
      title: 'Sample Excerpt: Above-the-Fold Conversion Layout & Lead Form Spec',
      code: `[HERO SECTION BLUEPRINT]
1. Primary Outcome Headline: State the exact customer result in under 9 words.
2. Trust Bar: Display verified customer rating (4.9/5), response speed, and local service guarantee.
3. Instant Lead Capture Form (3 Fields Maximum):
   - Full Name
   - Best Mobile Number (Triggers instant SMS confirmation)
   - "How can we help you today?" (Dropdown selector)
4. Primary Action Button: "Get My Free Quote in 60 Seconds" -> Routes to Calendar Booking Page.`
    },
    compatibilityTags: ['React & Vite', 'WordPress / Webflow Ready', 'GoHighLevel', 'Zapier & Make'],
    accentColor: '#00B0FF',
    secondaryColor: '#FE5000',
    motionType: 'float',
    icon: GlobeBoldDuotoneIcon
  },
  {
    id: 'hex-voice',
    slug: '24-7-appointment-booking-script-objection-matrix',
    category: 'ai-agents',
    shortTitle: '24/7 Voice Script Vault',
    fullTitle: '24/7 AI Voice Agent Call & Qualification Scripts',
    price: 79,
    priceFormatted: '$79',
    timeToLaunch: 'Plug-and-Play Setup',
    businessImpact: 'Zero Missed Calls',
    whatItDoes: 'Word-for-word phone conversation scripts and objection responses that allow your 24/7 voice agent to answer customer questions naturally, qualify leads, and lock appointments onto your calendar.',
    visualFlow: ['First-Ring Call Answer', 'Natural Lead Qualification', 'Direct Calendar Booking'],
    includedItems: [
      'Inbound Call Intake & Appointment Booking Script Tree',
      '25 Proven Responses to Common Price & Timing Questions',
      'After-Hours Urgent Call Routing & SMS Follow-Up Templates'
    ],
    deliverables: [
      {
        fileName: '24-7-Inbound-Voice-Agent-Master-Scripts.pdf',
        format: 'PDF Playbook',
        size: '2.1 MB',
        description: 'Complete word-for-word call flows for greeting callers, qualifying budgets, and booking appointments.'
      },
      {
        fileName: '25-Price-And-Timing-Objection-Responses.docx',
        format: 'Editable DOCX',
        size: '680 KB',
        description: 'Natural, conversational responses when callers ask for ballpark pricing or want to "think about it."'
      },
      {
        fileName: 'Post-Call-SMS-Confirmation-Templates.txt',
        format: 'Text Pack',
        size: '140 KB',
        description: 'Copy-and-paste text messages sent automatically while the caller is still on the line.'
      }
    ],
    samplePreview: {
      title: 'Sample Excerpt: Inbound Call Greeting & Price Question Flow',
      code: `CALLER: "Hi, I'm just calling to see how much you charge for..."

VOICE AGENT: "I can definitely help you get an exact quote for that! Because every project is a little different, we give you a firm price down to the penny after a quick 10-minute look. Are you looking to get this taken care of this week, or planning ahead for next month?"

CALLER: "Ideally this week."

VOICE AGENT: "Perfect, we actually have two priority spots open on Thursday at 10:00 AM or 2:30 PM. Which one works best for your schedule? I'll text you the confirmation right now."`
    },
    compatibilityTags: ['Vapi', 'Bland AI', 'Retell AI', 'Twilio', 'GoHighLevel'],
    accentColor: '#FE5000',
    secondaryColor: '#00B0FF',
    motionType: 'pulse',
    icon: BotBoldDuotoneIcon
  },
  {
    id: 'hex-prompts',
    slug: 'high-converting-sales-copywriting-vsl-prompt-library',
    category: 'prompt-library',
    shortTitle: 'Executive Prompt Vault',
    fullTitle: 'Business Growth & Sales Copy Prompt Library',
    price: 47,
    priceFormatted: '$47',
    timeToLaunch: 'Instant Copy & Paste',
    businessImpact: 'Saves 12+ Hrs / Week',
    whatItDoes: 'A curated vault of copy-and-paste business prompts that generate high-converting sales emails, client proposals, follow-up sequences, and competitor research reports in seconds.',
    visualFlow: ['Enter Your Offer Details', 'Generate Tailored Assets', 'Send & Close Deals'],
    includedItems: [
      '120+ Copy-and-Paste Prompts for Sales, Proposals & Emails',
      'Competitor Offer Breakdown & Market Positioning Framework',
      '5-Part Cold & Warm Lead Follow-Up Sequence Generator'
    ],
    deliverables: [
      {
        fileName: '120-Executive-Sales-And-Growth-Prompts.pdf',
        format: 'PDF Vault',
        size: '3.4 MB',
        description: 'Organized by department: Sales Outreach, Proposal Writing, Landing Page Copy, and Offer Positioning.'
      },
      {
        fileName: 'Interactive-Prompt-Generator-Sheet.xlsx',
        format: 'Excel / Sheets',
        size: '1.1 MB',
        description: 'Type your business name, service, and price into 3 cells to auto-build custom prompts.'
      }
    ],
    samplePreview: {
      title: 'Sample Excerpt: High-Ticket Client Proposal Generator Prompt',
      code: `PROMPT #14: THE 1-PAGE EXECUTIVE PROPOSAL BUILDER
"Act as a Senior Revenue Strategist. Using the client notes below, write a clear, plain-English 1-page project proposal for [CLIENT COMPANY].
Structure the proposal into 4 sections:
1. Current Business Bottleneck (Quantify what waiting is costing them each month)
2. Recommended 3-Step Solution (Zero technical jargon; focus on speed and revenue)
3. Exact Deliverables & Timeline (30-60-90 day milestones)
4. ROI Summary & Next Step to Kick Off Today."`
    },
    compatibilityTags: ['ChatGPT-4o / o3', 'Claude 3.7 Sonnet', 'Google Gemini', 'Notion AI'],
    accentColor: '#00B0FF',
    secondaryColor: '#FE5000',
    motionType: 'glow',
    icon: StarsBoldDuotoneIcon
  },
  {
    id: 'hex-social',
    slug: '365-day-short-form-video-hook-vault-script-frameworks',
    category: 'social-distribution',
    shortTitle: '365-Day Social Engine',
    fullTitle: '365-Day Viral Hook & Daily Content System',
    price: 67,
    priceFormatted: '$67',
    timeToLaunch: '1 Year of Content Ready',
    businessImpact: '30 Videos in 60 Mins',
    whatItDoes: 'Eliminate guesswork from daily posting. Includes 365 proven short-form video hooks, authority carousel templates, and a monthly batch-recording system to keep your brand omnipresent.',
    visualFlow: ['Pick a Proven Hook', 'Record in 60 Minutes', 'Publish Across 5 Networks'],
    includedItems: [
      '365 Tested First-3-Second Video Hooks for Every Industry',
      'Editable Social Carousel & Authority Graphic Templates',
      'Monthly Content Calendar & Multi-Channel Posting Tracker'
    ],
    deliverables: [
      {
        fileName: '365-First-3-Second-Viral-Video-Hooks.pdf',
        format: 'PDF Playbook',
        size: '2.8 MB',
        description: 'Categorized into Authority Hooks, Myth-Busters, Case Study Breakdowns, and Direct Callouts.'
      },
      {
        fileName: '60-Minute-Batch-Recording-Teleprompter-Scripts.docx',
        format: 'Editable DOCX',
        size: '950 KB',
        description: 'Fill-in-the-blank 45-second video scripts designed to record 30 videos in a single 1-hour session.'
      },
      {
        fileName: '365-Day-Multi-Channel-Content-Tracker.xlsx',
        format: 'Excel / Sheets',
        size: '1.4 MB',
        description: 'Full-year publishing calendar for Instagram Reels, TikTok, YouTube Shorts, LinkedIn, and Facebook.'
      }
    ],
    samplePreview: {
      title: 'Sample Excerpt: 3 High-Retention Short-Form Video Hooks',
      code: `HOOK #01 (The Costly Mistake):
"If your business is spending more than $2,000 a month on marketing and your phone still isn't ringing on weekends, check this one setting first..."

HOOK #42 (The Side-by-Side Proof):
"Here is the exact 3-sentence text message we sent to 40 old unconverted leads yesterday that booked 9 appointments in 4 hours..."

HOOK #108 (The Industry Myth-Buster):
"Stop paying for fancy website redesigns that don't include an instant lead follow-up system. Here is what actually turns visitors into booked jobs..."`
    },
    compatibilityTags: ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'LinkedIn', 'Canva & Figma'],
    accentColor: '#FE5000',
    secondaryColor: '#00B0FF',
    motionType: 'float',
    icon: LayersBoldDuotoneIcon
  },
  {
    id: 'hex-video',
    slug: 'ugc-video-ad-scripting-blueprint-storyboards',
    category: 'video-paid-media',
    shortTitle: 'Video Ad Script Pack',
    fullTitle: 'Direct-Response Video Ad Scripts & Storyboards',
    price: 79,
    priceFormatted: '$79',
    timeToLaunch: 'Shoot-Ready Templates',
    businessImpact: 'Lower Cost Per Lead',
    whatItDoes: 'Turn viewers into paying customers with frame-by-frame video ad storyboards and direct-response scripts built specifically for Meta, YouTube, and TikTok paid campaigns.',
    visualFlow: ['3-Second Scroll Stopper', 'Clear Problem & Proof', 'Direct Call to Action'],
    includedItems: [
      '9 Proven Video Ad Script Frameworks & Visual Storyboards',
      'Split-Test Hook Matrix to Beat Ad Fatigue Quickly',
      'Pre-Launch Ad Campaign & Budget Scaling Calculator'
    ],
    deliverables: [
      {
        fileName: '9-Direct-Response-Video-Ad-Storyboards.pdf',
        format: 'PDF Storyboards',
        size: '5.1 MB',
        description: 'Second-by-second camera angles, on-screen captions, B-roll cues, and spoken dialogue.'
      },
      {
        fileName: 'Modular-3x3-Hook-Split-Test-Matrix.xlsx',
        format: 'Excel / Sheets',
        size: '820 KB',
        description: 'Mix and match 3 openings, 3 body proofs, and 3 calls-to-action to create 27 ad variations.'
      }
    ],
    samplePreview: {
      title: 'Sample Excerpt: 30-Second Direct-Response Video Ad Storyboard',
      code: `[00:00 - 00:03] VISUAL: Split-screen showing a missed call notification vs. an instant calendar booking.
AUDIO: "What happens when a customer calls your business after 5 PM?"

[00:03 - 00:12] VISUAL: On-camera founder walking through workspace + live screen overlay of customer booking.
AUDIO: "Most callers won't leave a voicemail - they just call the next company on Google. Unless your phone answers on the first ring 24/7."

[00:12 - 00:25] VISUAL: 3 rapid customer result cards popping up with sound effects.
AUDIO: "Watch how we helped [Client] capture 38 extra appointments last month without adding a single hour to their workweek."

[00:25 - 00:30] VISUAL: Clear button overlay + pointer arrow.
AUDIO: "Tap 'Learn More' below to test the live demo on your phone right now."`
    },
    compatibilityTags: ['Meta Ads', 'YouTube Ads', 'TikTok Ads', 'CapCut & Premiere Ready'],
    accentColor: '#00B0FF',
    secondaryColor: '#FE5000',
    motionType: 'pulse',
    icon: VideocameraRecordBoldDuotoneIcon
  },
  {
    id: 'hex-strategy',
    slug: '90-day-marketing-operations-sprint-board',
    category: 'enterprise-strategy',
    shortTitle: '90-Day CMO Playbook',
    fullTitle: 'Executive 90-Day Growth & Offer Pricing Playbook',
    price: 147,
    priceFormatted: '$147',
    timeToLaunch: 'Executive Blueprint',
    businessImpact: 'Higher Profit Margins',
    whatItDoes: 'The exact strategic planning system used by Fractional CMOs to restructure service offers, calculate profitable pricing tiers, and execute a 90-day revenue sprint.',
    visualFlow: ['Audit Current Margins', 'Package High-Value Tiers', 'Execute 90-Day Sprint'],
    includedItems: [
      'Interactive Service Offer & Margin Pricing Calculator',
      '90-Day Executive Marketing Sprint & Milestone Board',
      'Sales Pipeline Bottleneck Audit & Revenue Forecast Model'
    ],
    deliverables: [
      {
        fileName: 'Fractional-CMO-90-Day-Growth-Playbook.pdf',
        format: 'PDF Manual',
        size: '4.6 MB',
        description: 'Executive guide to restructuring your core offer, raising average order value, and plugging pipeline leaks.'
      },
      {
        fileName: 'Offer-Margin-And-Tier-Pricing-Simulator.xlsx',
        format: 'Excel / Sheets',
        size: '1.9 MB',
        description: 'Interactive financial model to price Starter, Growth, and Enterprise packages at 70%+ gross margin.'
      }
    ],
    samplePreview: {
      title: 'Sample Excerpt: 3-Tier Psychological Offer Packaging Formula',
      code: `[EXECUTIVE OFFER ARCHITECTURE]
1. Entry Tier ("Starter"): Solves one immediate bleeding-neck problem with fast setup.
2. Anchor Tier ("Growth" - Highlighted Most Popular): Bundles setup + ongoing monthly optimization so 65%+ of buyers choose this tier.
3. Category Leader Tier ("Enterprise"): Full-scale execution + priority turnaround, making the Growth tier look like a no-brainer investment.
4. Risk-Reversal Guarantee: Define clear 30-day implementation deliverables so buyers feel 100% confident signing today.`
    },
    compatibilityTags: ['Excel & Google Sheets', 'Notion', 'Executive Board Decks'],
    accentColor: '#FE5000',
    secondaryColor: '#00B0FF',
    motionType: 'glow',
    icon: ChartSquareBoldDuotoneIcon
  },
  {
    id: 'hex-automations',
    slug: '5-minute-lead-triage-instant-sms-notification-blueprint',
    category: 'automation',
    shortTitle: 'CRM Automation Pack',
    fullTitle: 'Plug-and-Play Lead Follow-Up & CRM Workflows',
    price: 97,
    priceFormatted: '$97',
    timeToLaunch: '1-Click Import',
    businessImpact: '60-Second Lead Speed',
    whatItDoes: 'Ready-to-import automation workflows that connect your website forms, calendar, and customer database so every new lead receives an instant text and email follow-up.',
    visualFlow: ['New Inquiry Arrives', 'Instant CRM & SMS Sync', 'Automated Follow-Up'],
    includedItems: [
      'Instant Speed-to-Lead SMS & Email Follow-Up Workflow',
      'Automated Client Onboarding & Contract Routing Pipeline',
      'Post-Appointment Review & Referral Request Sequence'
    ],
    deliverables: [
      {
        fileName: 'Speed-To-Lead-Make-And-Zapier-Blueprints.zip',
        format: 'JSON Blueprints',
        size: '1.5 MB',
        description: '1-click importable automation workflows for Make.com, Zapier, and n8n.'
      },
      {
        fileName: '5-Day-SMS-And-Email-Follow-Up-Copy.pdf',
        format: 'PDF Playbook',
        size: '1.2 MB',
        description: 'All text messages and emails pre-written to turn new inquiries into confirmed appointments.'
      }
    ],
    samplePreview: {
      title: 'Sample Excerpt: 60-Second Speed-to-Lead Automation Flow',
      code: `STEP 1 (00:00): Customer submits website form or misses a phone call.
STEP 2 (00:05): Contact record created in CRM + Lead source tagged automatically.
STEP 3 (00:15): Team receives instant Slack/SMS alert with 1-tap "Call Lead Now" button.
STEP 4 (00:30): Customer receives personalized SMS:
  "Hi {{first_name}}, we just received your request at {{company_name}}! Do you have 2 minutes for a quick call right now, or would you prefer to pick a time here: {{calendar_link}}?"`
    },
    compatibilityTags: ['Make.com', 'Zapier', 'n8n', 'GoHighLevel', 'HubSpot'],
    accentColor: '#00B0FF',
    secondaryColor: '#FE5000',
    motionType: 'pulse',
    icon: BoltBoldDuotoneIcon
  },
  {
    id: 'hex-bi',
    slug: 'executive-real-time-marketing-kpi-dashboard-looker-studio',
    category: 'bi-templates',
    shortTitle: 'Live ROI Dashboards',
    fullTitle: 'Executive Revenue & Marketing ROI Scorecards',
    price: 89,
    priceFormatted: '$89',
    timeToLaunch: 'Connects in 5 Mins',
    businessImpact: '100% Spend Clarity',
    whatItDoes: 'Replace messy spreadsheets with a clean visual command dashboard that tracks your website traffic, ad spend, cost per lead, and closed revenue in one place.',
    visualFlow: ['Connect Ad & Sales Data', 'Live Visual Scorecard', 'Scale Winning Channels'],
    includedItems: [
      'One-Click Executive Marketing & Sales ROI Dashboard',
      'Channel-by-Channel Cost Per Lead & Return Tracker',
      'Weekly Automated Executive Summary Report Template'
    ],
    deliverables: [
      {
        fileName: 'Executive-ROI-Command-Dashboard-Template.pdf',
        format: 'Looker & Sheets Link',
        size: '2.3 MB',
        description: '1-click duplicate link for Looker Studio and Google Sheets with pre-built executive charts.'
      },
      {
        fileName: 'Channel-Attribution-And-ROAS-Calculator.xlsx',
        format: 'Excel / Sheets',
        size: '1.6 MB',
        description: 'Tracks exact Cost Per Lead, Cost Per Booked Call, and Closed Revenue across Google, Meta, and Organic.'
      }
    ],
    samplePreview: {
      title: 'Sample Excerpt: Executive Weekly KPI Scorecard Layout',
      code: `[EXECUTIVE COMMAND SCORECARD - TOP METRICS ROW]
• Total Marketing Investment (MTD): $8,450
• Total Qualified Inquiries Captured: 142 Leads ($59.50 Cost Per Lead)
• Confirmed Appointments Booked: 64 Calls (45.1% Booking Rate)
• Closed New Customers: 22 Deals ($384 Customer Acquisition Cost)
• New Collected Revenue: $68,200 (8.07x Return on Spend)`
    },
    compatibilityTags: ['Looker Studio', 'Google Sheets', 'Excel', 'Google Analytics 4', 'Meta & Google Ads'],
    accentColor: '#FE5000',
    secondaryColor: '#00B0FF',
    motionType: 'float',
    icon: CodeSquareBoldDuotoneIcon
  }
];

const CATEGORY_ICON_MAP: Record<string, { icon: React.ComponentType<any>; motion: SolarMotionType; label: string }> = {
  'custom-web': { icon: GlobeBoldDuotoneIcon, motion: 'float', label: 'Website & Conversion Kit' },
  'ai-agents': { icon: BotBoldDuotoneIcon, motion: 'pulse', label: '24/7 Voice Agent Toolkit' },
  'prompt-library': { icon: StarsBoldDuotoneIcon, motion: 'glow', label: 'Executive Prompt Vault' },
  'social-distribution': { icon: LayersBoldDuotoneIcon, motion: 'float', label: 'Social Content System' },
  'video-paid-media': { icon: VideocameraRecordBoldDuotoneIcon, motion: 'pulse', label: 'Video Ad Script Pack' },
  'enterprise-strategy': { icon: ChartSquareBoldDuotoneIcon, motion: 'glow', label: 'Executive Growth Playbook' },
  'automation': { icon: BoltBoldDuotoneIcon, motion: 'pulse', label: 'CRM Automation Blueprint' },
  'bi-templates': { icon: CodeSquareBoldDuotoneIcon, motion: 'float', label: 'Live ROI Dashboard' }
};

/**
 * Interactive Brand-Color Honeycomb Canvas for the Digital Storefront
 * Lights up hexagons in 2XceL Brand Colors (#FE5000 Catalyst Orange, #00B0FF Electric Cyan, #071D49 Navy, White)
 * whenever the user moves their mouse across the Digital Growth Tools page.
 */
export const StorefrontInteractiveHexCanvas: React.FC<{ theme?: 'dark' | 'light' }> = ({
  theme = 'dark',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let scrollOffset = 0;
    let currentMouseX = -9999;
    let currentMouseY = -9999;
    let lastMoveTime = 0;

    interface TrailPoint {
      x: number;
      y: number;
      time: number;
    }
    const trail: TrailPoint[] = [];
    const MAX_TRAIL_AGE = 420;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Since every Space-Age section is sticky top-0 (viewport-aligned when active),
      // clientX / clientY map directly to viewport coordinates when the slide is active.
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      const now = performance.now();

      currentMouseX = localX;
      currentMouseY = localY;
      lastMoveTime = now;

      // Only push a new trail point if moved at least 10px to keep trail array tiny & fast
      const lastPt = trail[trail.length - 1];
      if (!lastPt || Math.hypot(localX - lastPt.x, localY - lastPt.y) > 10) {
        trail.push({ x: localX, y: localY, time: now });
        if (trail.length > 14) {
          trail.shift();
        }
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handleMouseMove, { passive: true });

    const radius = 40;
    const hexWidth = Math.sqrt(3) * radius;
    const horizSpacing = hexWidth;
    const vertSpacing = 1.5 * radius;
    const loopRows = 12;
    const loopHeight = loopRows * vertSpacing;
    const driftSpeed = 0.08;
    const hexOffsets: Array<[number, number]> = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 180) * (60 * i - 30);
      hexOffsets.push([(radius - 1.5) * Math.cos(angle), (radius - 1.5) * Math.sin(angle)]);
    }

    const addHexSubpath = (cx: number, cy: number) => {
      ctx.moveTo(cx + hexOffsets[0][0], cy + hexOffsets[0][1]);
      for (let i = 1; i < 6; i++) {
        ctx.lineTo(cx + hexOffsets[i][0], cy + hexOffsets[i][1]);
      }
      ctx.closePath();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const now = performance.now();
      while (trail.length > 0 && now - trail[0].time > MAX_TRAIL_AGE) {
        trail.shift();
      }

      const isPointerActive = now - lastMoveTime < 350;
      scrollOffset = (scrollOffset + driftSpeed) % loopHeight;

      const cols = Math.ceil(width / horizSpacing) + 2;
      const rows = Math.ceil(height / vertSpacing) + 4;
      const dispersionRadius = 185;
      const isLight = themeRef.current === 'light';

      // Batch un-lit background hexagons by color so the entire grid draws in 3 fast stroke calls
      const orangeCells: Array<[number, number]> = [];
      const cyanCells: Array<[number, number]> = [];
      const baseCells: Array<[number, number]> = [];
      const litCells: Array<{ cx: number; cy: number; intensity: number; isCyan: boolean }> = [];

      for (let row = -loopRows - 4; row < rows + 4; row++) {
        const positiveRow = ((row % 2) + 2) % 2;
        const rowOffset = positiveRow === 0 ? 0 : hexWidth / 2;
        const cy = row * vertSpacing + scrollOffset;
        if (cy < -radius || cy > height + radius) continue;
        const normRow = ((row % loopRows) + loopRows) % loopRows;

        for (let col = -1; col < cols; col++) {
          const cx = col * horizSpacing + rowOffset;
          if (cx < -radius || cx > width + radius) continue;
          const normCol = ((col % 12) + 12) % 12;

          let dispersionIntensity = 0;

          // Instantaneous 0-latency pickup directly from live pointer coordinates
          if (isPointerActive) {
            const dLive = Math.hypot(cx - currentMouseX, cy - currentMouseY);
            if (dLive < dispersionRadius) {
              const liveFade = Math.max(0, 1 - (now - lastMoveTime) / 350);
              dispersionIntensity = Math.pow(1 - dLive / dispersionRadius, 0.85) * liveFade;
            }
          }

          // Smooth trailing wake
          if (trail.length > 0) {
            for (let t = trail.length - 1; t >= 0; t--) {
              const pt = trail[t];
              const d = Math.hypot(cx - pt.x, cy - pt.y);
              if (d < dispersionRadius) {
                const ageFactor = 1 - (now - pt.time) / MAX_TRAIL_AGE;
                const cellIntensity = Math.pow(1 - d / dispersionRadius, 1.05) * ageFactor;
                if (cellIntensity > dispersionIntensity) {
                  dispersionIntensity = cellIntensity;
                }
              }
            }
          }

          if (dispersionIntensity > 0.05) {
            litCells.push({
              cx,
              cy,
              intensity: dispersionIntensity,
              isCyan: (normCol + normRow) % 3 === 0,
            });
          } else {
            const isOrangeVein = (normCol * 2 + normRow) % 7 === 0;
            const isCyanVein = (normCol + normRow * 2) % 8 === 0 && !isOrangeVein;
            if (isOrangeVein) orangeCells.push([cx, cy]);
            else if (isCyanVein) cyanCells.push([cx, cy]);
            else baseCells.push([cx, cy]);
          }
        }
      }

      // 1. Draw all base cells in 3 batched paths (ultra-fast)
      if (baseCells.length > 0) {
        ctx.beginPath();
        for (let i = 0; i < baseCells.length; i++) addHexSubpath(baseCells[i][0], baseCells[i][1]);
        ctx.strokeStyle = isLight ? 'rgba(7, 29, 73, 0.12)' : 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      if (cyanCells.length > 0) {
        ctx.beginPath();
        for (let i = 0; i < cyanCells.length; i++) addHexSubpath(cyanCells[i][0], cyanCells[i][1]);
        ctx.strokeStyle = isLight ? 'rgba(0, 176, 255, 0.34)' : 'rgba(0, 176, 255, 0.22)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      if (orangeCells.length > 0) {
        ctx.beginPath();
        for (let i = 0; i < orangeCells.length; i++) addHexSubpath(orangeCells[i][0], orangeCells[i][1]);
        ctx.strokeStyle = isLight ? 'rgba(254, 80, 0, 0.32)' : 'rgba(254, 80, 0, 0.24)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // 2. Draw lit cells with zero-lag dual-stroke glow (no slow ctx.shadowBlur software fallback)
      for (let i = 0; i < litCells.length; i++) {
        const { cx, cy, intensity, isCyan } = litCells[i];
        ctx.beginPath();
        addHexSubpath(cx, cy);

        const fillAlpha = (isLight ? 0.22 : 0.32) * intensity;
        ctx.fillStyle = isCyan
          ? `rgba(0, 176, 255, ${fillAlpha})`
          : `rgba(254, 80, 0, ${fillAlpha})`;
        ctx.fill();

        // Outer halo stroke (replaces expensive shadowBlur)
        ctx.strokeStyle = isCyan
          ? `rgba(0, 176, 255, ${0.45 * intensity})`
          : `rgba(254, 80, 0, ${0.48 * intensity})`;
        ctx.lineWidth = 5.5;
        ctx.stroke();

        // Crisp inner core stroke
        if (intensity > 0.65) {
          ctx.strokeStyle = isLight
            ? `rgba(7, 29, 73, ${0.95 * intensity})`
            : `rgba(255, 255, 255, ${0.98 * intensity})`;
        } else {
          ctx.strokeStyle = isCyan
            ? `rgba(0, 176, 255, ${0.92 * intensity})`
            : `rgba(254, 80, 0, ${0.94 * intensity})`;
        }
        ctx.lineWidth = 2.0;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
    />
  );
};

interface HexagonDigitalToolsSectionProps {
  onOpenBooking?: (serviceId?: ServiceId) => void;
}

export const HexagonDigitalToolsSection: React.FC<HexagonDigitalToolsSectionProps> = ({
  onOpenBooking,
  onNavigateToStore,
  theme = 'dark'
}) => {
  const [selectedPodIndex, setSelectedPodIndex] = useState<number>(0);
  const [showFullVault, setShowFullVault] = useState<boolean>(false);
  const [vaultCategory, setVaultCategory] = useState<DigitalProductCategory>('all');
  const [checkoutItem, setCheckoutItem] = useState<{ title: string; price: number; tagline: string; slug: string } | null>(null);
  const [previewData, setPreviewData] = useState<ToolPreviewData | null>(null);
  const [copiedSample, setCopiedSample] = useState<boolean>(false);

  const activePod = HEXAGON_TOOL_PODS[selectedPodIndex] || HEXAGON_TOOL_PODS[0];

  const vaultProducts = DIGITAL_PRODUCTS.filter((p) =>
    vaultCategory === 'all' ? true : p.category === vaultCategory
  );

  const handleOpenVaultForCategory = (cat: DigitalProductCategory) => {
    setVaultCategory(cat);
    setShowFullVault(true);
  };

  const handlePreviewHexPod = (pod: HexagonToolShowcase) => {
    setCopiedSample(false);
    setPreviewData({
      slug: pod.slug,
      title: pod.fullTitle,
      categoryLabel: pod.shortTitle,
      price: pod.price,
      priceFormatted: pod.priceFormatted,
      tagline: `${pod.timeToLaunch} · ${pod.businessImpact}`,
      description: pod.whatItDoes,
      features: [...pod.includedItems],
      deliverables: pod.deliverables,
      sampleSnippet: pod.samplePreview,
      compatibilityTags: pod.compatibilityTags,
      icon: pod.icon,
      motionType: pod.motionType
    });
  };

  const handlePreviewVaultProduct = (product: DigitalProduct) => {
    setCopiedSample(false);
    const catMeta = CATEGORY_ICON_MAP[product.category] || {
      icon: RocketBoldDuotoneIcon,
      motion: 'pulse' as SolarMotionType,
      label: 'Digital Growth Toolkit'
    };
    setPreviewData({
      slug: product.slug,
      title: product.title,
      categoryLabel: catMeta.label,
      price: product.price,
      priceFormatted: `$${product.price}`,
      tagline: product.tagline,
      description: product.description,
      features: product.features,
      deliverables: product.deliverables.map((d) => ({
        fileName: d.fileName,
        format: d.format,
        size: d.size,
        description: d.description || 'Ready-to-use digital file included in your instant download.'
      })),
      sampleSnippet: product.sampleSnippet
        ? {
            title: `Live Sample Excerpt: ${product.sampleSnippet.title}`,
            code: product.sampleSnippet.code
          }
        : undefined,
      compatibilityTags: product.compatibilityTags,
      icon: catMeta.icon,
      motionType: catMeta.motion
    });
  };

  const handleCopySample = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSample(true);
    setTimeout(() => setCopiedSample(false), 2500);
  };

  const stepIcons = [RocketBoldDuotoneIcon, CpuBoltBoldDuotoneIcon, ShieldCheckBoldDuotoneIcon];

  return (
    <div className="relative w-full h-full flex flex-col justify-center overflow-hidden bg-[#020613]">
      {/* 1. DEDICATED DIGITAL STOREFRONT BACKGROUND + INTERACTIVE BRAND HEXAGON CANVAS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={digitalStorefrontBg}
          alt="2XceL Digital Growth Storefront"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020613]/80 via-[#040D21]/65 to-[#020613]/85 z-[1]" />
        <StorefrontInteractiveHexCanvas />
      </div>

      {/* 2. HORIZONTAL SLIDE-IN TRACK: PANEL 1 (HEXAGON COMMAND MATRIX) <-> PANEL 2 (ALL 48 TOOLS VAULT) */}
      <div
        className={`relative z-10 w-[200%] h-full flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          showFullVault ? '-translate-x-1/2' : 'translate-x-0'
        }`}
      >
        {/* =====================================================================
            PANEL 1: INTERACTIVE HEXAGONAL GROWTH TOOLS MATRIX (FITS 100VH CLEANLY)
            ===================================================================== */}
        <div data-inner-scroll="true" onWheel={(e) => e.stopPropagation()} className="w-1/2 h-full overflow-y-auto lg:overflow-hidden overscroll-y-contain flex flex-col justify-between px-4 sm:pl-24 sm:pr-12 lg:pr-20 py-6 lg:py-9 pb-28 lg:pb-9 scrollbar-thin scrollbar-thumb-white/20">
          
          {/* TOP HEADER */}
          <div className="flex flex-col items-center text-center space-y-2 shrink-0">
            <h2 className="store-hero-title text-3xl sm:text-5xl lg:text-[52px] font-extrabold font-exo text-white tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              Digital Growth Tools
            </h2>
            <p className="store-hero-subtitle text-[17px] sm:text-[19px] text-slate-100 font-medium max-w-3xl mx-auto leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Select a hexagon module below to preview what is inside or download ready-to-use templates, AI voice scripts, automations, and live business dashboards.
            </p>
          </div>

          {/* CENTER WORKSPACE: LEFT HEXAGON HONEYCOMB PODS (5 COLS) + RIGHT VISUAL SPOTLIGHT CHAMBER (7 COLS) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch my-auto max-w-[1540px] w-full mx-auto">
            
            {/* LEFT COLUMN: 8 INTERACTIVE HEXAGONAL TOOL PODS (2x4 GRID) WITH MOTION-ACTIVATED SOLAR ICONS */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-3.5 content-center">
              {HEXAGON_TOOL_PODS.map((pod, idx) => {
                const isSelected = idx === selectedPodIndex;

                return (
                  <div
                    key={pod.id}
                    onClick={() => setSelectedPodIndex(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedPodIndex(idx);
                      }
                    }}
                    className={`group relative p-3.5 sm:p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden backdrop-blur-md ${
                      isSelected
                        ? 'bg-[#071D49]/90 border-[#FE5000] shadow-[0_0_28px_rgba(254,80,0,0.4)] ring-1 ring-[#FE5000] scale-[1.01]'
                        : 'bg-slate-950/80 hover:bg-[#071D49]/65 border-white/15 hover:border-cyan-400/60'
                    }`}
                  >
                    {/* Subtle Corner Hex Watermark */}
                    <svg
                      viewBox="0 0 100 100"
                      className={`absolute -right-6 -bottom-6 w-24 h-24 pointer-events-none transition-opacity duration-300 ${
                        isSelected ? 'opacity-25 text-[#FE5000]' : 'opacity-10 text-cyan-400 group-hover:opacity-20'
                      }`}
                    >
                      <polygon
                        points="50 3, 93 25, 93 75, 50 97, 7 75, 7 25"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="6"
                      />
                    </svg>

                    <div className="flex items-center justify-between gap-2">
                      {/* Hexagonal Vector Pod Emblem + Motion-Activated Solar Icon */}
                      <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 60 60" className="absolute inset-0 w-full h-full">
                          <polygon
                            points="30 2, 56 16, 56 44, 30 58, 4 44, 4 16"
                            fill={isSelected ? 'rgba(254,80,0,0.22)' : 'rgba(0,176,255,0.14)'}
                            stroke={isSelected ? '#FE5000' : '#00B0FF'}
                            strokeWidth="2.5"
                          />
                        </svg>
                        <SolarMotionIcon
                          icon={pod.icon}
                          size={22}
                          color={isSelected ? '#FE5000' : pod.accentColor}
                          secondaryColor={pod.secondaryColor}
                          motionType={pod.motionType}
                          className="relative z-10"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPodIndex(idx);
                            handlePreviewHexPod(pod);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#FE5000] text-white hover:text-black font-bold text-[17px] transition-colors cursor-pointer border border-white/15"
                          title={`Preview ${pod.shortTitle}`}
                        >
                          Preview
                        </button>
                        <span className={`font-extrabold font-exo text-[19px] ${
                          isSelected ? 'text-[#FE5000]' : 'text-white'
                        }`}>
                          {pod.priceFormatted}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 space-y-0.5 relative z-10">
                      <div className="font-bold font-exo text-[17px] sm:text-[18px] text-white leading-tight">
                        {pod.shortTitle}
                      </div>
                      <div className="text-[17px] text-cyan-300 font-medium leading-tight">
                        {pod.businessImpact}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT COLUMN: ACTIVE HEXAGON SPOTLIGHT CHAMBER */}
            <div className="lg:col-span-7 rounded-3xl bg-[#040D21]/85 border border-white/20 shadow-[0_20px_70px_rgba(0,0,0,0.85)] backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              
              {/* Background Decorative Hex Rings */}
              <svg
                viewBox="0 0 200 200"
                className="absolute -top-16 -right-16 w-64 h-64 text-cyan-400/10 pointer-events-none"
              >
                <polygon points="100 10, 180 55, 180 145, 100 190, 20 145, 20 55" fill="none" stroke="currentColor" strokeWidth="3" />
                <polygon points="100 35, 158 68, 158 132, 100 165, 42 132, 42 68" fill="none" stroke="#FE5000" strokeWidth="2" strokeOpacity="0.3" />
              </svg>

              <div className="space-y-5 relative z-10">
                {/* Spotlight Top Header & Price */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/15">
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 68 68" className="absolute inset-0 w-full h-full">
                        <polygon
                          points="34 3, 63 18, 63 50, 34 65, 5 50, 5 18"
                          fill="rgba(254,80,0,0.2)"
                          stroke="#FE5000"
                          strokeWidth="2.5"
                        />
                      </svg>
                      <SolarMotionIcon
                        icon={activePod.icon}
                        size={28}
                        color="#FE5000"
                        secondaryColor="#00B0FF"
                        motionType="pulse"
                        className="relative z-10"
                      />
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold font-exo text-white leading-tight">
                        {activePod.fullTitle}
                      </h3>
                      <div className="text-[17px] text-cyan-300 font-medium mt-0.5">
                        {activePod.timeToLaunch} &middot; {activePod.businessImpact}
                      </div>
                    </div>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <div className="text-3xl sm:text-4xl font-black font-exo text-[#FE5000]">
                      {activePod.priceFormatted}
                    </div>
                    <div className="text-[17px] text-slate-300">
                      One-Time Download
                    </div>
                  </div>
                </div>

                {/* Plain-English Outcome Summary */}
                <p className="text-[18px] text-white leading-relaxed font-normal">
                  {activePod.whatItDoes}
                </p>

                {/* VISUAL 3-STEP HEXAGON FLOW DIAGRAM WITH MOTION SOLAR ICONS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activePod.visualFlow.map((stepText, sIdx) => {
                    const StepIcon = stepIcons[sIdx] || RocketBoldDuotoneIcon;
                    return (
                      <div
                        key={sIdx}
                        className="p-3.5 rounded-2xl bg-black/55 border border-cyan-400/30 flex items-center gap-3"
                      >
                        <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 44 44" className="absolute inset-0 w-full h-full">
                            <polygon
                              points="22 2, 40 12, 40 32, 22 42, 4 32, 4 12"
                              fill="rgba(0,176,255,0.18)"
                              stroke="#00B0FF"
                              strokeWidth="2"
                            />
                          </svg>
                          <SolarMotionIcon
                            icon={StepIcon}
                            size={18}
                            color="#00B0FF"
                            secondaryColor="#FE5000"
                            motionType="float"
                            className="relative z-10"
                          />
                        </div>
                        <span className="text-[17px] font-bold text-white leading-snug">
                          {stepText}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* WHAT'S INCLUDED CHECKLIST */}
                <div className="space-y-2 pt-1">
                  <div className="text-[17px] font-bold text-cyan-300 uppercase tracking-wider">
                    What You Receive Instantly:
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {activePod.includedItems.map((item, iIdx) => (
                      <div key={iIdx} className="flex items-center gap-3 text-[17px] text-slate-100">
                        <SolarMotionIcon
                          icon={CheckCircleBoldDuotoneIcon}
                          size={20}
                          color="#FE5000"
                          secondaryColor="#00B0FF"
                          motionType="pulse"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CONSISTENT GLOSSY NAVY-TO-ORANGE ACTION BUTTONS (PREVIEW + GET TOOL + BROWSE 48 TOOLS) */}
              <div className="pt-5 mt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-3 relative z-10">
                <button
                  type="button"
                  onClick={() => handlePreviewHexPod(activePod)}
                  className="btn-glossy-navy py-3.5 px-5 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 cursor-pointer select-none"
                >
                  <SolarMotionIcon
                    icon={FileTextBoldDuotoneIcon}
                    size={20}
                    color="#00B0FF"
                    secondaryColor="#FE5000"
                    motionType="float"
                  />
                  <span>Preview Inside</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCheckoutItem({
                      title: activePod.fullTitle,
                      price: activePod.price,
                      tagline: activePod.whatItDoes,
                      slug: activePod.slug,
                    });
                  }}
                  className="btn-glossy-navy py-3.5 px-5 rounded-full font-bold text-[17px] text-center cursor-pointer select-none"
                >
                  <span>Get This Tool ({activePod.priceFormatted})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (onNavigateToStore) {
                      onNavigateToStore();
                    } else {
                      handleOpenVaultForCategory(activePod.category);
                    }
                  }}
                  className="btn-glossy-navy py-3.5 px-5 rounded-full font-bold text-[17px] text-center cursor-pointer select-none"
                >
                  <span>Browse All 48 Tools</span>
                </button>
              </div>
            </div>

          </div>

          <div className="h-1 shrink-0" />
        </div>

        {/* =====================================================================
            PANEL 2: FULL 48-TOOL HEXAGON VAULT (SLIDES IN SMOOTHLY, STAYS IN SPACE-AGE UI)
            ===================================================================== */}
        <div
          data-inner-scroll="true"
          onWheel={(e) => e.stopPropagation()}
          className="w-1/2 h-full overflow-y-auto overscroll-y-contain px-4 sm:pl-24 sm:pr-12 lg:pr-20 py-6 lg:py-8 pb-28 lg:pb-8 space-y-6 scrollbar-thin scrollbar-thumb-white/20"
        >
          {/* Sticky Top Bar inside the Vault */}
          <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 pb-4 pt-1 bg-[#020613]/90 backdrop-blur-md border-b border-white/15">
            <button
              type="button"
              onClick={() => setShowFullVault(false)}
              className="btn-glossy-navy px-5 py-2.5 rounded-full font-bold text-[17px] flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Hexagon Overview</span>
            </button>

            <h3 className="store-vault-title text-2xl sm:text-3xl font-extrabold font-exo text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              Complete Digital Growth Tools Library (48 Tools)
            </h3>

            <div className="w-[180px] hidden xl:block" />
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { id: 'all', label: 'All 48 Tools' },
              { id: 'custom-web', label: 'Website Kits' },
              { id: 'ai-agents', label: 'Voice Scripts' },
              { id: 'prompt-library', label: 'AI Prompts' },
              { id: 'social-distribution', label: 'Social Content' },
              { id: 'video-paid-media', label: 'Video Ads' },
              { id: 'enterprise-strategy', label: 'Growth Playbooks' },
              { id: 'automation', label: 'Automations' },
              { id: 'bi-templates', label: 'ROI Dashboards' }
            ].map((tab) => {
              const active = vaultCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setVaultCategory(tab.id as DigitalProductCategory)}
                  className={`px-4 py-2 rounded-full font-bold text-[17px] transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#FE5000] text-black border-[#FE5000] shadow-[0_0_16px_rgba(254,80,0,0.4)]'
                      : 'bg-slate-950/80 text-white border-white/15 hover:border-cyan-400/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 3-Column Visual Hexagon Card Grid with Motion-Activated Solar Icons + Preview Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 pb-10">
            {vaultProducts.map((product: DigitalProduct) => {
              const catMeta = CATEGORY_ICON_MAP[product.category] || {
                icon: RocketBoldDuotoneIcon,
                motion: 'pulse' as SolarMotionType,
                label: 'Digital Growth Toolkit'
              };
              return (
                <div
                  key={product.id}
                  className="p-6 rounded-3xl bg-[#040D21]/85 border border-white/15 hover:border-cyan-400/50 transition-all flex flex-col justify-between gap-5 relative overflow-hidden backdrop-blur-md shadow-xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 60 60" className="absolute inset-0 w-full h-full">
                          <polygon
                            points="30 2, 56 16, 56 44, 30 58, 4 44, 4 16"
                            fill="rgba(0,176,255,0.14)"
                            stroke="#00B0FF"
                            strokeWidth="2.2"
                          />
                        </svg>
                        <SolarMotionIcon
                          icon={catMeta.icon}
                          size={22}
                          color="#FE5000"
                          secondaryColor="#00B0FF"
                          motionType={catMeta.motion}
                          className="relative z-10"
                        />
                      </div>

                      <div className="text-2xl sm:text-3xl font-black font-exo text-[#FE5000]">
                        ${product.price}
                      </div>
                    </div>

                    <h4 className="text-xl sm:text-2xl font-bold font-exo text-white leading-snug">
                      {product.title}
                    </h4>

                    <p className="text-[17px] text-slate-200 leading-relaxed">
                      {product.tagline}
                    </p>
                  </div>

                  {/* DUAL ACTION BAR: PREVIEW TOOL + GET TOOL */}
                  <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handlePreviewVaultProduct(product)}
                      className="btn-glossy-navy py-3 px-4 rounded-full font-bold text-[17px] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <SolarMotionIcon
                        icon={FileTextBoldDuotoneIcon}
                        size={18}
                        color="#00B0FF"
                        secondaryColor="#FE5000"
                        motionType="float"
                      />
                      <span>Preview</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCheckoutItem({
                          title: product.title,
                          price: product.price,
                          tagline: product.tagline,
                          slug: product.slug,
                        });
                      }}
                      className="btn-glossy-navy py-3 px-4 rounded-full font-bold text-[17px] text-center cursor-pointer"
                    >
                      <span>Get Tool (${product.price})</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          INTERACTIVE TOOL PREVIEW MODAL (WHAT'S INSIDE + LIVE SAMPLE EXCERPT)
          ===================================================================== */}
      {previewData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setPreviewData(null)}
        >
          <div
            data-inner-scroll="true"
            onWheel={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#040D21] border-2 border-cyan-400/50 rounded-3xl shadow-[0_0_70px_rgba(0,176,255,0.25)] text-white max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Preview Modal Top Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#071D49] via-[#0B2A6B] to-[#071D49] border-b border-white/15 shrink-0">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 60 60" className="absolute inset-0 w-full h-full">
                    <polygon
                      points="30 2, 56 16, 56 44, 30 58, 4 44, 4 16"
                      fill="rgba(254,80,0,0.2)"
                      stroke="#FE5000"
                      strokeWidth="2.5"
                    />
                  </svg>
                  <SolarMotionIcon
                    icon={previewData.icon}
                    size={24}
                    color="#FE5000"
                    secondaryColor="#00B0FF"
                    motionType={previewData.motionType}
                    className="relative z-10"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-exo text-white leading-tight">
                    {previewData.title}
                  </h3>
                  <p className="text-[17px] text-cyan-300 font-medium">
                    Inside Look &amp; Included Download Files
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPreviewData(null)}
                className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Preview"
              >
                <CloseCircleBoldDuotoneIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable Preview Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 scrollbar-thin scrollbar-thumb-white/20">
              {/* Plain-English Overview */}
              <div className="p-4 rounded-2xl bg-[#071D49]/50 border border-white/15 space-y-2">
                <div className="text-[17px] font-bold text-[#FE5000]">
                  How This Tool Helps Your Business:
                </div>
                <p className="text-[17px] text-slate-100 leading-relaxed">
                  {previewData.description}
                </p>
              </div>

              {/* LIVE SAMPLE EXCERPT / INSIDE LOOK */}
              {previewData.sampleSnippet && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[17px] font-bold text-cyan-300">
                      {previewData.sampleSnippet.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopySample(previewData.sampleSnippet!.code)}
                      className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[17px] font-bold text-[#FE5000] flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <CopyBoldDuotoneIcon className="w-4 h-4" />
                      <span>{copiedSample ? 'Copied Sample!' : 'Copy Sample'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-2xl bg-black/80 border border-cyan-400/30 text-slate-100 font-mono text-[17px] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                    <code>{previewData.sampleSnippet.code}</code>
                  </pre>
                </div>
              )}

              {/* EXACT FILES YOU RECEIVE */}
              <div className="space-y-3">
                <div className="text-[17px] font-bold text-cyan-300">
                  Exact Files Included in Your Download:
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {previewData.deliverables.map((file, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-4 rounded-2xl bg-slate-950/90 border border-white/15 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <SolarMotionIcon
                          icon={FileDownloadBoldDuotoneIcon}
                          size={22}
                          color="#FE5000"
                          secondaryColor="#00B0FF"
                          motionType="float"
                          className="mt-0.5"
                        />
                        <div>
                          <div className="text-[17px] font-bold text-white">
                            {file.fileName}
                          </div>
                          <div className="text-[17px] text-slate-300 mt-0.5">
                            {file.description}
                          </div>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-lg bg-[#071D49] border border-cyan-400/40 text-cyan-300 font-bold text-[17px] shrink-0">
                        {file.format} &middot; {file.size}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WHAT'S INCLUDED CHECKLIST */}
              <div className="space-y-2.5">
                <div className="text-[17px] font-bold text-cyan-300">
                  Key Capabilities Included:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {previewData.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5 text-[17px] text-slate-100"
                    >
                      <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-[#FE5000] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Preview Modal Footer: Price + Instant Checkout Button */}
            <div className="px-6 py-4 bg-[#020613] border-t border-white/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shrink-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black font-exo text-[#FE5000]">
                  {previewData.priceFormatted} USD
                </div>
                <div className="text-[17px] text-slate-300">
                  One-time purchase &middot; Immediate digital download
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewData(null)}
                  className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-[17px] cursor-pointer transition-colors"
                >
                  Close Preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const itemToBuy = {
                      title: previewData.title,
                      price: previewData.price,
                      tagline: previewData.tagline,
                      slug: previewData.slug,
                    };
                    setPreviewData(null);
                    setCheckoutItem(itemToBuy);
                  }}
                  className="btn-glossy-navy px-7 py-3 rounded-full font-bold text-[17px] text-center cursor-pointer"
                >
                  <span>Get This Tool ({previewData.priceFormatted})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INSTANT CHECKOUT MODAL */}
      {checkoutItem && (
        <CheckoutSettlementModal
          isOpen={true}
          onClose={() => setCheckoutItem(null)}
          oneTimeTotal={checkoutItem.price}
          upfrontDeposit={checkoutItem.price}
          completionBalance={0}
          monthlyTotal={0}
          isAnnualContract={false}
          selectedItems={[
            {
              name: checkoutItem.title,
              type: 'Single Business License',
              desc: checkoutItem.tagline,
              slug: checkoutItem.slug,
            }
          ]}
          initialPaymentMethod="paypal"
          settlementType="digital_product"
          onOpenBooking={() => {
            setCheckoutItem(null);
            if (onOpenBooking) onOpenBooking();
          }}
        />
      )}
    </div>
  );
};
