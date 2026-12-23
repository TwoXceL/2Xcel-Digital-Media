export interface SpecificationSection {
  sectionTitle: string;
  wireframeLayout: string;
  conversionStrategy: string;
  copyBlocks: {
    label: string;
    content: string;
    notes?: string;
  }[];
}

export interface PageSpecification {
  pageTitle: string;
  slug: string;
  objective: string;
  targetAudience: string;
  primaryCta: string;
  secondaryCta?: string;
  rateAnchorNote: string;
  sections: SpecificationSection[];
}

export const HOMEPAGE_SPECIFICATION: PageSpecification = {
  pageTitle: '2XceL Digital Media - Main Homepage Specification',
  slug: '/',
  objective: 'Position 2XceL Digital Media as an elite, high-performance futuretech growth partner; establish institutional credibility; funnel traffic into 7 discrete service landing pages; capture strategy call bookings.',
  targetAudience: 'Growth-stage B2B founders, DTC brand operators, professional service agencies, and enterprise marketing leaders seeking quantifiable ROI over generic agency fluff.',
  primaryCta: 'Book Strategy Call (#FE5000 Laser Teal)',
  secondaryCta: 'Explore 7-Pillar Service Catalog',
  rateAnchorNote: '$180/hr Standard Global Rate Anchor prominently displayed for custom out-of-scope sprint builds.',
  sections: [
    {
      sectionTitle: '1. Above-The-Fold Hero Section',
      wireframeLayout: 'Dark Obsidian Canvas (#000000) with subtle Strategy Blue (#071D49) atmospheric glow. Left column: Status pill ("SYSTEM STATUS: OPERATIONAL // Q3-Q4 CAPACITY LIMITED"), H1 outcome headline, 2-sentence value proposition, dual CTAs ("Book Strategy Call" in #FE5000 Laser Teal, "Explore 7-Pillar Services" with subtle glass border), and $180/hr rate anchor badge. Right column: Interactive 3D Cyber-Industrial Ecosystem Matrix displaying real-time metrics ($24.8M Pipeline Generated, 99.4% Latency Reduction, 4.8x Avg ROAS).',
      conversionStrategy: 'Command category authority within 3 seconds. Pre-frame pricing transparency with zero friction. Contrast high-energy Laser Teal CTA against obsidian background.',
      copyBlocks: [
        {
          label: 'System Status Pill',
          content: 'SYSTEM STATUS: PRODUCTION-READY // ACCEPTING 3 CLIENT BUILDS THIS MONTH'
        },
        {
          label: 'H1 Primary Outcome Headline',
          content: 'We Engineer High-Converting Digital Media & Autonomous Growth Infrastructure.'
        },
        {
          label: 'Sub-Headline & Value Proposition',
          content: 'From sub-second custom web systems and 24/7 AI voice agents to cinematic direct-response video and algorithmic paid media, we replace sluggish agencies with high-velocity engineering. Transparent pricing tiers, zero bloat, and institutional execution.'
        },
        {
          label: 'Primary Action CTA',
          content: 'Book Strategy Call (Direct Calendar Access)'
        },
        {
          label: 'Secondary Action CTA',
          content: 'View Service Architecture & Catalog'
        },
        {
          label: 'Micro-Proof Baseline',
          content: '★ 98+ PageSpeed Guarantee | Proprietary Sub-800ms AI Voice Models | Over $48M Client Revenue Influenced'
        }
      ]
    },
    {
      sectionTitle: '2. Institutional Trust & Tech Matrix Ticker',
      wireframeLayout: 'Full-width low-contrast glass band (#071D49/40) with subtle borders. Monospace header "ENTERPRISE PROTOCOLS & INTEGRATION STACK". Infinite marquee of integrated enterprise systems: HubSpot, Salesforce, Next.js, Stripe, Meta CAPI, Google Ads, OpenAI, Twilio SIP, Looker Studio, Cloudflare Edge.',
      conversionStrategy: 'Subconscious technical validation. Reassures technical stakeholders and enterprise buyers that 2XceL operates on modern, robust engineering standards.',
      copyBlocks: [
        {
          label: 'Section Monospace Subtext',
          content: '// HARDENED WITH ENTERPRISE-GRADE STACKS & REAL-TIME WEBHOOK PROTOCOLS'
        },
        {
          label: 'Value Anchor',
          content: 'Direct API integrations. Zero duct-tape automations. 100% client code ownership.'
        }
      ]
    },
    {
      sectionTitle: '3. The 7-Pillar Service Ecosystem (Page-Per-Service Gateway)',
      wireframeLayout: 'Dynamic Bento Grid featuring glassmorphic cards for all 7 standalone offerings with hover states in Strategy Blue (#071D49) and Quantum Orange (#FE5000). Each card displays: Service number (01 to 07), Service Title, Positioning Statement, Transparent Pricing Tag, Core Deliverables, and a direct "Open Service Architecture →" link.',
      conversionStrategy: 'Explicit modular routing. Allows visitors with specific needs (e.g. video only, voice agents only, web only) to drill down immediately without wading through generic marketing rhetoric.',
      copyBlocks: [
        {
          label: 'Pillar 01: Custom Multi-Page Website & Built-In AI CRM',
          content: '$3,499.00 USD One-Time | Project Breakdown: A fully custom multi-page website built for speed, direct CRM lead routing, automated email and SMS triggers, local and global SEO, and our built-in autonomous AI research agent and CRM backend included in the price.'
        },
        {
          label: 'Pillar 02: AI Voice & Chat Agents',
          content: 'From $1,000 Setup / $197/mo | Autonomous 24/7 conversational voice & chat agents for inbound support, outbound prospecting, and live site lead conversion. 25% Full Bundle discount.'
        },
        {
          label: 'Pillar 03: Social Media Content & Distribution',
          content: 'From $499/mo to $1,999/mo | End-to-end video cutting, carousel design, and 5-platform publishing engine. Unlock 15% discount on annual plans.'
        },
        {
          label: 'Pillar 04: Ad Video Production',
          content: 'Packs from $1,950 to $12,500 | High-converting direct-response video ads, 3-hook variable creative packs, and cinematic brand commercials.'
        },
        {
          label: 'Pillar 05: Ad Management & Optimization',
          content: '$500/mo + 12% Ad Spend | Minimum $2,500/mo spend. Algorithmic media buying, server-side CAPI tracking, and continuous ROAS optimization.'
        },
        {
          label: 'Pillar 06: Enterprise Strategy & Offer Architecture',
          content: '$7,500 Blueprint / $7,500/mo Fractional CMO | High-ticket offer positioning, funnel engineering, and executive marketing leadership.'
        },
        {
          label: 'Pillar 07: Automations & Workflows',
          content: '$500/mo Retainer (15% Annual Discount: $425/mo) | Continuous API integrations, automated lead routing, CRM synchronizations, and dedicated automation engineering.'
        }
      ]
    },
    {
      sectionTitle: '4. The Global Rate Anchor & Custom Scope Framework',
      wireframeLayout: 'Elevated Obsidian Slate card (#071D49) with glowing Quantum Orange border (#FE5000/40). Displays large numeric badge: "$180 / Hour Standard Engineering Rate". Side-by-side comparison: Fixed-Scope Turnkey Packages vs. Custom Out-of-Scope Sprint Builds.',
      conversionStrategy: 'Removes ambiguity. Eliminates surprise billing disputes before they start and anchors the value of fixed packages as massive cost savings.',
      copyBlocks: [
        {
          label: 'Rate Anchor Header',
          content: 'Clear Engineering Rates. Zero Surprise Retainer Billing.'
        },
        {
          label: 'Rate Anchor Explanation',
          content: 'All turnkey core services feature transparent, fixed pricing with defined scopes. Any custom software engineering, legacy database migrations, or out-of-scope build sprints are strictly billed at our global standard anchor rate of $180/hr with tracked timesheets.'
        }
      ]
    },
    {
      sectionTitle: '5. Verified Case Studies & Performance Telemetry',
      wireframeLayout: '3-Column Glassmorphic Cards featuring actual client transformations (Vanguard Logistics, Solstice Athletic Club, Acuity HealthTech). Prominent metric tags (+184% Pipeline, 4.82x ROAS, +220% Deal Size), with Challenge, Deployed Tech, and Verified Outcome summaries.',
      conversionStrategy: 'Concrete empirical proof. Proves multi-channel execution across B2B, DTC, and HealthTech SaaS.',
      copyBlocks: [
        {
          label: 'Telemetry Header',
          content: 'Empirical Outcomes Over Vanity Metrics.'
        }
      ]
    },
    {
      sectionTitle: '6. High-Converting Bottom Consultation Funnel',
      wireframeLayout: 'High-contrast focal banner with dual ambient gradients (Laser Teal #FE5000 and Strategy Blue #071D49). Left: Headline, 2-point guarantee, live client capacity indicator. Right: Interactive Strategy Call Booking widget with instant date selection.',
      conversionStrategy: 'Creates scarcity and urgent conversion momentum at the natural conclusion of the page evaluation journey.',
      copyBlocks: [
        {
          label: 'Call to Action Headline',
          content: 'Engineered Growth Awaits. Claim Your Build Window.'
        },
        {
          label: 'Urgency & Scarcity Copy',
          content: 'We limit onboardings to 3 enterprise builds per calendar month to safeguard engineering rigor and partner-level strategy. Book a 30-minute diagnostic call to review your current funnel.'
        }
      ]
    }
  ]
};

