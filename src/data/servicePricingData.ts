import { ServiceId } from '../types';

export interface PricingAddon {
  id: string;
  title: string;
  badge: string;
  setupPrice: number;
  monthlyPrice: number;
  priceDisplay: string;
  description: string;
  defaultSelected: boolean;
  synergyReason: string;
}

export type DedicatedPackage = DedicatedPackageOption;

export interface DedicatedPackageOption {
  id: string;
  title: string;
  shortLabel: string;
  badge?: string;
  setupPrice: number;
  setupPriceFormatted: string;
  monthlyPrice: number;
  monthlyPriceFormatted: string;
  billingType: 'one-time' | 'monthly' | 'hybrid';
  salesHook?: string;
  summary: string;
  deliverables: string[];
}

export interface DedicatedServicePricing {
  serviceId: ServiceId;
  orderNumber: string;
  name: string;
  shortName: string;
  headline: string;
  subtitle: string;
  packages?: DedicatedPackageOption[];
  basePackage: {
    id?: string;
    title: string;
    shortLabel?: string;
    badge: string;
    setupPrice: number;
    setupPriceFormatted: string;
    monthlyPrice?: number;
    monthlyPriceFormatted?: string;
    billingType: 'one-time' | 'monthly' | 'hybrid';
    salesHook?: string;
    summary: string;
    deliverables: string[];
  };
  optionalMaintenance?: {
    title: string;
    price: number;
    priceFormatted: string;
    billingType: 'monthly';
    description: string;
    deliverables: string[];
    defaultEnabled: boolean;
  };
  recommendedAddons: PricingAddon[];
}

