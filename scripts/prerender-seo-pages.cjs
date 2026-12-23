const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '..', 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Please run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(indexHtmlPath, 'utf8');

const baseOrganizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": "https://2xcel.net/#organization",
  "name": "2XceL Digital Media",
  "legalName": "2XceL Digital Media",
  "slogan": "STRATEGY | AUTOMATION | GROWTH",
  "url": "https://2xcel.net",
  "logo": "https://2xcel.net/assets/brand/2xcel-logo-horizontal-dark.svg",
  "image": "https://2xcel.net/images/2xcel-og-banner.jpg",
  "email": "contact@2xcel.net",
  "telephone": "+1-403-341-0083",
  "priceRange": "$$$",
  "currenciesAccepted": "USD, CAD",
  "paymentAccepted": "PayPal, Credit Card, Debit Card, Cryptocurrency, Wire Transfer",
  "foundingDate": "2020",
  "areaServed": ["Canada", "United States", "Global"],
  "founder": {
    "@type": "Person",
    "name": "Christian Comete"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 52.2681,
    "longitude": -113.8112
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "4909 50th Street",
    "addressLocality": "Red Deer",
    "addressRegion": "AB",
    "postalCode": "T4N 6X2",
    "addressCountry": "CA"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service & Inquiries",
    "telephone": "+1-403-341-0083",
    "email": "contact@2xcel.net",
    "availableLanguage": ["English", "Spanish", "French"]
  },
  "hasMap": "https://maps.app.goo.gl/gKZxn63qsjwFxTWn9",
  "sameAs": [
    "https://maps.app.goo.gl/gKZxn63qsjwFxTWn9",
    "https://www.crunchbase.com/organization/2xcel-digital-media",
    "https://www.trustpilot.com/review/2xcel.net",
    "https://dev.to/2xcelmedia",
    "https://www.instagram.com/2xcel_digital_media",
    "https://medium.com/@2xcelmedia",
    "https://www.youtube.com/channel/UCdD8Z8RyUGIj372-fFrDhtQ"
  ],
  "description": "2XceL Digital Media builds high-speed custom websites, 24/7 AI Voice Agents, social media content engines, direct-response video ads, paid ad campaigns, 60-second lead follow-up automations, and live revenue dashboards for growth-focused businesses."
};

const commonFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What services does 2XceL Digital Media provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "2XceL Digital Media provides custom high-speed web design, 24/7 AI voice receptionists, social media video production, direct-response video advertising, paid ad management, fractional CMO strategy, 60-second lead follow-up automations, and live Looker Studio revenue dashboards."
      }
    },
    {
      "@type": "Question",
      "name": "How does a 24/7 AI voice receptionist help a service business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It answers overflow and after-hours business calls on the first ring, answers common customer questions, and books qualified appointments directly onto your calendar so no leads are lost to voicemail."
      }
    },
    {
      "@type": "Question",
      "name": "Does an AI voice receptionist replace front-desk employees?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. It supports existing team members by answering overflow calls when lines are busy, covering after-hours inquiries, and eliminating missed voicemail leads so your team can focus on in-person clients."
      }
    },
    {
      "@type": "Question",
      "name": "Why is 60-second lead follow-up important?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Contacting new inquiries within 60 seconds increases conversion rates by up to 391% compared to traditional multi-hour email follow-ups."
      }
    }
  ]
};