export const AI_AGENTS_SPECIFICATION: PageSpecification = {
  pageTitle: 'Page 2: AI Voice & Chat Agents Specification',
  slug: '/services/ai-voice-chat-agents',
  objective: 'Position 2XceL AI Voice & Chat Agents as an indispensable 24/7 revenue-generating salesforce; articulate technical superiority (sub-800ms latency, zero hallucinations); drive adoption through modular tier cards and the interactive 25% Full Bundle Calculator.',
  targetAudience: 'Inbound-heavy businesses, home services, high-ticket agencies, clinics, and e-commerce brands losing deals to slow response times or high SDR payroll.',
  primaryCta: 'Deploy Autonomous AI Agent',
  secondaryCta: 'Calculate Full Suite Bundle Savings (Save 25%)',
  rateAnchorNote: 'Custom voice model cloning, multilingual dialect training, or complex IVR logic billed at $180/hr anchor rate.',
  sections: [
    {
      sectionTitle: '1. Outcome-Driven Hero Section',
      wireframeLayout: 'Deep Obsidian Dark canvas (#000000) with Laser Teal (#FE5000) audio waveform visualization. Left: Micro-badge ("24/7 AUTONOMOUS REVENUE AGENTS"), H1 Outcome headline, 2-sentence value prop, transparent pricing tag ("Modular from $1,000 Setup / $197/mo | Save 25% on Full Bundle"), and "Test Live Voice Demo" CTA. Right: Interactive Voice Agent Sandbox player simulating a real inbound lead call with live audio transcript.',
      conversionStrategy: 'Overcomes skepticism regarding AI speech quality by offering immediate experiential proof of vocal realism and sub-800ms conversational latency.',
      copyBlocks: [
        {
          label: 'Hero Badge',
          content: 'SUB-800MS CONVERSATIONAL LATENCY // ZERO UNTRAINED HALLUCINATIONS'
        },
        {
          label: 'H1 Outcome Headline',
          content: 'Never Miss Another $10,000 Inbound Call Or Let A Pipeline Lead Go Cold At Midnight.'
        },
        {
          label: '2-Sentence Value Prop',
          content: 'Capture every incoming lead instantly, automate your outbound sales pipelines, and eliminate payroll bloat with enterprise-grade conversational AI built for high-growth businesses.'
        },
        {
          label: 'Transparent Pricing Tag',
          content: 'Starts at $1,000 Setup + $197/mo | Bundle all 3 for an instant 25% discount'
        },
        {
          label: 'Primary CTA Button',
          content: 'Book AI Strategy Call & Live Demo'
        }
      ]
    },
    {
      sectionTitle: '2. Pain Point vs. Technical Solution Matrix',
      wireframeLayout: '3-Card side-by-side comparison grid in Elevated Obsidian Slate (#071D49). Top half: Operational friction point highlighted in red/muted slate. Bottom half: 2XceL’s technical countermeasure with Laser Teal accents.',
      conversionStrategy: 'Highlights the massive financial hemorrhage of missed calls and SDR turnover before presenting the AI solution as an obvious cost-saving no-brainer.',
      copyBlocks: [
        {
          label: 'Friction 01: Missed Inbound Revenue',
          content: 'Pain: 62% of calls happen outside standard 9-5 hours; missed calls equal immediate lost deals. Solution: 24/7 Inbound Voice Agent answers within 2 rings, qualifies lead criteria, and syncs directly with calendar.'
        },
        {
          label: 'Friction 02: Crippling SDR Payroll & Turnover',
          content: 'Pain: SDR salaries average $5,000/mo with high turnover and call reluctance. Solution: Outbound Sales Agent dials dormant pipelines, handles initial objections, and warm-transfers interested buyers.'
        },
        {
          label: 'Friction 03: Dumb Chatbots Frustrating Buyers',
          content: 'Pain: Outdated rule-based bots trap buyers in keyword loops. Solution: Website Hybrid Voice & Chat Agent allows prospects to speak or type naturally with full site context crawling.'
        }
      ]
    },
    {
      sectionTitle: '3. Modular Pricing Tiers & The Full AI Bundle Calculator',
      wireframeLayout: 'Four-column pricing architecture. Cards 1, 2, and 3 feature individual agents (Inbound Voice $2,500 + $297/mo, Outbound Sales $2,500 + $497/mo, Website Hybrid $1,000 + $197/mo). Card 4 is an elevated glowing hero card for the "Full AI Suite Bundle" highlighting 25% OFF ($4,500 setup vs $6,000, and $743/mo vs $991/mo). Beneath the cards is an interactive Bundle Calculator widget with minute sliders.',
      conversionStrategy: 'Anchors high individual value while providing an undeniable financial incentive to bundle all three channels, dramatically increasing average contract value.',
      copyBlocks: [
        {
          label: 'Inbound Voice Agent Card',
          content: '$2,500 Setup + $297/mo | Includes 500 call minutes ($0.50/min thereafter). Dedicated phone trunk, sub-800ms latency, calendar booking, and CRM audio injection.'
        },
        {
          label: 'Outbound Sales Agent Card',
          content: '$2,500 Setup + $497/mo | Includes 1,000 call minutes. Cold lead dialing, database reactivation, show-up confirmation sequences, and warm human transfer.'
        },
        {
          label: 'Website Hybrid Voice/Chat Agent Card',
          content: '$1,000 Setup + $197/mo | Includes 500 minutes ($0.50/min thereafter). Bimodal widget allowing speech or text, embedded scheduling, and live CRM lead alerts.'
        },
        {
          label: 'Full AI Bundle (25% OFF)',
          content: '$4,500 Setup ($1,500 SAVINGS) + $743/mo ($248/mo SAVINGS) | 2,000 pooled minutes across all 3 agents. Unified CRM dashboard and centralized conversation memory.'
        }
      ]
    },
    {
      sectionTitle: '4. 4-Step Execution Process',
      wireframeLayout: 'Linear timeline with connected glowing lines: Discovery → Architecture → Deployment → Optimization.',
      conversionStrategy: 'De-risks implementation by showing a structured, predictable 15-day onboarding roadmap.',
      copyBlocks: [
        {
          label: 'Step 01: Knowledge Base Ingestion',
          content: 'Days 1-3 | Ingest sales call recordings, pricing matrices, objection handling sheets, and guardrail rules.'
        },
        {
          label: 'Step 02: Voice Synthesis & Telephony',
          content: 'Days 4-8 | Brand vocal matching, low-latency neural TTS configuration, Twilio SIP trunks, and STIR/SHAKEN registration.'
        },
        {
          label: 'Step 03: CRM & Simulation Testing',
          content: 'Days 9-14 | Calendar API wiring, 50+ adversarial test calls, SMS automation triggers, and CRM audio sync.'
        },
        {
          label: 'Step 04: Production Cutover & Tuning',
          content: 'Days 15+ | Live traffic deployment with human oversight during initial call blocks, continuous weekly latency reviews.'
        }
      ]
    },
    {
      sectionTitle: '5. Technical Deliverables & Architecture Cards',
      wireframeLayout: '4 Glassmorphic cards with Strategy Blue (#071D49) and Quantum Orange (#FE5000) hover glows.',
      conversionStrategy: 'Validates technical enterprise capability for CTOs and operations directors.',
      copyBlocks: [
        {
          label: 'Deliverable 01: Conversational Voice Core',
          content: 'Sub-800ms latency audio processing pipeline handling natural interruptions, speech affirmations, and variable pacing.'
        },
        {
          label: 'Deliverable 02: Dynamic Appointment Booker',
          content: 'Checks live timezone-adjusted slot availability in real time, locks confirmed bookings, and issues immediate calendar invites.'
        },
        {
          label: 'Deliverable 03: Bi-Directional CRM Sync',
          content: 'Posts audio recordings, transcripts, sentiment ratings, and mapped lead fields into HubSpot, Salesforce, or GoHighLevel.'
        },
        {
          label: 'Deliverable 04: Warm Human Escalation Bridge',
          content: 'Seamless sub-2-second phone transfer if callers request an on-duty human executive or encounter unscripted emergency criteria.'
        }
      ]
    },
    {
      sectionTitle: '6. Objection-Handling FAQ Accordion',
      wireframeLayout: '4-item interactive accordion with crisp open/close chevron animations.',
      conversionStrategy: 'Systematically addresses caller drop-off fears, latency concerns, minute overages, and bundle discount mechanics.',
      copyBlocks: [
        {
          label: 'FAQ 01: Realistic Audio Quality',
          content: 'Over 88% of callers in blind tests believe they are speaking with a human coordinator due to neural inflection and sub-800ms response.'
        },
        {
          label: 'FAQ 02: Guardrails & Hallucination Prevention',
          content: 'Strict semantic bounds ensure the agent never quotes false prices; unscripted queries trigger seamless escalation.'
        },
        {
          label: 'FAQ 03: Minute Overage Policy',
          content: 'Overage is simply billed at transparent $0.50/min with zero surprise disconnections.'
        },
        {
          label: 'FAQ 04: Bundle Discount Terms',
          content: 'Deploying all 3 agents saves $1,500 on setup immediately and $2,976 annually in recurring retainers.'
        }
      ]
    },
    {
      sectionTitle: '7. High-Yield Conversion Banner',
      wireframeLayout: 'Bottom full-width container with Laser Teal (#FE5000) action button urging visitors to claim build slots.',
      conversionStrategy: 'Clear, direct close with zero distraction.',
      copyBlocks: [
        {
          label: 'Banner Headline',
          content: 'Put Your Inbound & Outbound Pipeline On 24/7 Autopilot.'
        },
        {
          label: 'Action Call',
          content: 'Schedule a 20-minute live demonstration call to speak directly with an agent trained on your industry.'
        }
      ]
    }
  ]
};

