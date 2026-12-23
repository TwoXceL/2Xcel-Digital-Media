import { ServiceId } from '../types';

export interface SeoMetricItem {
  label: string;
  value: string | number;
  status: 'good' | 'warning' | 'critical';
  benchmark: string;
  detail: string;
}

export interface WebsiteIssue {
  id: string;
  title: string;
  severity: 'critical' | 'warning' | 'notice';
  impact: string;
  recommendation: string;
  pillarId: ServiceId;
  pillarName: string;
}

export interface RecommendedProduct {
  pillarId: ServiceId;
  name: string;
  tagline: string;
  startingPrice: string;
  reason: string;
  expectedOutcome: string;
}

export interface ClientLeadInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface TieredDiscount {
  tier: number;
  name: string;
  code: string;
  discountAmount: string;
  qualifyingService: string;
  description: string;
}

export interface GradeScaleDefinition {
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  minScore: number;
  maxScore: number;
  label: string;
  badgeText: string;
  headlineTitle: string;
  explanation: string;
  themeColor: string;
  scoreColorRgb: [number, number, number];
  bgColorRgb: [number, number, number];
}

export const WEBSITE_HEALTH_SCALE: GradeScaleDefinition[] = [
  {
    grade: 'A',
    minScore: 85,
    maxScore: 100,
    label: 'Fast Speed & Strong Search Visibility',
    badgeText: 'GRADE A',
    headlineTitle: 'Website Health: Grade A (Fast, Secure & Highly Visible)',
    explanation: 'Your website is in top shape. It loads quickly on smartphones, keeps customer data safe with an encrypted connection, and is properly set up for Google and AI tools to recommend your business.',
    themeColor: '#22C55E',
    scoreColorRgb: [34, 197, 94],
    bgColorRgb: [240, 253, 244],
  },
  {
    grade: 'B',
    minScore: 75,
    maxScore: 84,
    label: 'Good Foundation (Small Fixes Needed)',
    badgeText: 'GRADE B',
    headlineTitle: 'Website Health: Grade B (Solid Foundation with a Few Quick Fixes)',
    explanation: 'Your website works well overall, but minor bottlenecks like heavy pictures or missing headline tags are slowing pages down and costing you potential customer inquiries.',
    themeColor: '#00F5D4',
    scoreColorRgb: [13, 148, 136],
    bgColorRgb: [240, 253, 250],
  },
  {
    grade: 'C',
    minScore: 65,
    maxScore: 74,
    label: 'Noticeable Slowdowns & Lost Leads',
    badgeText: 'GRADE C',
    headlineTitle: 'Website Health: Grade C (Noticeable Friction & Customer Drop-Off)',
    explanation: 'Your website has clear issues that turn away visitors. Slower page loading or missing search descriptions hurt your Google ranking and cause mobile visitors to leave for competitors.',
    themeColor: '#F59E0B',
    scoreColorRgb: [234, 88, 12],
    bgColorRgb: [255, 251, 235],
  },
  {
    grade: 'D',
    minScore: 50,
    maxScore: 64,
    label: 'High Visitor Drop-Off & Poor Mobile Experience',
    badgeText: 'GRADE D',
    headlineTitle: 'Website Health: Grade D (Major Performance & Conversion Issues)',
    explanation: 'Your website is struggling. Noticeably slow load speeds, unformatted mobile screens, or missing search labels mean most potential customers leave before seeing your offers.',
    themeColor: '#FE5000',
    scoreColorRgb: [254, 80, 0],
    bgColorRgb: [255, 247, 237],
  },
  {
    grade: 'F',
    minScore: 0,
    maxScore: 49,
    label: 'Critical Website Issues (Immediate Fix Needed)',
    badgeText: 'GRADE F',
    headlineTitle: 'Website Health: Grade F (Critical Security & Speed Issues)',
    explanation: 'Your website has severe problems, such as a missing security lock (causing browser safety warnings) or failing to open properly on smartphones. This directly damages customer trust and sales.',
    themeColor: '#EF4444',
    scoreColorRgb: [220, 38, 38],
    bgColorRgb: [254, 242, 242],
  },
];

export function calculateWebsiteGrade(score: number): GradeScaleDefinition {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const match = WEBSITE_HEALTH_SCALE.find(
    (tier) => clamped >= tier.minScore && clamped <= tier.maxScore
  );
  return match || WEBSITE_HEALTH_SCALE[WEBSITE_HEALTH_SCALE.length - 1];
}

export interface ScopeWorkItem {
  id: string;
  desc: string;
  category: string;
  pricingType: 'hourly' | 'fixed_package';
  hours?: number;
  rate: string;
  price: number;
  reason: string;
  sourceMetric?: string;
  isEssential: boolean;
  techStack?: string;
}

export interface DynamicRecommendedService {
  id: string;
  title: string;
  outcomeHighlight?: string;
  description?: string;
  priceAmount?: number;
  pricingBadge?: string;
  techStack?: string;
  whatWeDo?: string;
  whyNeeded?: string;
  isPriority: boolean;
}

export interface ScanResult {
  url: string;
  domain: string;
  trackingNumber: string;
  scannedAt: string;
  overallScore: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  ttfbMs: number;
  httpStatus: number;
  isHttps: boolean;
  mobileResponsive: boolean;
  leadInfo?: ClientLeadInfo;
  tieredDiscounts: TieredDiscount[];
  
  // SEO Counts
  seoCounts: {
    h1Count: number;
    h1Tags: string[];
    h2Count: number;
    h3Count: number;
    title: string;
    titleLength: number;
    metaDescription: string;
    descriptionLength: number;
    totalImages: number;
    missingAltCount: number;
    scriptCount: number;
    stylesheetCount: number;
    wordCount: number;
    hasCanonical: boolean;
    hasRobots: boolean;
    hasOgTags: boolean;
  };

  // Structured Audits
  metrics: SeoMetricItem[];
  criticalIssues: WebsiteIssue[];
  recommendedProducts: RecommendedProduct[];

  // Live Telemetry Inspection Flags
  telemetry?: {
    serverHeader: string;
    hasHsts: boolean;
    hasCsp: boolean;
    contentEncoding: string;
    hasGoogleAnalytics: boolean;
    hasMetaPixel: boolean;
    hasTikTokPixel: boolean;
    hasJsonLd: boolean;
    hasTwitterCard: boolean;
    speedScore: number;
    attributionScore: number;
    aiScore: number;
    securityScore: number;
  };

  // Dynamic Scope of Work & Dynamic Services (derived strictly from real audit findings)
  scopeOfWork: ScopeWorkItem[];
  scopeSubtotal: number;
  hourlyRepairsTotal: number;
  hourlyRepairsHours: number;
  fixedPackagesTotal: number;
  rebateDiscountAmount: number;
  preemptiveTotal: number;
  rebateTierLabel: string;
  dynamicRecommendedServices: DynamicRecommendedService[];
}