const pages = [
  {
    route: 'what-we-do',
    canonical: 'https://2xcel.net/what-we-do/',
    title: 'What We Do | 2XceL Digital Media Strategy & Growth Systems',
    description: 'Explore 2XceL core growth systems: fast web platforms, 24/7 AI voice receptionists, social video engines, paid ads, and live revenue dashboards.',
    heading: 'What We Do: Connected Systems From Click to Close',
    summary: '2XceL Digital Media engineers custom digital systems and intelligent automation for growth-focused businesses. We eliminate lead leakage, answer overflow calls 24/7, and turn marketing traffic into booked revenue.',
    breadcrumbName: 'What We Do',
    bullets: [
      'Custom Web Platforms with zero monthly software seat fees',
      '24/7 AI Voice Receptionists that eliminate missed voicemail leads',
      'Authority Video Production turning monthly interviews into daily content',
      'Direct-Response Video Ads built to lower cost per qualified lead',
      'Managed Google and Meta ad campaigns with daily budget optimization',
      '60-Second Lead Follow-Up Automations increasing conversions up to 391%',
      'Unified Looker Studio dashboards tracking revenue from click to close'
    ]
  },
  {
    route: 'about',
    canonical: 'https://2xcel.net/about/',
    title: 'About 2XceL Digital Media | Digital Architecture & Growth Systems',
    description: 'Learn about 2XceL Digital Media, our leadership, and our approach to custom web development, AI voice automation, and revenue systems.',
    heading: 'About 2XceL Digital Media: Architecture Built for Growth',
    summary: '2XceL Digital Media was founded in 2020 to solve the core bottlenecks modern businesses face: high software subscription bloat, slow websites, missed inbound phone leads, and disconnected marketing workflows.',
    breadcrumbName: 'About Us',
    bullets: [
      'Founded in 2020 to build connected digital growth systems',
      'Custom-coded platforms with 100% intellectual property ownership',
      'Over 90% after-hours call capture rate via 24/7 AI Voice Receptionists',
      'Sub-second mobile site speed optimization and CRM integration',
      'End-to-end transparency with real-time Looker Studio ROI dashboards'
    ]
  },
  {
    route: 'contact',
    canonical: 'https://2xcel.net/contact/',
    title: 'Contact 2XceL Digital Media | Strategy Consultation & Support',
    description: 'Contact 2XceL Digital Media to schedule a strategy consultation, request custom blueprints, or call our team at +1 (403) 341-0083.',
    heading: 'Contact 2XceL Digital Media: Let us Build Your Growth System',
    summary: 'Schedule a strategic growth consultation or speak directly with our systems architecture team. We respond within minutes during business hours and provide 24/7 call answering.',
    breadcrumbName: 'Contact Us',
    isContact: true,
    bullets: [
      'Direct Business Phone: +1 (403) 341-0083',
      'Direct Inquiries: contact@2xcel.net',
      'Hours of Operation: 24/7 Inbound Call Coverage & Appointment Booking',
      'Headquarters: Red Deer, Alberta, Canada',
      'Global Service Availability across Canada, the United States, and International Markets'
    ]
  },
  {
    route: 'our-work',
    canonical: 'https://2xcel.net/our-work/',
    title: 'Our Work & Case Studies | 2XceL Digital Media',
    description: 'Review proven client growth architectures, live production deployments, and conversion systems built by 2XceL Digital Media.',
    heading: 'Our Work: Proven Client Deployments & Revenue Architecture',
    summary: 'Explore real-world deployments across legal, healthcare, real estate, and high-ticket service industries. Every system is built for sub-second performance, effortless client booking, and measurable return on investment.',
    breadcrumbName: 'Our Work',
    bullets: [
      'Sub-second mobile loading speeds ensuring zero visitor drop-off',
      'Automated calendar scheduling integrated directly into website platforms',
      'Over 90% after-hours call capture rate via 24/7 AI Voice Receptionists',
      'Zero monthly software seat fees saving clients thousands annually',
      '100% intellectual property ownership backed by our 30-day launch guarantee'
    ]
  },
  {
    route: 'audit',
    canonical: 'https://2xcel.net/audit/',
    title: 'Tech Stack & Lost Revenue Audit | 2XceL Digital Media',
    description: 'Run a free instant diagnostic on your website to uncover missed phone leads, speed bottlenecks, and revenue leaks in your funnel.',
    heading: 'Tech Stack & Lost Revenue Audit',
    summary: 'Identify the hidden leaks in your customer acquisition funnel in under 60 seconds. Our free diagnostic inspects site speed, after-hours call handling, lead follow-up velocity, and analytics tracking.',
    breadcrumbName: 'Tech Stack Audit',
    isAudit: true,
    bullets: [
      'Instant Speed & Mobile Responsiveness Diagnostic',
      'Missed Lead & After-Hours Call Revenue Calculator',
      'Follow-Up Velocity Benchmark (identifying speed-to-lead opportunities)',
      'Free 30-Minute Consultation Call to review your custom growth blueprint'
    ]
  },
  {
    route: 'services',
    canonical: 'https://2xcel.net/services/',
    title: 'All Digital Growth Services | 2XceL Digital Media',
    description: 'Custom web design, 24/7 AI voice receptionists, video ads, paid ad management, fractional CMO strategy, automations, and revenue dashboards.',
    heading: 'Complete Digital Growth Services & Solutions',
    summary: 'We build the full acquisition engine for your business, connecting traffic, phone calls, calendar booking, and revenue tracking into one seamless workflow.',
    breadcrumbName: 'Services',
    bullets: [
      'Custom Web Design: Sub-second platforms with built-in customer tracking ($3,499 one-time)',
      '24/7 AI Voice Receptionists: Answering overflow calls on the first ring ($1,999 setup + $349/mo)',
      'Outbound Follow-Up Assistants: Instant 60-second lead follow-up ($2,499 setup + $599/mo)',
      'Done-For-You Social Media Engine: 30 video reels and daily content ($1,850/mo)',
      'Direct-Response Video Ads: High-converting hooks and creative ($1,949 to $4,499)',
      'Paid Search & Social Ads: Managed Google & Meta campaigns ($1,250/mo)',
      'Fractional CMO & Strategy: Strategic growth roadmap ($2,500/mo)',
      'Looker Studio Dashboards: Real-time revenue tracking ($950 one-time)'
    ]
  },
  {
    route: 'store',
    canonical: 'https://2xcel.net/store/',
    title: 'Digital Store & Growth Blueprints | 2XceL Digital Media',
    description: '17 ready-to-use downloadable guides, SOP checklists, and execution blueprints for business owners and operators ranging from $39 to $197.',
    heading: 'Digital Store: Operational Blueprints & Guides',
    summary: 'Accelerate your business operations with 17 battle-tested digital products, standard operating procedures, and technical blueprints. Available for instant secure download with commercial usage rights.',
    breadcrumbName: 'Digital Store',
    isStore: true,
    bullets: [
      '17 Downloadable Guides & Implementation Blueprints ($39 to $197)',
      'Instant secure download links delivered immediately upon checkout',
      'Single business commercial license with lifetime updates',
      'Payment accepted via PayPal, Credit Card, and Cryptocurrency'
    ]
  },
  {
    route: 'pricing',
    canonical: 'https://2xcel.net/pricing/',
    title: 'Transparent Pricing & Service Packages | 2XceL Digital Media',
    description: 'Transparent pricing with zero software seat fees: custom websites from $3,499, 24/7 AI voice receptionists from $1,999, and growth suites.',
    heading: 'Transparent Pricing: Fixed Builds with Zero Software Seat Fees',
    summary: 'No surprise bills, no recurring software seat fees, and 100% ownership of your code, design, and assets upon project payoff.',
    breadcrumbName: 'Pricing',
    bullets: [
      'Custom Multi-Page Website: $3,499 one-time (50% kickoff deposit of $1,749.50)',
      '24/7 Inbound Phone Assistant: $1,999 setup + $349/month',
      'Outbound Follow-Up Assistant: $2,499 setup + $599/month',
      'Website Voice & Chat Concierge: $1,249 setup + $199/month',
      'Inbound + Website Bundle: $2,499 setup + $499/month',
      'All-In-One Voice & Website Suite: $4,499 setup + $899/month (save $999 on setup)',
      'Backed by our 30-day launch guarantee and month-to-month flexibility'
    ]
  },
  {
    route: 'services/custom-web',
    canonical: 'https://2xcel.net/services/custom-web/',
    title: 'Custom Web Design & Customer Tracking | 2XceL Digital Media',
    description: 'Sub-second custom websites built from scratch with an integrated customer tracking system and zero monthly software seat fees.',
    heading: 'Custom High-Speed Web Design & Customer Tracking',
    summary: 'We build high-performance mobile-first websites connected directly to your calendar booking and customer tracking systems, completely eliminating third-party seat fees.',
    breadcrumbName: 'Custom Web Design',
    isService: true,
    servicePrice: '3499.00',
    priceDescription: 'One-time build fee with 50% deposit ($1,749.50)',
    bullets: [
      '$3,499 one-time with 50% deposit ($1,749.50) to start',
      'Sub-second mobile loading speed for higher conversion rates',
      'Zero recurring seat fees for customer tracking',
      '100% intellectual property ownership upon completion'
    ]
  },
  {
    route: 'services/ai-agents',
    canonical: 'https://2xcel.net/services/ai-agents/',
    title: '24/7 AI Voice Receptionists | 2XceL Digital Media',
    description: 'Eliminate missed calls and after-hours voicemail leads with an AI voice receptionist that answers on the first ring and books appointments.',
    heading: '24/7 AI Voice Receptionists & Phone Assistants',
    summary: 'Support your staff by answering overflow and after-hours calls instantly. Our voice assistants answer common questions, qualify prospects, and book consultations directly onto your calendar.',
    breadcrumbName: '24/7 AI Voice Receptionists',
    isService: true,
    servicePrice: '1999.00',
    priceDescription: '$1,999 setup + $349/month with pooled minutes included',
    bullets: [
      '$1,999 setup + $349/month with pooled minutes included',
      'Answers on the first ring 24 hours a day, 7 days a week',
      'Supports existing human staff without replacing team members',
      'Syncs bookings directly with Google Calendar and Outlook'
    ]
  },
  {
    route: 'services/social-distribution',
    canonical: 'https://2xcel.net/services/social-distribution/',
    title: 'Social Media Authority Engine | 2XceL Digital Media',
    description: 'Turn a single monthly 45-minute video interview into 30 short-form video reels and daily organic distribution across all major platforms.',
    heading: 'Done-For-You Social Media Authority Engine',
    summary: 'Build market authority without spending hours writing posts. We record one monthly conversation and turn it into 30 edited video reels, carousels, and daily social posts.',
    breadcrumbName: 'Social Media Authority Engine',
    isService: true,
    servicePrice: '1850.00',
    priceDescription: '$1,850/month retainer with zero long-term contracts',
    bullets: [
      '$1,850/month monthly retainer with zero long-term contracts',
      '30 short-form edited video reels with dynamic captions',
      'Daily publication across Instagram, LinkedIn, TikTok, and YouTube Shorts',
      'Full monthly performance reporting and trend analytics'
    ]
  },
  {
    route: 'services/ad-video',
    canonical: 'https://2xcel.net/services/ad-video/',
    title: 'Direct-Response Video Ad Production | 2XceL Digital Media',
    description: 'High-converting video ads produced with artificial intelligence: three-second hooks, clear value props, and zero camera crew overhead.',
    heading: 'Direct-Response AI Video Ad Production',
    summary: 'Capture user attention in the first three seconds with high-converting video ads produced entirely through cutting-edge AI video production.',
    breadcrumbName: 'Direct-Response Video Ad Production',
    isService: true,
    servicePrice: '1949.00',
    priceDescription: 'Starter Pack: $1,949 one-time (3 variants)',
    bullets: [
      'Starter Pack: $1,949 one-time (3 commercial variants)',
      'Scaled Pack: $4,499 one-time (8 commercial variants with audience hooks)',
      'Zero camera crews needed, saving thousands in production costs',
      'Delivered ready-to-run for Meta, YouTube, and TikTok ad accounts'
    ]
  },
  {
    route: 'services/ad-management',
    canonical: 'https://2xcel.net/services/ad-management/',
    title: 'Paid Search & Social Ad Management | 2XceL Digital Media',
    description: 'Expert Google Ads and Meta Ads management focused on cost per booked consultation and verified return on ad spend.',
    heading: 'Paid Search & Social Advertising Management',
    summary: 'Stop wasting budget on vanity clicks. We manage your Google Search and Meta ad campaigns with daily negative keyword pruning, bid optimization, and conversion tracking.',
    breadcrumbName: 'Paid Search & Social Ad Management',
    isService: true,
    servicePrice: '1250.00',
    priceDescription: '$1,250/month management retainer + ad spend',
    bullets: [
      '$1,250/month management retainer + ad spend',
      'Daily bid management and audience targeting refinement',
      'Conversion tracking from ad click to signed contract',
      'Weekly transparent performance updates and ROAS tracking'
    ]
  },
  {
    route: 'services/enterprise-strategy',
    canonical: 'https://2xcel.net/services/enterprise-strategy/',
    title: 'Fractional CMO & Offer Strategy | 2XceL Digital Media',
    description: 'Executive marketing leadership, high-converting offer packaging, and 90-day growth execution roadmaps for established businesses.',
    heading: 'Fractional CMO & Offer Architecture',
    summary: 'Get senior marketing leadership without the $250k executive salary. We restructure your pricing, refine your core offers, and build 90-day growth sprints.',
    breadcrumbName: 'Fractional CMO & Offer Strategy',
    isService: true,
    servicePrice: '2500.00',
    priceDescription: '$2,500/month executive strategy retainer',
    bullets: [
      '$2,500/month executive strategy retainer',
      'Comprehensive customer value and offer restructuring',
      'Bi-weekly executive strategy alignment calls',
      'Dedicated marketing sprint roadmaps and KPI tracking'
    ]
  },
  {
    route: 'services/automations-workflows',
    canonical: 'https://2xcel.net/services/automations-workflows/',
    title: '60-Second Lead Follow-Up Automations | 2XceL Digital Media',
    description: 'Instant two-way text and email follow-up within 60 seconds of any new inquiry to increase conversion rates up to 391%.',
    heading: '60-Second Lead Response Automations',
    summary: 'Never let a qualified inquiry go cold. Our automated workflows contact new leads via two-way text within 60 seconds, answering questions and booking call slots.',
    breadcrumbName: '60-Second Lead Follow-Up Automations',
    isService: true,
    servicePrice: '1450.00',
    priceDescription: '$1,450 setup + $249/month workflow maintenance',
    bullets: [
      '$1,450 setup + $249/month workflow maintenance',
      'Sub-60-second response time across SMS and email',
      'Increases inbound lead conversion rates by up to 391%',
      'Seamless integration with your CRM and scheduling calendars'
    ]
  },
  {
    route: 'services/business-intelligence',
    canonical: 'https://2xcel.net/services/business-intelligence/',
    title: 'Real-Time Revenue Dashboards | 2XceL Digital Media',
    description: 'Unified Looker Studio dashboards tracking cost per lead, booked consultation rate, and return on ad spend from click to close.',
    heading: 'Real-Time Revenue & BI Dashboards',
    summary: 'See your entire acquisition pipeline in real time. We unify Google Ads, Meta Ads, website traffic, and booked appointments into one clear executive dashboard.',
    breadcrumbName: 'Real-Time Revenue Dashboards',
    isService: true,
    servicePrice: '950.00',
    priceDescription: '$950 one-time setup and data source unification',
    bullets: [
      '$950 one-time setup and data source unification',
      'Custom Looker Studio executive dashboard with live data refreshes',
      'Connects ad spend directly to closed customer revenue',
      'Zero ongoing software fees for dashboard access'
    ]
  }
];