export const CUSTOM_WEB_SPECIFICATION: PageSpecification = {
  pageTitle: 'Page 1: Custom Web Design & Marketing Backend Specification',
  slug: '/services/custom-web-design-marketing-backend',
  objective: 'Position 2XceL hand-coded web architecture as a superior, high-converting enterprise asset over sluggish WordPress/Webflow templates; highlight Core Web Vitals speed dominance; convert visitors into high-ticket custom web builds.',
  targetAudience: 'B2B companies, agencies, e-commerce brands, and growth companies spending $5k+/mo on paid traffic suffering from low landing page conversion and high bounce rates.',
  primaryCta: 'Initiate Custom Web Build',
  secondaryCta: 'Review Technical Deliverables & Speed Guarantee',
  rateAnchorNote: 'Custom complex web portals, SaaS dashboards, or dynamic billing engines quoted via discovery sprint. Out-of-scope tasks billed at $180/hr standard anchor rate.',
  sections: [
    {
      sectionTitle: '1. Outcome-Driven Hero Section',
      wireframeLayout: 'Obsidian background (#000000) with Strategy Blue (#071D49) grid overlay. Left: Badge ("CORE CONVERSION INFRASTRUCTURE"), Outcome headline, 2-sentence value prop, transparent pricing tag ("Starts from $3,500+ (Custom scope) + optional $250/mo maintenance retainer"), and primary CTA. Right: Interactive Lighthouse Speed & Architecture card showing 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO.',
      conversionStrategy: 'Dramatically separates 2XceL from agency template vendors by leading with sub-second performance guarantees and engineering precision.',
      copyBlocks: [
        {
          label: 'Hero Badge',
          content: 'ZERO TEMPLATE BLOATWARE // 98+ LIGHTHOUSE SCORE GUARANTEE'
        },
        {
          label: 'H1 Outcome Headline',
          content: 'Turn High-Intent Traffic Into Predictable Enterprise Pipeline With Sub-Second Load Speeds.'
        },
        {
          label: '2-Sentence Value Prop',
          content: 'We construct zero-bloat, bespoke web engines engineered specifically to double your visitor-to-booked-call conversion rate. No generic WordPress templates or sluggish site-builder code, just pure conversion geometry and resilient lead capture pipelines.'
        },
        {
          label: 'Transparent Pricing Tag',
          content: 'Starts from $3,499.00 USD (Custom Scope) | Optional $250.00/mo USD maintenance & update retainer'
        },
        {
          label: 'Primary CTA Button',
          content: 'Initiate Custom Web Build'
        }
      ]
    },
    {
      sectionTitle: '2. Pain Point vs. Solution Matrix',
      wireframeLayout: '3-Column architectural comparison grid detailing sluggish page speed, leaky lead capture, and cookie-cutter visual aesthetics.',
      conversionStrategy: 'Directly quantifies the hidden financial drain of 3.2+ second load times and lost form submissions.',
      copyBlocks: [
        {
          label: 'Friction 01: Sluggish Speed & High Bounce',
          content: 'Pain: Bloated page-builder scripts delay first contentful paint past 3.2s, bleeding 40%+ of paid clicks. Solution: Clean static and dynamic hybrid code with sub-600ms load times nationwide.'
        },
        {
          label: 'Friction 02: Leaky Lead Capture',
          content: 'Pain: Stock form plugins drop tracking parameters and break without warning. Solution: Resilient webhook pipelines pushing payloads directly into CRM in under 3 seconds with full UTM attribution.'
        },
        {
          label: 'Friction 03: Cookie-Cutter Themes Demolishing Trust',
          content: 'Pain: Generic marketplace themes look indistinguishable from low-rent competitors. Solution: Bespoke cyber-industrial UI and custom typography validating premium high-ticket pricing.'
        }
      ]
    },
    {
      sectionTitle: '3. Package & Pricing Cards',
      wireframeLayout: '3 Distinct Tier Cards: Launch Sprint Engine ($3,499.00 USD one-time), Enterprise Conversion Matrix ($6,500 one-time, Most Popular), and Infrastructure & Growth Retainer ($250.00/mo USD).',
      conversionStrategy: 'Transparent tiering accommodating both single-page rapid landing sprints and comprehensive multi-page corporate ecosystems, with a recurring continuity option.',
      copyBlocks: [
        {
          label: 'Custom Multi-Page Website & Built-In AI CRM ($3,499.00 USD)',
          content: 'Project Breakdown: A fully custom multi-page website built for speed, direct CRM lead routing, automated email and SMS triggers, local and global SEO, and our built-in autonomous AI research agent and CRM backend included in the price.'
        },
        {
          label: 'Enterprise Conversion Matrix ($6,500)',
          content: 'Comprehensive 5-8 page conversion architecture. Dynamic headless CMS integration, multi-step qualification funnel, GA4/Meta CAPI telemetry, and sub-800ms CDN edge deployment.'
        },
        {
          label: 'Infrastructure & Growth Retainer ($250/mo)',
          content: 'Continuous updates, uptime monitoring, monthly CRO speed audits, and up to 2 hours of monthly code iterations. Priority sprint queue at $180/hr anchor rate.'
        }
      ]
    },
    {
      sectionTitle: '4. 4-Step Execution Process',
      wireframeLayout: '4-phase visual roadmap with duration markers and concrete deliverables.',
      conversionStrategy: 'Eliminates delivery anxiety by providing an exact 25-day roadmap from discovery to DNS switchover.',
      copyBlocks: [
        {
          label: 'Phase 01: Discovery & Conversion Blueprint',
          content: 'Days 1-4 | Information architecture mapping, user flow wireframes, competitor positioning audit, and copy framework.'
        },
        {
          label: 'Phase 02: Cyber-Industrial Architecture & UI',
          content: 'Days 5-12 | Bespoke high-contrast UI design system, custom typography, asset production, and copy finalization.'
        },
        {
          label: 'Phase 03: Clean Hand-Coded Deployment',
          content: 'Days 13-21 | Clean TypeScript/Tailwind codebase, staging server preview, and webhook lead capture validation.'
        },
        {
          label: 'Phase 04: Optimization & Telemetry Launch',
          content: 'Days 22-25 | 98+ Lighthouse speed certification, analytics/CAPI verification, and team CMS handoff training.'
        }
      ]
    },
    {
      sectionTitle: '5. Technical Deliverables Breakdown (Glassmorphic Cards)',
      wireframeLayout: '5 Glassmorphic cards with Strategy Blue (#071D49) and Quantum Orange (#FE5000) hover borders.',
      conversionStrategy: 'Demonstrates deep full-stack engineering proficiency beyond standard agency surface-level design.',
      copyBlocks: [
        {
          label: 'Deliverable 01: Modern Front-End Codebase',
          content: 'Handcrafted TypeScript + Tailwind CSS framework yielding zero bloat, native responsive scalability, and lightning DOM painting.'
        },
        {
          label: 'Deliverable 02: API & Webhook Lead Engine',
          content: 'Asynchronous webhook routers that instantly push form payloads, booking confirmations, and phone leads directly into your CRM.'
        },
        {
          label: 'Deliverable 03: Dynamic Headless CMS Hookup',
          content: 'Empowers marketing team members to publish case studies, blogs, and team profiles without risking layout breaks.'
        },
        {
          label: 'Deliverable 04: Full Telemetry & Attribution Stack',
          content: 'Server-side tracking configuration for Google Analytics 4, Meta CAPI, and UTM forwarders.'
        },
        {
          label: 'Deliverable 05: Edge CDN Cloud Infrastructure',
          content: 'Global edge caching across 280+ cities with automated SSL termination, DDoS mitigation, and instantaneous cache invalidation.'
        }
      ]
    },
    {
      sectionTitle: '6. FAQ Accordion',
      wireframeLayout: '4-item technical FAQ answering template comparisons, retainer scope, build duration, and non-technical CMS editing.',
      conversionStrategy: 'Preempts and neutralizes standard sales objections regarding maintenance and platform dependency.',
      copyBlocks: [
        {
          label: 'FAQ: Hand-Coded vs. WordPress/Webflow',
          content: 'No plugin bloat, no vulnerable dependencies, 95-100 PageSpeed scores, and zero template lock-in.'
        },
        {
          label: 'FAQ: Retainer Coverage Details',
          content: 'Includes 2 hours of monthly code iterations, 24/7 uptime surveillance, security audits, and priority queue placement for out-of-scope features.'
        },
        {
          label: 'FAQ: Delivery Timelines',
          content: '10-14 business days for Launch Sprints; 3-4 weeks for multi-page Enterprise builds.'
        },
        {
          label: 'FAQ: Marketing Team Independence',
          content: 'Headless CMS dashboard lets non-technical team members update copy and case studies safely.'
        }
      ]
    },
    {
      sectionTitle: '7. Bottom Conversion Banner',
      wireframeLayout: 'High-contrast conversion card with dual buttons: "Initiate Custom Build" and "Schedule Strategy Consultation".',
      conversionStrategy: 'Direct call to lock in monthly build availability.',
      copyBlocks: [
        {
          label: 'Banner Headline',
          content: 'Stop Bleeding Ad Spend On A Slow, Leaky Website.'
        },
        {
          label: 'Subtext Call',
          content: 'Lock in your build timeline today. We take on a maximum of three client architectures per month.'
        }
      ]
    }
  ]
};
