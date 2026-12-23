import { DigitalProduct, DigitalProductCategory } from '../types';

export interface StoreCategoryMetadata {
  id: DigitalProductCategory;
  label: string;
  count: number;
  description: string;
}

export const STORE_CATEGORIES: StoreCategoryMetadata[] = [
  {
    id: 'all',
    label: 'All Toolkits (48)',
    count: 48,
    description: 'Explore the complete 2XceL catalog of high-impact digital systems, prompt packs, and automation blueprints.'
  },
  {
    id: 'custom-web',
    label: 'Web Design & Code (6)',
    count: 6,
    description: 'Production-ready landing page boilerplates, conversion checklists, and performance audit systems.'
  },
  {
    id: 'ai-agents',
    label: 'AI Voice & Chat (6)',
    count: 6,
    description: 'Battle-tested conversational prompt trees, objection matrices, and reception system instructions.'
  },
  {
    id: 'prompt-library',
    label: 'Prompt Library & AI (6)',
    count: 6,
    description: 'Engineered prompt vaults for sales copy, code refactoring, persona simulation, and competitive teardowns.'
  },
  {
    id: 'social-distribution',
    label: 'Social Media (6)',
    count: 6,
    description: 'High-contrast Figma carousels, 365-day video hook vaults, and multi-channel content workflows.'
  },
  {
    id: 'video-paid-media',
    label: 'Video & Paid Ads (6)',
    count: 6,
    description: 'Direct-response storyboards, pre-flight tracking checklists, and ad budget scaling models.'
  },
  {
    id: 'enterprise-strategy',
    label: 'Executive Strategy (6)',
    count: 6,
    description: 'High-ticket offer financial simulators, 90-day sprint boards, and client acquisition playbooks.'
  },
  {
    id: 'automation',
    label: 'Workflows & JSON (6)',
    count: 6,
    description: 'Ready-to-import Make.com and Zapier blueprints for instant lead triage and automated onboarding.'
  },
  {
    id: 'bi-templates',
    label: 'BI & Dashboards (6)',
    count: 6,
    description: 'One-click Looker Studio templates, client presentation decks, and blended attribution models.'
  }
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  // ==========================================================================
  // CATEGORY 1: CUSTOM WEB DESIGN & BACKEND (6 PRODUCTS)
  // ==========================================================================
  {
    id: 'web-landing-starter-kit',
    title: 'Local Service High-Speed Landing Page Template',
    slug: 'local-service-high-speed-landing-page-starter-kit',
    category: 'custom-web',
    price: 97,
    formattedPrice: '$97 USD',
    agencyPrice: 197,
    formattedAgencyPrice: '$197 USD',
    badge: 'Best Seller',
    tagline: 'Pre-configured React, Vite, and Tailwind CSS landing page built for 95+ mobile speed scores.',
    description: 'Deploy an ultra-fast, conversion-engineered landing page in under an hour. Includes pre-wired form handling, instant CRM webhook dispatch, responsive mobile navigation, and verified accessible contrast ratios.',
    features: [
      'Pre-configured React 19, Vite, and Tailwind CSS source code',
      'Tested 95+ Google Lighthouse mobile performance score',
      'Native webhook connector ready for Zapier, Make, and GoHighLevel',
      'Full dark and light mode theme switcher with zero layout shift'
    ],
    deliverables: [
      { fileName: '2xcel-landing-page-source.zip', format: 'ZIP', size: '2.4 MB', description: 'Clean React source repository with zero lock-in' },
      { fileName: 'local-service-high-speed-landing-page-starter-kit-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['React', 'Vite', 'Tailwind CSS', 'Make', 'Zapier'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'Custom Web Design & Marketing Backend',
    upsellDescription: 'Need our team to customize the design, build custom integrations, and manage your hosting? Upgrade to a full 2XceL Custom Web Build.',
    sampleSnippet: {
      title: 'Pre-Wired Webhook Form Dispatcher',
      language: 'typescript',
      code: `export async function submitLeadCapture(payload: LeadData) {\n  const response = await fetch(import.meta.env.VITE_CRM_WEBHOOK_URL, {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ ...payload, timestamp: new Date().toISOString() })\n  });\n  return response.ok;\n}`
    },
    rating: 4.9,
    downloadCount: 382,
    version: '2.4'
  },
  {
    id: 'web-lead-leak-audit-toolkit',
    title: 'Website Conversion & Lead-Leak Audit Scorecard',
    slug: 'website-conversion-and-lead-leak-self-audit-toolkit',
    category: 'custom-web',
    price: 47,
    formattedPrice: '$47 USD',
    agencyPrice: 97,
    formattedAgencyPrice: '$97 USD',
    badge: 'Audit Pack',
    tagline: 'Interactive Notion scorecard containing a 45-point checklist to uncover lost revenue and form drop-offs.',
    description: 'Pinpoint exactly where your website is leaking valuable customer inquiries. Systematically inspect page load bottlenecks, unoptimized form fields, broken mobile tap targets, and trust signals.',
    features: [
      '45-point interactive Notion audit scorecard with severity ratings',
      'Google Sheets automated weighted score and recovery calculation',
      'Visual breakdown of the 7 most common mobile conversion killers',
      'Ready-to-use client audit presentation summary template'
    ],
    deliverables: [
      { fileName: 'conversion-leak-audit-workspace.notion', format: 'NOTION', size: 'Cloud Access', description: 'One-click duplicable Notion workspace' },
      { fileName: 'lead-recovery-calculator.csv', format: 'CSV', size: '420 KB', description: 'Spreadsheet to project recovered revenue per fix' }
    ],
    compatibilityTags: ['Notion', 'Google Sheets', 'Excel', 'All Browsers'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'Complete Agency Web Overhaul',
    upsellDescription: 'Uncovered critical bottlenecks? Let 2XceL rebuild your digital presence for maximum speed and conversion.',
    sampleSnippet: {
      title: 'Audit Friction Scoring Logic',
      language: 'text',
      code: `[CRITICAL] Form fields exceed 4 inputs on first step (-18% mobile conversion)\n[HIGH] Missing click-to-call mobile floating sticky header (-12% phone leads)\n[MEDIUM] Hero image lacking explicit width/height dimensions (triggers layout shift)`
    },
    rating: 4.8,
    downloadCount: 514,
    version: '1.8'
  },
  {
    id: 'web-agency-portal-theme',
    title: 'Agency Client Portal & Showcase Theme (React)',
    slug: 'react-tailwind-agency-portfolio-client-portal',
    category: 'custom-web',
    price: 147,
    formattedPrice: '$147 USD',
    agencyPrice: 297,
    formattedAgencyPrice: '$297 USD',
    badge: 'Code Template',
    tagline: 'High-contrast portfolio architecture featuring authenticated client portal views and project boards.',
    description: 'A complete frontend codebase designed for modern digital agencies, boutique consultancies, and creative studios. Features modular service showcases, ROI simulators, and client document vaults.',
    features: [
      'Modular page layout architecture with 8 pre-built page templates',
      'Simulated client project tracking portal with milestone progress',
      'Interactive service pricing configuration cards with instant quotes',
      'Production-ready TypeScript with zero console warnings'
    ],
    deliverables: [
      { fileName: 'agency-portal-complete-source.zip', format: 'ZIP', size: '4.8 MB', description: 'Full repository with Vite build setup' },
      { fileName: 'website-conversion-and-lead-leak-self-audit-toolkit-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'Enterprise Web Engineering Sprint',
    upsellDescription: 'Want a completely custom build tailored to your brand architecture? Partner with 2XceL.',
    sampleSnippet: {
      title: 'Portal Milestone Status Interface',
      language: 'typescript',
      code: `export interface ProjectMilestone {\n  id: string;\n  phaseName: string;\n  status: 'pending' | 'in_progress' | 'verified';\n  completionPercent: number;\n  targetDate: string;\n}`
    },
    rating: 5.0,
    downloadCount: 196,
    version: '3.1'
  },
  {
    id: 'web-core-vitals-checklist',
    title: 'Core Web Vitals Speed & Technical SEO Checklist',
    slug: 'core-web-vitals-performance-technical-seo-checklist',
    category: 'custom-web',
    price: 39,
    formattedPrice: '$39 USD',
    agencyPrice: 79,
    formattedAgencyPrice: '$79 USD',
    badge: 'Quick Win',
    tagline: 'The exact step-by-step optimization protocol to achieve sub-second load times on mobile devices.',
    description: 'A no-nonsense technical manual written for agency developers and business owners. Eliminates render-blocking CSS, optimizes modern image formats, and secures perfect Core Web Vitals compliance.',
    features: [
      'Actionable checklist covering LCP, INP, and CLS thresholds',
      'Server header rules for cache control and Brotli compression',
      'Font preloading and font-display swap optimization recipes',
      'Schema.org structured data JSON-LD snippets for local businesses'
    ],
    deliverables: [
      { fileName: 'core-web-vitals-performance-technical-seo-checklist-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' },
      { fileName: 'local-business-schema-pack.json', format: 'JSON', size: '120 KB', description: 'Plug-and-play Schema.org templates' }
    ],
    compatibilityTags: ['Google Lighthouse', 'PageSpeed Insights', 'Apache/Nginx', 'Vercel'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'Technical Performance Overhaul',
    upsellDescription: 'Struggling with slow page speeds? Commission our technical team for a guaranteed 95+ speed overhaul.',
    sampleSnippet: {
      title: 'Recommended Caching Headers',
      language: 'text',
      code: `Cache-Control: public, max-age=31536000, immutable (Static Assets)\nCache-Control: no-cache, no-store, must-revalidate (HTML & Ingest Routes)`
    },
    rating: 4.7,
    downloadCount: 640,
    version: '2.0'
  },
  {
    id: 'web-lead-engine-boilerplate',
    title: 'Next.js B2B Lead Capture Engine Boilerplate',
    slug: 'nextjs-react-fullstack-b2b-lead-engine-boilerplate',
    category: 'custom-web',
    price: 167,
    formattedPrice: '$167 USD',
    agencyPrice: 327,
    formattedAgencyPrice: '$327 USD',
    badge: 'Full Stack',
    tagline: 'Full-stack application boilerplate with server-side form validation, database logging, and automated notification webhooks.',
    description: 'Skip weeks of initial setup. This full-stack Next.js and Tailwind codebase provides ready-to-run API routes for form submissions, automated database persistence, and multi-tenant lead routing.',
    features: [
      'Next.js App Router architecture with server actions and TypeScript',
      'Built-in rate limiting and anti-spam verification filters',
      'Database integration adapters for Supabase, PostgreSQL, and Prisma',
      'Optimized OpenGraph and dynamic social meta image generation'
    ],
    deliverables: [
      { fileName: 'nextjs-lead-engine-source.zip', format: 'ZIP', size: '5.2 MB', description: 'Full repository with environment configurations' },
      { fileName: 'nextjs-react-fullstack-b2b-lead-engine-boilerplate-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Next.js', 'React', 'Prisma', 'Tailwind CSS'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'Full-Stack Web Engineering',
    upsellDescription: 'Need custom backend business logic, payment integrations, or customer dashboards built from scratch? Hire 2XceL.',
    sampleSnippet: {
      title: 'Server Action Lead Validation',
      language: 'typescript',
      code: `export async function handleInboundLead(data: FormData) {\n  'use server';\n  const validated = leadSchema.safeParse(Object.fromEntries(data));\n  if (!validated.success) return { error: 'Validation failed' };\n  await db.leads.create({ data: validated.data });\n  return { success: true };\n}`
    },
    rating: 5.0,
    downloadCount: 220,
    version: '3.0'
  },
  {
    id: 'web-saas-pricing-matrix-kit',
    title: 'High-Converting SaaS Pricing Matrix Code Kit',
    slug: 'high-converting-saas-pricing-feature-matrix-code-kit',
    category: 'custom-web',
    price: 87,
    formattedPrice: '$87 USD',
    agencyPrice: 167,
    formattedAgencyPrice: '$167 USD',
    badge: 'UI Component',
    tagline: 'Interactive, responsive pricing builder component with monthly/annual billing toggles and feature comparisons.',
    description: 'Transform passive visitors into paying subscribers. This drop-in React component features smooth spring toggle animations, dynamic discount calculations, and comprehensive feature comparison tables.',
    features: [
      'Interactive monthly and annual discount billing toggle with instant recalculation',
      'Responsive sticky column comparison table for desktop and mobile devices',
      'Tooltips explaining nuanced technical features without layout clipping',
      'Accessible focus states and keyboard navigation support'
    ],
    deliverables: [
      { fileName: 'pricing-matrix-components.zip', format: 'ZIP', size: '1.8 MB', description: 'Modular React components and Tailwind styles' },
      { fileName: 'high-converting-saas-pricing-feature-matrix-code-kit-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['React', 'Tailwind CSS', 'Framer Motion'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'SaaS & Enterprise Web Overhaul',
    upsellDescription: 'Elevate your conversion rates with a custom web experience crafted by 2XceL specialists.',
    sampleSnippet: {
      title: 'Discount Calculation Hook',
      language: 'typescript',
      code: `const effectivePrice = isAnnual ? monthlyRate * 0.8 : monthlyRate;\nconst annualSavings = (monthlyRate * 12) - (effectivePrice * 12);`
    },
    rating: 4.8,
    downloadCount: 310,
    version: '2.2'
  },

  // ==========================================================================
  // CATEGORY 2: AI VOICE & CHAT SUPPORT (6 PRODUCTS)
  // ==========================================================================
  {
    id: 'voice-appointment-script-matrix',
    title: '24/7 Appointment Booking Script & Objection Matrix',
    slug: '24-7-appointment-booking-script-objection-matrix',
    category: 'ai-agents',
    price: 79,
    formattedPrice: '$79 USD',
    agencyPrice: 179,
    formattedAgencyPrice: '$179 USD',
    badge: 'Best Seller',
    tagline: 'Downloadable conversational blueprints, prompt instructions, and objection handling flowcharts.',
    description: 'Stop losing leads to voicemail when your office is busy or closed. This comprehensive blueprint outlines natural conversational pathways for booking consultations, capturing urgent details, and handling pricing pushback.',
    features: [
      'Comprehensive system instructions calibrated for natural voice latency',
      '22 objection handling response trees for price and timing hesitations',
      'Calendar booking function definitions compatible with Cal.com and Calendly',
      'Emergency after-hours triage decision branches'
    ],
    deliverables: [
      { fileName: 'voice-system-prompt-master.json', format: 'JSON', size: '180 KB', description: 'Full system instructions with tool-calling schemas' },
      { fileName: '24-7-appointment-booking-script-objection-matrix-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Vapi', 'Retell AI', 'Bland AI', 'OpenAI Realtime'],
    upsellServiceId: 'ai-agents',
    upsellTitle: 'Full Voice Agent Implementation',
    upsellDescription: 'Want us to configure your phone numbers, train custom voices, and integrate with your CRM? Hire 2XceL for complete setup.',
    sampleSnippet: {
      title: 'Prompt Objection Guardrail',
      language: 'text',
      code: `If user asks: "How much does it cost?"\nResponse: "Our service packages range based on your exact square footage and service tier. I can book an on-site specialist for tomorrow morning to give you an exact quote. Does 9:30 AM work best?"`
    },
    rating: 4.9,
    downloadCount: 429,
    version: '3.2'
  },
  {
    id: 'voice-chatbot-lead-pack',
    title: 'Website Chatbot Prompt & Lead Qualification Pack',
    slug: 'website-chatbot-prompt-lead-qualification-pack',
    category: 'ai-agents',
    price: 39,
    formattedPrice: '$39 USD',
    agencyPrice: 79,
    formattedAgencyPrice: '$79 USD',
    badge: 'Prompt Pack',
    tagline: 'Ready-to-paste prompt templates and question paths for high-converting customer support widgets.',
    description: 'Turn passive website visitors into qualified pipeline leads. These prompt frameworks qualify prospect intent, extract budget thresholds, and gather phone numbers without feeling like a rigid questionnaire.',
    features: [
      '12 modular prompt personality profiles tailored for service businesses',
      'Lead qualification scoring logic (assigns score 1 to 10 based on intent)',
      'Human handoff triggers for high-intent enterprise prospects',
      'Instant lead dispatch webhook payload structure'
    ],
    deliverables: [
      { fileName: 'chatbot-prompt-library.notion', format: 'NOTION', size: 'Cloud Access', description: 'Organized prompt database ready for deployment' },
      { fileName: 'website-chatbot-prompt-lead-qualification-pack-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Voiceflow', 'Botpress', 'Custom React', 'Crisp'],
    upsellServiceId: 'ai-agents',
    upsellTitle: 'AI Voice & Lead Engine',
    upsellDescription: 'Connect website and telephone voice into a single unified customer knowledge base with 2XceL.',
    sampleSnippet: {
      title: 'Intent Classification Prompt Branch',
      language: 'text',
      code: `Extract: [ContactName, ContactPhone, TargetBudget, UrgentTimeline]\nCondition: If UrgentTimeline is within 48 hours, immediately trigger SMS dispatch to on-duty manager.`
    },
    rating: 4.7,
    downloadCount: 712,
    version: '2.1'
  },
  {
    id: 'voice-receptionist-prompt-architecture',
    title: 'Inbound Voice Agent System Prompt Architecture',
    slug: 'inbound-receptionist-system-prompt-architecture',
    category: 'ai-agents',
    price: 127,
    formattedPrice: '$127 USD',
    agencyPrice: 247,
    formattedAgencyPrice: '$247 USD',
    badge: 'System Vault',
    tagline: 'Complete production-grade prompt architecture for multi-turn voice agents.',
    description: 'Architected specifically for telephony platforms with sub-800ms response targets. Includes interruption handling policies, silence detection protocols, background noise tolerance, and strict hallucination boundaries.',
    features: [
      'Multi-turn conversational memory rules and state persistence',
      'Standardized schema definitions for calendar checks and deal creation',
      'Emergency escalation protocols with live call transfer commands',
      'Full compliance guidelines ensuring zero misleading claims'
    ],
    deliverables: [
      { fileName: 'inbound-voice-system-blueprint.json', format: 'JSON', size: '320 KB', description: 'Structured JSON ready to paste into Vapi or Retell' },
      { fileName: 'inbound-receptionist-system-prompt-architecture-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Vapi', 'Retell', 'Twilio', 'Deepgram'],
    upsellServiceId: 'ai-agents',
    upsellTitle: 'Managed Telephony & Voice Infrastructure',
    upsellDescription: 'Let 2XceL provision your SIP trunks, manage live phone numbers, and continuously optimize agent performance.',
    sampleSnippet: {
      title: 'Tool Calling Function Specification',
      language: 'json',
      code: `{\n  "name": "bookConsultationSlot",\n  "description": "Books a reserved appointment slot on the business calendar",\n  "parameters": {\n    "type": "object",\n    "properties": {\n      "callerName": { "type": "string" },\n      "callerPhone": { "type": "string" },\n      "startTime": { "type": "string", "format": "date-time" }\n    },\n    "required": ["callerName", "callerPhone", "startTime"]\n  }\n}`
    },
    rating: 5.0,
    downloadCount: 310,
    version: '4.0'
  },
  {
    id: 'voice-after-hours-escalation-flow',
    title: 'After-Hours Call Routing & SMS Escalation Flow',
    slug: 'after-hours-call-routing-sms-escalation-flow',
    category: 'ai-agents',
    price: 67,
    formattedPrice: '$67 USD',
    agencyPrice: 137,
    formattedAgencyPrice: '$137 USD',
    badge: 'Workflow SOP',
    tagline: 'Turnkey workflow connecting voice answering to instant emergency technician SMS dispatch.',
    description: 'Essential for plumbing, HVAC, roofing, electrical, and legal firms. When a high-priority call arrives after 6:00 PM, this workflow qualifies the emergency, collects photos via instant SMS, and pages on-call staff.',
    features: [
      'Pre-built webhook logic for immediate two-way SMS follow-up',
      'Automated on-call staff rotation routing schedules',
      'Customer confirmation text templates with technician arrival tracking',
      'Complete call recording and transcript archival system'
    ],
    deliverables: [
      { fileName: 'after-hours-escalation-blueprint.json', format: 'JSON', size: '210 KB', description: 'Make.com importable scenario file' },
      { fileName: 'after-hours-call-routing-sms-escalation-flow-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Make.com', 'Twilio SMS', 'Vapi', 'OpenPhone'],
    upsellServiceId: 'ai-agents',
    upsellTitle: '24/7 Voice & Emergency Reception',
    upsellDescription: 'Never miss a lucrative emergency call again. Have 2XceL manage your entire 24/7 call dispatch network.',
    sampleSnippet: {
      title: 'Emergency Filter Criteria',
      language: 'text',
      code: `Trigger Alert IF:\n- Active water leak or burst pipe\n- Total heating loss during sub-zero conditions\n- Commercial refrigeration system failure`
    },
    rating: 4.8,
    downloadCount: 388,
    version: '1.9'
  },
  {
    id: 'voice-outbound-sales-persona',
    title: 'High-Ticket B2B Outbound Cold Calling Persona',
    slug: 'highticket-b2b-outbound-cold-calling-voice-persona',
    category: 'ai-agents',
    price: 147,
    formattedPrice: '$147 USD',
    agencyPrice: 287,
    formattedAgencyPrice: '$287 USD',
    badge: 'Sales Script',
    tagline: 'Precision outbound prospecting prompt architecture designed to introduce offers, handle gatekeepers, and schedule executive meetings.',
    description: 'Equip your outbound voice infrastructure with a polite, highly persuasive conversational executive assistant. Navigates executive assistants, verifies decision-maker availability, and secures confirmed calendar entries.',
    features: [
      'Gatekeeper deflection and respect-building opening sequences',
      'Permission-based 30-second value proposition elevator pitches',
      'Dynamic objection pivots for "Send me an email" and "We already have a vendor"',
      'Automated calendar confirmation email and SMS dispatch'
    ],
    deliverables: [
      { fileName: 'outbound-sales-system-prompt.json', format: 'JSON', size: '340 KB', description: 'Vapi / Retell compatible prompt tree' },
      { fileName: 'highticket-b2b-outbound-cold-calling-voice-persona-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Vapi', 'Retell', 'Twilio', 'HubSpot'],
    upsellServiceId: 'ai-agents',
    upsellTitle: 'Automated Outbound Pipeline Sprints',
    upsellDescription: 'Want 2XceL to train, verify, and run outbound voice campaigns on dedicated high-reputation trunks? Contact our agency team.',
    sampleSnippet: {
      title: 'Gatekeeper Opening Rule',
      language: 'text',
      code: `"Hi there, I was hoping to catch Sarah regarding the marketing attribution report we prepared for your leadership team. Is she at her desk, or did I catch her in a meeting?"`
    },
    rating: 4.9,
    downloadCount: 275,
    version: '2.8'
  },
  {
    id: 'voice-multilingual-support-prompt',
    title: 'Multilingual Customer Support System Architecture',
    slug: 'multilingual-customer-support-system-prompt-architecture',
    category: 'ai-agents',
    price: 97,
    formattedPrice: '$97 USD',
    agencyPrice: 197,
    formattedAgencyPrice: '$197 USD',
    badge: 'Enterprise AI',
    tagline: 'Dual-language English and Spanish prompt architecture with automatic language detection and accent normalization.',
    description: 'Expand your customer reach across international and multi-lingual customer bases. Automatically detects caller language in the first 2 seconds, gracefully switches vocabulary, and answers common service questions.',
    features: [
      'Instant language detection across English, Spanish, and French',
      'Cultural terminology normalization avoiding literal machine translation errors',
      'Seamless multi-lingual calendar booking and SMS confirmation texts',
      'Graceful handoff to fluent human bilingual representatives'
    ],
    deliverables: [
      { fileName: 'multilingual-system-prompts.json', format: 'JSON', size: '290 KB', description: 'Pre-configured multi-lingual prompt library' },
      { fileName: 'multilingual-customer-support-system-prompt-architecture-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Vapi', 'Retell AI', 'ElevenLabs', 'Deepgram'],
    upsellServiceId: 'ai-agents',
    upsellTitle: 'Global AI Voice Operations',
    upsellDescription: 'Serve customers worldwide in their native language with 2XceL enterprise AI voice management.',
    sampleSnippet: {
      title: 'Language Switch Rule',
      language: 'text',
      code: `IF caller speaks Spanish:\n  Switch active voice model to Spanish acoustic profile immediately.\n  Acknowledge: "¡Hola! Con mucho gusto le ayudo en español. ¿En qué le puedo colaborar hoy?"`
    },
    rating: 4.8,
    downloadCount: 340,
    version: '2.1'
  },

  // ==========================================================================
  // CATEGORY 3: PROMPT LIBRARY & AI (6 PRODUCTS)
  // ==========================================================================
  {
    id: 'prompt-master-agency-vault',
    title: 'Master Agency Prompt Vault (500+ Battle-Tested)',
    slug: 'master-agency-prompt-engineering-vault-500-prompts',
    category: 'prompt-library',
    price: 97,
    formattedPrice: '$97 USD',
    agencyPrice: 197,
    formattedAgencyPrice: '$197 USD',
    badge: 'Best Seller',
    tagline: 'The definitive internal prompt engineering repository used by elite digital agencies and growth strategists.',
    description: 'Over 500 meticulously tested system instructions, multi-shot frameworks, and context-primed prompts across copy, strategy, coding, and workflow design. Built for Claude 3.7, GPT-4o, and Gemini 2.5.',
    features: [
      '500+ categorized, tested prompts with variable placeholders and output schemas',
      'Searchable Notion workspace with tags for model, token budget, and use case',
      'Chain-of-thought priming recipes that eliminate generic AI fluff',
      'Automated prompt versioning and iteration changelog template'
    ],
    deliverables: [
      { fileName: 'agency-prompt-master-vault.md', format: 'MARKDOWN', size: '185 KB', description: 'Production-ready system prompts and multi-turn instructions' },
      { fileName: 'master-agency-prompt-engineering-vault-500-prompts-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['ChatGPT', 'Claude', 'Gemini', 'Cursor', 'Notion'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'AI Integration & Operations Consulting',
    upsellDescription: 'Want custom AI agents, automated workflows, and internal tooling engineered for your team? Partner with 2XceL.',
    sampleSnippet: {
      title: 'Chain-of-Thought Executive Primer',
      language: 'text',
      code: `Role: You are an elite B2B growth architect. Before answering, conduct an internal 3-step reasoning pass: 1) Identify root market friction, 2) Calculate economic impact, 3) Formulate actionable remedy with plain business terminology.`
    },
    rating: 5.0,
    downloadCount: 840,
    version: '4.5'
  },
  {
    id: 'prompt-sales-copy-vsl-library',
    title: 'High-Converting Sales Copy & VSL Prompt Library',
    slug: 'high-converting-sales-copywriting-vsl-prompt-library',
    category: 'prompt-library',
    price: 67,
    formattedPrice: '$67 USD',
    agencyPrice: 127,
    formattedAgencyPrice: '$127 USD',
    badge: 'Copywriting',
    tagline: 'Prompt sequences that generate punchy landing page copy, video sales letters, and objection-crushing headlines.',
    description: 'Tired of generic AI copy that sounds like a robot? This prompt library models legendary direct-response copywriting frameworks (Schwartz, Halbert, Sugarman) to output sharp, rhythmically varied copy.',
    features: [
      '35 direct-response landing page copy prompts for heroes, benefits, and guarantees',
      'Complete 12-minute video sales letter (VSL) generation sequence',
      'Tone-of-voice calibrators that eliminate clichés and buzzwords',
      'Email follow-up cadence prompt series with high conversion triggers'
    ],
    deliverables: [
      { fileName: 'sales-copy-vsl-prompts.md', format: 'MARKDOWN', size: '120 KB', description: 'Direct-response copy prompts with variable placeholders' },
      { fileName: 'high-converting-sales-copywriting-vsl-prompt-library-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['ChatGPT', 'Claude', 'Notion', 'Google Docs'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'Direct-Response Web & Copy Sprint',
    upsellDescription: 'Pair world-class copy with bespoke web design. Commission 2XceL for complete frontend creation.',
    sampleSnippet: {
      title: 'Anti-Cliché Copywriting Filter',
      language: 'text',
      code: `Constraint: Never use words such as 'unlock', 'unleash', 'supercharge', 'game-changing', or 'revolutionize'. Write in crisp, active, rhythmic sentences with concrete dollar outcomes.`
    },
    rating: 4.9,
    downloadCount: 610,
    version: '3.1'
  },
  {
    id: 'prompt-code-review-audit-pack',
    title: 'AI Code Review, Refactor & Security Audit Suite',
    slug: 'ai-code-review-refactoring-security-audit-prompt-pack',
    category: 'prompt-library',
    price: 79,
    formattedPrice: '$79 USD',
    agencyPrice: 159,
    formattedAgencyPrice: '$159 USD',
    badge: 'Code Audit',
    tagline: 'System instructions that turn AI IDEs into rigorous senior code reviewers, vulnerability scanners, and refactorers.',
    description: 'Transform Cursor, GitHub Copilot, and Claude Code into thorough staff-level software reviewers. Catches memory leaks, SQL injection vulnerabilities, accessibility failures, and broken CSS layouts before pull requests merge.',
    features: [
      'Senior engineer code review system prompt with strict severity grading',
      'OWASP Top 10 vulnerability scanner prompts for web applications',
      'TypeScript strict typing refactoring workflows with zero any types',
      'Automated Jest and Vitest unit test suite generator prompts'
    ],
    deliverables: [
      { fileName: 'senior-dev-code-review-prompts.md', format: 'MARKDOWN', size: '95 KB', description: 'Strict AST review and vulnerability prompts' },
      { fileName: 'ai-code-review-refactoring-security-audit-prompt-pack-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Cursor', 'Claude Code', 'GitHub Copilot', 'VS Code'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'Codebase Audit & Infrastructure Rebuild',
    upsellDescription: 'Need senior software engineers to refactor your legacy application? Let 2XceL modernize your stack.',
    sampleSnippet: {
      title: 'Review Severity Rubric Prompt',
      language: 'text',
      code: `Audit this code against 3 criteria: 1) Performance bottlenecks & unnecessary re-renders, 2) Security vulnerabilities (XSS, CSRF, unvalidated inputs), 3) Strict TypeScript typing. Label findings [P0 BLOCKER], [P1 MAJOR], or [P2 NIT].`
    },
    rating: 4.8,
    downloadCount: 490,
    version: '2.5'
  },
  {
    id: 'prompt-customer-research-matrix',
    title: 'Customer Research & Objection Simulation Matrix',
    slug: 'customer-research-persona-simulation-objection-matrix',
    category: 'prompt-library',
    price: 59,
    formattedPrice: '$59 USD',
    agencyPrice: 119,
    formattedAgencyPrice: '$119 USD',
    badge: 'Persona Model',
    tagline: 'Deep psychological persona simulation prompts to pressure-test your marketing messages and sales pitches.',
    description: 'Simulate conversations with your ideal buyers before spending marketing dollars. These prompts adopt realistic prospect personas: skepticism, budgetary concerns, time pressures, and specific industry pain points.',
    features: [
      '15 detailed buyer persona simulation system prompts across major B2B verticals',
      'Devil advocate sales pitch critique sequences exposing hidden objections',
      'Voice-of-customer quote extraction prompts from customer reviews and Reddit',
      'Value proposition clarity diagnostic prompts'
    ],
    deliverables: [
      { fileName: 'buyer-persona-simulator-prompts.md', format: 'MARKDOWN', size: '110 KB', description: 'Psychological buyer simulation prompts and objection scripts' },
      { fileName: 'customer-research-persona-simulation-objection-matrix-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['ChatGPT', 'Claude', 'Notion'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'Market Positioning & Offer Strategy',
    upsellDescription: 'Overhaul your market positioning and unlock rapid growth with 2XceL Fractional CMO steering.',
    sampleSnippet: {
      title: 'Skeptical Buyer Simulation Rule',
      language: 'text',
      code: `You are a cynical VP of Operations at a 50-person commercial roofing company. You have been burned by 3 agencies before. Poke holes in this service proposal and explain why you would not sign.`
    },
    rating: 4.8,
    downloadCount: 395,
    version: '2.0'
  },
  {
    id: 'prompt-market-intelligence-teardown',
    title: 'Executive Strategy & Competitor Teardown Prompts',
    slug: 'executive-strategy-market-intelligence-competitive-teardown-prompts',
    category: 'prompt-library',
    price: 89,
    formattedPrice: '$89 USD',
    agencyPrice: 179,
    formattedAgencyPrice: '$179 USD',
    badge: 'Strategy Vault',
    tagline: 'Prompts that analyze competitor websites, pricing models, and ad libraries to uncover strategic advantages.',
    description: 'Conduct rapid market reconnaissance in minutes. Feed in competitor URLs, public financial reports, or ad transcripts to extract their core acquisition funnels, target audience wedges, and pricing vulnerabilities.',
    features: [
      'Competitor landing page and offer structure teardown prompts',
      'Ad library creative angle categorization and weakness discovery sequences',
      'Blue Ocean market positioning gap analysis frameworks',
      'Executive summary memo generator formatted for leadership teams'
    ],
    deliverables: [
      { fileName: 'competitive-teardown-prompts.md', format: 'MARKDOWN', size: '135 KB', description: 'Step-by-step competitive reconnaissance prompts' },
      { fileName: 'executive-strategy-market-intelligence-competitive-teardown-prompts-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['ChatGPT', 'Claude', 'Perplexity', 'Notion'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'Strategic CMO Architecture Sprint',
    upsellDescription: 'Deploy comprehensive market intelligence with 2XceL 6-Module Strategic Blueprint sprint.',
    sampleSnippet: {
      title: 'Competitor Offer Teardown Prompt',
      language: 'text',
      code: `Analyze the provided competitor landing page: 1) What is their primary risk-reversal guarantee? 2) What client segment are they neglecting? 3) How can our offer position itself as the higher-certainty alternative?`
    },
    rating: 4.9,
    downloadCount: 430,
    version: '3.0'
  },
  {
    id: 'prompt-technical-seo-entity-suite',
    title: 'Programmatic SEO & Knowledge Graph Prompt Suite',
    slug: 'technical-seo-programmatic-content-entity-optimization-prompt-suite',
    category: 'prompt-library',
    price: 77,
    formattedPrice: '$77 USD',
    agencyPrice: 149,
    formattedAgencyPrice: '$149 USD',
    badge: 'Technical SEO',
    tagline: 'Prompts designed for topical authority clustering, Schema.org entity graphs, and search intent alignment.',
    description: 'Dominate organic search with structured topical depth. These prompts help you map entire semantic clusters, generate rich schema graphs, and write comprehensive technical guides that search engines prioritize.',
    features: [
      'Topical cluster and semantic entity mapping prompts',
      'Schema.org JSON-LD graph generation for complex organizations and local branches',
      'Information gain auditing prompts ensuring content provides unique value',
      'Internal linking hierarchy and anchor text optimization workflows'
    ],
    deliverables: [
      { fileName: 'technical-seo-entity-prompts.md', format: 'MARKDOWN', size: '105 KB', description: 'Entity graphs and semantic cluster prompt recipes' },
      { fileName: 'technical-seo-programmatic-content-entity-optimization-prompt-suite-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['ChatGPT', 'Claude', 'Google Search Console', 'Ahrefs'],
    upsellServiceId: 'custom-web',
    upsellTitle: 'Technical SEO & Search Architecture',
    upsellDescription: 'Build long-term organic authority with high-speed technical websites engineered by 2XceL.',
    sampleSnippet: {
      title: 'Entity Relationship Graph Prompt',
      language: 'text',
      code: `Generate a valid JSON-LD @graph connecting our Organization, Service, LocalBusiness branch, and FAQPage with precise schema.org identifiers and sameAs social profile citations.`
    },
    rating: 4.8,
    downloadCount: 360,
    version: '2.2'
  },

  // ==========================================================================
  // CATEGORY 4: SOCIAL MEDIA CONTENT & DISTRIBUTION (6 PRODUCTS)
  // ==========================================================================
  {
    id: 'social-carousel-figma-kit',
    title: 'B2B High-Contrast Carousel & Deck Figma Kit',
    slug: 'b2b-high-contrast-carousel-slide-deck-figma-kit',
    category: 'social-distribution',
    price: 47,
    formattedPrice: '$47 USD',
    agencyPrice: 97,
    formattedAgencyPrice: '$97 USD',
    badge: 'Figma Kit',
    tagline: 'Modular Figma UI kit featuring 25 customizable, high-contrast carousel layouts designed for LinkedIn and Instagram.',
    description: 'Designed specifically to stop the scroll on modern feeds. Built with Figma auto-layout, global color variables, and verified high-contrast typography that drives massive swipe-through rates.',
    features: [
      '25 distinct slide layout frameworks (Data Teardown, Framework, Quote, Step-by-Step)',
      'Full auto-layout components for effortless text and asset resizing',
      'Pre-built dark and light mode color palette library',
      'Export presets tuned for maximum LinkedIn PDF and Instagram resolution'
    ],
    deliverables: [
      { fileName: '2xcel-high-contrast-carousels.figma', format: 'FIGMA', size: '14.2 MB', description: 'Master Figma component library and slide presets' },
      { fileName: 'b2b-high-contrast-carousel-slide-deck-figma-kit-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Figma', 'LinkedIn PDF', 'Instagram Carousel'],
    upsellServiceId: 'social-distribution',
    upsellTitle: 'Monthly Social Distribution Engine',
    upsellDescription: 'Tired of designing and scheduling your own carousels? Let 2XceL produce, design, and publish your content every week.',
    sampleSnippet: {
      title: 'Slide Structure Matrix',
      language: 'text',
      code: `Slide 1: High-Contrast Polarizing Hook (48px Display)\nSlide 2: The Hidden Problem Nobody Talks About\nSlides 3-6: The Step-by-Step Architecture (1 idea per slide)\nSlide 7: Outcome Summary + Clear Call-to-Action`
    },
    rating: 4.9,
    downloadCount: 680,
    version: '2.5'
  },
  {
    id: 'social-video-hook-vault',
    title: '365-Day Short-Form Video Hook & Script Vault',
    slug: '365-day-short-form-video-hook-vault-script-frameworks',
    category: 'social-distribution',
    price: 67,
    formattedPrice: '$67 USD',
    agencyPrice: 127,
    formattedAgencyPrice: '$127 USD',
    badge: 'Best Seller',
    tagline: 'Industry-categorized Notion database featuring 365 proven 3-second opening video hooks and narrative arcs.',
    description: 'Never run out of video concepts again. Categorized across 8 B2B and local service industries, this database provides the exact first 3 seconds to capture viewer attention, followed by a tight 45-second retention script.',
    features: [
      '365 battle-tested opening hooks organized by industry and emotion trigger',
      'Word-for-word 45-second script templates with visual cut cues',
      'Audience retention optimization guidelines to defeat the 3-second drop-off',
      'Searchable Notion database with status tags and performance trackers'
    ],
    deliverables: [
      { fileName: 'video-hook-vault-database.notion', format: 'NOTION', size: 'Cloud Access', description: 'Duplicable Notion database with 365 script cards' },
      { fileName: '365-day-short-form-video-hook-vault-script-frameworks-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['TikTok', 'Instagram Reels', 'YouTube Shorts', 'Notion'],
    upsellServiceId: 'social-distribution',
    upsellTitle: 'Complete Video Production & Distribution',
    upsellDescription: 'Want studio-quality video edited and distributed across all platforms automatically? Partner with 2XceL.',
    sampleSnippet: {
      title: 'Sample High-Retention Opening Hook',
      language: 'text',
      code: `"Most business owners lose 30% of their customers right here, and they don't even know it." (Cut to visual evidence on screen immediately)`
    },
    rating: 4.9,
    downloadCount: 890,
    version: '3.0'
  },
  {
    id: 'social-repurposing-sop-notion',
    title: 'Multi-Channel Content Repurposing Hub (Notion)',
    slug: 'multi-channel-content-repurposing-sop-notion-hub',
    category: 'social-distribution',
    price: 59,
    formattedPrice: '$59 USD',
    agencyPrice: 119,
    formattedAgencyPrice: '$119 USD',
    badge: 'Notion SOP',
    tagline: 'The systematic workflow to turn 1 core podcast, video, or case study into 18 multi-platform assets.',
    description: 'Stop wasting hours creating content from scratch for each platform. This standard operating procedure walks your team through slicing long-form material into carousels, text posts, video shorts, and newsletter digests.',
    features: [
      'Step-by-step checklist for delegating content cutting to junior editors',
      'Notion editorial calendar pre-configured with multi-channel publish queues',
      'Platform-specific formatting guidelines for LinkedIn, X, and YouTube',
      'Time-saving AI transcription and summary prompt templates'
    ],
    deliverables: [
      { fileName: 'content-repurposing-engine.notion', format: 'NOTION', size: 'Cloud Access', description: 'Turnkey Notion content operations hub' },
      { fileName: 'multi-channel-content-repurposing-sop-notion-hub-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Notion', 'Descript', 'CapCut', 'Buffer'],
    upsellServiceId: 'social-distribution',
    upsellTitle: 'Hands-Free Content Publishing',
    upsellDescription: 'Hand us one raw video file each month. We deliver an entire month of omnipresent brand authority.',
    sampleSnippet: {
      title: 'Repurposing Multiplier Formula',
      language: 'text',
      code: `1 Long-Form Video (15 mins)\n-> 4 Short-Form Vertical Clips (Shorts/Reels)\n-> 2 In-Depth LinkedIn Carousel Slide Decks\n-> 3 Text Authority Posts + 1 Weekly Email Digest`
    },
    rating: 4.8,
    downloadCount: 450,
    version: '1.7'
  },
  {
    id: 'social-inbound-dm-playbook',
    title: 'Inbound Direct Message to Lead Social Playbook',
    slug: 'inbound-dm-comment-to-lead-social-playbook',
    category: 'social-distribution',
    price: 49,
    formattedPrice: '$49 USD',
    agencyPrice: 99,
    formattedAgencyPrice: '$99 USD',
    badge: 'Sales Playbook',
    tagline: 'Conversational frameworks to convert social media comments and direct messages into booked calendar calls.',
    description: 'Transform engagement into real revenue. This playbook details non-pushy message cadences that qualify prospect interest, build genuine rapport, and guide prospects to a booking link without spamming.',
    features: [
      '18 comment response templates that encourage private conversations',
      'Permission-based direct message qualifying sequences',
      'Objection handling scripts for "Just send me the info"',
      'CRM tagging guidelines for tracking social referral sources'
    ],
    deliverables: [
      { fileName: 'inbound-dm-comment-to-lead-social-playbook-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' },
      { fileName: 'dm-quick-reference-cards.notion', format: 'NOTION', size: 'Cloud Access', description: 'Swipe file for sales and community managers' }
    ],
    compatibilityTags: ['LinkedIn Sales Nav', 'Instagram DMs', 'Notion', 'HubSpot'],
    upsellServiceId: 'social-distribution',
    upsellTitle: 'Omnichannel Growth Retainer',
    upsellDescription: 'Looking for a complete growth engine? 2XceL manages your content, creative, and lead flow end-to-end.',
    sampleSnippet: {
      title: 'Permission-Based Transition Script',
      language: 'text',
      code: `"Appreciate your comment on our attribution framework! We actually put together a short checklist showing how we set it up. Mind if I drop the link over to you here?"`
    },
    rating: 4.7,
    downloadCount: 520,
    version: '2.2'
  },
  {
    id: 'social-viral-linkedin-swipe-file',
    title: 'Viral LinkedIn Authority Post Swipe File (100+)',
    slug: 'viral-linkedin-authority-post-swipe-file-100-blueprints',
    category: 'social-distribution',
    price: 57,
    formattedPrice: '$57 USD',
    agencyPrice: 117,
    formattedAgencyPrice: '$117 USD',
    badge: 'Swipe File',
    tagline: '100 proven text and image post formats that generated over 15 million organic impressions for B2B executives.',
    description: 'Establish executive thought leadership without staring at a blank screen. Includes tear-down breakdowns of why each post performed, emotional triggers, formatting spacing rules, and conversion triggers.',
    features: [
      '100 dissected LinkedIn post frameworks across 7 strategic content pillars',
      'Hook testing rules and readability formatting formulas for high reach',
      'Comment section engagement strategies that stimulate executive discussion',
      'Lead magnet distribution post templates with automated delivery triggers'
    ],
    deliverables: [
      { fileName: 'linkedin-authority-swipe-file.notion', format: 'NOTION', size: 'Cloud Access', description: 'Searchable Notion swipe database' },
      { fileName: 'viral-linkedin-authority-post-swipe-file-100-blueprints-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['LinkedIn', 'Notion', 'Buffer', 'Shield Analytics'],
    upsellServiceId: 'social-distribution',
    upsellTitle: 'Executive Brand & Social Steering',
    upsellDescription: 'Want executive ghostwriting and high-impact social media management? Partner with 2XceL.',
    sampleSnippet: {
      title: 'Contrarian Authority Hook Formula',
      language: 'text',
      code: `Line 1: Most people in [Industry] think [Common Belief] is the answer.\nLine 2: (Blank space)\nLine 3: Here is why that strategy actually costs you [Negative Outcome] every month:`
    },
    rating: 4.9,
    downloadCount: 580,
    version: '2.3'
  },
  {
    id: 'social-youtube-long-to-short-sop',
    title: 'YouTube Long-to-Short Video Repurposing Protocol',
    slug: 'youtube-long-to-short-automated-video-editing-blueprint',
    category: 'social-distribution',
    price: 77,
    formattedPrice: '$77 USD',
    agencyPrice: 147,
    formattedAgencyPrice: '$147 USD',
    badge: 'Video Workflow',
    tagline: 'Complete production workflow for editors to extract the top 5 moments from any long-form podcast or tutorial.',
    description: 'Streamline your video editing team. Provides clear rules for identifying viral moments, audio ducking presets, dynamic caption animation styles, and visual sound effects that keep viewers engaged.',
    features: [
      'Visual checklist for spotting retention peaks and punchy dialogue segments',
      'Adobe Premiere and DaVinci Resolve project template presets',
      'Dynamic caption animation guidelines tuned for 90%+ vertical completion',
      'Batch export presets for TikTok, Instagram Reels, and YouTube Shorts'
    ],
    deliverables: [
      { fileName: 'video-editing-project-presets.zip', format: 'ZIP', size: '28.4 MB', description: 'Premiere and DaVinci project templates' },
      { fileName: 'youtube-long-to-short-automated-video-editing-blueprint-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Premiere Pro', 'DaVinci Resolve', 'CapCut', 'YouTube Shorts'],
    upsellServiceId: 'social-distribution',
    upsellTitle: 'Full-Service Video Repurposing Retainer',
    upsellDescription: 'Hand us your raw footage. 2XceL turns your content into consistent, viral vertical video every week.',
    sampleSnippet: {
      title: 'Pacing Rule for Vertical Video',
      language: 'text',
      code: `Cut interval: Every 2.5 to 3.5 seconds. Alternate between A-roll punch-in zoom, relevant screen capture, and illustrative graphic b-roll.`
    },
    rating: 4.8,
    downloadCount: 390,
    version: '1.9'
  },

  // ==========================================================================
  // CATEGORY 5: VIDEO PRODUCTION & PAID MEDIA (6 PRODUCTS)
  // ==========================================================================
  {
    id: 'ads-creative-brief-testing-matrix',
    title: 'Direct-Response Ad Creative Brief & Hook Matrix',
    slug: 'direct-response-ad-creative-brief-hook-testing-matrix',
    category: 'video-paid-media',
    price: 97,
    formattedPrice: '$97 USD',
    agencyPrice: 197,
    formattedAgencyPrice: '$197 USD',
    badge: 'Testing Matrix',
    tagline: 'Google Sheets and Notion workspace tracking 3-second hook retention, creative angles, and cost per lead.',
    description: 'Eliminate wasted ad spend. This testing architecture helps you systematically test 5 distinct hooks against 3 visual styles, identifying winning creative variations before scaling your campaign budgets.',
    features: [
      'Automated creative scorecard calculating thumbstop ratio and hold rate',
      'Visual storyboard templates for briefing video editors and creators',
      'Creative fatigue indicator formulas alerting you when ads decay',
      'Standardized naming conventions for Meta and Google Ads managers'
    ],
    deliverables: [
      { fileName: 'ad-creative-testing-matrix.csv', format: 'CSV', size: '640 KB', description: 'Automated calculation spreadsheet' },
      { fileName: 'direct-response-ad-creative-brief-hook-testing-matrix-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Google Sheets'],
    upsellServiceId: 'ad-video',
    upsellTitle: 'Performance Video Production Sprint',
    upsellDescription: 'Need cinema-grade video ads written, filmed, and edited for your brand? Commission a 2XceL Growth Pack.',
    sampleSnippet: {
      title: 'Thumbstop Metric Formula',
      language: 'text',
      code: `Thumbstop Rate = (3-Second Video Plays / Total Impressions) * 100%\nBenchmark: Target > 35% on Meta Feeds. If below 25%, iterate Slide 1 hook immediately.`
    },
    rating: 4.9,
    downloadCount: 395,
    version: '2.8'
  },
  {
    id: 'ads-pre-flight-tracking-checklist',
    title: 'Paid Ad Launchpad: Pre-Flight Tracking Protocol',
    slug: 'paid-ad-launchpad-pre-flight-tracking-pixel-checklist',
    category: 'video-paid-media',
    price: 49,
    formattedPrice: '$49 USD',
    agencyPrice: 99,
    formattedAgencyPrice: '$99 USD',
    badge: 'Checklist',
    tagline: 'Step-by-step verification guide ensuring Meta, Google, and TikTok conversion tracking is bulletproof.',
    description: 'Never spend another dollar on untracked ads. This manual guides you through verifying server-side conversion tracking, deduplicating browser pixels, setting up offline conversion leads, and testing UTM attribution.',
    features: [
      'Meta Conversions API (CAPI) verification checklist',
      'Google Tag Manager container template for primary conversion events',
      'UTM parameter standardizer sheet to prevent channel misattribution',
      'Troubleshooting guide for iOS 14+ tracking signal degradation'
    ],
    deliverables: [
      { fileName: 'paid-ad-launchpad-pre-flight-tracking-pixel-checklist-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' },
      { fileName: 'gtm-primary-events-container.json', format: 'JSON', size: '95 KB', description: 'Ready-to-import Google Tag Manager container' }
    ],
    compatibilityTags: ['Google Tag Manager', 'Meta CAPI', 'Google Analytics 4', 'Shopify'],
    upsellServiceId: 'ad-video',
    upsellTitle: 'Full Paid Media Management',
    upsellDescription: 'Looking for predictable customer acquisition? Let 2XceL manage your ad campaigns with strict ROI targets.',
    sampleSnippet: {
      title: 'Standard UTM Schema',
      language: 'text',
      code: `?utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}`
    },
    rating: 4.8,
    downloadCount: 560,
    version: '1.9'
  },
  {
    id: 'ads-ugc-scripting-blueprint',
    title: 'UGC Video Ad Scripting Blueprint & Storyboards',
    slug: 'ugc-video-ad-scripting-blueprint-storyboards',
    category: 'video-paid-media',
    price: 67,
    formattedPrice: '$67 USD',
    agencyPrice: 137,
    formattedAgencyPrice: '$137 USD',
    badge: 'Best Seller',
    tagline: 'The exact briefing document used to commission high-converting creator and customer video ads.',
    description: 'Get natural, authentic customer videos without awkward scripts or retakes. This blueprint gives creators clear talking points, visual framing guidelines, and emotional beats that feel organic and convert like crazy.',
    features: [
      '15 fill-in-the-blank script frameworks for problem-solution products',
      'Creator intake and briefing template with lighting and sound rules',
      'B-roll shot checklist to guarantee editors have enough coverage',
      'Usage rights contract template for organic and paid ad licensing'
    ],
    deliverables: [
      { fileName: 'creator-briefing-blueprint.notion', format: 'NOTION', size: 'Cloud Access', description: 'Live creator briefing workspace' },
      { fileName: 'ugc-video-ad-scripting-blueprint-storyboards-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['TikTok', 'Instagram Reels', 'Notion', 'CapCut'],
    upsellServiceId: 'ad-video',
    upsellTitle: 'High-Volume Video Creative Retainer',
    upsellDescription: 'Need fresh video ad variations every month to defeat creative fatigue? Hire 2XceL for ongoing creative production.',
    sampleSnippet: {
      title: 'Visual Flow Specification',
      language: 'text',
      code: `0:00 - 0:03: The Shocking Problem (Show messy desk / broken system)\n0:03 - 0:15: The Discover Phase ("I was ready to give up until...")\n0:15 - 0:35: The Solution in Action (Screen capture or product unboxing)\n0:35 - 0:45: The Call to Action ("Get yours at the link below")`
    },
    rating: 4.9,
    downloadCount: 410,
    version: '2.3'
  },
  {
    id: 'ads-roas-recovery-calculator',
    title: 'Ad Budget Scaling & ROAS Recovery Calculator',
    slug: 'ad-budget-scaling-roas-recovery-calculator',
    category: 'video-paid-media',
    price: 79,
    formattedPrice: '$79 USD',
    agencyPrice: 159,
    formattedAgencyPrice: '$159 USD',
    badge: 'Spreadsheet',
    tagline: 'Dynamic financial model showing how much to spend per ad set based on target return and close rate.',
    description: 'Take the guesswork out of increasing your ad budget. Input your average customer value and close rate, and this model tells you your maximum allowable cost per acquisition and exactly when to scale budget tiers.',
    features: [
      'Breakeven ROAS and target profit calculation formulas',
      'Budget scaling safety thresholds to protect profit margins',
      'Multi-channel spend simulator comparing Meta, Google, and YouTube',
      'Visual payback window charts for subscription and retainer offers'
    ],
    deliverables: [
      { fileName: 'ad-budget-scaling-model.csv', format: 'CSV', size: '512 KB', description: 'Fully unlocked calculation spreadsheet' },
      { fileName: 'ad-budget-scaling-roas-recovery-calculator-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Google Sheets', 'Excel', 'Meta Ads', 'Google Ads'],
    upsellServiceId: 'ad-video',
    upsellTitle: 'Strategic Growth Sprint',
    upsellDescription: 'Scale your ad spend with confidence. Partner with 2XceL for hands-on media management.',
    sampleSnippet: {
      title: 'Scaling Threshold Rule',
      language: 'text',
      code: `IF 7-Day ROAS > Target ROAS + 20% AND Frequency < 2.2:\n  Increase budget by 15% every 72 hours.\nELSE:\n  Hold spend and deploy fresh creative hook variations.`
    },
    rating: 4.8,
    downloadCount: 330,
    version: '2.0'
  },
  {
    id: 'ads-tiktok-reels-hook-matrix',
    title: 'TikTok & Reels Hook Performance Matrix (50 Pack)',
    slug: 'paid-tiktok-reels-hook-performance-matrix-50-frameworks',
    category: 'video-paid-media',
    price: 69,
    formattedPrice: '$69 USD',
    agencyPrice: 139,
    formattedAgencyPrice: '$139 USD',
    badge: 'Hook Vault',
    tagline: '50 direct-response vertical ad hook frameworks engineered to capture mobile attention within 1.5 seconds.',
    description: 'Designed specifically for algorithmic feed feeds. Tested across e-commerce, home services, legal, and B2B SaaS campaigns to achieve sub-$1.50 cost-per-click rates and massive thumbstop velocity.',
    features: [
      '50 fill-in-the-blank video opening frameworks categorized by emotion trigger',
      'Sound design and audio trending cue cheat sheet',
      'On-screen text placement guides avoiding UI button clipping',
      'Call to action transition scripts driving instant profile and link clicks'
    ],
    deliverables: [
      { fileName: 'tiktok-reels-hooks-vault.notion', format: 'NOTION', size: 'Cloud Access', description: 'Organized Notion script matrix' },
      { fileName: 'paid-tiktok-reels-hook-performance-matrix-50-frameworks-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['TikTok Ads', 'Meta Ads', 'Notion', 'CapCut'],
    upsellServiceId: 'ad-video',
    upsellTitle: 'Paid Social Performance Management',
    upsellDescription: 'Turn clicks into customers. 2XceL manages your ad creatives, bidding strategies, and media budget.',
    sampleSnippet: {
      title: 'Visual Pattern Interrupt Hook',
      language: 'text',
      code: `"Stop scrolling if you pay more than $200 a month for [Software/Service]. Here is the exact alternative our agency uses:" (Flash side-by-side comparison)`
    },
    rating: 4.9,
    downloadCount: 470,
    version: '2.4'
  },
  {
    id: 'ads-retargeting-angle-diversity-system',
    title: 'Multi-Channel Ad Retargeting & Angle System',
    slug: 'multichannel-ad-creative-retargeting-angle-diversity-system',
    category: 'video-paid-media',
    price: 89,
    formattedPrice: '$89 USD',
    agencyPrice: 179,
    formattedAgencyPrice: '$179 USD',
    badge: 'Ad System',
    tagline: 'Strategic retargeting architecture that prevents ad fatigue by cycling testimonials, objection busters, and risk reversals.',
    description: 'Stop showing the same ad to unconverted visitors. This retargeting architecture maps 4 distinct creative angles across 14-day, 30-day, and 60-day customer consideration windows to systematically close hesitant buyers.',
    features: [
      'Day 1 to 7 FAQ and objection-clearing video scripts',
      'Day 8 to 21 Social proof, case study, and client teardown storyboards',
      'Day 22 to 60 Scarcity and limited-capacity incentive angles',
      'Audience exclusion rules in Meta and Google Ads to eliminate wasted spend'
    ],
    deliverables: [
      { fileName: 'multichannel-ad-creative-retargeting-angle-diversity-system-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' },
      { fileName: 'retargeting-campaign-builder.csv', format: 'CSV', size: '380 KB', description: 'Budget and audience allocation spreadsheet' }
    ],
    compatibilityTags: ['Meta Ads', 'Google Display', 'YouTube Ads', 'AdRoll'],
    upsellServiceId: 'ad-video',
    upsellTitle: 'Enterprise Media Buying Retainer',
    upsellDescription: 'Maximize customer conversion across the full buyer journey with 2XceL full-funnel media buying.',
    sampleSnippet: {
      title: 'Day 14 Retargeting Script',
      language: 'text',
      code: `"Still considering our Growth Sprint? Here are the 3 most common questions founders ask before booking their diagnostic call:"`
    },
    rating: 4.8,
    downloadCount: 310,
    version: '2.0'
  },

  // ==========================================================================
  // CATEGORY 6: ENTERPRISE MARKETING STRATEGY (6 PRODUCTS)
  // ==========================================================================
  {
    id: 'strategy-offer-architecture-simulator',
    title: 'High-Ticket Offer Architecture Financial Model',
    slug: 'enterprise-high-ticket-offer-architecture-simulator',
    category: 'enterprise-strategy',
    price: 147,
    formattedPrice: '$147 USD',
    agencyPrice: 297,
    formattedAgencyPrice: '$297 USD',
    badge: 'Financial Model',
    tagline: 'Dynamic financial model spreadsheet that calculates customer payback windows, LTV, and profit margins.',
    description: 'Transform low-margin services into irresistible, high-margin enterprise packages. Calculate cash flow projections, gross margin per deliverable, and payback schedules across 3 pricing tiers.',
    features: [
      'Packaging simulator comparing flat-fee, monthly retainer, and performance models',
      'Cash collection acceleration formulas with upfront deposit modeling',
      'Fulfillment capacity and contractor cost forecasting',
      'Ready-to-present executive financial deck slide deck'
    ],
    deliverables: [
      { fileName: 'high-ticket-offer-simulator.csv', format: 'CSV', size: '820 KB', description: 'Advanced financial model template' },
      { fileName: 'enterprise-high-ticket-offer-architecture-simulator-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Google Sheets', 'Excel', 'Keynote', 'PowerPoint'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'Fractional CMO & Strategy Sprint',
    upsellDescription: 'Want executive leadership to overhaul your pricing, positioning, and sales pipeline? Book the 6-Module Strategic Blueprint.',
    sampleSnippet: {
      title: 'Payback Velocity Metric',
      language: 'text',
      code: `Customer Payback Months = CAC / (Monthly Gross Margin * Gross Margin %)\nTarget for B2B Retainers: Sub-60 day payback to maintain positive working capital.`
    },
    rating: 5.0,
    downloadCount: 285,
    version: '3.5'
  },
  {
    id: 'strategy-90-day-ops-sprint-board',
    title: '90-Day Marketing Operations Sprint Board (Notion)',
    slug: '90-day-marketing-operations-sprint-board',
    category: 'enterprise-strategy',
    price: 67,
    formattedPrice: '$67 USD',
    agencyPrice: 137,
    formattedAgencyPrice: '$137 USD',
    badge: 'Sprint Board',
    tagline: 'Turnkey ClickUp, Notion, and Asana board template pre-loaded with standard operating procedures and review agendas.',
    description: 'Bring order to marketing chaos. This turnkey project management board organizes campaigns into 2-week sprints, tracks deliverable deadlines, and includes pre-written weekly leadership sync agendas.',
    features: [
      'Pre-populated with 60 standard marketing operating tasks across 6 functional pillars',
      'Weekly executive review agenda and scorecard layout',
      'Bottleneck identification board with blocked item escalation tags',
      'Cross-platform import files for Notion, ClickUp, and Asana'
    ],
    deliverables: [
      { fileName: 'marketing-sprint-board.notion', format: 'NOTION', size: 'Cloud Access', description: 'Duplicable workspace with sprint cadences' },
      { fileName: '90-day-marketing-operations-sprint-board-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Notion', 'ClickUp', 'Asana', 'Monday.com'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'Strategic CMO Architecture',
    upsellDescription: 'Align your marketing initiatives directly with revenue targets with 2XceL Strategic CMO advisory.',
    sampleSnippet: {
      title: 'Weekly Sync Agenda',
      language: 'text',
      code: `1. Financial Scorecard Review (Ad Spend, Inbound Deals, Revenue Booked)\n2. Sprint Velocity (Completed deliverables vs Planned)\n3. Critical Obstacles & Executive Unblocking Decisions`
    },
    rating: 4.8,
    downloadCount: 490,
    version: '2.1'
  },
  {
    id: 'strategy-b2b-client-acquisition-playbook',
    title: 'B2B Client Acquisition Sales Playbook & Pipeline',
    slug: 'b2b-client-acquisition-sales-playbook-cold-outreach-system',
    category: 'enterprise-strategy',
    price: 89,
    formattedPrice: '$89 USD',
    agencyPrice: 179,
    formattedAgencyPrice: '$179 USD',
    badge: 'Best Seller',
    tagline: 'The complete sales script, discovery questionnaire, and proposal framework that closes high-ticket retainers.',
    description: 'Never stumble through another discovery call. This playbook provides the exact question progression to uncover client pain, quantify their cost of inaction, and present non-negotiable enterprise proposals.',
    features: [
      '12-question diagnostic framework that exposes client revenue leakages',
      'Objection handling scripts for "Your price is too high" and "We need to think about it"',
      'One-page high-converting proposal structure template',
      'Multi-touch follow-up email cadences with high open rates'
    ],
    deliverables: [
      { fileName: 'b2b-client-acquisition-sales-playbook-cold-outreach-system-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' },
      { fileName: 'proposal-one-pager-template.docx', format: 'PDF', size: '420 KB', description: 'Clean executive proposal layout' }
    ],
    compatibilityTags: ['Notion', 'Google Docs', 'HubSpot', 'Pipedrive'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'Enterprise Growth Advisory',
    upsellDescription: 'Close more high-ticket deals with structured positioning and executive sales strategy.',
    sampleSnippet: {
      title: 'Cost of Inaction Question',
      language: 'text',
      code: `"If we look at your current lead drop-off rate, you are losing approximately $40,000 every single month. What happens if this continues unaddressed for another two quarters?"`
    },
    rating: 4.9,
    downloadCount: 375,
    version: '2.6'
  },
  {
    id: 'strategy-client-portal-retention-template',
    title: 'Agency Client Onboarding & Retention Portal Spec',
    slug: 'agency-client-onboarding-retention-portal-template',
    category: 'enterprise-strategy',
    price: 97,
    formattedPrice: '$97 USD',
    agencyPrice: 197,
    formattedAgencyPrice: '$197 USD',
    badge: 'Portal Template',
    tagline: 'Professional client portal workspace that eliminates chaotic email threads and boosts long-term client retention.',
    description: 'Create an incredible first impression from day one. Provide your enterprise clients with a single branded hub where they can find meeting recordings, live campaign metrics, project deliverables, and billing records.',
    features: [
      'Branded client intake questionnaire gathering all brand assets and logins',
      'Deliverable review and approval system with timestamped feedback logs',
      'Live metric snapshot board linking directly to Google Looker Studio',
      'Quarterly business review (QBR) presentation template'
    ],
    deliverables: [
      { fileName: 'client-retention-portal.notion', format: 'NOTION', size: 'Cloud Access', description: 'Duplicable enterprise client workspace' },
      { fileName: 'agency-client-onboarding-retention-portal-template-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Notion', 'Looker Studio', 'Google Drive', 'Slack'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'Full-Service Marketing Partnership',
    upsellDescription: 'Experience seamless agency collaboration and high-level strategy backed by 2XceL execution.',
    sampleSnippet: {
      title: 'Client Milestone Communication',
      language: 'text',
      code: `"Welcome to 2XceL. Your dedicated portal contains your real-time project timeline, technical audit deliverables, and live analytics dashboard. Next milestone update scheduled for Thursday."`
    },
    rating: 4.9,
    downloadCount: 310,
    version: '2.4'
  },
  {
    id: 'strategy-fractional-cmo-playbook',
    title: 'Fractional CMO 100-Day Strategic Growth Playbook',
    slug: 'fractional-cmo-100-day-executive-strategic-playbook',
    category: 'enterprise-strategy',
    price: 197,
    formattedPrice: '$197 USD',
    agencyPrice: 397,
    formattedAgencyPrice: '$397 USD',
    badge: 'Executive SOP',
    tagline: 'The complete diagnostic framework used to audit, restructure, and scale marketing departments in the first 100 days.',
    description: 'Written for marketing directors, consultants, and founders. Outlines the 4-phase audit protocol to evaluate agency vendor spend, audit martech bloat, align attribution models, and establish reliable customer growth.',
    features: [
      'Days 1 to 30: Diagnostic audit protocol inspecting CRM pipelines, CAC, and ad spend waste',
      'Days 31 to 60: Offer repositioning, pricing packaging, and conversion bottlenecks fixes',
      'Days 61 to 90: Campaign scaling rules and team accountability scorecards',
      'Day 100 Board of Directors executive summary deck template'
    ],
    deliverables: [
      { fileName: 'fractional-cmo-100-day-executive-strategic-playbook-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' },
      { fileName: 'vendor-audit-scorecard.csv', format: 'CSV', size: '540 KB', description: 'Vendor and software evaluation spreadsheet' }
    ],
    compatibilityTags: ['Notion', 'Google Slides', 'Excel', 'Keynote'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'Fractional CMO Retainer',
    upsellDescription: 'Bring veteran executive leadership to your growth steering committee. Commission 2XceL Fractional CMO services.',
    sampleSnippet: {
      title: 'First 30 Days Audit Deliverable',
      language: 'text',
      code: `Deliverable: The Martech & Vendor Spend Audit. Identify duplicate software subscriptions, low-efficiency agencies, and untracked ad budgets to immediately recover 15-25% of operating capital.`
    },
    rating: 5.0,
    downloadCount: 240,
    version: '3.1'
  },
  {
    id: 'strategy-value-proposition-moat-matrix',
    title: 'Value Proposition & Competitive Moat Matrix',
    slug: 'enterprise-value-proposition-competitive-moat-matrix',
    category: 'enterprise-strategy',
    price: 79,
    formattedPrice: '$79 USD',
    agencyPrice: 159,
    formattedAgencyPrice: '$159 USD',
    badge: 'Strategy Matrix',
    tagline: 'Systematic positioning matrix designed to differentiate your company from low-cost competitors and establish defensibility.',
    description: 'Escape the commodity trap. This strategic matrix helps you uncover your company unique structural advantages (speed, proprietary software, guarantees, or specialized vertical focus) and turn them into unassailable moats.',
    features: [
      '4-quadrant competitive positioning mapping exercise',
      'Proprietary mechanism naming and IP packaging worksheet',
      'Risk-reversal guarantee architecture blueprint with financial guardrails',
      'Elevator pitch and executive briefing soundbite templates'
    ],
    deliverables: [
      { fileName: 'value-proposition-matrix.notion', format: 'NOTION', size: 'Cloud Access', description: 'Duplicable strategy workbook' },
      { fileName: 'enterprise-value-proposition-competitive-moat-matrix-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Notion', 'Google Docs', 'Miro', 'PowerPoint'],
    upsellServiceId: 'enterprise-strategy',
    upsellTitle: 'Strategic Brand Positioning Sprint',
    upsellDescription: 'Position your business as the category authority with 2XceL strategic offer architecture.',
    sampleSnippet: {
      title: 'Proprietary Mechanism Formula',
      language: 'text',
      code: `Formula: [Unique Engineering Process] + [Quantified Business Outcome] = Defensible Agency Asset (e.g. 2XceL Tri-Channel Revenue Engine)`
    },
    rating: 4.8,
    downloadCount: 320,
    version: '1.9'
  },

  // ==========================================================================
  // CATEGORY 7: AUTOMATIONS & WORKFLOWS (6 PRODUCTS)
  // ==========================================================================
  {
    id: 'auto-lead-triage-sms-blueprint',
    title: '5-Minute Lead Triage & Instant SMS Notification',
    slug: '5-minute-lead-triage-instant-sms-notification-blueprint',
    category: 'automation',
    price: 127,
    formattedPrice: '$127 USD',
    agencyPrice: 247,
    formattedAgencyPrice: '$247 USD',
    badge: 'Best Seller',
    tagline: 'Ready-to-import automation file (Make or Zapier blueprint JSON) catching web forms and triggering instant SMS alerts.',
    description: 'Speed to lead is the number one predictor of closing a new customer. When a prospect submits a form, this blueprint routes their details, checks for duplicates, creates a CRM deal, and texts the on-call rep in under 15 seconds.',
    features: [
      'Importable JSON scenario file ready to upload into Make.com in 1 click',
      'Duplicate submission filtering to protect CRM database integrity',
      'Multi-carrier SMS dispatch formatting via Twilio or standard webhooks',
      'Fallback email notification branch if phone service experiences delay'
    ],
    deliverables: [
      { fileName: 'lead-triage-make-blueprint.json', format: 'JSON', size: '145 KB', description: 'Complete Make.com scenario blueprint' },
      { fileName: '5-minute-lead-triage-instant-sms-notification-blueprint-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Make.com', 'Zapier', 'Twilio', 'GoHighLevel', 'HubSpot'],
    upsellServiceId: 'automations-workflows',
    upsellTitle: 'Complete Enterprise Automation Architecture',
    upsellDescription: 'Need custom cloud middleware, two-way accounting sync, and automated billing built into your software stack? Partner with 2XceL.',
    sampleSnippet: {
      title: 'Make.com Scenario Node Spec',
      language: 'json',
      code: `{\n  "subflow": "LeadIngestion",\n  "nodes": [\n    { "type": "CustomWebhook", "name": "CatchFormSubmission" },\n    { "type": "CRMFilter", "name": "CheckDuplicateEmail" },\n    { "type": "TwilioSMS", "name": "DispatchInstantRepAlert" },\n    { "type": "SlackNotification", "name": "PostInboundDealRoom" }\n  ]\n}`
    },
    rating: 4.9,
    downloadCount: 620,
    version: '3.1'
  },
  {
    id: 'auto-client-onboarding-folder-generator',
    title: 'Client Onboarding Automated Folder Generator',
    slug: 'new-client-onboarding-automated-folder-generator',
    category: 'automation',
    price: 97,
    formattedPrice: '$97 USD',
    agencyPrice: 197,
    formattedAgencyPrice: '$197 USD',
    badge: 'Make.com JSON',
    tagline: 'Importable workflow provisioning cloud folders, welcome emails, and team chat channels upon invoice payment.',
    description: 'Eliminate 45 minutes of manual admin work every time you sign a new client. This workflow triggers the moment an invoice settles, generating folder hierarchies, sharing access permissions, and creating project channels.',
    features: [
      'Automatic Google Drive folder tree generation with pre-populated templates',
      'Slack channel provisioning and automatic client manager invitation',
      'Welcome email dispatch with unique client portal credentials',
      'Stripe and PayPal invoice settlement webhook listener logic'
    ],
    deliverables: [
      { fileName: 'client-onboarding-scenario.json', format: 'JSON', size: '190 KB', description: 'Make.com blueprint file' },
      { fileName: 'new-client-onboarding-automated-folder-generator-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Make.com', 'Google Drive', 'Slack', 'Stripe', 'PayPal'],
    upsellServiceId: 'automations-workflows',
    upsellTitle: 'Bespoke Workflow Engineering',
    upsellDescription: 'Automate manual business processes across your entire organization with 2XceL custom workflow engineering.',
    sampleSnippet: {
      title: 'Folder Structure Generation Rule',
      language: 'text',
      code: `Root: [ClientName] - 2XceL Architecture Vault\n  ├── 01_Brand_Assets & Guidelines\n  ├── 02_Campaign_Deliverables & Creative\n  ├── 03_Weekly_Performance_Reports\n  └── 04_Contracts & Invoicing Records`
    },
    rating: 4.8,
    downloadCount: 440,
    version: '2.0'
  },
  {
    id: 'auto-multi-rail-reconciliation-flow',
    title: 'Multi-Rail Payment Reconciliation Flow (Make JSON)',
    slug: 'multi-rail-payment-reconciliation-flow-make-json',
    category: 'automation',
    price: 149,
    formattedPrice: '$149 USD',
    agencyPrice: 299,
    formattedAgencyPrice: '$299 USD',
    badge: 'Finance Flow',
    tagline: 'Automated scenario reconciling PayPal, Stripe, and crypto payments into a single Google Sheets ledger.',
    description: 'Never lose track of cross-platform revenue again. This scenario aggregates transactions from PayPal, credit cards, and cryptocurrency wallets into a unified, reconciled ledger with automatic fee deductions and currency conversion.',
    features: [
      'Multi-rail transaction listener covering PayPal, Stripe, and Coinbase',
      'Automatic processing fee deduction and net revenue calculation',
      'Real-time foreign exchange conversion into USD',
      'Discrepancy and failed payout alerting via private manager channel'
    ],
    deliverables: [
      { fileName: 'payment-reconciliation-blueprint.json', format: 'JSON', size: '280 KB', description: 'Make.com multi-rail accounting scenario' },
      { fileName: 'reconciliation-ledger-template.csv', format: 'CSV', size: '480 KB', description: 'Formatted accounting spreadsheet' }
    ],
    compatibilityTags: ['Make.com', 'PayPal', 'Stripe', 'Coinbase', 'QuickBooks'],
    upsellServiceId: 'automations-workflows',
    upsellTitle: 'Financial Operations Automation',
    upsellDescription: 'Scale your financial infrastructure without administrative bloat. Partner with 2XceL for custom fintech workflows.',
    sampleSnippet: {
      title: 'Ledger Entry Calculation',
      language: 'text',
      code: `Net Settled = Gross Amount - Processor Fee - Interchange Tax\nCurrency = Standardized to Base Operating Currency (USD) via live exchange index.`
    },
    rating: 4.9,
    downloadCount: 260,
    version: '1.9'
  },
  {
    id: 'auto-missed-call-sms-recovery-engine',
    title: 'Missed Call & Inactive Lead Instant SMS Recovery',
    slug: 'missed-call-inactive-lead-instant-sms-recovery-engine',
    category: 'automation',
    price: 119,
    formattedPrice: '$119 USD',
    agencyPrice: 239,
    formattedAgencyPrice: '$239 USD',
    badge: 'Recovery Engine',
    tagline: 'Instant SMS response engine that re-engages missed phone calls within 30 seconds to recover lost inquiries.',
    description: 'Over 60% of callers who reach voicemail hang up and immediately call a competitor. This workflow detects an unanswered or busy call, instantly fires a friendly SMS asking how to help, and captures their inquiry.',
    features: [
      'Unanswered call detection triggers for VoIP and PBX systems',
      'Conversational SMS auto-responder collecting service address and timeline',
      'Re-activation sequences for leads that went silent over 30 days ago',
      'Opt-out compliance filters supporting STOP and UNSUBSCRIBE regulations'
    ],
    deliverables: [
      { fileName: 'missed-call-recovery-blueprint.json', format: 'JSON', size: '165 KB', description: 'Make / Zapier automation blueprint' },
      { fileName: 'multi-rail-payment-reconciliation-flow-make-json-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Twilio', 'Make.com', 'Zapier', 'GoHighLevel'],
    upsellServiceId: 'automations-workflows',
    upsellTitle: 'Complete AI Voice & SMS Infrastructure',
    upsellDescription: 'Eliminate missed business permanently with 2XceL integrated AI voice answering and SMS workflows.',
    sampleSnippet: {
      title: 'Automated Instant SMS Script',
      language: 'text',
      code: `"Hi! Sorry we missed your call at 2XceL. Our team is currently on the other line. How can we assist you today? Text back and we will jump on it right away!"`
    },
    rating: 5.0,
    downloadCount: 510,
    version: '2.5'
  },
  {
    id: 'auto-lead-enrichment-apollo-pipeline',
    title: 'Lead Enrichment Pipeline (Apollo & Clearbit Flow)',
    slug: 'lead-enrichment-apollo-clearbit-pipeline-scenario-make-json',
    category: 'automation',
    price: 137,
    formattedPrice: '$137 USD',
    agencyPrice: 267,
    formattedAgencyPrice: '$267 USD',
    badge: 'Enrichment Flow',
    tagline: 'Scenario catching raw form submissions and enriching them with employee count, funding, and tech stack data.',
    description: 'Arm your sales representatives with enterprise intelligence before they pick up the phone. When an email enters your pipeline, this blueprint queries Apollo or Clearbit, appends verified company data, and posts a comprehensive briefing into team chat.',
    features: [
      'Automatic company domain parsing and tech stack detection',
      'Employee count, revenue bracket, and industry classification enrichment',
      'Dynamic routing assigning enterprise-tier leads to senior partners',
      'Pre-formatted executive summary card dispatched to Slack or Microsoft Teams'
    ],
    deliverables: [
      { fileName: 'lead-enrichment-blueprint.json', format: 'JSON', size: '220 KB', description: 'Make.com scenario blueprint' },
      { fileName: 'lead-enrichment-apollo-clearbit-pipeline-scenario-make-json-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Make.com', 'Apollo.io', 'Clearbit', 'Slack', 'HubSpot'],
    upsellServiceId: 'automations-workflows',
    upsellTitle: 'Custom CRM Middleware Architecture',
    upsellDescription: 'Automate your entire prospecting and client enrichment workflow with 2XceL automation engineering.',
    sampleSnippet: {
      title: 'Enrichment Filter Logic',
      language: 'json',
      code: `{\n  "condition": "company.employeeCount >= 25",\n  "actions": [\n    { "setDealStage": "HighValueEnterpriseProspect" },\n    { "notifyChannel": "vip-deals-room" }\n  ]\n}`
    },
    rating: 4.9,
    downloadCount: 290,
    version: '2.1'
  },
  {
    id: 'auto-slack-deal-room-webhook',
    title: 'Real-Time Slack Sales Deal Room & VIP Webhook',
    slug: 'realtime-slack-sales-deal-room-vip-alert-webhook-blueprint',
    category: 'automation',
    price: 89,
    formattedPrice: '$89 USD',
    agencyPrice: 179,
    formattedAgencyPrice: '$179 USD',
    badge: 'Slack Webhook',
    tagline: 'Automated deal room creator that posts real-time client activity, meeting recordings, and proposal opens.',
    description: 'Keep your entire growth team aligned. When a new prospect books a call or opens an invoice proposal, this scenario posts a rich interactive message in your Slack deal room with one-click CRM shortcuts.',
    features: [
      'Interactive Slack Block Kit notification cards with formatted buttons',
      'Proposal view alerts letting reps know when clients are reviewing quotes',
      'Automated Google Meet recording link archival to CRM deals',
      'Team celebration alerts with custom sound effects upon deal closing'
    ],
    deliverables: [
      { fileName: 'slack-deal-room-blueprint.json', format: 'JSON', size: '175 KB', description: 'Make.com scenario file' },
      { fileName: 'slack-block-kit-templates.json', format: 'JSON', size: '85 KB', description: 'Clean JSON Block Kit card layouts' }
    ],
    compatibilityTags: ['Make.com', 'Slack', 'HubSpot', 'Pipedrive'],
    upsellServiceId: 'automations-workflows',
    upsellTitle: 'Internal Operations Automation',
    upsellDescription: 'Eliminate internal communication friction and scale your team velocity with 2XceL custom workflows.',
    sampleSnippet: {
      title: 'Slack Block Kit Action Spec',
      language: 'json',
      code: `{\n  "type": "actions",\n  "elements": [\n    { "type": "button", "text": { "type": "plain_text", "text": "Open CRM Deal" }, "url": "{{deal.url}}" },\n    { "type": "button", "text": { "type": "plain_text", "text": "View Call Notes" }, "url": "{{meeting.url}}" }\n  ]\n}`
    },
    rating: 4.8,
    downloadCount: 380,
    version: '1.8'
  },

  // ==========================================================================
  // CATEGORY 8: BUSINESS INTELLIGENCE & REPORTING (6 PRODUCTS)
  // ==========================================================================
  {
    id: 'bi-looker-studio-kpi-dashboard',
    title: 'Executive Real-Time Marketing KPI Dashboard',
    slug: 'executive-real-time-marketing-kpi-dashboard-looker-studio',
    category: 'bi-templates',
    price: 197,
    formattedPrice: '$197 USD',
    agencyPrice: 397,
    formattedAgencyPrice: '$397 USD',
    badge: 'Looker Studio',
    tagline: 'One-click Google Looker Studio dashboard template connecting GA4, Google Search Console, and ad networks.',
    description: 'Give leadership total clarity in 60 seconds. This Looker Studio dashboard brings blended revenue, advertising return on investment, organic search traffic, and conversion rates into a single elegant executive display.',
    features: [
      'One-click template copy: connect your own accounts in under 5 minutes',
      'Cross-channel blended customer acquisition cost (CAC) calculations',
      'Visual timeline showing marketing spend vs actual booked revenue',
      'Mobile-optimized executive view for quick smartphone checks'
    ],
    deliverables: [
      { fileName: 'looker-studio-dashboard-template.looker', format: 'LOOKER', size: 'Direct Link', description: 'One-click duplicable Looker Studio template' },
      { fileName: 'realtime-slack-sales-deal-room-vip-alert-webhook-blueprint-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Google Looker Studio', 'GA4', 'Meta Ads', 'Google Ads'],
    upsellServiceId: 'business-intelligence',
    upsellTitle: 'Custom Business Intelligence Portal',
    upsellDescription: 'Want a 24/7 custom-branded client portal on your own domain with automated client reports? Deploy the full 2XceL BI Portal.',
    sampleSnippet: {
      title: 'Blended Metric Field Formula',
      language: 'text',
      code: `Blended ROAS = Total Tracked Revenue / (Meta Spend + Google Spend + TikTok Spend)\nTarget Healthy Multiplier: > 4.2x Blended Return`
    },
    rating: 5.0,
    downloadCount: 670,
    version: '4.2'
  },
  {
    id: 'bi-monthly-client-report-generator',
    title: 'Monthly Client Performance Marketing Report Deck',
    slug: 'monthly-client-marketing-report-generator',
    category: 'bi-templates',
    price: 49,
    formattedPrice: '$49 USD',
    agencyPrice: 99,
    formattedAgencyPrice: '$99 USD',
    badge: 'Client Deck',
    tagline: 'Reusable Google Slides and Canva presentation deck for presenting monthly marketing performance to leadership.',
    description: 'Transform raw data into a compelling executive narrative. This 16-slide presentation deck is designed to highlight marketing wins, explain optimization decisions, and outline the upcoming month strategy with zero confusion.',
    features: [
      '16 clean, high-contrast slide layouts with pre-formatted charts and KPI cards',
      'Executive summary slide translating technical metrics into plain business revenue',
      'Upcoming month roadmap and budget allocation framework',
      'Available in both Google Slides and Canva formats for quick editing'
    ],
    deliverables: [
      { fileName: 'executive-client-report.slides', format: 'SLIDES', size: 'Direct Link', description: 'Duplicable Google Slides and Canva deck' },
      { fileName: 'monthly-client-marketing-report-generator-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Google Slides', 'Canva', 'PowerPoint', 'PDF'],
    upsellServiceId: 'business-intelligence',
    upsellTitle: 'Enterprise Analytics Retainer',
    upsellDescription: 'Let 2XceL deliver automated, executive-ready performance reporting for your leadership team every single month.',
    sampleSnippet: {
      title: 'Slide Executive Summary Structure',
      language: 'text',
      code: `1. Topline Revenue Generated This Month\n2. Key Acquisition Channel Performance (Ad Spend, Inbound Calls, Web Leads)\n3. Top 3 Strategic Wins & Lessons Learned\n4. Projected High-Priority Initiatives for Next Month`
    },
    rating: 4.8,
    downloadCount: 540,
    version: '2.1'
  },
  {
    id: 'bi-multi-touch-attribution-spreadsheet',
    title: 'Multi-Touch Attribution & Customer LTV Model',
    slug: 'multi-touch-attribution-customer-ltv-spreadsheet-engine',
    category: 'bi-templates',
    price: 129,
    formattedPrice: '$129 USD',
    agencyPrice: 259,
    formattedAgencyPrice: '$259 USD',
    badge: 'Attribution Model',
    tagline: 'Comprehensive financial spreadsheet modeling first-touch, last-touch, and linear attribution across channels.',
    description: 'Stop relying on biased single-platform attribution. This spreadsheet model distributes revenue credit fairly across organic search, paid social, email marketing, and direct outreach to identify your true customer growth engines.',
    features: [
      'Side-by-side comparison of first-touch, last-touch, and time-decay attribution models',
      'Customer lifetime value cohort analysis by initial acquisition channel',
      'Customer churn rate and repeat purchase interval forecasting',
      'Automated summary graphs ready for investor and leadership presentations'
    ],
    deliverables: [
      { fileName: 'multi-touch-attribution-model.csv', format: 'CSV', size: '920 KB', description: 'Unlocked multi-tab spreadsheet model' },
      { fileName: 'multi-touch-attribution-customer-ltv-spreadsheet-engine-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Google Sheets', 'Excel', 'HubSpot', 'Salesforce'],
    upsellServiceId: 'business-intelligence',
    upsellTitle: 'Attribution & Intelligence Architecture',
    upsellDescription: 'Deploy advanced server-side attribution modeling with 2XceL enterprise analytics engineering.',
    sampleSnippet: {
      title: 'Attribution Weight Formula',
      language: 'text',
      code: `Linear Attribution = Total Revenue / Touchpoint Count\nTime Decay Weight = 2 ^ (-Days Before Conversion / Half Life (7 Days))`
    },
    rating: 4.9,
    downloadCount: 310,
    version: '3.0'
  },
  {
    id: 'bi-cac-pipeline-velocity-tracker',
    title: 'Blended CAC & Sales Pipeline Velocity Tracker',
    slug: 'agency-blended-cac-pipeline-velocity-tracker',
    category: 'bi-templates',
    price: 89,
    formattedPrice: '$89 USD',
    agencyPrice: 179,
    formattedAgencyPrice: '$179 USD',
    badge: 'Best Seller',
    tagline: 'Sales pipeline scorecard measuring opportunity velocity, stage drop-offs, and true customer acquisition cost.',
    description: 'Understand exactly how fast deals move through your sales pipeline. Input your stage conversion numbers and deal sizes to track sales cycle length, pipeline velocity, and revenue forecasts with surgical precision.',
    features: [
      'Automated pipeline velocity formula calculating daily dollar throughput',
      'Deal stage drop-off heat map identifying sales friction points',
      'Rep-by-rep close rate and average sales cycle tracker',
      'Quarterly revenue projection model based on active pipeline value'
    ],
    deliverables: [
      { fileName: 'pipeline-velocity-tracker.csv', format: 'CSV', size: '610 KB', description: 'Automated sales velocity spreadsheet' },
      { fileName: 'agency-blended-cac-pipeline-velocity-tracker-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Google Sheets', 'Excel', 'Pipedrive', 'HubSpot CRM'],
    upsellServiceId: 'business-intelligence',
    upsellTitle: 'Revenue Operations Advisory',
    upsellDescription: 'Accelerate your deal flow and streamline your customer journey with 2XceL revenue operations consulting.',
    sampleSnippet: {
      title: 'Pipeline Velocity Formula',
      language: 'text',
      code: `Pipeline Velocity = (# Active Qualified Deals * Win Rate % * Average Deal Size) / Sales Cycle Days\nMetric: Expresses the dollar value generated per day from your active pipeline.`
    },
    rating: 4.8,
    downloadCount: 345,
    version: '2.2'
  },
  {
    id: 'bi-omnichannel-roas-dashboard',
    title: 'Omnichannel Customer Journey & Blended ROAS Board',
    slug: 'blended-omnichannel-customer-journey-roas-looker-studio-dashboard',
    category: 'bi-templates',
    price: 187,
    formattedPrice: '$187 USD',
    agencyPrice: 377,
    formattedAgencyPrice: '$377 USD',
    badge: 'Looker Studio',
    tagline: 'Enterprise Looker Studio template unifying Meta Ads, Google Ads, TikTok Ads, and Shopify/Stripe revenue into a single view.',
    description: 'Stop switching between 5 ad managers. This unified dashboard calculates true blended advertising return, cross-network customer journey paths, and warns you when cost per acquisition spikes in any individual market.',
    features: [
      'Cross-network blended ROAS calculation linking directly to Stripe or Shopify revenue',
      'Real-time cost per lead and cost per qualified booked call tracker',
      'Automated daily budget allocation recommendations based on channel margin',
      'Visual trend charts comparing month-over-month customer acquisition efficiency'
    ],
    deliverables: [
      { fileName: 'omnichannel-roas-template.looker', format: 'LOOKER', size: 'Direct Link', description: 'One-click duplicable Looker Studio dashboard' },
      { fileName: 'blended-omnichannel-customer-journey-roas-looker-studio-dashboard-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Looker Studio', 'Meta Ads', 'Google Ads', 'TikTok Ads', 'Stripe'],
    upsellServiceId: 'business-intelligence',
    upsellTitle: 'Enterprise BI Command Center',
    upsellDescription: 'Gain surgical clarity over your ad performance with 2XceL custom reporting architecture.',
    sampleSnippet: {
      title: 'Blended Efficiency Ratio',
      language: 'text',
      code: `MER (Marketing Efficiency Ratio) = Total Revenue / Total Ad Spend\nTarget: > 4.5x for scalable B2B service agencies.`
    },
    rating: 5.0,
    downloadCount: 410,
    version: '3.2'
  },
  {
    id: 'bi-client-retention-mrr-waterfall',
    title: 'Client Retention, Churn Prevention & MRR Model',
    slug: 'client-retention-churn-prevention-mrr-waterfall-model',
    category: 'bi-templates',
    price: 119,
    formattedPrice: '$119 USD',
    agencyPrice: 239,
    formattedAgencyPrice: '$239 USD',
    badge: 'Finance Model',
    tagline: 'Financial spreadsheet modeling net revenue retention, expansion revenue, and customer churn forecasting.',
    description: 'Protect and grow your recurring revenue base. This financial model decomposes monthly recurring revenue into New MRR, Expansion MRR, Contraction MRR, and Churned MRR to uncover your true organic growth velocity.',
    features: [
      'MRR waterfall accounting model with visual cohort retention curves',
      'Net Revenue Retention (NRR) and Gross Revenue Retention (GRR) automated calculations',
      'Early-warning churn indicator scorecard identifying at-risk accounts',
      'Executive financial presentation charts formatted for board meetings'
    ],
    deliverables: [
      { fileName: 'mrr-waterfall-retention-model.csv', format: 'CSV', size: '780 KB', description: 'Full financial spreadsheet model' },
      { fileName: 'client-retention-churn-prevention-mrr-waterfall-model-installation-guide.pdf', format: 'PDF', size: '12 KB', description: 'Branded 2XceL enterprise installation and deployment guide' }
    ],
    compatibilityTags: ['Google Sheets', 'Excel', 'Stripe Billing', 'Chargebee'],
    upsellServiceId: 'business-intelligence',
    upsellTitle: 'Revenue Operations & Financial Architecture',
    upsellDescription: 'Boost customer lifetime value and eliminate revenue leaks with 2XceL financial operations consulting.',
    sampleSnippet: {
      title: 'Net Revenue Retention Formula',
      language: 'text',
      code: `NRR = (Starting MRR + Expansion - Contraction - Churn) / Starting MRR * 100%\nHealthy Target: > 105% indicating organic revenue expansion without new ad spend.`
    },
    rating: 4.8,
    downloadCount: 295,
    version: '2.1'
  }
];

export function getProductsByCategory(category: DigitalProductCategory): DigitalProduct[] {
  if (category === 'all') {
    return DIGITAL_PRODUCTS;
  }
  return DIGITAL_PRODUCTS.filter(product => product.category === category);
}

export function getProductById(id: string): DigitalProduct | undefined {
  return DIGITAL_PRODUCTS.find(product => product.id === id);
}

export function searchProducts(query: string, category: DigitalProductCategory = 'all'): DigitalProduct[] {
  const normalizedQuery = query.toLowerCase().trim();
  const pool = getProductsByCategory(category);
  
  if (!normalizedQuery) {
    return pool;
  }
  
  return pool.filter(product => 
    product.title.toLowerCase().includes(normalizedQuery) ||
    product.tagline.toLowerCase().includes(normalizedQuery) ||
    product.description.toLowerCase().includes(normalizedQuery) ||
    product.compatibilityTags?.some(tag => tag.toLowerCase().includes(normalizedQuery)) ||
    product.features.some(feature => feature.toLowerCase().includes(normalizedQuery))
  );
}