let generatedCount = 0;

for (const p of pages) {
  const targetDir = path.join(distDir, p.route);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // Replace canonical tag
  let html = template.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${p.canonical}" />`
  );

  // Replace title
  html = html.replace(
    /<title>.*?<\/title>/i,
    `<title>${p.title}</title>`
  );

  // Replace meta description
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${p.description}" />`
  );

  // Replace OG title, description, url
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${p.title}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${p.description}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${p.canonical}" />`
  );

  // Replace Twitter title, description
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${p.title}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${p.description}" />`
  );

  // Build Structured Data (BreadcrumbList + Page-Specific Entity)
  const isSubService = p.route.startsWith('services/');
  const breadcrumbElements = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://2xcel.net/"
    }
  ];

  if (isSubService) {
    breadcrumbElements.push({
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://2xcel.net/services/"
    });
    breadcrumbElements.push({
      "@type": "ListItem",
      "position": 3,
      "name": p.breadcrumbName,
      "item": p.canonical
    });
  } else {
    breadcrumbElements.push({
      "@type": "ListItem",
      "position": 2,
      "name": p.breadcrumbName,
      "item": p.canonical
    });
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbElements
  };

  let pageSpecificSchema = null;
  if (p.isService) {
    pageSpecificSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": p.heading,
      "serviceType": p.breadcrumbName,
      "provider": {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "name": "2XceL Digital Media",
        "url": "https://2xcel.net",
        "logo": "https://2xcel.net/assets/brand/2xcel-logo-horizontal-dark.svg",
        "image": "https://2xcel.net/images/2xcel-og-banner.jpg",
        "email": "contact@2xcel.net",
        "telephone": "+1-403-341-0083",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Downtown Commercial Centre",
          "addressLocality": "Red Deer",
          "addressRegion": "AB",
          "postalCode": "T4N 1X1",
          "addressCountry": "CA"
        }
      },
      "areaServed": ["Canada", "United States", "Global"],
      "description": p.description,
      "url": p.canonical,
      "offers": {
        "@type": "Offer",
        "price": p.servicePrice || "0",
        "priceCurrency": "USD",
        "description": p.priceDescription || "Custom service package"
      }
    };
  } else if (p.isAudit) {
    pageSpecificSchema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "2XceL Tech Stack & Lost Revenue Audit Tool",
      "url": "https://2xcel.net/audit/",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "All",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "description": p.description,
      "provider": {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "name": "2XceL Digital Media",
        "url": "https://2xcel.net"
      }
    };
  } else if (p.isStore) {
    pageSpecificSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "2XceL Digital Growth Blueprints & Toolkits",
      "url": "https://2xcel.net/store/",
      "description": p.description,
      "provider": {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "name": "2XceL Digital Media",
        "url": "https://2xcel.net"
      }
    };
  } else if (p.isContact) {
    pageSpecificSchema = {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact 2XceL Digital Media",
      "url": "https://2xcel.net/contact/",
      "description": p.description,
      "mainEntity": baseOrganizationSchema
    };
  }

  // Strip existing application/ld+json blocks from template to avoid duplicate/conflicting schemas
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '');

  // Construct structured data tags cleanly
  const schemasToInject = [
    baseOrganizationSchema,
    breadcrumbSchema
  ];
  if (pageSpecificSchema) {
    schemasToInject.push(pageSpecificSchema);
  }
  schemasToInject.push(commonFaqSchema);

  const jsonLdTags = schemasToInject.map(schema => {
    return `<script type="application/ld+json">\n    ${JSON.stringify(schema, null, 2).replace(/\n/g, '\n    ')}\n    </script>`;
  }).join('\n    ');

  // Inject before </head>
  html = html.replace('</head>', `    ${jsonLdTags}\n  </head>`);

  // Inject page-specific semantic HTML directly inside <div id="root"> so both
  // non-JS crawlers (AhrefsBot, GPTBot, PerplexityBot, ClaudeBot) and JS crawlers
  // receive valid HTML in <body> without corrupting <head> or <noscript>.
  const rootHtml = `
      <main data-prerendered-seo="true" style="max-width: 960px; margin: 40px auto; padding: 24px; font-family: sans-serif; line-height: 1.6;">
        <h1>${p.heading}</h1>
        <p>${p.summary}</p>
        <h2>Key Capabilities &amp; Outcomes</h2>
        <ul>
          ${p.bullets.map(b => `<li><strong>${b}</strong></li>`).join('\n          ')}
        </ul>
        <nav aria-label="Site Navigation">
          <p>Core Pages: <a href="/">Home</a> | <a href="/what-we-do/">What We Do</a> | <a href="/services/">Services</a> | <a href="/pricing/">Pricing</a> | <a href="/our-work/">Our Work</a> | <a href="/audit/">Free Audit</a> | <a href="/store/">Store</a> | <a href="/contact/">Contact Us</a></p>
          <p>Growth Services: <a href="/services/custom-web/">Custom Web Design</a> | <a href="/services/ai-agents/">AI Voice Agents</a> | <a href="/services/social-distribution/">Social Media Content</a> | <a href="/services/ad-video/">Video Advertising</a> | <a href="/services/ad-management/">Paid Search &amp; Social Ads</a> | <a href="/services/enterprise-strategy/">Fractional CMO</a> | <a href="/services/automations-workflows/">Workflows &amp; Automations</a> | <a href="/services/business-intelligence/">BI &amp; Revenue Dashboards</a></p>
          <p>Legal &amp; Specs: <a href="/privacy/">Privacy Policy</a> | <a href="/terms/">Terms of Service</a> | <a href="/llms.txt">llms.txt</a> | <a href="/llms-full.txt">llms-full.txt</a></p>
        </nav>
      </main>
    `;

  html = html.replace(/<div id="root"><\/div>/i, `<div id="root">${rootHtml}</div>`);

  const outputPath = path.join(targetDir, 'index.html');
  fs.writeFileSync(outputPath, html, 'utf8');
  generatedCount++;
  console.log(`Prerendered: /${p.route}/index.html (${p.canonical})`);
}