export const DEDICATED_SERVICES_PRICING: Record<ServiceId, DedicatedServicePricing> = {
  'custom-web': {
    serviceId: 'custom-web',
    orderNumber: '01',
    name: 'Custom Website & Built-In AI CRM',
    shortName: 'Custom Web & AI CRM',
    headline: 'Custom Website & Intelligent Lead Capture',
    subtitle: 'Custom built for rapid loading, seamless mobile viewing, and automatic lead capture into your built-in autonomous AI CRM database.',
    packages: [
      {
        id: 'custom-multi-page-web',
        title: 'Custom Website',
        shortLabel: 'Custom Website',
        setupPrice: 3499,
        setupPriceFormatted: '$3,499',
        monthlyPrice: 0,
        monthlyPriceFormatted: 'One-Time Build',
        billingType: 'one-time',
        summary: 'High-speed multi-page conversion platform built for speed, direct CRM lead routing, automated email and SMS triggers, local and global SEO, and our built-in autonomous AI research agent and CRM backend included in the price with zero recurring software fees or seat licenses.',
        deliverables: [
          'Custom Multi-Page Website built for rapid loading, full mobile responsiveness, and automatic lead capture (+$349 per additional custom page)',
          'Built-In Autonomous AI CRM Backend included ($0 recurring software fees, $0 seat licenses, 100% built into your website codebase)',
          'Autonomous Engine Specs: 18 authored tools and 4 skills programmed for verified lead investigation, running on 1 autonomous work schedule in a secure sandbox',
          '7-Step Fact Verification: Reads CRM history to prevent duplicates, identifies contacts, researches company size and role, and logs observable facts',
          'Voice & Sales Cohort: Connects directly with 24/7 AI voice agents, captures complete caller intake details, and forwards enriched dossiers to sales reps',
          'Automated real-time lead capture forms with instant email and SMS triggers, plus integrated analytics setup from day one'
        ]
      },
      {
        id: 'enterprise-multi-page-web',
        title: 'Enterprise Website',
        shortLabel: 'Enterprise Website',
        setupPrice: 6499,
        setupPriceFormatted: '$6,499',
        monthlyPrice: 0,
        monthlyPriceFormatted: 'One-Time Build',
        billingType: 'one-time',
        summary: 'Scalable multi-page sales funnel with easy content management, expanded custom page architecture, and our built-in autonomous AI CRM backend included with zero recurring software fees or seat licenses.',
        deliverables: [
          'Scalable Enterprise Multi-Page Sales Funnel with easy content management and expanded custom brand architecture',
          'Built-In Autonomous AI CRM Backend included ($0 recurring software fees, $0 seat licenses, 100% built into your website codebase)',
          'Autonomous Engine Specs: 18 authored tools and 4 skills programmed for verified lead investigation, running on 1 autonomous work schedule in a secure sandbox',
          '7-Step Fact Verification: Reads CRM history to prevent duplicates, identifies contacts, researches company size and role, and logs observable facts',
          'Voice & Sales Cohort: Connects directly with 24/7 AI voice agents, captures complete caller intake details, and forwards enriched dossiers to sales reps',
          'Complete custom coding tailored strictly to your business model with uncompromising quality control and launch assurance'
        ]
      },
      {
        id: 'custom-web-voice-bundle',
        title: 'Website + AI Voice Bundle',
        shortLabel: 'Web + Voice Bundle',
        badge: 'Complete Inbound Engine - Save $999',
        setupPrice: 4499,
        setupPriceFormatted: '$4,499 Setup',
        monthlyPrice: 349,
        monthlyPriceFormatted: '$349/mo',
        billingType: 'hybrid',
        summary: 'Combines our high-speed custom multi-page website and built-in AI CRM with a dedicated 24/7 Inbound AI Voice Agent and live on-site voice/chat connector. Saves $999 on setup compared to separate deployment.',
        deliverables: [
          'Custom Multi-Page Website built for sub-second loading, full mobile responsiveness, and high conversion flow',
          'Built-In Autonomous AI CRM Backend included ($0 recurring software fees, $0 seat licenses, 100% built into your website codebase)',
          'Dedicated 24/7 Inbound AI Voice Agent answering customer calls on the first ring, qualifying prospects, and booking calendar meetings',
          'Live On-Site Audio & Text Chat Connector widget embedded into your website for instantaneous visitor engagement',
          'Includes 600 pooled telephony and web voice minutes per month with seamless overage at $0.45/minute',
          'Instant Bundle Savings: Save $999 on one-time engineering setup compared to ordering website and voice agent separately',
          'Includes $349/mo continuation retainer covering phone line, interactive web connector, 24/7 monitoring, and ongoing prompt refinements'
        ]
      }
    ],
    basePackage: {
      id: 'custom-multi-page-web',
      title: 'Custom Website',
      shortLabel: 'Custom Website',
      badge: 'Core Infrastructure',
      setupPrice: 3499,
      setupPriceFormatted: '$3,499',
      monthlyPrice: 0,
      monthlyPriceFormatted: 'One-Time Build',
      billingType: 'one-time',
      summary: 'High-speed multi-page conversion platform built for speed, direct CRM lead routing, automated email and SMS triggers, local and global SEO, and our built-in autonomous AI research agent and CRM backend included in the price with zero recurring software fees or seat licenses.',
      deliverables: [
        'Custom Multi-Page Website built for rapid loading, full mobile responsiveness, and automatic lead capture (+$349 per additional custom page)',
        'Built-In Autonomous AI CRM Backend included ($0 recurring software fees, $0 seat licenses, 100% built into your website codebase)',
        'Autonomous Engine Specs: 18 authored tools and 4 skills programmed for verified lead investigation, running on 1 autonomous work schedule in a secure sandbox',
        '7-Step Fact Verification: Reads CRM history to prevent duplicates, identifies contacts, researches company size and role, and logs observable facts',
        'Voice & Sales Cohort: Connects directly with 24/7 AI voice agents, captures complete caller intake details, and forwards enriched dossiers to sales reps',
        'Automated real-time lead capture forms with instant email and SMS triggers, plus integrated analytics setup from day one'
      ]
    },
    optionalMaintenance: {
      title: 'Ongoing Speed & Security Maintenance Retainer',
      price: 249,
      priceFormatted: '$249.00/mo USD',
      billingType: 'monthly',
      description: 'Includes 2 hours of monthly updates, 24/7 uptime monitoring, security backups, and on-demand content tweaks as your business grows.',
      deliverables: [
        '2 hours of monthly architectural updates and on-demand content tweaks',
        '24/7 continuous website speed and uptime monitoring',
        'Automated SSL renewals, database security backups, and patching',
        'Priority technical support and CRM connectivity health checks'
      ],
      defaultEnabled: false
    },
    recommendedAddons: [
      {
        id: 'addon-voice-widget',
        title: 'Website Hybrid Voice Agent',
        badge: 'Capture Boost',
        setupPrice: 1099,
        monthlyPrice: 249,
        priceDisplay: '+$1,099 Setup + $249/mo',
        description: 'On-screen browser widget enabling visitors to talk via text chat or direct voice call, fully multilingual with persistent tracking.',
        defaultSelected: false,
        synergyReason: 'Captures after-hours website visitors who would otherwise leave without booking or calling.'
      },
      {
        id: 'addon-core-bi-portal',
        title: 'Core Intelligence Portal',
        badge: 'Data Clarity',
        setupPrice: 999,
        monthlyPrice: 349,
        priceDisplay: '+$999 Setup + $349/mo',
        description: 'Dedicated branded client portal providing 24/7 baseline marketing metrics, website traffic connection, search engine rankings integration, and daily lead sources dashboard.',
        defaultSelected: false,
        synergyReason: 'Tracks every visitor, search ranking, and lead source coming into your new custom website.'
      },
      {
        id: 'addon-automations-retainer',
        title: 'Automations & Workflows Retainer',
        badge: 'Scale Pipeline',
        setupPrice: 0,
        monthlyPrice: 499,
        priceDisplay: '+$499/mo',
        description: 'Continuous backend software integrations, lead pipelines, CRM synchronizations, and internal task automations built one active automation at a time.',
        defaultSelected: false,
        synergyReason: 'Eliminates repetitive manual data entry between your website CRM and back-office tools.'
      }
    ]
  },

  'ai-agents': {
    serviceId: 'ai-agents',
    orderNumber: '02',
    name: '24/7 AI Voice Agents',
    shortName: 'AI Voice Agents',
    headline: 'Web Voice, Inbound Phone & Outbound Sales Agent Suite',
    subtitle: 'Every agent deployed by our agency is custom-designed and tailored for your specific business. Programmatically trained to answer critical customer questions while operating under strict safety guardrails to protect proprietary trade secrets, internal documentation, and confidential pricing.',
    packages: [
      {
        id: 'website-voice-agent',
        title: 'Web Voice Agent',
        shortLabel: 'Web Voice Agent',
        badge: 'Website Widget',
        setupPrice: 1249,
        setupPriceFormatted: '$1,249 Setup',
        monthlyPrice: 199,
        monthlyPriceFormatted: '$199/mo',
        billingType: 'hybrid',
        summary: 'Front office web widget embedded directly onto your website via low-latency WebSocket connection. Engages visitors in natural voice or chat, qualifies leads, and schedules appointments 24/7.',
        deliverables: [
          'Customer Support & Knowledge: Answers recurring FAQs, service inquiries, and handles live project status lookups using your custom documentation',
          'Lead Qualification & CRM: Naturally extracts visitor details (name, email, project scope) and executes dynamic lead scoring into your CRM in real time',
          'Communications & Follow-Ups: Instantly triggers automated two-way SMS confirmations, calendar booking links, post-session summaries, and CRM notes',
          'Security & Guardrails: Enforces strict data masking and prompt guardrails to prevent disclosure of confidential pricing matrices, margins, or trade secrets',
          'Includes 400 pooled voice minutes per month with unlimited text chat and $199 USD/mo cloud hosting and prompt tuning continuation'
        ]
      },
      {
        id: 'inbound-voice-agent',
        title: 'Inbound Voice Agent',
        shortLabel: 'Inbound Voice Agent',
        badge: 'Toll-Free Phone Line',
        setupPrice: 1999,
        setupPriceFormatted: '$1,999 Setup',
        monthlyPrice: 349,
        monthlyPriceFormatted: '$349/mo',
        billingType: 'hybrid',
        summary: 'Front office voice agent attached to a dedicated North American toll-free phone line via direct carrier SIP streaming. Greets callers instantly on the first ring, answers questions, and books calendar discovery calls.',
        deliverables: [
          'Customer Support & Knowledge: Greets callers instantly with natural voice interaction, answering operational questions and generating support tickets with full transcripts',
          'Lead Qualification & CRM: Conducts conversational intake to enrich contact data, executing automated routing and instant SMS alerts for high-intent callers',
          'Communications & Follow-Ups: Books discovery calls in real time, confirming time slots out loud and immediately dispatching SMS text confirmations',
          'Security & Guardrails: Programmed to deflect competitive probing or unauthorized pricing requests, routing high-stakes negotiation directly to your team',
          'Includes 600 pooled call minutes per month with seamless overage and $349 USD/mo 24/7 carrier monitoring continuation'
        ]
      },
      {
        id: 'outbound-sales-agent',
        title: 'Outbound Sales Agent',
        shortLabel: 'Outbound Sales Agent',
        badge: 'Growth Engine',
        setupPrice: 2499,
        setupPriceFormatted: '$2,499 Setup',
        monthlyPrice: 599,
        monthlyPriceFormatted: '$599/mo',
        billingType: 'hybrid',
        salesHook: 'Autonomous proactive voice agent engineered exclusively for outbound dialing and pipeline generation across your lead queues.',
        summary: 'Autonomous, proactive voice agent engineered exclusively for outbound dialing and pipeline generation. Rapidly works through customer contact lists, delivers dynamic pitches, and transfers hot opportunities.',
        deliverables: [
          'Sales & Marketing Operations: Executes automated outbound calling campaigns to cold or warm lead lists from your CRM with up to 10-line concurrent capacity',
          'Objection Handling: Delivers dynamic pitches, explains service packages, and handles real-time objections using advanced conversational reasoning',
          'Lead Qualification & CRM: Qualifies outbound leads on the fly, scoring readiness and automatically updating CRM pipeline stages based on conversation outcomes',
          'Communications & Follow-Ups: Logs call outcomes, enriches contact records, and triggers automated follow-up sequences across phone, text, and email',
          'Security & Compliance: Operates strictly within pre-approved campaign parameters and messaging boundaries to protect brand reputation and corporate compliance',
          'Includes 1,200 active calling minutes per month and $599 USD/mo campaign infrastructure continuation'
        ]
      },
      {
        id: 'all-three-agents-bundle',
        title: 'Complete AI Enterprise Suite',
        shortLabel: 'Complete AI Suite',
        badge: 'All 3 Agents - Save $1,496',
        setupPrice: 4499,
        setupPriceFormatted: '$4,499 Setup',
        monthlyPrice: 899,
        monthlyPriceFormatted: '$899/mo',
        billingType: 'hybrid',
        summary: 'All three AI voice systems combined into one unified enterprise suite: Web Voice Agent, Inbound Phone Agent, and Outbound Sales Agent. Centralized conversation memory, 2,500 pooled minutes, and an instant $1,496 savings.',
        deliverables: [
          'All 3 AI Voice Systems: Dedicated Inbound Toll-Free Line + On-Screen Web Voice Widget + 10-Line Outbound Sales Dialing',
          '2,500 pooled call minutes per month shared dynamically across phone lines and website widget with low $0.35/minute overage',
          'Unified Conversation Memory: All caller and visitor interactions across web chat, phone calls, and outbound dials sync into one continuous CRM client record',
          'Cross-System Guardrails: Strict data masking across all channels protects proprietary documentation, wholesale margins, and confidential pricing',
          'Live Calendar & Team Routing: Automatic real-time dispatch to Google Calendar or Calendly with instant SMS confirmations and warm rep transfers',
          'Instant Bundle Savings: Save $1,248 on setup and $248 every month on ongoing retainers with $899 USD/mo continuation covering all 3 systems'
        ]
      }
    ],
    basePackage: {
      id: 'inbound-voice-agent',
      title: 'Inbound AI Voice Agent',
      shortLabel: 'Inbound Voice Agent',
      badge: 'Core Voice Agent',
      setupPrice: 1999,
      setupPriceFormatted: '$1,999 Setup',
      monthlyPrice: 349,
      monthlyPriceFormatted: '$349/mo',
      billingType: 'hybrid',
      summary: 'Deploys a dedicated 24/7 natural-sounding inbound voice agent on your business phone line. Answers immediately on the first ring, qualifies prospective clients, books appointments in real time, and routes instant post-call SMS summaries.',
      deliverables: [
        '24/7 phone intake, live lead qualification, real-time calendar booking, and instant post-call SMS routing',
        'Includes 600 pooled call minutes per month with seamless overage at $0.45/minute',
        'Multilingual & Global: Speaks multiple languages fluently and operates seamlessly across any global time zone',
        'Persistent Memory: Instantly recognizes returning phone numbers and pulls up past conversation logs',
        'Includes $349/mo continuation retainer covering 24/7 line monitoring, ongoing prompt refinements, and CRM synchronization'
      ]
    },
    recommendedAddons: [
      {
        id: 'addon-inbound-agent',
        title: 'Inbound AI Voice Agent',
        badge: '24/7 Call Intake',
        setupPrice: 1999,
        monthlyPrice: 349,
        priceDisplay: '+$1,999 Setup + $349/mo',
        description: '24/7 phone intake, live lead qualification, 600 pooled call minutes, real-time calendar booking, and instant post-call SMS routing.',
        defaultSelected: false,
        synergyReason: 'Ensures every inbound phone call is answered on the first ring around the clock.'
      },
      {
        id: 'addon-outbound-agent',
        title: 'High-Throughput Outbound AI Sales Agent',
        badge: 'Sales Acceleration',
        setupPrice: 2499,
        monthlyPrice: 599,
        priceDisplay: '+$2,499 Setup + $599/mo',
        description: 'Up to 10 concurrent live phone lines, 1,200 active calling minutes, follow-the-sun timezone optimization and warm transfers.',
        defaultSelected: false,
        synergyReason: 'Pairs inbound call coverage with proactive outbound lead outreach.'
      },
      {
        id: 'addon-hybrid-agent',
        title: 'Website Hybrid Voice Agent',
        badge: 'Web Conversion',
        setupPrice: 1249,
        monthlyPrice: 199,
        priceDisplay: '+$1,249 Setup + $199/mo',
        description: 'On-screen browser widget enabling visitors to talk via text chat or direct voice call with 400 voice minutes + unlimited chat.',
        defaultSelected: false,
        synergyReason: 'Converts high-intent website visitors directly into booked calendar calls.'
      },
      {
        id: 'addon-web-crm',
        title: 'Custom Website',
        badge: 'Complete System',
        setupPrice: 3499,
        monthlyPrice: 0,
        priceDisplay: '+$3,499 One-Time',
        description: 'High-speed multi-page conversion website with built-in autonomous AI CRM backend included ($0 recurring software fees).',
        defaultSelected: false,
        synergyReason: 'Provides the custom website and autonomous AI CRM cohort that syncs directly with your voice agents.'
      }
    ]
  },

  'social-distribution': {
    serviceId: 'social-distribution',
    orderNumber: '03',
    name: 'Social Media Content Engine',
    shortName: 'Social Media Engine',
    headline: 'Social Media Content Engine & Multi-Channel Distribution',
    subtitle: 'Turn 60 minutes of monthly recording into 30 daily authority videos scheduled across 5 networks. Special Promotion: Receive First 3 Months FREE on a 1-year contract!',
    packages: [
      {
        id: 'social-starter-authority',
        title: 'Starter Authority',
        shortLabel: 'Starter Authority',
        setupPrice: 0,
        setupPriceFormatted: '3 Months Free (1-Yr)',
        monthlyPrice: 499,
        monthlyPriceFormatted: '$499/mo',
        billingType: 'monthly',
        salesHook: 'SPECIAL PROMOTION ACTIVE: Receive First 3 Months FREE equivalent on a 1-year contract ($374/mo, saves $1,497!), pay 10 months upfront for 12 months ($4,990/yr), or choose flexible $499/mo month-to-month billing.',
        summary: '12 monthly brand authority assets, multi-platform publishing, and consistent audience routing to establish a reliable social media presence and drive traffic to your website.',
        deliverables: [
          '12 monthly brand authority content assets edited and formatted for multi-platform publishing',
          'Foundational social media content creation and distribution to establish consistent brand presence',
          'Consistent audience routing and call-to-action links driving traffic straight to your website',
          'Flexible billing options: $499/mo Month-to-Month, $374/mo on 1-Year Agreement (Saves $1,497), or $4,990/yr Annual Prepay'
        ]
      },
      {
        id: 'social-growth-omnipresence',
        title: 'Growth Omnipresence',
        shortLabel: 'Growth Omnipresence',
        setupPrice: 0,
        setupPriceFormatted: '3 Months Free (1-Yr)',
        monthlyPrice: 999,
        monthlyPriceFormatted: '$999/mo',
        billingType: 'monthly',
        salesHook: 'MOST POPULAR CHOICE - SPECIAL PROMOTION ACTIVE: Receive First 3 Months FREE equivalent on a 1-year contract ($749/mo, saves $2,997!), pay 10 months upfront for 12 months ($9,990/yr), or choose flexible $999/mo month-to-month billing.',
        summary: '30 monthly short-form videos and graphics, daily syndication across 5 networks, and active audience engagement. Turn 60 minutes of monthly recording into 30 daily authority videos.',
        deliverables: [
          '30 monthly short-form videos and graphics produced from a single 60-minute monthly recording session',
          'Daily cross-platform syndication across 5 networks (YouTube Shorts, TikTok, Instagram Reels, Facebook, and LinkedIn)',
          'Expanded monthly content schedule with dynamic captions, hooks, and active audience engagement',
          'Flexible billing options: $999/mo Month-to-Month, $749/mo on 1-Year Agreement (Saves $2,997), or $9,990/yr Annual Prepay'
        ]
      },
      {
        id: 'social-category-domination',
        title: 'Category Domination',
        shortLabel: 'Category Domination',
        setupPrice: 0,
        setupPriceFormatted: '3 Months Free (1-Yr)',
        monthlyPrice: 1999,
        monthlyPriceFormatted: '$1,999/mo',
        billingType: 'monthly',
        salesHook: 'SPECIAL PROMOTION ACTIVE: Receive First 3 Months FREE equivalent on a 1-year contract ($1,499/mo, saves $5,997!), pay 10 months upfront for 12 months ($19,990/yr), or choose flexible $1,999/mo month-to-month billing.',
        summary: '60+ monthly multi-format assets, high-converting video hooks, dedicated content strategy, and multi-network category leadership for enterprise omnipresence.',
        deliverables: [
          '60+ monthly multi-format video and graphic assets engineered for complete market omnipresence',
          'High-converting video hooks, active viral hook testing, and daily multi-channel syndication',
          'Dedicated content strategy steering, editorial calendar management, and campaign execution',
          'Flexible billing options: $1,999/mo Month-to-Month, $1,499/mo on 1-Year Agreement (Saves $5,997), or $19,990/yr Annual Prepay'
        ]
      }
    ],
    basePackage: {
      id: 'social-growth-omnipresence',
      title: 'Growth Omnipresence',
      shortLabel: 'Growth Omnipresence',
      badge: 'Most Popular',
      setupPrice: 0,
      setupPriceFormatted: '3 Mos Free on 1-Yr',
      monthlyPrice: 999,
      monthlyPriceFormatted: '$999/mo',
      billingType: 'monthly',
      salesHook: 'MOST POPULAR CHOICE - SPECIAL PROMOTION ACTIVE: Receive First 3 Months FREE equivalent on a 1-year contract ($749/mo, saves $2,997!), pay 10 months upfront for 12 months ($9,990/yr), or choose flexible $999/mo month-to-month billing.',
      summary: '30 monthly short-form videos and graphics, daily syndication across 5 networks, and active audience engagement. Turn 60 minutes of monthly recording into 30 daily authority videos.',
      deliverables: [
        '30 monthly short-form videos and graphics produced from a single 60-minute monthly recording session',
        'Daily cross-platform syndication across 5 networks (YouTube Shorts, TikTok, Instagram Reels, Facebook, and LinkedIn)',
        'Expanded monthly content schedule with dynamic captions, hooks, and active audience engagement',
        'Flexible billing options: $999/mo Month-to-Month, $749/mo on 1-Year Agreement (Saves $2,997), or $9,990/yr Annual Prepay'
      ]
    },
    recommendedAddons: [
      {
        id: 'addon-custom-web-crm',
        title: 'Custom Website',
        badge: 'Conversion Hub',
        setupPrice: 3499,
        monthlyPrice: 0,
        priceDisplay: '+$3,499 One-Time',
        description: 'High-speed multi-page website and built-in autonomous AI CRM backend to capture and convert the traffic driven by your daily social content.',
        defaultSelected: false,
        synergyReason: 'Routes your social media viewers onto a high-converting website that automatically captures leads.'
      },
      {
        id: 'addon-video-ads-pack',
        title: '3-Hook Starter Video Ad Pack',
        badge: 'Paid Conversion',
        setupPrice: 1949,
        monthlyPrice: 0,
        priceDisplay: '+$1,949 One-Time',
        description: '1 core angle with 3 distinct hook variations optimized for Meta, TikTok, and YouTube Shorts ad testing.',
        defaultSelected: false,
        synergyReason: 'Pairs organic brand visibility with direct-response video ads built to generate immediate inquiries.'
      },
      {
        id: 'addon-paid-ads-mgmt',
        title: 'Paid Ad Setup & Campaign Management',
        badge: 'Traffic Scale',
        setupPrice: 0,
        monthlyPrice: 499,
        priceDisplay: '+$499/mo (+12% ad spend)',
        description: 'Full ad campaign build, conversion tracking verification, audience targeting, and weekly optimization across Meta, Google, and YouTube.',
        defaultSelected: false,
        synergyReason: 'Puts targeted paid advertising behind your best-performing content.'
      }
    ]
  },

  'ad-video': {
    serviceId: 'ad-video',
    orderNumber: '04',
    name: 'Video & Paid Media Production',
    shortName: 'Video Ad Production',
    headline: 'Direct-Response Video Creative Packs & Monthly Retainers',
    subtitle: 'Direct-response video creative production engineered to command attention on mobile feeds and turn viewers into qualified leads.',
    packages: [
      {
        id: 'video-3-hook-starter',
        title: '3-Hook Starter Pack',
        shortLabel: '3-Hook Starter Pack',
        setupPrice: 1949,
        setupPriceFormatted: '$1,949',
        monthlyPrice: 0,
        monthlyPriceFormatted: 'One-Time Build',
        billingType: 'one-time',
        summary: '1 core angle with 3 distinct hook variations for initial ad testing. High-converting short-form video ads optimized for Meta, TikTok, and YouTube Shorts to maximize engagement and click-through rates.',
        deliverables: [
          '1 core direct-response script angle engineered around customer pain points and proof',
          '3 distinct visual and verbal hook variations (first 3 seconds) for split-testing initial watch time',
          'Fast-cut mobile edits with dynamic captions, professional sound design, and visual overlays',
          'Formatted for Meta, TikTok, and YouTube Shorts with full commercial usage rights'
        ]
      },
      {
        id: 'video-9-hook-scaled',
        title: '9-Hook Scaled Pack',
        shortLabel: '9-Hook Scaled Pack',
        setupPrice: 4499,
        setupPriceFormatted: '$4,499',
        monthlyPrice: 0,
        monthlyPriceFormatted: 'One-Time Build',
        billingType: 'one-time',
        summary: '3 core angles with 9 creative hook variations and fast-cut mobile edits. Complete ad creative suite with multiple hooks, angles, and variations for scaling paid campaigns.',
        deliverables: [
          '3 distinct core direct-response angles targeting different customer segments and objections',
          '9 performance hook variations (3 hooks per core angle) for comprehensive split testing',
          'Fast-cut mobile edits with motion graphics, dynamic captions, and sound design across all 9 variations',
          'Multi-ratio exports (9:16 vertical, 1:1 square, 16:9 widescreen) with full commercial rights'
        ]
      },
      {
        id: 'video-cinema-commercial',
        title: 'Cinema Commercial',
        shortLabel: 'Cinema Commercial Pack',
        setupPrice: 12499,
        setupPriceFormatted: '$12,499',
        monthlyPrice: 0,
        monthlyPriceFormatted: 'One-Time Build',
        billingType: 'one-time',
        summary: 'High-production flagship brand commercial. Cinema-grade commercial production engineered for hero brand storytelling, website headers, and high-authority paid campaigns.',
        deliverables: [
          'Flagship cinema-grade brand commercial with end-to-end creative direction and storyboarding',
          'High-production visual mastering, color grading, custom sound design, and licensed audio score',
          'Additional cutdowns formatted for social feeds, paid ad placements, and website hero displays',
          'Complete master files and perpetual commercial usage rights across all media channels'
        ]
      },
      {
        id: 'video-monthly-refresh',
        title: 'Monthly Creative Refresh',
        shortLabel: 'Monthly Creative Refresh',
        setupPrice: 0,
        setupPriceFormatted: 'Zero Setup Fee',
        monthlyPrice: 1449,
        monthlyPriceFormatted: '$1,449/mo',
        billingType: 'monthly',
        summary: '4 fresh high-converting video variations produced and delivered every 30 days to defeat ad fatigue and keep customer acquisition costs consistently low.',
        deliverables: [
          '4 fresh high-converting direct-response video ad variations delivered every 30 days',
          'Continuous hook and angle rotation informed by your live campaign performance data',
          'Full editing, captions, motion graphics, and sound design included every month',
          'Eliminates creative fatigue on Meta, TikTok, and YouTube ad campaigns'
        ]
      },
      {
        id: 'video-scale-engine',
        title: 'Scale Video Engine',
        shortLabel: 'Scale Video Engine',
        setupPrice: 0,
        setupPriceFormatted: 'Zero Setup Fee',
        monthlyPrice: 2749,
        monthlyPriceFormatted: '$2,749/mo',
        billingType: 'monthly',
        summary: '8 fresh video variations every month, weekly hook performance reviews, and rapid creative iteration for aggressive paid media scaling.',
        deliverables: [
          '8 fresh high-converting video ad variations produced and delivered every month',
          'Weekly hook performance reviews analyzing thumb-stop ratios, hold rates, and cost per lead',
          'Rapid creative iteration doubling down on winning ad angles in real time',
          'Priority production queue for seasonal promotions and new offer launches'
        ]
      }
    ],
    basePackage: {
      id: 'video-3-hook-starter',
      title: '3-Hook Starter Pack',
      shortLabel: '3-Hook Starter Pack',
      badge: 'Direct Response',
      setupPrice: 1949,
      setupPriceFormatted: '$1,949',
      monthlyPrice: 0,
      monthlyPriceFormatted: 'One-Time Build',
      billingType: 'one-time',
      summary: '1 core angle with 3 distinct hook variations for initial ad testing. High-converting short-form video ads optimized for Meta, TikTok, and YouTube Shorts to maximize engagement and click-through rates.',
      deliverables: [
        '1 core direct-response script angle engineered around customer pain points and proof',
        '3 distinct visual and verbal hook variations (first 3 seconds) for split-testing initial watch time',
        'Fast-cut mobile edits with dynamic captions, professional sound design, and visual overlays',
        'Formatted for Meta, TikTok, and YouTube Shorts with full commercial usage rights'
      ]
    },
    recommendedAddons: [
      {
        id: 'addon-ad-mgmt',
        title: 'Paid Ad Management',
        badge: 'Scale Traffic',
        setupPrice: 0,
        monthlyPrice: 499,
        priceDisplay: '+$499/mo (+12% ad spend)',
        description: 'Full ad campaign build, conversion tracking verification, audience targeting, and weekly performance optimization.',
        defaultSelected: false,
        synergyReason: 'Deploys your new video ads into active paid campaigns with weekly optimization.'
      },
      {
        id: 'addon-social-growth',
        title: 'Social Media Content Engine (Growth Omnipresence)',
        badge: 'Organic Presence',
        setupPrice: 0,
        monthlyPrice: 999,
        priceDisplay: '+$999/mo (3 Mos Free on 1-Yr)',
        description: '30 monthly short-form videos and graphics with daily syndication across 5 social networks.',
        defaultSelected: false,
        synergyReason: 'Surrounds prospects with daily organic authority alongside your paid video ads.'
      },
      {
        id: 'addon-custom-web-landing',
        title: 'Custom Website',
        badge: 'Lead Capture',
        setupPrice: 3499,
        monthlyPrice: 0,
        priceDisplay: '+$3,499 One-Time',
        description: 'High-speed conversion website and built-in autonomous AI CRM backend to convert ad clicks into booked leads.',
        defaultSelected: false,
        synergyReason: 'Ensures paid video ad traffic lands on a fast-loading page engineered to convert.'
      }
    ]
  },

  'ad-management': {
    serviceId: 'ad-management',
    orderNumber: '05',
    name: 'Paid Ad Setup & Campaign Management',
    shortName: 'Paid Ad Management',
    headline: 'Paid Ad Management',
    subtitle: 'Full ad campaign build, conversion tracking verification, audience targeting, and weekly performance optimization.',
    packages: [
      {
        id: 'paid-ad-management-core',
        title: 'Paid Ad Management',
        shortLabel: 'Paid Ad Management',
        setupPrice: 0,
        setupPriceFormatted: '+ 12% of Ad Spend',
        monthlyPrice: 499,
        monthlyPriceFormatted: '$499/mo',
        billingType: 'monthly',
        salesHook: 'Transparent performance structure: $499/mo base management fee + 12% of managed ad spend with zero one-time setup fee.',
        summary: 'Full ad campaign build, conversion tracking verification, audience targeting, and weekly performance optimization across Meta, Google, and YouTube to turn ad spend into predictable customer acquisition.',
        deliverables: [
          'Full ad campaign architecture and setup across Meta, Google, and YouTube ($0 one-time setup fee)',
          'Complete conversion tracking verification and attribution setup across your website and CRM',
          'Precision audience targeting, search intent keyword structuring, and retargeting funnel builds',
          'Weekly performance optimization, creative split-testing, bid adjustments, and ROI tracking ($499/mo + 12% of managed ad spend)'
        ]
      }
    ],
    basePackage: {
      id: 'paid-ad-management-core',
      title: 'Paid Ad Management',
      shortLabel: 'Paid Ad Management',
      badge: 'Targeted Traffic',
      setupPrice: 0,
      setupPriceFormatted: '+ 12% of Ad Spend',
      monthlyPrice: 499,
      monthlyPriceFormatted: '$499/mo',
      billingType: 'monthly',
      salesHook: 'Transparent performance structure: $499/mo base management fee + 12% of managed ad spend with zero one-time setup fee.',
      summary: 'Full ad campaign build, conversion tracking verification, audience targeting, and weekly performance optimization across Meta, Google, and YouTube to turn ad spend into predictable customer acquisition.',
      deliverables: [
        'Full ad campaign architecture and setup across Meta, Google, and YouTube ($0 one-time setup fee)',
        'Complete conversion tracking verification and attribution setup across your website and CRM',
        'Precision audience targeting, search intent keyword structuring, and retargeting funnel builds',
        'Weekly performance optimization, creative split-testing, bid adjustments, and ROI tracking ($499/mo + 12% of managed ad spend)'
      ]
    },
    recommendedAddons: [
      {
        id: 'addon-video-3-hook',
        title: '3-Hook Starter Video Ad Pack',
        badge: 'Ad Fuel',
        setupPrice: 1949,
        monthlyPrice: 0,
        priceDisplay: '+$1,949 One-Time',
        description: '1 core angle with 3 distinct hook variations engineered specifically for initial paid ad testing.',
        defaultSelected: false,
        synergyReason: 'Supplies the high-converting video creative needed to lower your cost per lead.'
      },
      {
        id: 'addon-video-9-hook',
        title: '9-Hook Scaled Video Ad Pack',
        badge: 'Scale Creative',
        setupPrice: 4499,
        monthlyPrice: 0,
        priceDisplay: '+$4,499 One-Time',
        description: '3 core angles with 9 creative hook variations and fast-cut mobile edits for scaling winning campaigns.',
        defaultSelected: false,
        synergyReason: 'Provides a full matrix of tested video hooks to scale ad spend without creative fatigue.'
      },
      {
        id: 'addon-inbound-voice-ads',
        title: 'Inbound AI Voice Agent',
        badge: 'Speed to Lead',
        setupPrice: 1999,
        monthlyPrice: 349,
        priceDisplay: '+$1,999 Setup + $349/mo',
        description: '24/7 phone intake, live lead qualification, 600 pooled minutes, and real-time calendar booking for incoming ad calls.',
        defaultSelected: false,
        synergyReason: 'Ensures every phone call generated by your paid ads is answered and booked on the first ring.'
      }
    ]
  },

  'enterprise-strategy': {
    serviceId: 'enterprise-strategy',
    orderNumber: '06',
    name: 'Executive Marketing Strategy & Fractional CMO',
    shortName: 'Fractional CMO',
    headline: 'Executive Marketing Strategy & Fractional CMO',
    subtitle: 'Work directly with an experienced marketing executive to refine your core offers, customer pricing, and marketing execution.',
    packages: [
      {
        id: 'strategic-growth-blueprint',
        title: 'Strategic Blueprint',
        shortLabel: 'Strategic Blueprint',
        setupPrice: 7499,
        setupPriceFormatted: '$7,499',
        monthlyPrice: 0,
        monthlyPriceFormatted: 'One-Time Build',
        billingType: 'one-time',
        summary: 'Full business audit, offer restructuring, deep-dive brand positioning, competitive research, and a step-by-step go-to-market growth roadmap.',
        deliverables: [
          'Full business audit and complete customer journey and sales funnel bottleneck analysis',
          'Offer restructuring, pricing architecture refinement, and high-margin value positioning',
          'Deep-dive competitive research and channel opportunity mapping',
          'Step-by-step go-to-market growth roadmap and funnel architecture blueprint'
        ]
      },
      {
        id: 'fractional-cmo-leadership',
        title: 'Fractional CMO',
        shortLabel: 'Fractional CMO',
        setupPrice: 0,
        setupPriceFormatted: 'Zero Setup Fee',
        monthlyPrice: 4499,
        monthlyPriceFormatted: '$4,499/mo',
        billingType: 'monthly',
        summary: 'Ongoing monthly strategic direction, weekly executive reviews, performance steering, and hands-on team guidance to scale revenue predictably.',
        deliverables: [
          'Ongoing monthly executive strategic direction and growth roadmap leadership',
          'Weekly executive strategy sessions, KPI reviews, and sprint milestone tracking',
          'Continuous offer refinement, customer acquisition cost analysis, and budget allocation',
          'Direct alignment, oversight, and guidance for your internal team and marketing execution'
        ]
      }
    ],
    basePackage: {
      id: 'strategic-growth-blueprint',
      title: 'Strategic Blueprint',
      shortLabel: 'Strategic Blueprint',
      badge: 'Executive Strategy',
      setupPrice: 7499,
      setupPriceFormatted: '$7,499',
      monthlyPrice: 0,
      monthlyPriceFormatted: 'One-Time Build',
      billingType: 'one-time',
      summary: 'Full business audit, offer restructuring, deep-dive brand positioning, competitive research, and a step-by-step go-to-market growth roadmap.',
      deliverables: [
        'Full business audit and complete customer journey and sales funnel bottleneck analysis',
        'Offer restructuring, pricing architecture refinement, and high-margin value positioning',
        'Deep-dive competitive research and channel opportunity mapping',
        'Step-by-step go-to-market growth roadmap and funnel architecture blueprint'
      ]
    },
    recommendedAddons: [
      {
        id: 'addon-bi-growth',
        title: 'Growth BI & Competitor Tracking',
        badge: 'Data Clarity',
        setupPrice: 999,
        monthlyPrice: 749,
        priceDisplay: '+$999 Setup + $749/mo',
        description: 'Comprehensive tracking across active paid and organic channels, competitor monitoring, and automated weekly reporting.',
        defaultSelected: false,
        synergyReason: 'Gives your executive strategy real-time visibility into every channel and competitor metric.'
      },
      {
        id: 'addon-bi-executive',
        title: 'Full-Stack Executive BI Services',
        badge: 'Enterprise BI',
        setupPrice: 999,
        monthlyPrice: 1499,
        priceDisplay: '+$999 Setup + $1,499/mo',
        description: 'Complete enterprise data centralization integrating every ad account, CRM pipeline, and email engine into an executive dashboard.',
        defaultSelected: false,
        synergyReason: 'Unifies all company data to identify bottlenecks and direct quarterly growth targets.'
      },
      {
        id: 'addon-enterprise-web',
        title: 'Enterprise Website',
        badge: 'Core Platform',
        setupPrice: 6499,
        monthlyPrice: 0,
        priceDisplay: '+$6,499 One-Time',
        description: 'Scalable multi-page sales funnel with easy content management and built-in autonomous AI CRM backend.',
        defaultSelected: false,
        synergyReason: 'Implements your new offer strategy across an enterprise-grade conversion platform.'
      }
    ]
  },

  'automations-workflows': {
    serviceId: 'automations-workflows',
    orderNumber: '07',
    name: 'Automations & Workflows',
    shortName: 'Automations',
    headline: 'Custom Software Automations & Operational Workflows',
    subtitle: 'Dedicated automation engineering for your business. We connect, build, monitor, and adapt your custom software pipelines while your business retains 100% direct tool ownership.',
    packages: [
      {
        id: 'automations-single-stream',
        title: 'Single-Stream Queue',
        shortLabel: 'Single-Stream Queue',
        setupPrice: 0,
        setupPriceFormatted: 'Zero Setup Fee',
        monthlyPrice: 499,
        monthlyPriceFormatted: '$499/mo',
        billingType: 'monthly',
        summary: 'Unlimited backlog, actively built, tested, and deployed one automation at a time. Billed monthly with a standard 30-day cancellation notice. Your business retains 100% direct tool ownership and billing of your underlying software accounts.',
        deliverables: [
          'Unlimited automation backlog, actively built, tested, and deployed one automation at a time',
          'Continuous backend software integrations, lead pipelines, CRM synchronizations, and internal task automations',
          'We engineer and maintain the workflows while your business retains 100% direct ownership of your software accounts',
          'Flexible Month-to-Month retainer at $499/mo with a standard 30-day cancellation notice'
        ]
      },
      {
        id: 'automations-flexible-yearly',
        title: 'Annual Queue Retainer',
        shortLabel: 'Flexible Retainer (Yearly)',
        setupPrice: 4999,
        setupPriceFormatted: '$4,999 / yr',
        monthlyPrice: 0,
        monthlyPriceFormatted: 'Year Upfront (Save $989)',
        billingType: 'one-time',
        salesHook: 'Save $989/year with the annual commitment: $4,999/year upfront with prioritized engineering queue and 12 months of continuous pipeline maintenance.',
        summary: 'Unlimited backlog, prioritized engineering queue, and 12 continuous months of pipeline maintenance. Built for growing teams that want continuous year-round automation engineering at a discounted annual rate.',
        deliverables: [
          'Unlimited automation backlog with prioritized engineering queue and rapid turnaround',
          '12 continuous months of custom software pipeline builds, health monitoring, and maintenance',
          'Automatic data synchronization between web forms, CRMs, accounting platforms, and team notifications',
          'Annual discount included ($4,999 billed upfront for the year - saves $989 compared to monthly billing)'
        ]
      }
    ],
    basePackage: {
      id: 'automations-single-stream',
      title: 'Single-Stream Queue',
      shortLabel: 'Single-Stream Queue',
      badge: 'Efficiency Engine',
      setupPrice: 0,
      setupPriceFormatted: 'Zero Setup Fee',
      monthlyPrice: 499,
      monthlyPriceFormatted: '$499/mo',
      billingType: 'monthly',
      summary: 'Unlimited backlog, actively built, tested, and deployed one automation at a time. Billed monthly with a standard 30-day cancellation notice. Your business retains 100% direct tool ownership and billing of your underlying software accounts.',
      deliverables: [
        'Unlimited automation backlog, actively built, tested, and deployed one automation at a time',
        'Continuous backend software integrations, lead pipelines, CRM synchronizations, and internal task automations',
        'We engineer and maintain the workflows while your business retains 100% direct ownership of your software accounts',
        'Flexible Month-to-Month retainer at $499/mo with a standard 30-day cancellation notice'
      ]
    },
    recommendedAddons: [
      {
        id: 'addon-web-crm-base',
        title: 'Custom Website',
        badge: 'Core Foundation',
        setupPrice: 3499,
        monthlyPrice: 0,
        priceDisplay: '+$3,499 One-Time',
        description: 'High-speed custom website with built-in autonomous AI CRM backend ($0 recurring software fees) to serve as the master hub for your workflows.',
        defaultSelected: false,
        synergyReason: 'Provides the centralized customer database that triggers and logs all your automations.'
      },
      {
        id: 'addon-inbound-voice-auto',
        title: 'Inbound AI Voice Agent',
        badge: 'Call Intake Sync',
        setupPrice: 1999,
        monthlyPrice: 349,
        priceDisplay: '+$1,999 Setup + $349/mo',
        description: '24/7 phone intake, live lead qualification, 600 pooled minutes, real-time calendar booking, and instant post-call SMS routing.',
        defaultSelected: false,
        synergyReason: 'Feeds live phone call transcripts and booked appointments directly into your automated workflows.'
      },
      {
        id: 'addon-bi-core-auto',
        title: 'Core Intelligence Portal',
        badge: 'Live Metrics',
        setupPrice: 999,
        monthlyPrice: 349,
        priceDisplay: '+$999 Setup + $349/mo',
        description: 'Dedicated branded client portal providing 24/7 access to baseline marketing metrics and daily lead sources.',
        defaultSelected: false,
        synergyReason: 'Visualizes the output of your automated pipelines in one real-time dashboard.'
      }
    ]
  },

  'business-intelligence': {
    serviceId: 'business-intelligence',
    orderNumber: '08',
    name: 'Business Intelligence',
    shortName: 'BI & Analytics',
    headline: 'Executive Business Intelligence & Competitor Tracking',
    subtitle: 'Replace manual spreadsheets and disconnected dashboard tabs with a dedicated command portal under your domain that proves your true marketing return on investment.',
    packages: [
      {
        id: 'bi-core-portal',
        title: 'Core Intelligence Portal',
        shortLabel: 'Core Intelligence Portal',
        setupPrice: 999,
        setupPriceFormatted: '$999 Setup',
        monthlyPrice: 349,
        monthlyPriceFormatted: '$349/mo',
        billingType: 'hybrid',
        summary: 'Dedicated and branded client portal providing 24/7 access to baseline marketing metrics, website traffic connection, search engine rankings integration, and primary lead sources compiled into a single daily dashboard.',
        deliverables: [
          'Dedicated and branded client portal providing 24/7 access to baseline marketing metrics',
          'Website traffic data connection and live analytics integration',
          'Search engine rankings integration',
          'Primary lead sources compiled into a single daily dashboard',
          'Unified Marketing Analytics & Automated Executive PDF Reporting Workflows'
        ]
      },
      {
        id: 'bi-growth-competitor',
        title: 'Growth BI & Competitor Tracking',
        shortLabel: 'Growth BI & Competitor Tracking',
        setupPrice: 999,
        setupPriceFormatted: '$999 Setup',
        monthlyPrice: 749,
        monthlyPriceFormatted: '$749/mo',
        billingType: 'hybrid',
        summary: 'Comprehensive tracking across active paid and organic channels with competitor monitoring, aggregated social media engagement, ad spend return on investment metrics, and automated weekly reporting.',
        deliverables: [
          'Everything included in the Core Intelligence Portal',
          'Comprehensive tracking across active paid and organic channels',
          'Aggregated social media engagement and ad spend return on investment metrics',
          'Keyword movement monitoring alongside direct competitor tracking',
          'Automated weekly reporting detailing high-return budget allocation'
        ]
      },
      {
        id: 'bi-executive-fullstack',
        title: 'Full-Stack Executive BI Services',
        shortLabel: 'Full-Stack Executive BI',
        setupPrice: 999,
        setupPriceFormatted: '$999 Setup',
        monthlyPrice: 1499,
        monthlyPriceFormatted: '$1,499/mo',
        billingType: 'hybrid',
        summary: 'Complete enterprise data centralization across all operating channels and executive reporting, integrating every ad account, CRM pipeline, and email engine into an executive dashboard.',
        deliverables: [
          'Everything included in both the Core Intelligence Portal and Growth BI tiers',
          'Complete enterprise data centralization across all operating channels',
          'Integration of every ad account, CRM pipeline, and email engine into an executive dashboard',
          'Live data access paired with custom strategic reporting',
          'Bottleneck identification to direct quarterly growth targets'
        ]
      }
    ],
    basePackage: {
      id: 'bi-core-portal',
      title: 'Core Intelligence Portal',
      shortLabel: 'Core Intelligence Portal',
      badge: 'Executive Clarity',
      setupPrice: 999,
      setupPriceFormatted: '$999 Setup',
      monthlyPrice: 349,
      monthlyPriceFormatted: '$349/mo',
      billingType: 'hybrid',
      summary: 'Dedicated and branded client portal providing 24/7 access to baseline marketing metrics, website traffic connection, search engine rankings integration, and primary lead sources compiled into a single daily dashboard.',
      deliverables: [
        'Dedicated and branded client portal providing 24/7 access to baseline marketing metrics',
        'Website traffic data connection and live analytics integration',
        'Search engine rankings integration',
        'Primary lead sources compiled into a single daily dashboard',
        'Unified Marketing Analytics & Automated Executive PDF Reporting Workflows'
      ]
    },
    recommendedAddons: [
      {
        id: 'addon-cmo-guidance',
        title: 'Fractional CMO',
        badge: 'Strategic Direction',
        setupPrice: 0,
        monthlyPrice: 4499,
        priceDisplay: '+$4,499/mo',
        description: 'Ongoing monthly strategic direction, weekly executive reviews, and team guidance interpreting your analytics data.',
        defaultSelected: false,
        synergyReason: 'Turns your dashboard metrics into clear executive growth decisions.'
      },
      {
        id: 'addon-paid-ads-bi',
        title: 'Paid Ad Setup & Campaign Management',
        badge: 'Traffic Scale',
        setupPrice: 0,
        monthlyPrice: 499,
        priceDisplay: '+$499/mo (+12% ad spend)',
        description: 'Full ad campaign build, conversion tracking verification, audience targeting, and weekly performance optimization.',
        defaultSelected: false,
        synergyReason: 'Feeds live Meta, Google, and YouTube ad performance directly into your BI portal.'
      },
      {
        id: 'addon-automations-bi',
        title: 'Automations & Workflows Retainer',
        badge: 'Data Pipelines',
        setupPrice: 0,
        monthlyPrice: 499,
        priceDisplay: '+$499/mo',
        description: 'Continuous custom software integrations and CRM data pipelines built one active automation at a time.',
        defaultSelected: false,
        synergyReason: 'Automates data collection from your internal tools straight into your intelligence dashboard.'
      }
    ]
  }
};

