import { ServicePageSpec, CaseStudy, ServiceId } from '../types';

export const GLOBAL_RATE_ANCHOR = {
  rate: 180,
  formatted: '',
  label: '',
  description: ''
};

export const SERVICES_DATA: Record<string, ServicePageSpec> = {
  'custom-web': {
    id: 'custom-web',
    pageNumber: 1,
    title: 'Custom Web Design & Marketing Backend',
    shortTitle: 'Web & Marketing Backend',
    tagline: 'High-Performance Conversion Infrastructure',
    positioning: 'Custom hand-coded, high-performance web systems engineered for conversion and speed.',
    pricingBanner: {
      highlight: 'Custom Web Design & Marketing Backend',
      subtext: '+ Optional $250/mo continuous maintenance & infrastructure retainer',
      badge: 'Core Infrastructure'
    },
    heroOutcomeHeadline: 'Turn Website Visitors Into Predictable Enterprise Pipeline With Custom Digital Growth Systems',
    heroTwoSentenceValueProp: 'We start with an in-depth consultation to analyze what is currently working on your site and identify your highest-leverage growth opportunities. From there, we build a custom, high-speed web platform engineered to your exact specifications, seamlessly connecting your lead routing and turning visitors into booked calls.',
    heroCtaText: 'Initiate Custom Web Build',
    coreFeatures: [
      'Custom front-end architecture built for sub-second page loads',
      'Integrated intelligent CRM lead capture and instant notification routing',
      'Sub-second Core Web Vitals speed optimization (98+ Google Lighthouse)',
      'Custom content management dashboards tailored to your team'
    ],
    painPoints: [
      {
        painPoint: 'Sluggish Page Speed & 60%+ Bounce Rates',
        frictionDetail: 'Bloated page-builder plugins and unoptimized scripts delay first contentful paint past 3.2s, bleeding ad budget before prospects even read your offer headline.',
        solution: 'Zero-Bloat Modern Static & Dynamic Hybrid Architecture',
        benefitOutcome: 'Lightning-fast sub-600ms load times nationwide, driving immediate +38% engagement lift and reduced cost-per-acquisition across paid campaigns.'
      },
      {
        painPoint: 'Leaky Lead Capture & Disconnected Data Silos',
        frictionDetail: 'Stock form plugins fail silently, drop tracking parameters, and leave sales reps manually copying contacts across spreadsheet silos.',
        solution: 'Hardened Webhook & Automated Routing Engines',
        benefitOutcome: 'Direct-to-CRM real-time dispatch with zero latency, full UTM attribution preservation, and automated SMS/email handoffs in under 3 seconds.'
      },
      {
        painPoint: 'Cookie-Cutter Aesthetics That Demolish Trust',
        frictionDetail: 'Generic marketplace themes look indistinguishable from low-rent competitors, killing perceived authority for high-ticket clients.',
        solution: 'Bespoke Cyber-Industrial UI & Precision Typography',
        benefitOutcome: 'Command category leadership, validate premium pricing immediately, and convert high-ticket enterprise contracts with institutional credibility.'
      }
    ],
    pricingTiers: [
      {
        id: 'web-mvp',
        name: 'Custom Multi-Page Website & Built-In AI CRM',
        badge: '$3,499.00 USD One-Time',
        flatFee: 3499,
        billingFrequency: 'one-time',
        unitDescription: 'Project Breakdown: A fully custom multi-page website built for sub-second speed, local and global SEO, automated lead routing, and our built-in autonomous AI research agent and CRM backend included in the price.',
        usageThresholds: [
          'Fully custom multi-page website built for speed',
          'Built-in Autonomous AI CRM Backend & verified research ledger',
          'Direct CRM lead routing & automated email and SMS triggers',
          'Local and global SEO + LLM/agent search readiness',
          '30-day post-launch warranty'
        ],
        features: [
          'Fully custom multi-page website built for sub-second speed',
          'Built-in Autonomous AI CRM Backend included with zero platform fees',
          'Autonomous research agent that verifies company facts and logs verified notes',
          'Direct CRM lead routing & instant webhook notifications',
          'Automated email and SMS triggers',
          'Local and global SEO optimization + agent search readiness',
          '30-day post-launch warranty & performance guarantee'
        ],
        isPopular: true,
        ctaText: 'Deploy Custom Multi-Page Engine'
      },
      {
        id: 'web-full',
        name: 'Enterprise Multi-Page Website & Built-In AI CRM',
        badge: 'Most Popular',
        flatFee: 6500,
        billingFrequency: 'one-time',
        unitDescription: 'Complete multi-page conversion architecture, dynamic CMS, and built-in autonomous AI CRM backend',
        usageThresholds: [
          'Comprehensive multi-page conversion ecosystem',
          'Dynamic headless CMS for easy non-technical updates',
          'Built-in Autonomous AI CRM Backend with verified evidence ledger',
          'Multi-step qualification funnel with instant routing'
        ],
        features: [
          'Full-scale multi-route custom application architecture',
          'Custom dynamic content management architecture',
          'Built-in Autonomous AI CRM Backend included at zero extra cost',
          'Independent background research queue running 24/7 even when browser is closed',
          'Observable evidence ledger: zero guessed facts and 100% verified customer intelligence',
          'Automated lead qualification funnel with instant routing',
          'Comprehensive analytics tracking and conversion attribution',
          'Sub-800ms global CDN edge deployment'
        ],
        isPopular: true,
        ctaText: 'Deploy Enterprise Multi-Page Matrix'
      },
      {
        id: 'web-voice-bundle',
        name: 'Custom Website + Inbound AI Voice Agent & Connector Bundle',
        badge: 'Save $999 Setup - Best Inbound Value',
        setupFee: 4499,
        monthlyFee: 349,
        billingFrequency: 'hybrid',
        unitDescription: 'Complete inbound sales website with dedicated 24/7 AI voice answering and on-site interactive connector',
        usageThresholds: [
          'High-speed custom multi-page website & built-in AI CRM',
          'Dedicated 24/7 Inbound AI Voice Agent on business line',
          'On-site interactive audio/chat connector widget',
          'Includes 600 pooled telephony & web minutes / month',
          'Save $999 on setup compared to separate deployment'
        ],
        features: [
          'Fully custom multi-page website built for sub-second speed',
          'Built-in Autonomous AI CRM Backend included ($0 software fees)',
          'Dedicated 24/7 Inbound AI Voice Agent answering on first ring',
          'On-site interactive audio and chat connector widget',
          'Centralized lead dossiers: Caller intake and web chats sync to CRM',
          'Automatic calendar booking and SMS confirmation dispatch',
          'Includes $349/mo retainer covering line, widget, and prompt tuning'
        ],
        isPopular: true,
        ctaText: 'Deploy Website + Voice Bundle'
      }
    ],
    pricingNote: 'Custom complex web apps (SaaS portals, user auth, dynamic billing engines) quoted via tailored discovery sprint.',
    executionSteps: [
      {
        stepNumber: 'Discovery',
        title: 'Discovery & Conversion Blueprint',
        duration: 'Days 1 to 4',
        description: 'We audit customer acquisition metrics, dissect competitor positioning gaps, and draft wireframe wirepaths optimized for decisive action.',
        deliverables: ['Information architecture map', 'User flow wireframes', 'Copy framework documentation', 'First draft revisions']
      },
      {
        stepNumber: 'Architecture',
        title: 'Custom Visual Architecture & UI',
        duration: 'Days 5 to 12',
        description: 'We design visual layers tailored precisely to your brand guidelines, incorporating your preferred color palettes, typography, and interactive layouts.',
        deliverables: ['Full interactive UI design system', 'Conversion copy finalized', 'Asset and imagery production', 'Second Draft Revisions']
      },
      {
        stepNumber: 'Deployment',
        title: 'Bespoke Web Build & Integrated CRM Engine',
        duration: 'Days 13 to 21',
        description: 'We construct your custom web codebase with an intelligent, integrated CRM backend built directly into the platform. An autonomous research agent works behind the scenes to enrich incoming leads with verified company details and contact facts before your team even reaches out, scheduling follow-ups and routing inquiries with zero data collisions.',
        deliverables: [
          'Custom hand-coded web architecture',
          'Integrated intelligent CRM backend',
          'Autonomous lead research and fact enrichment',
          'Safe collision-free dispatch and instant team routing',
          'Secure private sandbox protecting customer communications'
        ]
      },
      {
        stepNumber: 'Optimization',
        title: 'Testing & Official Launch',
        duration: 'Days 22 to 25',
        description: 'We thoroughly test your website across all devices, set up your tracking tools to monitor visitor traffic, and officially launch your new site live.',
        deliverables: [
          'High-speed performance check',
          'Traffic and conversion tracking setup',
          'One-on-one training so you can easily manage your site',
          'Complete 30-day post-launch warranty and monitoring support'
        ]
      }
    ],
    deliverables: [
      {
        id: 'cw-1',
        title: 'Modern Front-End Codebase',
        category: 'Core Architecture',
        spec: 'Handcrafted TypeScript + Tailwind CSS framework yielding zero bloat, native responsive scalability, and lightning DOM painting.',
        accent: 'blue',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite']
      },
      {
        id: 'cw-2',
        title: 'API & Webhook Lead Engine',
        category: 'Backend Pipeline',
        spec: 'Asynchronous webhook routers that instantly push form payloads, booking confirmations, and phone leads directly into your CRM.',
        accent: 'teal',
        techStack: ['REST Endpoints', 'Secure Webhooks', 'Automated Routing']
      },
      {
        id: 'cw-3',
        title: 'Dynamic Headless CMS Hookup',
        category: 'Content Control',
        spec: 'Empower non-technical team members to spin up case studies, team profiles, and resource blogs without risking production layout breaks.',
        accent: 'blue',
        techStack: ['Headless Content API', 'JSON-LD Structured Data']
      },
      {
        id: 'cw-4',
        title: 'Full Telemetry & Attribution Stack',
        category: 'Analytics & CRO',
        spec: 'Server-side tracking configuration for Google Analytics 4, Meta Conversion API (CAPI), and user session heatmapping.',
        accent: 'orange',
        techStack: ['GA4', 'Meta CAPI', 'UTM Forwarding']
      },
      {
        id: 'cw-5',
        title: 'Edge CDN Cloud Infrastructure',
        category: 'Deployment & Security',
        spec: 'Global edge caching across 280+ cities with automated SSL termination, DDoS mitigation, and instantaneous cache invalidation.',
        accent: 'blue',
        techStack: ['Cloudflare Edge', 'Custom DNS', 'HTTP/3 Protocol']
      }
    ],
    faqs: [
      {
        question: 'Why choose hand-coded custom architecture over generic website builders?',
        answer: 'Generic website builders load heavy third-party scripts and bloated layout engines that slow down mobile page speeds and increase cost per lead. Hand-coded custom architecture achieves near-perfect performance scores, ensuring near-zero visitor drop-off and full flexibility for custom CRM and sales integrations.'
      },
      {
        question: 'What does the $250/month maintenance retainer cover?',
        answer: 'The retainer ensures your web system remains bulletproof 24/7. It covers routine dependency patches, uptime monitoring, monthly Lighthouse performance verification, domain/SSL management, and up to 2 hours of monthly content updates or minor feature tweaks. Any out-of-scope build sprints are discounted to our global $180/hr anchor rate.'
      },
      {
        question: 'How long does an end-to-end custom build typically take?',
        answer: 'Our Custom Build Pipeline: Delivers your complete digital solution within 25 structured business days. Comprehensive enterprise multi-page builds with dynamic CMS integration and custom webhook routing average 3 to 4 weeks from kickoff to final production DNS switchover.'
      },
      {
        question: 'Will our internal marketing team be able to update copy and media without coding?',
        answer: 'Yes, but post-launch. Once your site is live, we integrate clean content management dashboards so your team can easily edit text, publish blogs, upload logos, and adjust pricing without touching a line of code.\n\nHowever, during the active build phase, content updates are strictly managed through our structured two-revision policy (once during initial setup and once after the first draft is complete). We do not allow marketing teams to add or modify content mid-build to prevent tracking errors, version control issues, and scope creep.'
      }
    ],
    conversionHeadline: 'Ready to Replace Your Outdated Website With a High-Performance Conversion Engine?',
    conversionSubtext: 'Stop letting an outdated website hold back your revenue growth. Partner with our engineering team to deploy a high-speed, conversion-optimized web platform tailored to your business goals.',
    fiveWs: {
      who: 'Established businesses tired of slow, cookie-cutter templates that fail to convert traffic into qualified booked appointments.',
      what: 'A custom hand-coded website and lead engine built from the ground up for maximum speed, high conversion rates, and direct CRM connection.',
      when: 'When your current website looks dated, loads sluggishly on mobile phones, or fails to turn visitors into actual phone calls and revenue.',
      where: 'Deployed on lightning-fast global cloud networks, directly connected to your primary CRM, calendar, and lead notification channels.',
      why: 'Every second of delay on mobile loses up to 20% of potential buyers. Premium custom design establishes instant market authority and protects your marketing investment.',
      how: 'We analyze your sales process, engineer a tailored high-speed site, connect instant lead routing, and launch with zero downtime.'
    },
    transformation: [
      {
        beforeStatus: 'Clunky Template Bloat',
        beforePain: 'Generic marketplace theme with 40 slow plugins, taking 4 to 6 seconds to load while mobile visitors bounce away.',
        afterStatus: 'Hand-Coded Speed',
        afterGain: 'Clean, lightning-fast pages loading in under 1 second, keeping visitors glued to your message.'
      },
      {
        beforeStatus: 'Lost & Delayed Leads',
        beforePain: 'Contact form submissions get buried in junk email folders, sitting for hours before anyone follows up.',
        afterStatus: 'Instant Lead Routing',
        afterGain: 'Submissions trigger instant text alerts and calendar bookings within seconds, locking in warm prospects.'
      },
      {
        beforeStatus: 'Amateur Brand Perception',
        beforePain: 'Bland look indistinguishable from low-budget competitors, forcing you to compete on cheap pricing.',
        afterStatus: 'Market Leader Authority',
        afterGain: 'Bespoke, high-credibility presentation that validates premium rates and wins top-tier clientele.'
      }
    ],
    playbooks: [
      {
        industry: 'High-End Home Services & Remodeling',
        scenario: 'Homeowners searching for high-end home remodels were abandoning the previous mobile site before exploring completed project galleries.',
        howItWorks: '2XceL deployed a sub-second custom mobile experience with an interactive quote estimator routing straight to the sales manager.',
        outcome: '41% increase in quote requests and 18 new booked consultations within the first 30 days of launch.'
      },
      {
        industry: 'Commercial Roofing & Building Contracting',
        scenario: 'Multi-million dollar commercial prospects were landing on an outdated site that failed to display enterprise capabilities.',
        howItWorks: 'Built a dedicated commercial project portfolio with direct bid qualification and instant scheduling.',
        outcome: 'Secured 3 commercial RFP invitations totaling $480,000 in pipeline during the first quarter.'
      },
      {
        industry: 'Specialized Medical & Aesthetic Practice',
        scenario: 'High-paying elective surgery patients were dropping off during lengthy multi-step booking forms.',
        howItWorks: 'Streamlined the patient journey into a frictionless 2-step VIP consultation request connected directly to staff calendars.',
        outcome: 'Doubled patient booking conversions and eliminated missed consultation requests completely.'
      }
    ]
  },

  'ai-agents': {
    id: 'ai-agents',
    pageNumber: 2,
    title: 'AI Voice & Chat Agents',
    shortTitle: 'Autonomous AI Agents',
    tagline: '24/7 Autonomous Inbound & Outbound Growth Agents',
    positioning: 'Autonomous multi-channel AI agents that handle inbound support, outbound prospecting, and live site lead conversion 24/7.',
    pricingBanner: {
      highlight: 'Modular from $1,249 Setup / $199/mo',
      subtext: 'Save $1,248 on Setup and $248/mo on retainers with the Full AI Suite Bundle',
      badge: 'High-Velocity Automation'
    },
    heroOutcomeHeadline: 'Scale Your Revenue 24/7 With Autonomous AI Voice Agents',
    heroTwoSentenceValueProp: 'Capture every incoming lead instantly, eliminate missed calls after hours, and automate follow-ups with enterprise-grade conversational AI built for high-growth businesses.',
    heroCtaText: 'Test Voice Agent Demo',
    coreFeatures: [
      'Inbound Voice Agent: 24/7 call answering, instant qualification & calendar booking',
      'Outbound Sales Agent: Cold outreach, lead reactivation & no-show follow-ups',
      'Website Hybrid Agent: Voice + chat live on-site lead capture engine',
      'Interactive Bundle Calculator: 25% instant discount across all setup and retainers'
    ],
    painPoints: [
      {
        painPoint: 'Missed Calls Bleeding Tens of Thousands in Lost Deals',
        frictionDetail: '62% of inbound sales calls occur after 5 PM or during peak internal meetings; every missed call is an immediate prospect calling your direct competitor.',
        solution: 'Sub-800ms Latency Conversational Inbound AI',
        benefitOutcome: '100% pickup rate within 2 rings, instant qualification against your ideal customer criteria, and direct calendar synchronization.'
      },
      {
        painPoint: 'Unanswered After-Hours Calls and Delayed Lead Follow-Up',
        frictionDetail: 'When calls arrive after business hours or during high-volume team meetings, prospects drop into voicemail and call competitors before your team can follow up.',
        solution: 'Instant 24/7 Voice Response and Live Calendar Booking',
        benefitOutcome: 'Zero missed opportunities with immediate 24/7 call pickup within two rings, accurate lead qualification, and instant calendar booking directly into your CRM.'
      },
      {
        painPoint: 'Static Chatbots Trapping High-Intent Visitors in Endless Loops',
        frictionDetail: 'Outdated rule-based chatbots frustrate buyers with dumb keyword menus, forcing valuable enterprise prospects to bounce in annoyance.',
        solution: 'Context-Aware Hybrid Voice & Chat Site Interceptors',
        benefitOutcome: 'Visitors can talk with their real voice or chat naturally, receiving instantaneous contextual answers and booking demos directly inside the widget.'
      }
    ],
    pricingTiers: [
      {
        id: 'tier-inbound',
        name: 'Inbound Voice Agent',
        badge: 'Zero-Missed-Calls',
        setupFee: 1999,
        monthlyFee: 349,
        billingFrequency: 'hybrid',
        unitDescription: '24/7 Call answering, CRM qualification, appointment booking',
        usageThresholds: ['Includes 600 call minutes / month', '$0.45/minute for overage usage', 'Dedicated local or toll-free telephone trunk'],
        features: [
          'Sub-800ms conversational response latency',
          'Custom prompt engineering & objection matrix',
          'Live Google Calendar / Calendly synchronization',
          'Immediate post-call SMS & email summary dispatch',
          'Real-time CRM recording & transcript injection'
        ],
        isPopular: false,
        ctaText: 'Deploy Inbound Agent'
      },
      {
        id: 'tier-outbound',
        name: 'Outbound Sales Agent',
        badge: 'High-Volume Pipeline',
        setupFee: 2499,
        monthlyFee: 599,
        billingFrequency: 'hybrid',
        unitDescription: 'Database reactivation, cold outreach, show-up confirmation',
        usageThresholds: ['Up to 10 concurrent calling lines capacity', 'Includes 1,200 active call minutes / month', '$0.40/minute for overage usage'],
        features: [
          'High-intent list dialing & smart timezone gating',
          'Dynamic variable personalization (name, industry, pain)',
          'No-show recovery & appointment confirmation sequences',
          'Live call transfer to human executives upon interest',
          'Spam score prevention & phone number reputation monitoring'
        ],
        isPopular: false,
        ctaText: 'Deploy Outbound Agent'
      },
      {
        id: 'tier-bundle',
        name: 'Full AI Suite Bundle',
        badge: 'Save $1,248 Setup - Best Value',
        setupFee: 4499, // Normally 1999 + 2499 + 1249 = 5747 -> Save $1,248
        monthlyFee: 899, // Normally 349 + 599 + 199 = 1147 -> Save $248/mo
        billingFrequency: 'hybrid',
        unitDescription: 'Complete tri-channel autonomous AI growth ecosystem',
        usageThresholds: ['2,500 pooled minutes / month across all channels', 'Includes full multi-channel synergy configuration', 'Priority engineering support'],
        features: [
          'ALL 3 Agents: Inbound Voice + Outbound Sales + Website Hybrid',
          'Instant $1,248 discount on Setup',
          'Instant $248/mo discount on Monthly Retainers ($2,976/yr savings)',
          'Centralized omni-channel conversation memory',
          'Unified CRM pipeline dashboard',
          'Continuous quarterly prompt and objection upgrades'
        ],
        isPopular: true,
        ctaText: 'Claim Full Bundle (Save $1,248)'
      }
    ],
    incentiveBanner: '⚡ Full AI Bundle: Deploy all 3 agents together to unlock an instant discount across BOTH setup fees and monthly retainers. Save $1,248 upfront + $2,976 every year.',
    executionSteps: [
      {
        stepNumber: 'Discovery',
        title: 'Knowledge Base & Objection Ingestion',
        duration: 'Days 1 - 3',
        description: 'We integrate your sales recordings, company literature, competitor insights, and pricing tables into a centralized knowledge vault.',
        deliverables: ['Custom system prompt architecture', 'Objection handling matrix', 'Guardrail ruleset']
      },
      {
        stepNumber: 'Architecture',
        title: 'Voice Synthesizer & Telephony Trunking',
        duration: 'Days 4 - 8',
        description: "We tailor the agent's voice to match your brand identity while establishing reliable carrier routing and sender verification.",
        deliverables: ['Configured low-latency voice model', 'DID phone provisioning', 'STIR/SHAKEN compliance']
      },
      {
        stepNumber: 'Deployment',
        title: 'CRM Integration & Scenario Simulation',
        duration: 'Days 9 - 14',
        description: 'We integrate live calendar scheduling and lead generators, run rigorous adversarial testing with over 50 simulation calls, and connect automated text dispatchers to keep your pipeline moving.',
        deliverables: ['Live bidirectional CRM sync', 'Automated calendar booking workflow', 'Test recording playback portal']
      },
      {
        stepNumber: 'Optimization',
        title: 'Live Traffic Cutover & Continuous Tuning',
        duration: 'Days 15+',
        description: 'Deploy live with human-in-the-loop monitoring for early call blocks, optimizing latency and qualification standards along the way.',
        deliverables: ['Full production cutover', 'Daily transcription dashboard', 'Weekly latency & conversion reviews']
      }
    ],
    deliverables: [],
    faqs: [
      {
        question: 'How realistic do these AI voice agents sound? Will callers immediately hang up?',
        answer: 'Our agents operate at sub-800ms latency with human-like breathing, variable pacing, vocal inflections, and the ability to handle interruptions without breaking character. In blind AB tests, over 88% of callers believe they are speaking with an attentive, highly trained onshore coordinator.'
      },
      {
        question: 'What happens if I have a complex or unscripted technical question?',
        answer: "For specialized inquiries, our senior engineering director handles those details directly. If you'd like to connect, we can grab your email for a follow-up within 15 minutes, or you can book a brief 10-minute slot for tomorrow."
      },
      {
        question: 'What happens if we exceed the bundled minutes in our monthly tier?',
        answer: 'Any minutes beyond your monthly allowance are simply billed at $0.50 per minute on your subsequent invoice. There are no surprise service cutoffs, your agents will remain online without disruption.'
      },
      {
        question: 'How does the 25% Bundle Discount work?',
        answer: 'When you select all three agents (Inbound Voice, Outbound Sales, and Website Hybrid), you receive an immediate 25% discount on the total setup fees (saving $1,500) and an ongoing 25% discount on your combined monthly retainer (saving $248 every single month). Use our interactive calculator above to see exact figures.'
      }
    ],
    conversionHeadline: 'Capture Every Lead the Instant It Arrives',
    conversionSubtext: 'Automate your customer intake and appointment booking around the clock. Eliminate response delays and keep your sales calendar full.',
    fiveWs: {
      who: 'Service businesses, clinics, and professional firms losing high-value revenue to missed calls, after-hours voicemails, and slow lead responses.',
      what: 'Intelligent conversational phone and chat agents that answer every call 24/7, qualify prospect needs, and book appointments directly on your team calendar.',
      when: 'Whenever your phone lines are busy during peak hours, when your team is in the field, or during evenings and weekends when competitors are closed.',
      where: 'Lives directly on your business phone line and website, seamlessly passing scheduled appointments and caller notes into your CRM.',
      why: 'Over 67% of customers hang up on voicemail and call the next competitor. Answering instantly wins the customer before they ever leave.',
      how: 'We script your custom business logic, train the voice agent on your exact pricing and FAQs, test live calls, and go live with simple call forwarding.'
    },
    transformation: [
      {
        beforeStatus: 'Voicemail Graveyard',
        beforePain: 'Over 30% of incoming customer calls hit voicemail after hours or when staff is busy, with most callers never leaving a message.',
        afterStatus: '100% Call Answer Rate',
        afterGain: 'Every incoming call is answered on the first ring, 24 hours a day, 365 days a year, with zero hold times.'
      },
      {
        beforeStatus: 'Slow Lead Follow-Up',
        beforePain: 'Web inquiries wait hours or days for a callback, by which time the prospect has already hired someone else.',
        afterStatus: '30-Second Response',
        afterGain: 'AI voice immediately calls back web leads within 30 seconds to answer questions and book the appointment on the spot.'
      },
      {
        beforeStatus: 'Overwhelmed Front Desk',
        beforePain: 'Your front desk and field team are bogged down fielding repetitive FAQs, driving up stress and distractions.',
        afterStatus: 'Empowered Front Office',
        afterGain: 'Repetitive scheduling and routine screening are handled automatically, freeing your human team to focus on serving clients.'
      }
    ],
    playbooks: [
      {
        industry: 'Emergency Plumbing & HVAC Services',
        scenario: 'Homeowners dealing with weekend water leaks and broken furnaces were hanging up on voicemail and calling rivals.',
        howItWorks: '2XceL launched a 24/7 emergency dispatch voice agent that triages caller urgency, collects address details, and alerts on-call technicians.',
        outcome: 'Captured $38,500 in after-hours emergency repair jobs in the first month alone.'
      },
      {
        industry: 'Dental & Specialty Medical Clinic',
        scenario: 'Peak midday reception rushes caused patient callers to experience long holds or roll over to an unanswered voicemail box.',
        howItWorks: 'Deployed an intelligent intake agent to answer overflow calls, verify insurance types, and schedule cleanings directly in their software.',
        outcome: '145 additional patient appointments booked per month without adding extra administrative staff.'
      },
      {
        industry: 'Personal Injury & Estate Law Practice',
        scenario: 'Potential high-value legal clients calling after 5 PM were lost because no one was available to qualify their case.',
        howItWorks: 'Built an empathetic legal intake agent that conducts initial case questionnaires and books priority consultations for attorneys.',
        outcome: 'Retained 9 additional high-value case consultations in the first 60 days that previously would have been lost.'
      }
    ]
  },

  'social-distribution': {
    id: 'social-distribution',
    pageNumber: 3,
    title: 'Social Media Content & Distribution Engine',
    shortTitle: 'Content & Distribution Engine',
    tagline: 'Multi-Platform Authority & Organic Traffic Velocity',
    positioning: 'End-to-end content creation, editing, scheduling, and multi-platform distribution engine.',
    pricingBanner: {
      highlight: 'Retainers from $499/mo to $1,999/mo',
      subtext: 'Receive 3 Months FREE equivalent on 1-year contracts or save with annual prepay',
      badge: 'Authority Engine'
    },
    heroOutcomeHeadline: 'Turn Social Feeds Into Qualified Pipeline With Turnkey Multi-Platform Distribution',
    heroTwoSentenceValueProp: 'Eliminate the friction of sporadic, manual posting. 2XceL engineers, formats, and publishes high-converting visual carousels, vertical video, and opinionated thought leadership that keeps your brand top-of-mind and converts passive scrollers into booked consultations.',
    heroCtaText: 'Explore Content Engine',
    coreFeatures: [
      'Bespoke visual graphic creation & typography carousels',
      'Short-form vertical video editing with cinematic subtitles',
      'Multi-platform automated scheduling and engagement tracking',
      'Annual billing incentive: instant 15% discount across all tiers'
    ],
    painPoints: [
      {
        painPoint: 'Founder Burnout From Chaotic, Inconsistent Posting',
        frictionDetail: 'Attempting to produce content while operating a business leads to sporadic posting, missed algorithmic momentum, and zero compounding traction.',
        solution: 'Turnkey Content Repurposing & Publishing System',
        benefitOutcome: 'Just one 45-minute monthly founder briefing fuels 30 days of daily, multi-channel omnipresence without taking time away from executive duties.'
      },
      {
        painPoint: 'Low-Effort Generic AI Content Getting Zero Engagement',
        frictionDetail: 'Flooding feeds with robotic ChatGPT text and stock image templates ruins brand reputation and produces 0 measurable inbound leads.',
        solution: 'Direct-Response Storytelling & Cyber-Industrial Visuals',
        benefitOutcome: 'High-contrast graphic design, bespoke hook copywriting, and opinionated perspectives that command industry respect and spark genuine comments.'
      },
      {
        painPoint: 'Platform Fragmentation & Wasted Distribution Leverage',
        frictionDetail: 'Posting only to one platform misses 70% of potential buyers, yet manually reformatting content for 4 platforms drains operational hours.',
        solution: 'Automated Multi-Channel Distribution Pipeline',
        benefitOutcome: 'Every single asset is dynamically reformatted for LinkedIn, X (Twitter), Instagram Reels, YouTube Shorts, and TikTok with native platform conventions.'
      }
    ],
    pricingTiers: [
      {
        id: 'content-starter',
        name: 'Starter Authority',
        badge: 'Consistent Foundation',
        monthlyFee: 499,
        billingFrequency: 'monthly',
        unitDescription: 'Core presence for founders and boutique agencies',
        usageThresholds: ['12 High-impact text & graphic posts/mo', 'Distributed to 2 primary platforms', 'Bi-weekly performance digest'],
        features: [
          'Professional copywriting & hook engineering',
          'Custom brand typography & branded carousels',
          'Automated scheduling & queue management',
          'Keyword & hashtag optimization',
          '1 Dedicated monthly strategy review call'
        ],
        isPopular: false,
        ctaText: 'Select Starter Plan'
      },
      {
        id: 'content-growth',
        name: 'Growth Omnipresence',
        badge: 'Recommended',
        monthlyFee: 999,
        billingFrequency: 'monthly',
        unitDescription: 'Comprehensive text, carousel, and short-form video distribution',
        usageThresholds: ['24 Multi-format assets/mo (Text, Carousels, Short-form)', 'Cross-posted across 4 platforms', 'Weekly analytics & optimization sprint'],
        features: [
          'Everything in Starter Tier',
          '8 High-retention short-form video edits with kinetic subtitles',
          'Custom thumbnails & high-contrast carousel designs',
          'Inbound comment monitoring alerts & response templates',
          'Lead magnet CTA integration & link tracking',
          'Direct Slack channel with your creative producer'
        ],
        isPopular: true,
        ctaText: 'Select Growth Plan'
      },
      {
        id: 'content-enterprise',
        name: 'Pro / Enterprise Engine',
        badge: 'Enterprise Omnipresence',
        monthlyFee: 1999,
        billingFrequency: 'monthly',
        unitDescription: 'Daily multi-platform publishing and executive personal branding',
        usageThresholds: ['45+ Multi-format assets/mo (Daily posting)', 'All 5 major platforms (LinkedIn, X, IG, YT, TikTok)', 'Bi-weekly executive briefing calls'],
        features: [
          'Everything in Growth Tier',
          '16 Cinematic short-form video cuts per month',
          'Full founder ghostwriting for viral LinkedIn/X longform essays',
          'Custom infographic & data visualization assets',
          'Active community engagement sprints (outbound commenting)',
          'Quarterly viral asset case-study syndication'
        ],
        isPopular: false,
        ctaText: 'Select Pro Plan'
      }
    ],
    incentiveBanner: '✨ Special Promotion: Choose 12-month billing for 25% OFF every month (equivalent to 3 months FREE - save up to $5,997/yr), or pay 10 months upfront for 12 months on annual prepay.',
    pricingNote: 'Custom on-site video shoots or live event coverage quoted separately based on travel and equipment specs.',
    executionSteps: [
      {
        stepNumber: 'Discovery',
        title: 'Phase 1: Setup & Intake',
        duration: 'Days 1 - 5',
        description: 'We establish your foundational publishing calendar, ingest your initial content assets, and map out your multi-platform distribution strategy to ensure total operational alignment.',
        deliverables: [
          'Client asset intake & onboarding workflow',
          'Custom publishing calendar setup',
          'Platform formatting and technical guidelines'
        ]
      },
      {
        stepNumber: 'Deployment',
        title: 'Queue Management & Formatting',
        duration: 'Days 6 - 12',
        description: 'Our team takes your ready-to-go content assets, formats them to the precise technical standards of your chosen platforms, and loads them into your publishing queue.',
        deliverables: [
          'Review ready staging and scheduling queue',
          'Platform specific file formatting and optimization',
          'Strategic keyword and hashtag tag application'
        ]
      },
      {
        stepNumber: 'Briefing',
        title: 'Monthly Executive Alignment',
        duration: 'Monthly',
        description: 'A focused session to review your upcoming library of client-provided assets, confirm messaging priorities, and align your publishing queue with your current business objectives.',
        deliverables: [
          'Monthly asset review checklist',
          'Priority scheduling catalog',
          'Strategic publishing timeline confirmation'
        ]
      },
      {
        stepNumber: 'Optimization',
        title: 'Continuous Distribution & Tracking',
        duration: 'Continuous',
        description: 'Content is scheduled for peak algorithmic engagement hours, performance metrics are closely monitored, and your posting queues are continuously refined for maximum traction.',
        deliverables: [
          'Monthly performance reporting digest',
          'Refined queue and scheduling playbook',
          'Ongoing link tracking and CTA management'
        ]
      }
    ],
    deliverables: [
      {
        id: 'sd-1',
        title: 'Kinetic Short-Form Video Cuts',
        category: 'Video Production',
        spec: 'Vertical format (9:16) video cuts with dynamic sound design, B-roll zooms, and crisp neon-accented subtitle styling.',
        accent: 'teal',
        techStack: ['Premiere Pro', 'After Effects', 'Descript Engine']
      },
      {
        id: 'sd-2',
        title: 'Bespoke Cyber-Glass Carousels',
        category: 'Visual Design',
        spec: 'High-contrast slide decks breaking down complex concepts, metrics, and frameworks with maximum swipe-through engagement.',
        accent: 'blue',
        techStack: ['Figma Custom Systems', 'SVG Visuals']
      },
      {
        id: 'sd-3',
        title: 'Direct-Response Copywriting',
        category: 'Copywriting',
        spec: 'Compelling hooks, curiosity gaps, and strong single-thought prose designed to drive saved bookmarks and direct message inquiries.',
        accent: 'orange',
        techStack: ['Direct Response Frameworks', 'Algorithm Hook Metrics']
      },
      {
        id: 'sd-4',
        title: 'Multi-Channel Scheduler Pipeline',
        category: 'Distribution Infrastructure',
        spec: 'Synchronized publishing across LinkedIn, X, Instagram, YouTube Shorts, and TikTok with automated link tracking.',
        accent: 'blue',
        techStack: ['Buffer / Metricool API', 'UTM Tracking']
      }
    ],
    faqs: [
      {
        question: 'How much time will this require from my team or me as the founder?',
        answer: 'Less than 60 minutes per month. We conduct one structured 45-minute recorded interview where we ask targeted questions about your recent client wins and industry trends. Our team handles 100% of the extraction, writing, editing, formatting, and scheduling.'
      },
      {
        question: 'Can we review and approve our scheduled publishing calendar before anything goes live?',
        answer: 'Yes. You maintain complete control through a dedicated staging and scheduling queue where you can review, rearrange, and sign off on all upcoming posts before they are published to your channels.'
      },
      {
        question: 'What is the contract commitment period for monthly retainers?',
        answer: 'There is zero time commitment for month-to-month retainers, allowing you the flexibility to come and go as your business needs require. Alternatively, we offer a 12-month annual commitment that includes three months free, which is specifically designed to establish a proper data set of long-term consistency and build real algorithmic momentum.'
      },
      {
        question: 'Can you post from both my personal executive profile and our company page?',
        answer: 'Yes! In our Growth Engine and Enterprise Growth tiers, we can split distribution between your founder or executive personal profile (where organic reach is highest) and your official brand page across your chosen platforms.'
      }
    ],
    conversionHeadline: 'Ready to Turn Your Industry Expertise Into an Inbound Pipeline?',
    conversionSubtext: 'Reserve your dedicated production slot to build compounding organic brand equity across major social channels.',
    fiveWs: {
      who: 'Growth-minded business owners who know they need consistent, premium social presence but lack the time and team to create and post daily.',
      what: 'A turnkey social media engine that turns your business expertise into high-performing short-form video, thought leadership posts, and daily distribution across all major networks.',
      when: 'When your social feeds are dormant, inconsistent, or producing amateur graphics that fail to generate inbound customer inquiries.',
      where: 'Distributed natively across YouTube Shorts, Instagram Reels, TikTok, Facebook, and LinkedIn.',
      why: 'Organic authority creates inbound trust. Staying top of mind daily ensures that when clients are ready to buy, your brand is the only one they think of.',
      how: 'We conduct one streamlined recording session per month, edit your footage into 30+ engaging video clips, craft compelling copy, and handle all scheduling.'
    },
    transformation: [
      {
        beforeStatus: 'Ghost Town Social Feeds',
        beforePain: 'Infrequent, sporadic posting once every few months that makes your business look outdated or inactive.',
        afterStatus: 'Daily Omnichannel Presence',
        afterGain: 'High-frequency, polished video content appearing daily across all five major social platforms automatically.'
      },
      {
        beforeStatus: 'Massive Time Drain',
        beforePain: 'Owners and busy managers spend entire weekends struggling to write captions, design graphics, and figure out video algorithms.',
        afterStatus: '60 Minutes a Month',
        afterGain: 'A single 60-minute monthly strategy call produces an entire month of ready-to-publish content with zero client stress.'
      },
      {
        beforeStatus: 'Vanity Likes Without Revenue',
        beforePain: 'Occasional posts that get generic likes from strangers but fail to generate real customer messages or inquiries.',
        afterStatus: 'Inbound Lead Generation',
        afterGain: 'Clear calls to action on every post directing engaged viewers into your booking calendar and direct message pipeline.'
      }
    ],
    playbooks: [
      {
        industry: 'Luxury Real Estate Brokerage',
        scenario: 'High-end property listings received minimal reach due to static photos and inconsistent local branding.',
        howItWorks: '2XceL turned property walkthroughs into cinematic short-form vertical reels with localized community highlights.',
        outcome: 'Generated over 240,000 qualified local views and secured 4 buyer representations in 60 days.'
      },
      {
        industry: 'B2B Financial & Wealth Advisory',
        scenario: 'Wealth managers struggled to articulate complex tax and retirement strategies in a modern format that prospects understand.',
        howItWorks: 'Packaged bite-sized educational clips and LinkedIn carousels demonstrating wealth preservation techniques.',
        outcome: 'Attracted 14 qualified high-net-worth introductory calls within 90 days.'
      },
      {
        industry: 'High-Volume Fitness & Wellness Franchise',
        scenario: 'Franchisees were posting low-quality phone clips with inconsistent branding that diluted member trust.',
        howItWorks: 'Implemented a unified content pipeline highlighting member transformations, workout tips, and community events.',
        outcome: '32% increase in new member trial signups across participating locations.'
      }
    ]
  },

  'ad-video': {
    id: 'ad-video',
    pageNumber: 4,
    title: 'Performance Video Production That Drives Revenue',
    shortTitle: 'Video & Media Management',
    tagline: 'Direct-Response Video Creatives & Algorithmic Media Management',
    positioning: 'Cinematic video systems built for high-performance impact: maximizing your ROAS on paid channels while fueling your organic feeds, backed by data-driven media buying and continuous optimization.',
    pricingBanner: {
      highlight: 'Creative Packs: $1,950+ | Media Mgmt: $500/mo + 12% Spend',
      subtext: 'Combine direct-response video production with algorithmic media buying for peak ROAS'
    },
    heroOutcomeHeadline: 'High-Impact Video Creative and Performance Media Management',
    heroTwoSentenceValueProp: 'We engineer cinematic, psychology-driven video ads tailored for Meta, TikTok, and YouTube, while actively managing and optimizing your ad spend across paid channels. Combine direct-response video systems with algorithmic media buying to maximize your ROAS and fuel your organic feeds.',
    heroCtaText: 'Explore Video & Media Engine',
    coreFeatures: [
      'Direct-Response Video Packs: Starter ($1,950), Growth ($4,500), Cinematic ($12,500)',
      'Paid Media Buying: $500/mo flat base + 12% of managed ad spend (min $2,500/mo spend)',
      'Full Multi-Format Delivery: 9:16 vertical reels, 1:1 square feeds, and 16:9 widescreen 4K formats',
      'First-Party Conversion Attribution Architecture with Direct Ad Network Synchronization'
    ],
    painPointsSectionTitle: 'High-Impact Ad Creative Built to Convert',
    painPointsSectionSubtext: 'See the psychology-driven video systems we deploy across Meta, TikTok, and YouTube to capture attention and scale ad spend profitably.',
    hideFrictionCards: true,
    painPoints: [
      {
        painPoint: 'Creative Fatigue & Bleeding Ad Budget',
        frictionDetail: 'Ad platforms burn out creative quickly while unoptimized media buying causes CPMs to spike without driving qualified pipeline.',
        solution: 'Modular Creative Hooks & Algorithmic Media Buying',
        benefitOutcome: 'Multiple 3-second hook variations paired with broad audience testing keep ad fatigue at bay and maintain stable ROAS.'
      },
      {
        painPoint: 'Pretty Videos That Fail to Sell & High Retainers',
        frictionDetail: 'Traditional video agencies charge high retainers for pretty shoots without direct-response sales strategy or skin in the game.',
        solution: 'Conversion Engineering & Aligned Performance Model',
        benefitOutcome: 'Scripts calibrated around sales psychology, with media management fees tied directly to transparent, profitable spend growth.'
      },
      {
        painPoint: 'Blind Media Buying Due to Mobile Tracking Drops',
        frictionDetail: 'Browser privacy updates cause standard tracking pixels to lose conversion signals, leading to cutting profitable campaigns and overspending on dead ends.',
        solution: 'Direct Server Tracking and First-Party Attribution',
        benefitOutcome: 'Reclaim full tracking accuracy with direct server connections, giving ad algorithms clean customer conversion data to scale profitable campaigns.'
      }
    ],
    pricingTiers: [
      {
        id: 'ad-starter',
        name: 'Starter Social Ad Pack',
        badge: 'Validation Sprint',
        flatFee: 1950,
        billingFrequency: 'one-time',
        unitDescription: 'Essential direct-response video package for paid testing',
        usageThresholds: [
          '1 Core Video Concept & Body',
          '3 Variable 3-Second Opening Hooks',
          'Delivered in 9:16 (1080x1920) & 1:1 (1080x1080)'
        ],
        features: [
          'Scriptwriting based on 3-second psychological hook testing protocol',
          'Mastered audio engineering to -14 LUFS integrated loudness with vocal isolation',
          '3 Opening hooks: Problem Agitation, Myth Buster, and Social Proof Case Study',
          'Kinetic typography, motion graphics, and licensed commercial audio stems',
          'Turnaround SLA: 10 business days for initial cuts, 48 hours for hook iterations',
          'Includes 2 rounds of creative revisions'
        ],
        isPopular: false,
        ctaText: 'Order Starter Ad Pack'
      },
      {
        id: 'ad-growth',
        name: 'Growth Campaign Pack',
        badge: 'Scaling Video Arsenal',
        flatFee: 4500,
        billingFrequency: 'one-time',
        unitDescription: 'Comprehensive video arsenal for multi-adset scaling',
        usageThresholds: [
          '3 Unique Psychological Angles & Bodies',
          '9 Total Hook Variations (3 per concept)',
          'Delivered in 9:16, 1:1, and 16:9 (3840x2160 4K ProRes)'
        ],
        features: [
          'Full competitive creative teardown and dynamic creative test matrix',
          '3 Divergent scripts: Problem/Solution, Social Proof, and Curiosity/Contrarian',
          'Full 4K ProRes master exports with platform-specific safe-zone compliance',
          'Mastered audio to -14 LUFS with licensed commercial stems and isolated voice tracks',
          'Meta and TikTok ready caption files (.SRT) and dynamic test ad set grouping',
          'Dedicated creative strategist review call and hook performance debrief'
        ],
        isPopular: true,
        ctaText: 'Order Growth Pack'
      },
      {
        id: 'ad-management-core',
        name: 'Growth Media Management',
        badge: 'Performance Media Buying',
        monthlyFee: 500,
        billingFrequency: 'monthly',
        unitDescription: 'Base retainer of $500/mo + 12% of total verified ad spend',
        usageThresholds: [
          'Minimum $2,500/mo ad spend commitment ($800/mo min total fee)',
          'Example at $5,000 spend: $500 + $600 = $1,100/mo total fee',
          'Example at $20,000 spend: $500 + $2,400 = $2,900/mo total fee'
        ],
        features: [
          'Dedicated media buying squad across Meta, Google Search/YouTube, and TikTok',
          'Server-side CAPI architecture using Cloudflare Workers or Node.js microservices',
          'Direct server-to-server dispatch with SHA-256 hashed customer parameters (email, phone, IP)',
          'Reclaims 95%+ tracking signal lost to browser ad blockers and iOS Safari ITP',
          'Bid strategy optimization: Target CPA, Cost Cap, and Maximum ROAS algorithms',
          'Weekly creative fatigue auditing and 48-hour hook rotation requests',
          'Live 24/7 Looker Studio real-time dashboard and weekly Loom strategic debriefs',
          'Flexible 30-day agreement with zero long-term contract lock-in'
        ],
        isPopular: false,
        ctaText: 'Launch Media Management'
      },
      {
        id: 'ad-full-retainer',
        name: 'Full Creative & Media Retainer',
        badge: 'Complete Scaling System',
        monthlyFee: 4500,
        billingFrequency: 'monthly',
        unitDescription: '4 fresh ad concepts + 12 hook iterations every 30 days PLUS full media management',
        usageThresholds: [
          'Continuous monthly creative pipeline: 4 ad bodies + 12 hook iterations',
          'Full Meta, Google/YouTube & TikTok media buying management',
          'Priority creative sprint queue with 48-hour iteration turnaround'
        ],
        features: [
          'Everything in Growth Campaign Pack + Growth Media Management included',
          'Continuous monthly creative refresh to eliminate ad fatigue permanently',
          'Full ad account restructuring into consolidated test and scale funnels',
          'Server-side Conversions API maintenance and telemetry signal monitoring',
          'Vetted UGC creator casting and psychology-driven script engineering',
          'Dedicated Slack channel with creative directors and senior media buyers'
        ],
        isPopular: true,
        ctaText: 'Claim Full Retainer'
      }
    ],
    addOns: [
      {
        name: 'Monthly Ad Creative Retainer',
        price: '$4,500 / month',
        description: 'Continuous monthly refresh: 4 new ad concepts + 12 fresh hook iterations every 30 days to defeat ad fatigue permanently.'
      },
      {
        name: 'UGC Creator Integration',
        price: '$500 / creator block',
        description: 'Vetted on-camera native UGC actors creating authentic testimonial, unboxing, or problem-reaction footage.'
      },
      {
        name: '48-Hour Rush Iteration Sprint',
        price: '$400 / pack',
        description: 'Priority post-production sprint pushing your final edited hook variations to delivery within 48 hours.'
      }
    ],
    pricingNote: 'Accounts spending in excess of $100,000/month qualify for tiered fee discounts. Custom location shoots, celebrity talent casting, or international logistics quoted individually.',
    executionSteps: [
      {
        stepNumber: 'Discovery',
        title: 'Creative Angle Discovery & Account Audit',
        duration: 'Days 1 - 3',
        description: 'We analyze your historical ad data, dissect competitor video winners, write high-converting scripts based on 3-second hook protocols, and audit tracking parameters.',
        deliverables: ['Creative brief & script matrix', '20-point ad account audit', 'Hook angle breakdown']
      },
      {
        stepNumber: 'Architecture',
        title: 'Talent Sourcing & First-Party Tracking Setup',
        duration: 'Days 4 - 6',
        description: 'We source on-camera talent, record high-clarity voiceovers, assemble B-roll assets, and configure direct first-party conversion tracking for accurate attribution.',
        deliverables: ['Broadcast voiceover tracks', 'First-party conversion setup', 'Live client performance dashboard']
      },
      {
        stepNumber: 'Deployment',
        title: 'Post-Production & Campaign Launch',
        duration: 'Days 7 - 10',
        description: 'Editors craft multi-aspect exports (9:16, 1:1, and 16:9 4K), while media buyers rebuild campaign structures into consolidated test and scale funnels.',
        deliverables: ['Master video drafts in Frame.io', 'Top-of-funnel testing campaigns', 'Hook alternate cuts']
      },
      {
        stepNumber: 'Optimization',
        title: 'Algorithmic Scaling & Creative Refresh',
        duration: 'Continuous Daily',
        description: 'Daily bid adjustments, budget shifting toward high-performing ad sets, 48-hour hook sprints, and scaling horizontal audiences.',
        deliverables: ['Weekly video performance debriefs', 'Creative refresh requests', 'Scale pacing logs']
      }
    ],
    deliverables: [
      {
        id: 'av-1',
        title: '3-Second Hook Testing Protocol',
        category: 'Direct Response',
        spec: '1 core video body paired with 3 distinct psychological hooks (Problem Agitation, Counter-Intuitive Myth Buster, and Direct Social Proof Case Study) deployed in dynamic creative test ad sets.',
        accent: 'orange',
        techStack: ['Dynamic Creative Testing', '3-Second Retention Triggers', 'Hook Sprints']
      },
      {
        id: 'av-2',
        title: 'First-Party Conversion Attribution Architecture',
        category: 'Media Buying & Tracking',
        spec: 'Direct server tracking connections to Meta and TikTok ad networks. Reclaims conversion signal lost to mobile browser restrictions and powers algorithmic bidding with verified purchase data.',
        accent: 'teal',
        techStack: ['First-Party Server Tracking', 'Meta Conversions API', 'TikTok Events API', 'Revenue Attribution']
      },
      {
        id: 'av-3',
        title: 'Multi-Format Delivery Specification Matrix',
        category: 'Formatting & Audio Standards',
        spec: 'Full exports in 9:16 vertical (1080x1920) for TikTok/Reels, 1:1 square (1080x1080) for feeds, and 16:9 horizontal (3840x2160 4K ProRes) for YouTube longform. Mastered audio with clean vocal isolation and commercial audio licensing.',
        accent: 'blue',
        techStack: ['ProRes 422 HQ', '1080x1920 / 3840x2160', 'Mastered Audio', 'Platform Safe-Zones']
      },
      {
        id: 'av-4',
        title: 'Real-Time Performance Intelligence Dashboard',
        category: 'Analytics & Reporting',
        spec: 'Transparent 24/7 executive reporting displaying blended ROAS, return on ad spend, cost per lead, pipeline value, and verified cash collected.',
        accent: 'blue',
        techStack: ['Looker Studio', 'Automated Data Pipeline', 'Real-Time Attribution']
      }
    ],
    faqs: [
      {
        question: 'Why combine video production and media management into one service?',
        answer: 'Video creative is the single biggest lever in paid acquisition today. By pairing direct-response video production with data-driven media buying, we eliminate the communication gap between creators and media buyers, enabling instant iteration and maximum ROAS.'
      },
      {
        question: 'What is the minimum ad spend required for media management?',
        answer: 'We require a minimum monthly ad spend commitment of $2,500. At $2,500/month spend, our total management fee is $800/month ($500 base + $300 spend fee).'
      },
      {
        question: 'Do I need to order video production if I already have video assets?',
        answer: 'No. If you already have winning video assets, you can launch directly with our Growth Media Management tier ($500/mo + 12% ad spend). However, if your creatives suffer from ad fatigue, our video packs give you fresh 3-hook test variations.'
      },
      {
        question: 'How does direct server tracking improve my return on ad spend?',
        answer: 'Standard browser tracking often misses 30% or more of customer purchases due to mobile ad blockers and browser privacy rules. Our reliable direct tracking sends verified purchase signals directly to the advertising platforms, ensuring they optimize your budget to reach real, qualified buyers.'
      },
      {
        question: 'Are there any long-term contract lock-ins?',
        answer: 'None. Media management operates on a flexible 30-day agreement so you can scale or adjust as your business needs require.'
      }
    ],
    conversionHeadline: 'Ready to Combine Direct-Response Videos With Algorithmic Media Buying?',
    conversionSubtext: 'Tell us about your target CPA and offer. We will blueprint your combined video and media management strategy immediately.',
    fiveWs: {
      who: 'Companies looking to aggressively scale customer acquisition with direct-response video creative paired with managed ad campaigns.',
      what: 'End-to-end performance video production combined with multi-channel ad management across Meta, Google, YouTube, and TikTok.',
      when: 'When your organic growth has plateaued, or when standard static ads fail to generate profitable customers and steady appointments.',
      where: 'Running targeted campaigns directly on Google Search, YouTube Ads, Facebook, Instagram, and TikTok feeds.',
      why: 'High-converting video cuts through digital noise, communicates your value proposition in seconds, and reliably drops your customer acquisition costs.',
      how: 'We script proven direct-response angles, produce high-converting video creative, build dedicated landing pages, and manage ad budgets for maximum ROI.'
    },
    transformation: [
      {
        beforeStatus: 'Boring Ad Creatives',
        beforePain: 'Running outdated static graphics and stock photos that prospects scroll right past without a second glance.',
        afterStatus: 'Scroll-Stopping Video Ads',
        afterGain: 'Dynamic, direct-response video hooks that grab customer attention in the first 3 seconds and drive clicks.'
      },
      {
        beforeStatus: 'Burning Ad Budget',
        beforePain: 'Handing ad budgets to agencies that optimize for vanity impressions rather than real booked phone calls and revenue.',
        afterStatus: 'Tracked Revenue Return',
        afterGain: 'Every advertising dollar is tied to actual closed sales and qualified appointments with clear, real-time ROI tracking.'
      },
      {
        beforeStatus: 'Creative Fatigue & Rising Costs',
        beforePain: 'Ad performance drops off after a few weeks as audience fatigue sets in and cost per lead skyrockets.',
        afterStatus: 'Fresh Monthly Creative Rotation',
        afterGain: 'Continuous testing of new video hooks, angles, and offers keeps customer acquisition costs low and scalable.'
      }
    ],
    playbooks: [
      {
        industry: 'Roofing & Solar Energy Provider',
        scenario: 'Paying $210 per lead on Google Search for generic homeowner inquiries that rarely converted to signed contracts.',
        howItWorks: '2XceL scripted and filmed customer proof video ads highlighting storm damage guarantees and local installations.',
        outcome: 'Cut cost per qualified estimate request down to $72 and booked 47 roof replacements in 90 days.'
      },
      {
        industry: 'Cosmetic Dentistry & Orthodontics',
        scenario: 'Running generic stock image ads on Facebook that generated low-intent price shoppers who never showed up.',
        howItWorks: 'Produced patient transformation video stories detailing the smile makeover experience with a direct consultation booking link.',
        outcome: 'Generated 68 booked cosmetic smile consultations with an 84% show-up rate in month one.'
      },
      {
        industry: 'Specialized B2B Equipment Rental',
        scenario: 'Outbound cold sales were slow, and regional contractors were unaware of specialized heavy equipment availability.',
        howItWorks: 'Launched targeted YouTube and Meta video campaigns demonstrating equipment on active job sites with quick-quote routing.',
        outcome: 'Achieved a 4.6x return on ad spend and secured 12 new recurring enterprise contractor accounts.'
      }
    ]
  },

  'ad-management': {
    // Alias to combined ad-video service for backwards compatibility
    get id(): ServiceId { return SERVICES_DATA['ad-video'].id; },
    get pageNumber() { return SERVICES_DATA['ad-video'].pageNumber; },
    get title() { return SERVICES_DATA['ad-video'].title; },
    get shortTitle() { return SERVICES_DATA['ad-video'].shortTitle; },
    get tagline() { return SERVICES_DATA['ad-video'].tagline; },
    get positioning() { return SERVICES_DATA['ad-video'].positioning; },
    get pricingBanner() { return SERVICES_DATA['ad-video'].pricingBanner; },
    get heroOutcomeHeadline() { return SERVICES_DATA['ad-video'].heroOutcomeHeadline; },
    get heroTwoSentenceValueProp() { return SERVICES_DATA['ad-video'].heroTwoSentenceValueProp; },
    get heroCtaText() { return SERVICES_DATA['ad-video'].heroCtaText; },
    get coreFeatures() { return SERVICES_DATA['ad-video'].coreFeatures; },
    get painPoints() { return SERVICES_DATA['ad-video'].painPoints; },
    get pricingTiers() { return SERVICES_DATA['ad-video'].pricingTiers; },
    get pricingNote() { return SERVICES_DATA['ad-video'].pricingNote; },
    get addOns() { return SERVICES_DATA['ad-video'].addOns; },
    get executionSteps() { return SERVICES_DATA['ad-video'].executionSteps; },
    get deliverables() { return SERVICES_DATA['ad-video'].deliverables; },
    get faqs() { return SERVICES_DATA['ad-video'].faqs; },
    get conversionHeadline() { return SERVICES_DATA['ad-video'].conversionHeadline; },
    get conversionSubtext() { return SERVICES_DATA['ad-video'].conversionSubtext; },
    get fiveWs() { return SERVICES_DATA['ad-video'].fiveWs; },
    get transformation() { return SERVICES_DATA['ad-video'].transformation; },
    get playbooks() { return SERVICES_DATA['ad-video'].playbooks; }
  },

  'enterprise-strategy': {
    id: 'enterprise-strategy',
    pageNumber: 6,
    title: 'Enterprise Marketing Strategy & Offer Architecture',
    shortTitle: 'Strategy & Fractional CMO',
    tagline: 'High-Level Offer Positioning & Executive Growth Leadership',
    positioning: 'High-level offer positioning, funnel engineering, and executive-level marketing leadership.',
    pricingBanner: {
      highlight: '$7,500 Blueprint / $7,500/mo Retainer',
      subtext: 'One-Time Strategic Roadmap OR Dedicated Fractional CMO Leadership',
      badge: 'Executive Advisory'
    },
    heroOutcomeHeadline: 'Transform Your Market Positioning Into a High-Converting Enterprise Offer',
    heroTwoSentenceValueProp: 'We engineer high-ticket offer mechanics, optimize unit economics, and provide dedicated fractional CMO leadership. Build a sustainable growth engine that commands premium pricing and accelerates qualified deal flow.',
    heroCtaText: 'Request Executive Consultation',
    coreFeatures: [
      'One-Time Strategic Blueprint ($7,500): Complete 6-module 90-day growth roadmap',
      'Fractional CMO Retainer ($7,500/mo): Hands-on executive marketing leadership',
      'Offer restructuring for high-ticket outcomes commanding $10k to $50k+ contract sizes',
      'End-to-end unit economics modeling, full-funnel technical specs, and team hiring scorecards'
    ],
    painPoints: [
      {
        painPoint: 'Commoditized Offers Competing on Price Wars',
        frictionDetail: 'Selling what everyone else sells forces you into discount battles, eroding profit margins and attracting difficult, low-ticket clients.',
        solution: 'Irresistible Enterprise Offer Architecture',
        benefitOutcome: 'Restructure your value proposition into a proprietary outcome-based mechanism, commanding $10k to $50k+ contract sizes with zero price resistance.'
      },
      {
        painPoint: 'Hiring a $250k+ Full-Time CMO Too Early',
        frictionDetail: 'A full-time corporate CMO demands a $250k to $350k salary plus equity and benefits, yet early/growth stage companies need hands-on execution.',
        solution: 'Agile Fractional CMO Leadership ($7,500/mo)',
        benefitOutcome: 'Access high-caliber executive strategy and cross-functional team direction at a fraction of full-time cost, with zero equity dilution.'
      },
      {
        painPoint: 'Disjointed Marketing Channels Bleeding Capital',
        frictionDetail: 'Running ads, social media, and cold outreach in separate silos with zero unified positioning leads to high CAC and miserable conversion.',
        solution: 'Unified Growth Flywheel & Attribution Blueprint',
        benefitOutcome: 'Align paid media, organic authority, outbound sales, and automated workflows into one compounding customer acquisition machine.'
      }
    ],
    pricingTiers: [
      {
        id: 'strategy-blueprint',
        name: 'Strategic Roadmap Blueprint',
        badge: 'Complete 6-Module Roadmap',
        flatFee: 7500,
        billingFrequency: 'one-time',
        unitDescription: 'Comprehensive 6-module growth roadmap & offer architecture overhaul',
        usageThresholds: [
          'Delivered across 3-week intensive sprint',
          'Complete 6-module diagnostic audit',
          'Full executive presentation & sprint backlog'
        ],
        features: [
          'Module 1: Unit Economics Diagnostic (CAC:LTV payback modeling, gross margin elasticity, churn attribution)',
          'Module 2: Competitive Positioning Audit (Direct competitor pricing extraction & whitespace identification)',
          'Module 3: Offer Restructuring Matrix (High-ticket packaging commanding $10k to $50k+ contract sizes)',
          'Module 4: Full-Funnel Technical Specification (Architecture diagram: traffic, landing pages, CRM, booking)',
          'Module 5: Team Scorecards & Vendor Vetting (Internal hiring profiles & external contractor scoring rubrics)',
          'Module 6: 90-Day Tactical Execution Backlog (Prioritized sprint tasks in Notion, ClickUp, or Jira)'
        ],
        isPopular: false,
        ctaText: 'Commission Strategic Blueprint'
      },
      {
        id: 'strategy-fractional-cmo',
        name: 'Fractional CMO Retainer',
        badge: 'Executive Growth Partner',
        monthlyFee: 7500,
        billingFrequency: 'monthly',
        unitDescription: 'Ongoing executive growth leadership & cross-channel steering',
        usageThresholds: [
          'Weekly 45-minute executive sprint alignment call',
          'Asynchronous Slack steering & leadership access',
          'Bi-weekly performance dashboard calibration',
          'Monthly board & stakeholder reporting'
        ],
        features: [
          'Complete ownership of enterprise marketing strategy and KPI delivery',
          'Weekly executive sprint alignment call (45 minutes) with sales and marketing teams',
          'Asynchronous Slack steering access for real-time strategic decisions',
          'Bi-weekly performance dashboard calibration and live conversion reviews',
          'Monthly board and stakeholder growth reporting with capital allocation guidance',
          'Direct oversight of internal staff and external contractor execution quality'
        ],
        isPopular: true,
        ctaText: 'Retain Fractional CMO'
      }
    ],
    pricingNote: 'Both options provide direct access to senior partners. In-person executive offsites or global keynote strategy sessions quoted based on travel requirements.',
    executionSteps: [
      {
        stepNumber: 'Discovery',
        title: 'Unit Economics & Forensic Audit',
        duration: 'Week 1',
        description: 'We audit your historical sales transcripts, P&L statements, CRM drop-off points, CAC:LTV payback ratios, and interview your top 5 most profitable customers.',
        deliverables: ['Module 1: Unit Economics Diagnostic', 'Module 2: Competitive Positioning Audit', 'Revenue leak map']
      },
      {
        stepNumber: 'Architecture',
        title: 'Offer Reconstruction & Value Hook',
        duration: 'Week 2',
        description: 'Rebuild your core service into an undeniable enterprise proposition with risk-reversal guarantees, high-ticket pricing elasticity, and team scorecards.',
        deliverables: ['Module 3: Offer Restructuring Matrix', 'Module 5: Team Scorecards & Vendor Rubrics', 'Contract terms framework']
      },
      {
        stepNumber: 'Deployment',
        title: 'Full-Funnel Technical Specification',
        duration: 'Week 3',
        description: 'Map out the exact technical stack, lead capture pathways, CRM automations, sales enablement materials, and the prioritized 90-day execution backlog.',
        deliverables: ['Module 4: Full-Funnel Technical Specification', 'Module 6: 90-Day Execution Backlog', 'KPI tracking matrix']
      },
      {
        stepNumber: 'Optimization',
        title: 'Executive Handoff or Ongoing Fractional Steering',
        duration: 'Week 4+',
        description: 'Deliver the full 90-day roadmap to your leadership team or transition directly into weekly 45-minute sprint leadership as Fractional CMO.',
        deliverables: ['Executive roadmap workshop', 'Weekly sprint cadence launched', 'Bi-weekly dashboard calibrations active']
      }
    ],
    deliverables: [
      {
        id: 'es-1',
        title: '6-Module Strategic Growth Blueprint',
        category: 'Offer & Strategy Architecture',
        spec: 'Unit economics diagnostic, competitive positioning audit, offer restructuring matrix, full-funnel technical specification, team scorecards, and 90-day execution backlog.',
        accent: 'orange',
        techStack: ['Offer Psychology', 'Elasticity Modeling', 'Enterprise Packaging']
      },
      {
        id: 'es-2',
        title: 'Unit Economics & Financial Payback Model',
        category: 'Financial Engineering',
        spec: 'Dynamic financial model projecting CAC:LTV payback windows, gross margin elasticity, and customer churn attribution across various growth scenarios.',
        accent: 'blue',
        techStack: ['Financial Sensitivity Models', 'Cohort LTV Analysis', 'Margin Payback Models']
      },
      {
        id: 'es-3',
        title: 'Full-Funnel Technical Architecture Specification',
        category: 'Pipeline Engineering',
        spec: 'Architecture diagrams detailing top-of-funnel traffic sources, conversion landing pages, CRM automated triggers, and sales booking pipelines.',
        accent: 'teal',
        techStack: ['System Architecture', 'Conversion Funnel Schemas', 'CRM Automation']
      },
      {
        id: 'es-4',
        title: 'Fractional CMO Operational Steering System',
        category: 'Executive Leadership',
        spec: 'Weekly 45-minute sprint alignment calls, asynchronous Slack leadership access, bi-weekly dashboard calibrations, and monthly board reporting.',
        accent: 'blue',
        techStack: ['Executive Steering', 'Agile Marketing Sprints', 'Board Reporting Frameworks']
      }
    ],
    faqs: [
      {
        question: 'What is the difference between the Blueprint and the Fractional CMO Retainer?',
        answer: 'The Strategic Blueprint ($7,500) is an intensive 3-week engagement delivering your complete 6-module growth plan, reconstructed offer, and technical funnel architecture for your internal team to execute. The Fractional CMO Retainer ($7,500/mo) provides ongoing executive leadership, running weekly 45-minute sprint ceremonies, providing asynchronous Slack steering, calibrating bi-weekly performance dashboards, and holding teams accountable to revenue goals.'
      },
      {
        question: 'What are the 6 modules included in the Strategic Blueprint?',
        answer: 'The Blueprint includes: 1) Unit Economics Diagnostic (CAC:LTV payback modeling), 2) Competitive Positioning Audit (competitor pricing extraction), 3) Offer Restructuring Matrix ($10k to $50k+ packages), 4) Full-Funnel Technical Specification (traffic, CRM, booking flows), 5) Team Scorecards & Vendor Vetting (hiring and agency rubrics), and 6) 90-Day Tactical Execution Backlog (sprint tasks in Notion, ClickUp, or Jira).'
      },
      {
        question: 'Who is this service designed for?',
        answer: 'Ideal for B2B service firms, agencies, technology consultancies, and growth-stage companies doing $500k to $10M+ in annual revenue looking to escape price commoditization, increase average deal sizes, and scale marketing leadership without hiring a full-time $300k executive.'
      },
      {
        question: 'Can the Strategic Blueprint fee be applied toward the Fractional CMO retainer?',
        answer: 'Yes! If you choose to transition into our ongoing Fractional CMO retainer within 14 days of receiving your completed Strategic Blueprint, we credit $2,500 of your Blueprint investment toward your first two months of fractional leadership.'
      },
      {
        question: 'How many clients does each 2XceL Fractional CMO manage concurrently?',
        answer: 'We strictly cap each senior partner at a maximum of three concurrent fractional CMO retainers. This ensures deep executive presence, rapid Slack responsiveness, and active strategic immersion in your business.'
      }
    ],
    conversionHeadline: 'Ready to Command Market Leadership and Elevate Your Deal Sizes?',
    conversionSubtext: 'Schedule an executive strategy consultation to audit your current offer and identify untapped pricing leverage.',
    fiveWs: {
      who: 'Established businesses generating $1M to $20M in revenue that have outgrown disjointed marketing tactics and need seasoned executive strategy to accelerate growth.',
      what: 'Fractional Chief Marketing Officer leadership and comprehensive growth architecture that aligns your offers, pricing, sales channels, and marketing team behind clear revenue targets.',
      when: 'When you have tried multiple agencies or freelancers without cohesive results, your customer acquisition cost is climbing, or you need clear strategic direction without a $300,000 full-time salary commitment.',
      where: 'Embedded directly into your executive leadership team, guiding weekly sprint meetings, vendor accountability, and marketing performance.',
      why: 'Marketing tactics fail without overarching strategy. An experienced CMO ensures every marketing dollar, campaign, and team member is working toward measurable enterprise value.',
      how: 'We conduct a comprehensive growth audit, restructure your core offer and pricing, establish clear performance benchmarks, and steer ongoing weekly execution.'
    },
    transformation: [
      {
        beforeStatus: 'Disjointed Random Tactics',
        beforePain: 'Running isolated ad campaigns, random social posts, and website tweaks without a unifying strategic plan or clear accountability.',
        afterStatus: 'Unified Revenue Strategy',
        afterGain: 'A cohesive master growth plan where brand positioning, lead acquisition, and sales operations pull in the exact same direction.'
      },
      {
        beforeStatus: 'Low-Margin Price Competition',
        beforePain: 'Offering commoditized services where prospects constantly haggle over price and compare you to bargain competitors.',
        afterStatus: 'High-Ticket Category Leadership',
        afterGain: 'Restructured high-value offers that solve complex problems, command premium margins, and repel low-budget price shoppers.'
      },
      {
        beforeStatus: 'Expensive Full-Time Overhead',
        beforePain: 'Needing top-tier strategic leadership but facing $250,000+ in annual executive salary, equity, and recruitment overhead.',
        afterStatus: 'Agile Fractional Leadership',
        afterGain: 'Direct access to veteran CMO leadership at a fraction of the cost, delivering immediate accountability and strategic clarity.'
      }
    ],
    playbooks: [
      {
        industry: 'B2B Logistics & Supply Chain Software',
        scenario: 'The company had great technology but stalled at $2.8M annual revenue due to unclear positioning and long 9-month sales cycles.',
        howItWorks: '2XceL repositioned the core platform as an enterprise risk reduction solution and introduced a fast-track pilot program.',
        outcome: 'Shortened sales cycle from 9 months to 45 days and added $1.2M in annual recurring contract revenue in 6 months.'
      },
      {
        industry: 'Multi-State Home Improvement Brand',
        scenario: 'Five regional marketing agencies were burning $80,000/mo with zero unified reporting or accountability.',
        howItWorks: 'Stepped in as Fractional CMO, consolidated vendor contracts, unified the attribution dashboard, and renegotiated ad terms.',
        outcome: 'Slashed overall blended cost per acquisition by 34% while increasing closed monthly sales volume by 22%.'
      },
      {
        industry: 'Executive Coaching & Corporate Training Firm',
        scenario: 'Founder was trapped trading hourly consulting time for revenue, unable to scale past individual capacity limits.',
        howItWorks: 'Architected a high-ticket enterprise corporate licensing model with recurring annual curriculum subscriptions.',
        outcome: 'Tripled average deal size from $15,000 to $55,000 and signed 8 Fortune 1000 corporate contracts in the first year.'
      }
    ]
  },

  'automations-workflows': {
    id: 'automations-workflows',
    pageNumber: 7,
    title: 'Automations & Workflows',
    shortTitle: 'Automations & Workflows',
    tagline: 'Custom API Integrations, CRM Syncs & Operational Pipelines',
    positioning: 'Resilient cloud middleware, cryptographic webhook routers, automated lead triage, and multi-platform business operations.',
    pricingBanner: {
      highlight: 'Dedicated Retainer: $500/mo',
      subtext: 'Save an instant 15% with annual commitments ($425/mo equivalent) | Zero setup lock-in',
      badge: 'Dedicated Automation Partner'
    },
    heroOutcomeHeadline: 'Eliminate Manual Data Entry With Resilient Cloud Automations',
    heroTwoSentenceValueProp: 'We connect your software stack into a synchronized, fail-safe automation engine. From instant lead routing to automated contract generation and financial reconciliation, we eliminate human error and streamline daily operations.',
    heroCtaText: 'Streamline Your Workflows',
    coreFeatures: [
      'Flat Retainer: $500/month with zero upfront setup lock-in',
      'Save 15% with annual commitments ($425/mo equivalent, saving $900/year)',
      'Tailored Custom Pipelines: We connect, build, and adapt workflows for your exact software stack',
      'Continuous Uptime Surveillance: Active error catching so customer data and payments never drop'
    ],
    painPoints: [
      {
        painPoint: 'Leads Sitting In Inboxes for Hours Before Response',
        frictionDetail: 'Responding to a lead after 30 minutes decreases conversion odds by 391%. Manual email checks mean lost sales opportunities every single day.',
        solution: 'Sub-3-Second Automated Intake & Routing Webhooks',
        benefitOutcome: 'Instantaneous data sanitization, credit check, CRM entry, and SMS notification to the on-duty sales rep within 3 seconds of form submit.'
      },
      {
        painPoint: 'Fragile No-Code Chains Breaking Without Notice',
        frictionDetail: 'Basic no-code chains constantly disconnect, losing client data, dropping transactions, and leaving your team scrambling to find what failed.',
        solution: 'Cryptographic Webhook Routers & Dead-Letter Queues',
        benefitOutcome: 'Engineered with HMAC verification, retry algorithms, error logging in dedicated Slack channels, and redundant failovers to guarantee zero data loss.'
      },
      {
        painPoint: 'Staff Spending Half Their Day Copy-Pasting Data',
        frictionDetail: 'High-salary employees wasting hours copying invoices into accounting software, manually creating client folders, and sending onboarding emails.',
        solution: 'Autonomous Client Onboarding & Billing Engines',
        benefitOutcome: 'Payment settlement immediately triggers contract signing, Google Drive client folder provisioning, CRM stage promotion, and Slack welcome channel.'
      }
    ],
    pricingTiers: [
      {
        id: 'automation-retainer',
        name: 'Dedicated Automation & Workflow Retainer',
        badge: 'Most Popular',
        monthlyFee: 500,
        billingFrequency: 'monthly',
        unitDescription: 'Continuous workflow engineering, proactive health monitoring, and on-demand integrations tailored to your tools',
        usageThresholds: [
          'Custom workflow builds tailored to your specific tools',
          '24/7 error detection and dead-letter monitoring',
          'Save 15% with annual billing commitments ($425/mo)',
          'Zero platform lock-in with 100% client code ownership'
        ],
        features: [
          'Custom automation engineering tailored directly to your software stack',
          'Continuous monitoring and error handling so customer data never drops silently',
          'Instant lead triage and automated sales notification alerts',
          'Automated onboarding, payment sync, and contract generation',
          'On-demand pipeline builds as your business adopts new software',
          'Annual billing discount: 15% off ($425/mo equivalent, saving $900/year)'
        ],
        isPopular: true,
        ctaText: 'Deploy Automation Retainer'
      }
    ],
    incentiveBanner: '⚡ Annual Billing Incentive: Pay annually upfront to unlock an immediate 15% discount ($425/mo equivalent). Save $900 every year and lock in dedicated automation engineering bandwidth.',
    pricingNote: 'Custom complex enterprise migrations or legacy database overhauls quoted based on project requirements.',
    executionSteps: [
      {
        stepNumber: 'Discovery',
        title: 'Stack Audit & Data-Flow Schematics',
        duration: 'Days 1 - 3',
        description: 'We map every manual touchpoint across your CRM, forms, billing systems, and communication channels into an explicit data-flow architecture diagram.',
        deliverables: ['System integration schema', 'Data field dictionary', 'API credential & webhook endpoint audit']
      },
      {
        stepNumber: 'Architecture',
        title: 'Secure Routers & Middleware Engineering',
        duration: 'Days 4 to 8',
        description: 'Build secure, low-latency API connections with automated request verification, payload sanitization, parallel dispatchers, and error-handling queues.',
        deliverables: ['Verified webhook receivers', 'Data payload parsers', 'Automated team error alert system']
      },
      {
        stepNumber: 'Deployment',
        title: 'Stress-Testing & Boundary Simulations',
        duration: 'Days 9 to 11',
        description: 'Simulate high-volume bursts, missing form parameters, and invalid data formats to verify resilient error recovery across all 5 production pipelines.',
        deliverables: ['Adversarial test report', 'Dedicated error logging channel', 'Zero-failure verification sign-off']
      },
      {
        stepNumber: 'Optimization',
        title: 'Live Cutover & Documentation Handoff',
        duration: 'Days 12 to 14',
        description: 'Switch live operational traffic, verify first 100 live payloads, and record step-by-step video training for your operations team with complete code ownership.',
        deliverables: ['Production cutover', 'Video documentation library', '30-day monitoring warranty active']
      }
    ],
    deliverables: [
      {
        id: 'aw-1',
        title: 'Sub-3-Second Lead Ingestion & Triage Pipeline',
        category: 'Lead Velocity',
        spec: 'Accepts webhooks with automated verification, enriches domains with business data, filters duplicates, provisions CRM deals, and fires instant SMS alerts.',
        accent: 'teal',
        techStack: ['Direct Webhooks', 'Data Validation', 'CRM API Rails']
      },
      {
        id: 'aw-2',
        title: 'Autonomous Closed-Won Onboarding Engine',
        category: 'Operations Engineering',
        spec: 'Payment event instantly triggers contract generation, provisions shared client folders, creates private team communication channels, and logs accounting ledger.',
        accent: 'blue',
        techStack: ['Payment Webhooks', 'Contract APIs', 'Cloud Storage APIs', 'Team Chat APIs']
      },
      {
        id: 'aw-3',
        title: 'Two-Way Financial Gateway Reconciliation',
        category: 'Financial Ops',
        spec: 'Two-way synchronization between payment gateways, merchant accounts, and your primary accounting software for automated invoice and revenue reconciliation.',
        accent: 'blue',
        techStack: ['Accounting APIs', 'Payment Gateways', 'Ledger Automation']
      },
      {
        id: 'aw-4',
        title: 'Resilient Dead-Letter Queue & Error Handling',
        category: 'Fault Tolerance',
        spec: 'Catches upstream API rate limits or payload mismatches, delivers formatted alerts with detailed diagnostics, and enables single-click manual retries with zero data loss.',
        accent: 'orange',
        techStack: ['Dead-Letter Queues', 'Team Alert Webhooks', 'Exponential Backoff', 'Payload Archival']
      },
      {
        id: 'aw-5',
        title: 'Cold Pipeline Reactivation Engine',
        category: 'Revenue Recovery',
        spec: 'Automated 60-day CRM scanner identifying dormant quotes and inactive leads, launching personalized multi-channel re-engagement workflows.',
        accent: 'teal',
        techStack: ['CRM Webhooks', 'Scheduled Cron Triggers', 'Multi-Channel SMS/Email']
      }
    ],
    faqs: [
      {
        question: 'How does the $500/month Automations & Workflows retainer work?',
        answer: 'Instead of forcing you into a massive upfront fee for rigid, pre-packaged pipelines that your business might not need, you retain our engineering team for a flat $500/month. We build, connect, and customize the exact automations your business needs, monitor them 24/7, and deploy new workflows on-demand as your operations expand.'
      },
      {
        question: 'Can we save money by paying annually?',
        answer: 'Yes. Committing to an annual retainer unlocks an immediate 15% discount, bringing your effective rate down to $425/month ($5,100/yr billed annually), saving you $900 every single year.'
      },
      {
        question: 'What platforms do you commonly integrate?',
        answer: 'We integrate with virtually every modern business platform across CRM systems, payment gateways, accounting ledgers, internal team chat, project management software, scheduling calendars, and custom databases.'
      },
      {
        question: 'What happens if one of our software tools updates its API in the future?',
        answer: 'Because you have an active retainer, our engineering team handles all endpoint migrations, webhook token rotations, and maintenance automatically with zero additional hourly charges or surprise invoices.'
      },
      {
        question: 'How do you guarantee our customer data remains secure?',
        answer: 'We adhere to enterprise security protocols: end-to-end TLS encryption, HMAC cryptographic request verification, scoped API key tokens with minimal required permissions, zero persistent storage of sensitive credentials on intermediate servers, and GDPR/CCPA data handling compliance.'
      },
      {
        question: 'How many automation requests can we submit at once?',
        answer: 'You can submit as many automation requests to your project backlog as you need. We engineer, test, and deploy them one active automation at a time. Once a workflow is deployed and verified in production, we immediately pick up the next priority item from your queue. This single-stream queue model guarantees rapid delivery, dedicated engineering attention, and zero pipeline downtime.'
      },
      {
        question: 'Who pays for third-party software subscriptions and API usage?',
        answer: '2XceL provides all system architecture, pipeline engineering, code maintenance, and failure monitoring. Your business maintains and pays for its own underlying platform subscriptions and API consumption (such as Make.com, Zapier, Twilio, or OpenAI). This ensures you retain 100% control, data privacy, and ownership of your accounts with zero vendor lock-in.'
      },
      {
        question: 'What are the subscription and cancellation terms?',
        answer: 'Monthly retainers renew automatically every 30 days via Stripe credit card or ACH, and you can cancel anytime with a standard 30-day written notice. Annual subscriptions ($5,100/yr, saving you $900/yr) are billed upfront in full and are non-refundable once engineering kickoff begins, securing 12 continuous months of development priority.'
      }
    ],
    conversionHeadline: 'Ready to Automate Your Operational Workflows?',
    conversionSubtext: 'Tell us your current software stack and manual bottlenecks. Our engineering team will design your integration architecture.',
    fiveWs: {
      who: 'Fast-growing businesses where valuable team members waste hours each day manually copying data, updating spreadsheets, and chasing status updates.',
      what: 'Custom software automations and CRM integrations that connect your sales, billing, customer service, and project delivery systems into a single hands-free workflow.',
      when: 'When leads slip through the cracks, invoices are delayed, or your operations team spends more time doing data entry than helping clients.',
      where: 'Running behind the scenes across your CRM, payment processors, calendars, email platforms, and internal team chat.',
      why: 'Manual data entry creates dropped leads, slows client onboarding, and drains dozens of valuable operational hours each week that could be spent serving high-value clients.',
      how: 'We map your current manual bottlenecks, build custom cloud integrations between your software tools, test every step, and automate your workflow with zero downtime.'
    },
    transformation: [
      {
        beforeStatus: 'Manual Data Entry Chaos',
        beforePain: 'Team members spend hours retyping customer info between lead forms, CRM systems, accounting software, and spreadsheets.',
        afterStatus: 'Zero-Touch Instant Sync',
        afterGain: 'Every new customer, payment, and contract syncs automatically across all company platforms in under 3 seconds.'
      },
      {
        beforeStatus: 'Forgotten Follow-Ups',
        beforePain: 'Sales prospects go cold because busy reps forget to send reminder emails, contracts, or appointment confirmations.',
        afterStatus: 'Automated Customer Journeys',
        afterGain: 'Intelligent automated text and email sequences nurture leads, send reminders, and collect signatures without human effort.'
      },
      {
        beforeStatus: 'Slow Client Onboarding',
        beforePain: 'New clients wait days after signing a contract before their account is created, files are shared, and work begins.',
        afterStatus: 'Instant Client Kickoff',
        afterGain: 'Contract signing immediately generates invoices, creates project folders, notifies the team, and sends client welcome materials.'
      }
    ],
    playbooks: [
      {
        industry: 'Commercial Facility Maintenance & Janitorial',
        scenario: 'Service quotes were calculated manually across paper binders, taking up to 5 days to deliver to commercial property managers.',
        howItWorks: '2XceL built an automated digital estimator that produces branded PDF proposals and contract links within 5 minutes of site inspection.',
        outcome: 'Cut sales response time by 90% and increased proposal win rate by 28%.'
      },
      {
        industry: 'Multi-Location Medical Spa',
        scenario: 'Front desk staff spent 15 hours per week manually texting appointment reminders and rescheduling cancellations.',
        howItWorks: 'Implemented an automated two-way SMS reminder and cancellation backfill workflow linked to their booking calendar.',
        outcome: 'Reduced no-shows from 19% down to 3.8% and saved over 60 hours of administrative labor per month.'
      },
      {
        industry: 'Specialized Insurance Brokerage',
        scenario: 'New policy applications required manual data entry across three separate carrier portals and local storage systems.',
        howItWorks: 'Built a unified intake automation that extracts policyholder info and routes documents directly to carrier underwriting systems.',
        outcome: 'Cut application processing time from 4 days down to 20 minutes, doubling policy capacity without hiring additional staff.'
      }
    ]
  },
  'business-intelligence': {
    id: 'business-intelligence',
    pageNumber: 8,
    title: 'Enterprise Business Intelligence & Automated Reporting Suite',
    shortTitle: 'Business Intelligence',
    tagline: 'All Your Marketing Channels, Portals & Client Reports in One Real-Time System',
    positioning: 'Enterprise marketing analytics, automated reporting workflows, and 24/7 custom-branded command portals. Connect your marketing channels into one unified dashboard with cross-channel attribution, geo-located competitor rank tracking, and scheduled PDF reporting.',
    pricingBanner: {
      highlight: 'Core Setup: $1,000 + $350/mo | Growth BI: $750/mo',
      subtext: 'Custom-branded client portal build, multi-channel data connectors, and automated executive reporting',
      badge: 'BI-as-a-Service'
    },
    heroOutcomeHeadline: 'Real-Time Growth Intelligence and Automated Performance Reporting',
    heroTwoSentenceValueProp: 'Know exactly which campaigns generate profit across search, social, and your sales pipeline. We deploy a dedicated intelligence system under your domain that tracks blended customer acquisition costs, monitors local competitor rankings daily, and dispatches automated executive reports on schedule.',
    heroCtaText: 'Deploy Intelligence Portal',
    coreFeatures: [
      'Multi-Channel Direct Marketing Integrations: Search ads, social media campaigns, web analytics, call tracking, online stores, and CRM pipelines',
      '24/7 Custom-Branded Client Portals: Custom domain login, custom branding, and granular permissions',
      'Automated Scheduled Client Reporting: Drag-and-drop report builder with automated email dispatch',
      'Cross-Channel Blended Metrics: Track unified blended ROAS, blended CPA, and pipeline attribution'
    ],
    painPoints: [
      {
        painPoint: 'Manual Spreadsheet Inefficiencies & Reporting Delays',
        frictionDetail: 'Compiling marketing metrics from ad networks, analytics engines, and sales pipelines into manual spreadsheets eats 15+ hours every month and creates stale, error-prone reports.',
        solution: 'Automated Multi-Platform Data Aggregation',
        benefitOutcome: 'Connect every marketing channel in minutes. Automated reports generate on schedule without manual data entry or formula errors.'
      },
      {
        painPoint: 'Data Fragmentation Across Siloed Dashboards',
        frictionDetail: 'Viewing paid ads in one tab, organic rankings in another, and CRM deals in a third leaves executives blind to true blended customer acquisition costs.',
        solution: 'Cross-Channel Blended Metric Dashboards',
        benefitOutcome: 'Track blended ROAS, cost per qualified lead, and true revenue attribution in one real-time operational dashboard.'
      },
      {
        painPoint: 'Blindness to Local Competitor Keyword Movements',
        frictionDetail: 'Competitors ranking above you on Google Maps or outbidding your brand keywords steal customers before your team even notices the shift.',
        solution: 'Automated Geo-Located Competitor & Rank Tracking',
        benefitOutcome: 'Daily automated tracking alerts your team immediately when competitors change rank, launch new campaigns, or outbid your primary terms.'
      }
    ],
    pricingTiers: [
      {
        id: 'bi-brief',
        name: 'Core Intelligence Portal',
        badge: 'Baseline Intelligence',
        setupFee: 1000,
        monthlyFee: 350,
        billingFrequency: 'hybrid',
        unitDescription: 'Dedicated and branded client portal providing 24/7 access to baseline marketing metrics',
        usageThresholds: [
          'Dedicated and branded client portal providing 24/7 access to baseline marketing metrics',
          'Website traffic data connection',
          'Search engine rankings integration',
          'Primary lead sources compiled into a single daily dashboard'
        ],
        features: [
          'Dedicated and branded client portal providing 24/7 access to baseline marketing metrics',
          'Website traffic data connection',
          'Search engine rankings integration',
          'Primary lead sources compiled into a single daily dashboard'
        ],
        isPopular: false,
        ctaText: 'Deploy Core Intelligence'
      },
      {
        id: 'bi-live',
        name: 'Growth BI & Competitor Tracking',
        badge: 'Full Channel Intelligence',
        setupFee: 1000,
        monthlyFee: 750,
        billingFrequency: 'hybrid',
        unitDescription: 'Comprehensive tracking across active paid and organic channels with competitor monitoring',
        usageThresholds: [
          'Everything included in the Core Intelligence Portal',
          'Comprehensive tracking across active paid and organic channels',
          'Aggregated social media engagement and ad spend return on investment metrics',
          'Keyword movement monitoring alongside direct competitor tracking',
          'Automated weekly reporting detailing high-return budget allocation'
        ],
        features: [
          'Everything included in the Core Intelligence Portal',
          'Comprehensive tracking across active paid and organic channels',
          'Aggregated social media engagement and ad spend return on investment metrics',
          'Keyword movement monitoring alongside direct competitor tracking',
          'Automated weekly reporting detailing high-return budget allocation'
        ],
        isPopular: true,
        ctaText: 'Deploy Growth BI'
      },
      {
        id: 'bi-exec',
        name: 'Full-Stack Executive BI Services',
        badge: 'Enterprise Intelligence',
        setupFee: 1000,
        monthlyFee: 1500,
        billingFrequency: 'hybrid',
        unitDescription: 'Complete enterprise data centralization across all operating channels and executive reporting',
        usageThresholds: [
          'Everything included in both the Core Intelligence Portal and Growth BI tiers',
          'Complete enterprise data centralization across all operating channels',
          'Integration of every ad account, CRM pipeline, and email marketing engine into a unified executive dashboard',
          'Live data access paired with custom strategic reporting',
          'Bottleneck identification to direct quarterly growth targets'
        ],
        features: [
          'Everything included in both the Core Intelligence Portal and Growth BI tiers',
          'Complete enterprise data centralization across all operating channels',
          'Integration of every ad account, CRM pipeline, and email marketing engine into a unified executive dashboard',
          'Live data access paired with custom strategic reporting',
          'Bottleneck identification to direct quarterly growth targets'
        ],
        isPopular: false,
        ctaText: 'Deploy Executive BI'
      }
    ],
    pricingNote: 'Setup Fee (50% upfront deposit / 50% upon portal deployment): $1,000 one-time. Covers data source authentication, tracking verification, custom dashboard template configuration, and custom subdomain SSL setup.',
    executionSteps: [
      {
        stepNumber: 'Discovery',
        title: 'Platform Discovery & Data Mapping',
        duration: 'Days 1 to 3',
        description: 'Audit existing marketing channels, verify tracking permissions, and map performance data sources into the unified portal architecture.',
        deliverables: ['Channel authentication map', 'KPI scorecard definition']
      },
      {
        stepNumber: 'Architecture',
        title: 'Custom Portal Architecture Build',
        duration: 'Days 4 to 7',
        description: 'Configure your custom subdomain (portal.yourdomain.com), upload company logos, set brand color palettes, and configure role-based user access.',
        deliverables: ['SSL custom domain deployment', 'Branded portal configuration']
      },
      {
        stepNumber: 'Deployment',
        title: 'Automated Reporting Engine Setup',
        duration: 'Days 8 to 10',
        description: 'Build out drag-and-drop dashboard templates, configure automated weekly and monthly PDF dispatches, and initialize competitor rank tracking.',
        deliverables: ['Automated email schedule', 'Competitor keyword tracking active']
      },
      {
        stepNumber: 'Optimization',
        title: 'Executive Walkthrough & Handoff',
        duration: 'Day 11',
        description: 'Executive walkthrough of live dashboard views, training on mobile access, and verification of blended attribution formulas.',
        deliverables: ['Team access credentials', 'Live portal handoff']
      }
    ],
    deliverables: [
      {
        id: 'bi-1',
        title: 'Dedicated Client Command Center',
        category: 'Core Platform',
        spec: 'Dedicated client portal deployed on your custom domain with 100% brand consistency.',
        accent: 'blue',
        techStack: ['Custom Architecture', 'Custom Subdomain', 'Role-Based Access']
      },
      {
        id: 'bi-2',
        title: '85+ Live Marketing Integrations',
        category: 'Data Plumbing',
        spec: 'Native API connections pulling real-time performance data across ad platforms, web traffic, phone calls, online sales, and CRM pipelines.',
        accent: 'teal',
        techStack: ['REST APIs', 'OAuth Connectors', 'Real-Time Sync']
      },
      {
        id: 'bi-3',
        title: 'Automated Client Reporting Engine',
        category: 'Reporting Automation',
        spec: 'Scheduled PDF and web reports automatically generated and emailed to stakeholders.',
        accent: 'orange',
        techStack: ['Automated Dispatch', 'PDF Generation', 'Executive Summaries']
      },
      {
        id: 'bi-4',
        title: 'Local Competitor & Rank Tracking',
        category: 'Competitive Intelligence',
        spec: 'Geo-targeted daily Google desktop and mobile keyword tracking against local competitors.',
        accent: 'blue',
        techStack: ['SERP Scraping', 'Map Pack Tracking', 'Competitor Monitoring']
      }
    ],
    faqs: [
      {
        question: 'What marketing platforms can be connected to the portal?',
        answer: 'Our portal supports over 85 native business and marketing integrations across search advertising, social media campaigns, website analytics, call tracking, online stores, CRM pipelines, and email marketing platforms.'
      },
      {
        question: 'Can our clients log into the dashboard under our own domain?',
        answer: 'Yes. The portal is deployed directly on your custom domain (such as portal.yourcompany.com). It displays your company logo, custom color palette, and custom email senders.'
      },
      {
        question: 'How often do the metrics update?',
        answer: 'Data connects directly via official APIs and syncs in real time or daily depending on the platform API specifications. You and your clients can log in 24/7/365 to view live metrics.'
      },
      {
        question: 'Can reports be sent automatically without manual work?',
        answer: 'Yes. You can schedule polished PDF reports to generate and email automatically on a daily, weekly, or monthly schedule. You can also enable approval workflows if you want to review insights before dispatch.'
      },
      {
        question: 'Is my data secure?',
        answer: 'Yes. We take data security seriously. Your dashboard is accessible only to you and authorized staff through encrypted sessions, ensuring your proprietary business data remains private.'
      }
    ],
    conversionHeadline: 'Ready to Take Control of Your Data?',
    conversionSubtext: 'Stop guessing where your next customer is coming from and start making data-backed decisions that grow your business.',
    fiveWs: {
      who: 'Executives, founders, and department leaders drowning in disconnected spreadsheets who need one clean, real-time command center for marketing, sales, and financial performance.',
      what: 'Custom business intelligence dashboards and executive data pipelines that aggregate your revenue, lead costs, sales conversion, and customer lifetime value in real time.',
      when: 'When you have to wait until the end of the month to know if your marketing was profitable, or when your leadership team argues over conflicting numbers from different software tools.',
      where: 'Accessible securely on desktop and mobile browsers, pulling live data from your CRM, ad platforms, payment processors, and bank feeds.',
      why: 'You cannot scale what you cannot measure accurately. Real-time clarity allows you to double down on winning channels and kill money-losing campaigns before they drain profit.',
      how: 'We audit your current data sources, clean and unify your metrics into a single secure data model, build interactive executive dashboards, and set automated alerts.'
    },
    transformation: [
      {
        beforeStatus: 'Flying Blind in Spreadsheets',
        beforePain: 'Spending hours stitching together messy spreadsheets and conflicting export files just to figure out monthly revenue.',
        afterStatus: 'Real-Time Executive Command',
        afterGain: 'A single, beautiful live dashboard updating every 15 minutes with total clarity on cash collected, pipeline, and ad return.'
      },
      {
        beforeStatus: 'Blind Ad Spend Attribution',
        beforePain: 'Disconnected platforms claiming the same sale three times, leaving you unable to know which marketing channel actually drove revenue.',
        afterStatus: 'True First-Touch to Close Attribution',
        afterGain: 'Every single dollar of revenue is tracked back to the exact initial ad, search keyword, or referral source that generated it.'
      },
      {
        beforeStatus: 'Lagging Monthly Reports',
        beforePain: 'Discovering that a campaign was losing money 30 days after the budget was spent, too late to prevent substantial losses.',
        afterStatus: 'Proactive Performance Alerts',
        afterGain: 'Automated mobile and email alerts trigger immediately if acquisition costs spike or conversion rates drop below target thresholds.'
      }
    ],
    playbooks: [
      {
        industry: 'Direct-to-Consumer Wellness Brand',
        scenario: 'Managing ad spend across Meta, Google, and TikTok with severe attribution overlap and misleading platform metrics.',
        howItWorks: '2XceL built an executive BI warehouse reconciling platform ad spend with actual bank deposits and net profit margins.',
        outcome: 'Uncovered $28,000/mo in wasteful ad spend and reallocated budget to high-performing campaigns, boosting net profit by 42%.'
      },
      {
        industry: 'Multi-Clinic Dental & Orthodontic Network',
        scenario: 'Regional managers lacked visibility into treatment acceptance rates and marketing return across 8 regional locations.',
        howItWorks: 'Deployed clinic-by-clinic performance dashboards showing patient acquisition costs, appointment shows, and lifetime value in real time.',
        outcome: 'Identified underperforming branches, improved treatment acceptance by 24%, and increased network revenue by $680,000 in 6 months.'
      },
      {
        industry: 'Commercial Equipment Financing Firm',
        scenario: 'Sales executives could not predict quarterly loan originations due to siloed CRM and credit approval databases.',
        howItWorks: 'Unified lead stage velocity, credit approval rates, and funding timelines into a predictive pipeline forecasting model.',
        outcome: 'Achieved 96% forecasting accuracy and accelerated loan origination closing speed by 18 days.'
      }
    ]
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    client: 'Vanguard Industrial Logistics',
    industry: 'B2B Enterprise Freight',
    servicesUsed: ['custom-web', 'ai-agents', 'automations-workflows'],
    metrics: [
      { label: 'Inbound Response Time', value: '1.8 sec', change: '-99.4%' },
      { label: 'Monthly Pipeline Added', value: '$840,000', change: '+184%' },
      { label: 'Weekly Ops Hours Saved', value: '42 hrs', change: 'Automated' }
    ],
    challenge: 'High-intent freight inquiries were landing in a generic email inbox, taking an average of 4.5 hours to receive a response. Over 40% of leads abandoned before an account executive reached out.',
    solution: 'Deployed a sub-second custom web frontend, hooked into an autonomous Inbound Voice & Chat Agent that qualifies shipment weight and destination in real-time, instantly syncing quotes into their CRM.',
    techDeployed: ['Custom High-Speed Web Frontend', 'Autonomous Inbound Voice AI', 'Automated CRM Lead Routing']
  },
  {
    id: 'cs-2',
    client: 'Solstice Athletic Club',
    industry: 'High-Ticket Premium Fitness',
    servicesUsed: ['ad-video', 'ad-management', 'social-distribution'],
    metrics: [
      { label: 'Blended ROAS', value: '4.82x', change: '+114%' },
      { label: 'Cost Per Acquisition', value: '$42.10', change: '-58%' },
      { label: 'Paid Monthly Members', value: '+318', change: 'Record High' }
    ],
    challenge: 'Client was burning $14k/mo on Meta ads with creative fatigue, flatlined ROAS of 1.4x, and low brand perceived value from DIY smartphone clips.',
    solution: 'Produced a 9-hook direct-response video campaign pack highlighting the luxury facility, paired with algorithmic broad audience targeting and daily performance bid caps.',
    techDeployed: ['RED Cinema Ad Video Pack', 'Meta Advantage+ CAPI Integration', 'Omnipresent Social Distribution']
  },
  {
    id: 'cs-3',
    client: 'Acuity Health Technologies',
    industry: 'B2B HealthTech SaaS',
    servicesUsed: ['enterprise-strategy', 'custom-web', 'automations-workflows'],
    metrics: [
      { label: 'Average Contract Value', value: '$38,500', change: '+220%' },
      { label: 'Demo-to-Close Rate', value: '34.2%', change: '+68%' },
      { label: 'Annual Contract ARR', value: '$2.4M', change: '12 Months' }
    ],
    challenge: 'Acuity had innovative healthcare telemetry software but struggled with commoditized positioning, selling basic $9k pilot licenses with prolonged 6-month sales cycles.',
    solution: 'Engineered an enterprise outcome offer blueprint, repositioned the web architecture around clinical efficiency ROI, and built automated hospital procurement workflows.',
    techDeployed: ['Enterprise Offer Architecture', 'Custom Headless Web Engine', 'Automated HIPAA-Compliant Lead Router']
  }
];