// Also populate <div id="root"> in dist/index.html for the homepage
const homeRootHtml = `
      <main data-prerendered-seo="true" style="max-width: 960px; margin: 40px auto; padding: 24px; font-family: sans-serif; line-height: 1.6;">
        <h1>2XceL Digital Media: Strategy, Automation &amp; Growth Systems</h1>
        <p>2XceL Digital Media builds custom high-speed websites, 24/7 AI voice receptionists, social media content engines, direct-response video ads, paid search and social ad campaigns, 60-second lead follow-up automations, and real-time revenue dashboards to turn traffic and phone calls into booked revenue.</p>
        <h2>8 Core Growth Systems</h2>
        <ul>
          <li><strong>Custom Web Design &amp; CRM Integration:</strong> Fast sub-second mobile platforms connected directly to calendar booking and lead capture.</li>
          <li><strong>3-Tier AI Voice Agents (Inbound, Web &amp; Outbound):</strong> 24/7 phone call reception with human escalation, web voice capture, and automated Google review generation.</li>
          <li><strong>Social Media Content Engines:</strong> Monthly video production turned into daily short-form content across all major channels.</li>
          <li><strong>Direct-Response Video Advertising:</strong> High-converting video ads scripted and produced to lower customer acquisition costs.</li>
          <li><strong>Paid Search &amp; Social Ad Management:</strong> Managed Google and Meta campaigns with daily budget optimization focused on qualified buyers.</li>
          <li><strong>Fractional CMO &amp; Offer Strategy:</strong> Executive marketing leadership, high-value offer packaging, and 90-day growth execution plans.</li>
          <li><strong>Workflows &amp; Automations:</strong> Seamless integration connecting forms, phone lines, CRMs, calendars, and instant 60-second lead follow-up.</li>
          <li><strong>Business Intelligence &amp; Revenue Dashboards:</strong> Full-funnel tracking and real-time Looker Studio dashboards for click-to-close ROAS visibility.</li>
        </ul>
        <nav aria-label="Site Navigation">
          <p>Core Pages: <a href="/what-we-do/">What We Do</a> | <a href="/services/">Services</a> | <a href="/pricing/">Pricing</a> | <a href="/our-work/">Our Work</a> | <a href="/audit/">Free Audit</a> | <a href="/store/">Store</a> | <a href="/contact/">Contact Us</a></p>
          <p>Growth Services: <a href="/services/custom-web/">Custom Web Design</a> | <a href="/services/ai-agents/">AI Voice Agents</a> | <a href="/services/social-distribution/">Social Media Content</a> | <a href="/services/ad-video/">Video Advertising</a> | <a href="/services/ad-management/">Paid Search &amp; Social Ads</a> | <a href="/services/enterprise-strategy/">Fractional CMO</a> | <a href="/services/automations-workflows/">Workflows &amp; Automations</a> | <a href="/services/business-intelligence/">BI &amp; Revenue Dashboards</a></p>
          <p>Legal &amp; Specs: <a href="/privacy/">Privacy Policy</a> | <a href="/terms/">Terms of Service</a> | <a href="/llms.txt">llms.txt</a> | <a href="/llms-full.txt">llms-full.txt</a></p>
        </nav>
      </main>
    `;

const homeHtml = template.replace(/<div id="root"><\/div>/i, `<div id="root">${homeRootHtml}</div>`);
fs.writeFileSync(indexHtmlPath, homeHtml, 'utf8');
console.log('Prerendered: /index.html (https://2xcel.net/)');

console.log(`Successfully prerendered ${generatedCount} SEO landing pages + homepage.`);
