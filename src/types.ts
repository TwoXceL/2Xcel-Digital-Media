export type ServiceId = 
  | 'custom-web'
  | 'ai-agents'
  | 'social-distribution'
  | 'ad-video'
  | 'ad-management'
  | 'enterprise-strategy'
  | 'automations-workflows'
  | 'business-intelligence';

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  setupFee?: number;
  monthlyFee?: number;
  flatFee?: number;
  billingFrequency?: 'monthly' | 'one-time' | 'hybrid' | 'custom';
  unitDescription?: string;
  usageThresholds?: string[];
  features: string[];
  isPopular?: boolean;
  ctaText?: string;
  ctaAction?: string;
}

export interface PainPointSolution {
  painPoint: string;
  frictionDetail: string;
  solution: string;
  benefitOutcome: string;
  youtubeId?: string;
  youtubeUrl?: string;
}

export interface ExecutionStep {
  stepNumber: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface TechnicalDeliverable {
  id: string;
  title: string;
  category: string;
  spec: string;
  accent: 'blue' | 'orange' | 'teal';
  techStack?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface ServicePlaybook {
  industry: string;
  scenario: string;
  howItWorks: string;
  outcome: string;
}

export interface FiveWsOneH {
  who: string;
  what: string;
  when: string;
  where: string;
  why: string;
  how: string;
}

export interface ServiceTransformation {
  beforeStatus: string;
  beforePain: string;
  afterStatus: string;
  afterGain: string;
}

export interface ServicePageSpec {
  id: ServiceId;
  pageNumber: number;
  title: string;
  shortTitle: string;
  tagline: string;
  positioning: string;
  pricingBanner: {
    highlight: string;
    subtext: string;
    badge?: string;
  };
  heroOutcomeHeadline: string;
  heroTwoSentenceValueProp: string;
  heroCtaText: string;
  coreFeatures: string[];
  painPointsSectionTitle?: string;
  painPointsSectionSubtext?: string;
  hideFrictionCards?: boolean;
  painPoints: PainPointSolution[];
  pricingTiers: PricingTier[];
  pricingNote?: string;
  incentiveBanner?: string;
  addOns?: {
    name: string;
    price: string;
    description: string;
  }[];
  executionSteps: ExecutionStep[];
  deliverables: TechnicalDeliverable[];
  faqs: FAQItem[];
  conversionHeadline: string;
  conversionSubtext: string;
  // NEW SIZZLE & SEAL-THE-DEAL SPECIFICATIONS
  fiveWs?: FiveWsOneH;
  transformation?: ServiceTransformation[];
  playbooks?: ServicePlaybook[];
}

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  servicesUsed: ServiceId[];
  metrics: {
    label: string;
    value: string;
    change: string;
  }[];
  challenge: string;
  solution: string;
  techDeployed: string[];
}

// ============================================================================
// ARCHITECTURAL CONTRACTS: APPLICATION ROUTING & NAVIGATION
// ============================================================================

export type AppView = 
  | 'home' 
  | 'service' 
  | 'pricing' 
  | 'case-studies' 
  | 'store' 
  | 'checkout'
  | 'scanner'
  | 'roi-calculator'
  | 'prototype'
  | 'legacy';

export interface RouteState {
  view: AppView;
  serviceId?: ServiceId;
  params?: Record<string, string>;
}

// ============================================================================
// ARCHITECTURAL CONTRACTS: DIGITAL STORE & PRODUCT CATALOG
// ============================================================================

export type DigitalProductCategory = 
  | 'all' 
  | 'custom-web'
  | 'ai-agents' 
  | 'social-distribution'
  | 'video-paid-media'
  | 'enterprise-strategy'
  | 'automation' 
  | 'bi-templates'
  | 'prompt-library';

export interface DigitalProductFileDeliverable {
  fileName: string;
  format: 'ZIP' | 'JSON' | 'PDF' | 'TS' | 'NOTION' | 'CSV' | 'FIGMA' | 'LOOKER' | 'SLIDES' | 'SHEET' | 'MARKDOWN' | 'MD';
  size: string;
  description?: string;
}

export interface DigitalProduct {
  id: string;
  title: string;
  slug: string;
  category: DigitalProductCategory;
  price: number; // In USD dollars
  formattedPrice: string;
  agencyPrice?: number;
  formattedAgencyPrice?: string;
  badge?: string;
  tagline: string;
  description: string;
  features: string[];
  deliverables: DigitalProductFileDeliverable[];
  compatibilityTags?: string[];
  upsellServiceId?: ServiceId;
  upsellTitle?: string;
  upsellDescription?: string;
  sampleSnippet?: {
    title: string;
    language: string;
    code: string;
  };
  stripePriceId?: string;
  previewImageUrl?: string;
  rating?: number;
  downloadCount?: number;
  version?: string;
}

export interface CartItem {
  product: DigitalProduct;
  license: 'single' | 'agency';
  quantity: number;
  addedAt: string;
}

export interface StoreOrder {
  orderId: string;
  customerEmail: string;
  customerName?: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  currency: 'USD';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  stripeSessionId?: string;
  downloadToken?: string;
  downloadExpiresAt?: string;
  createdAt: string;
}

// ============================================================================
// ARCHITECTURAL CONTRACTS: UNIFIED CRM INGESTION PIPELINE
// ============================================================================

export type CrmLeadSource = 
  | 'scanner_widget' 
  | 'booking_modal' 
  | 'store_checkout' 
  | 'vapi_elliot' 
  | 'direct_inquiry';

export type CrmPipelineStage = 
  | 'incoming_lead' 
  | 'audit_generated' 
  | 'call_scheduled' 
  | 'proposal_dispatched' 
  | 'customer_closed' 
  | 'store_purchaser';

export interface CrmLeadPayload {
  firstName: string;
  lastName: string;
  fullName?: string;
  email: string;
  phone?: string;
  company?: string;
  website?: string;
  source: CrmLeadSource;
  serviceInterest?: ServiceId | 'digital_store' | 'general';
  tags: string[];
  leadScore: number;
  stage: CrmPipelineStage;
  notes?: string;
  metadata?: {
    trackingNumber?: string;
    auditScore?: number;
    projectedMonthlyRecovery?: string;
    preferredTimeSlot?: string;
    storeOrderId?: string;
    utmSource?: string;
    utmCampaign?: string;
  };
  createdAt: string;
}

// ============================================================================
// ARCHITECTURAL CONTRACTS: VAPI VOICE AGENT (ELLIOT)
// ============================================================================

export interface VapiSessionConfig {
  publicKey: string;
  assistantId: string;
  assistantName: string;
  tokenProxyEndpoint: string;
  voiceId?: string;
  model?: string;
  temperature?: number;
  systemPromptOverride?: string;
}

export type VapiCallStatus = 
  | 'idle' 
  | 'connecting' 
  | 'active' 
  | 'speaking' 
  | 'listening' 
  | 'error';

export interface VapiTranscriptMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
}

export interface VapiCallState {
  status: VapiCallStatus;
  isMuted: boolean;
  volume: number;
  transcripts: VapiTranscriptMessage[];
  activeToolName?: string;
  errorMessage?: string;
  startedAt?: string;
}

export interface VapiToolCallPayload {
  toolName: 'scheduleStrategyCall' | 'queryAuditResults' | 'explainServicePricing';
  callId: string;
  parameters: {
    fullName?: string;
    email?: string;
    phone?: string;
    domain?: string;
    preferredTime?: string;
    serviceId?: ServiceId;
    notes?: string;
  };
}

