import React, { useState } from 'react';
import { 
  GlobeBoldDuotoneIcon, 
  AltArrowDownBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  CloseCircleBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  FileTextBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './SolarMotionIcon';
import { ServiceId } from '../../types';
import logoHorizontalLight from '@/assets/brand/2xcel-logo-horizontal-light.svg';
import { 
  COMPANY_PHONE, 
  COMPANY_PHONE_TEL, 
  COMPANY_EMAIL, 
  COMPANY_LOCATION 
} from '../../config/company';
import { 
  SUPPORTED_LANGUAGES, 
  getStoredLanguage, 
  setWebsiteLanguage 
} from '../../utils/languageService';

interface HoverFooterProps {
  onNavigate?: (view: string, serviceId?: ServiceId) => void;
  onOpenBooking?: () => void;
}

export function HoverFooter({ onNavigate, onOpenBooking }: HoverFooterProps) {
  const [activeLegalModal, setActiveLegalModal] = useState<string | null>(null);
  const [languageMenuOpen, setLanguageMenuOpen] = useState<boolean>(false);
  const [currentLang, setCurrentLang] = useState<string>(() => getStoredLanguage());

  const activeLanguageObj = SUPPORTED_LANGUAGES.find(l => l.code === currentLang) || SUPPORTED_LANGUAGES[0];

  const handleSelectLanguage = (langCode: string) => {
    setCurrentLang(langCode);
    setLanguageMenuOpen(false);
    setWebsiteLanguage(langCode);
  };

  const sitemapLinks = [
    { label: "Home", action: () => onNavigate && onNavigate('home') },
    { label: "Tech Stack Audit Hub", action: () => onNavigate && onNavigate('scanner') },
    { label: "ROI & Growth Simulator", action: () => onNavigate && onNavigate('roi-calculator') },
    { label: "Pricing & Retainers", action: () => onNavigate && onNavigate('pricing') },
    { label: "Client Case Studies", action: () => onNavigate && onNavigate('case-studies') },
    { label: "Digital Store", action: () => onNavigate && onNavigate('store') }
  ];

  const architectureLinks: { label: string; serviceId: ServiceId }[] = [
    { label: "Custom Web Design", serviceId: 'custom-web' },
    { label: "AI Voice Agents", serviceId: 'ai-agents' },
    { label: "Social Media Distribution", serviceId: 'social-distribution' },
    { label: "Video & Media Management", serviceId: 'ad-video' },
    { label: "Fractional CMO Strategy", serviceId: 'enterprise-strategy' },
    { label: "Automations & Workflows", serviceId: 'automations-workflows' },
    { label: "Business Intelligence", serviceId: 'business-intelligence' }
  ];

  const legalDocs: Record<string, { title: string; content: string[] }> = {
    privacy: {
      title: "Privacy & Data Governance Policy",
      content: [
        "2XceL operates with an absolute commitment to data security and client confidentiality.",
        "We do not sell, license, or monetize any client interaction telemetry or customer records.",
        "All server-side Conversions API (CAPI) events utilize SHA-256 cryptographic hashing prior to transmission.",
        "Custom web architectures and autonomous AI voice agents are deployed within isolated, client-owned cloud perimeters."
      ]
    },
    terms: {
      title: "Terms of Engineering, Retainers & Performance Warranty",
      content: [
        "Fixed-Scope Builds: Custom web platforms operate under transparent milestone scopes with a 50% upfront engineering deposit and 50% upon verified production sign-off.",
        "30-Day Performance Warranty: Every custom web and workflow deployment includes a comprehensive 30-day post-launch warranty with priority bug resolution and uptime monitoring at zero additional fee.",
        "Single-Stream Work Queue (Preventing Overload): Retainer clients ($500/mo) can submit unlimited automation and workflow requests to their dedicated project backlog. To protect execution quality and eliminate system downtime, requests are actively engineered, tested, and deployed one active automation at a time.",
        "Third-Party SaaS & API Pass-Through: 2XceL provides all system architecture, pipeline engineering, code maintenance, and monitoring. Clients maintain direct ownership and payment of their own underlying platform subscriptions and API consumption (such as Make.com, Zapier, Twilio, or OpenAI).",
        "Subscription & Renewal Terms: Monthly retainers renew automatically every 30 days via credit card, PayPal, or ACH, cancellable anytime with a standard 30-day written notice. Annual agreements ($5,100/yr with 15% discount) are billed upfront and non-refundable once engineering kickoff begins, securing your 12-month development priority.",
        "Standard Out-of-Scope Rate: Any custom software engineering, legacy database migrations, or out-of-scope sprint builds are billed transparently at our standard anchor rate of $180/hr with tracked timesheets."
      ]
    },
    trust: {
      title: "Trust Center & Infrastructure Standards",
      content: [
        "100% Client Code Ownership: You retain complete IP and repository ownership with zero proprietary platform lock-in.",
        "Security Posture: TLS 1.3 encryption, automated SSL certificates, HMAC webhook verification, and Cloudflare DDoS mitigation.",
        "Uptime SLA: Enterprise deployments target 99.9% uptime backed by redundant edge CDN infrastructure."
      ]
    },
    security: {
      title: "Security, Compliance & Infrastructure Standards",
      content: [
        "Enterprise Security Protocols: All endpoints require end-to-end TLS 1.3 encryption, automated SSL certificate renewal, and cryptographic HMAC webhook signature verification.",
        "Credential Isolation: Client API keys, webhooks, and tokens are stored in scoped environment variables with minimal required permissions. Sensitive credentials are never stored on persistent intermediate servers.",
        "Regulatory Compliance: Systems are architected for strict alignment with GDPR, CCPA, and modern consumer privacy mandates.",
        "Client Account Separation: All automation workflows run directly within your verified software environments, ensuring complete organizational isolation and zero cross-client data contamination."
      ]
    }
  };

  return (
    <footer className="w-full bg-transparent text-zinc-900 pt-12 pb-16 px-3 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Main Notched White Footer Card */}
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border border-zinc-200 relative overflow-hidden transition-all">
        
        {/* Chamfered / Notched Clean Top Accent Bar */}
        <div className="relative w-full h-3 sm:h-4 bg-zinc-100/60 border-b border-zinc-200/60 flex items-center justify-center">
          {/* Top Center Notch Cutout */}
          <div 
            className="hidden sm:block absolute -top-px left-1/2 -translate-x-1/2 w-48 sm:w-64 h-2.5 bg-[#000000]"
            style={{
              clipPath: 'polygon(0 0, 12px 100%, calc(100% - 12px) 100%, 100% 0)'
            }}
          />
        </div>

        {/* Content Matrix: 4 Columns with Crosshairs Dividers */}
        <div className="p-8 sm:p-12 lg:p-14">
          
          {/* Top Brand Mark */}
          <div className="mb-10 sm:mb-12">
            <button
              onClick={() => onNavigate && onNavigate('home')}
              className="inline-flex items-center group cursor-pointer text-left transition-transform hover:scale-[1.01] active:scale-[0.99]"
              aria-label="2XceL Home"
            >
              <img 
                src={logoHorizontalLight} 
                alt="2XceL Digital Media - Strategy | Automation | Growth" 
                className="h-11 sm:h-13 w-auto object-contain"
              />
            </button>
          </div>

          {/* 4 Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 items-start">
            
            {/* COLUMN 1: SITEMAP */}
            <div className="lg:pr-8 space-y-4">
              <h3 className="font-bold text-[17px] text-zinc-950 font-exo uppercase tracking-wide">
                Sitemap
              </h3>
              <ul className="space-y-2.5">
                {sitemapLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={link.action}
                      className="text-[16px] text-zinc-600 hover:text-[#FE5000] font-normal transition-colors text-left cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 2: ARCHITECTURE (With + Crosshair Dividers) */}
            <div className="relative lg:border-l lg:border-zinc-200 lg:pl-10 lg:pr-8 space-y-4">
              {/* Top Crosshair */}
              <span className="hidden lg:block absolute -top-2.5 -left-1.5 text-zinc-400 font-mono text-xs select-none pointer-events-none">
                +
              </span>
              {/* Bottom Crosshair */}
              <span className="hidden lg:block absolute -bottom-2.5 -left-1.5 text-zinc-400 font-mono text-xs select-none pointer-events-none">
                +
              </span>

              <h3 className="font-bold text-[17px] text-zinc-950 font-exo uppercase tracking-wide">
                Architecture
              </h3>
              <ul className="space-y-2.5">
                {architectureLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate && onNavigate('service', item.serviceId)}
                      className="text-[16px] text-zinc-600 hover:text-[#FE5000] font-normal transition-colors text-left cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 3: GOVERNANCE & TRUST (With + Crosshair Dividers) */}
            <div className="relative lg:border-l lg:border-zinc-200 lg:pl-10 lg:pr-8 space-y-4">
              {/* Top Crosshair */}
              <span className="hidden lg:block absolute -top-2.5 -left-1.5 text-zinc-400 font-mono text-xs select-none pointer-events-none">
                +
              </span>
              {/* Bottom Crosshair */}
              <span className="hidden lg:block absolute -bottom-2.5 -left-1.5 text-zinc-400 font-mono text-xs select-none pointer-events-none">
                +
              </span>

              <h3 className="font-bold text-[17px] text-zinc-950 font-exo uppercase tracking-wide">
                Governance
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalModal('privacy')}
                    className="text-[16px] text-zinc-600 hover:text-[#FE5000] font-normal transition-colors text-left cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalModal('terms')}
                    className="text-[16px] text-zinc-600 hover:text-[#FE5000] font-normal transition-colors text-left cursor-pointer"
                  >
                    Terms & Performance Warranty
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalModal('trust')}
                    className="text-[16px] text-zinc-600 hover:text-[#FE5000] font-normal transition-colors text-left cursor-pointer"
                  >
                    Trust Center & IP Ownership
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegalModal('security')}
                    className="text-[16px] text-zinc-600 hover:text-[#FE5000] font-normal transition-colors text-left cursor-pointer"
                  >
                    Security & Compliance
                  </button>
                </li>
              </ul>
            </div>

            {/* COLUMN 4: CONNECT & ACTIONS (With + Crosshair Dividers) */}
            <div className="relative lg:border-l lg:border-zinc-200 lg:pl-10 space-y-5">
              {/* Top Crosshair */}
              <span className="hidden lg:block absolute -top-2.5 -left-1.5 text-zinc-400 font-mono text-xs select-none pointer-events-none">
                +
              </span>
              {/* Bottom Crosshair */}
              <span className="hidden lg:block absolute -bottom-2.5 -left-1.5 text-zinc-400 font-mono text-xs select-none pointer-events-none">
                +
              </span>

              <h3 className="font-bold text-[17px] text-zinc-950 font-exo uppercase tracking-wide">
                Connect
              </h3>

              <div className="space-y-2 text-[15px] text-zinc-600">

                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="block text-zinc-600 hover:text-[#FE5000] transition-colors"
                >
                  {COMPANY_EMAIL}
                </a>
                <span className="block text-zinc-500 font-mono-code text-xs">
                  {COMPANY_LOCATION}
                </span>
              </div>

              {/* Chamfered CTA Action Buttons */}
              <div className="space-y-2.5 pt-2">
                {/* TALK TO US (Solid dark button with chamfered corner) */}
                <button
                  type="button"
                  onClick={() => onOpenBooking ? onOpenBooking() : undefined}
                  className="w-full py-3.5 px-6 bg-zinc-950 hover:bg-[#FE5000] text-white font-mono-code font-bold text-[14px] uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md text-center block"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%)'
                  }}
                >
                  Talk To Us
                </button>

                {/* GET STARTED (Crisp outlined button with chamfered corner) */}
                <button
                  type="button"
                  onClick={() => onNavigate ? onNavigate('scanner') : undefined}
                  className="w-full py-3.5 px-6 bg-white hover:bg-zinc-100 text-zinc-950 border border-zinc-300 font-mono-code font-bold text-[14px] uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm text-center block"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%)'
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>

          </div>

          {/* Bottom Divider */}
          <div className="border-t border-zinc-200 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            
            {/* Left: Copyright & Interactive Multi-Language Pill */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code text-zinc-500">
              <span>&copy; {new Date().getFullYear()} - 2XCEL DIGITAL MEDIA</span>
              
              {/* Interactive Multi-Language Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-800 text-xs font-sans font-semibold transition-all cursor-pointer shadow-sm active:scale-95"
                  aria-expanded={languageMenuOpen}
                  aria-label="Select website language"
                >
                  <SolarMotionIcon icon={GlobeBoldDuotoneIcon} size={14} motion="pulse" className="text-zinc-600 shrink-0" />
                  <span>{activeLanguageObj.flag}</span>
                  <span>{activeLanguageObj.nativeName}</span>
                  <AltArrowDownBoldDuotoneIcon className={`w-3 h-3 text-zinc-400 transition-transform ${languageMenuOpen ? 'rotate-180 text-[#FE5000]' : ''}`} />
                </button>

                {/* Popover Language Menu */}
                {languageMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setLanguageMenuOpen(false)} 
                    />
                    <div className="absolute bottom-full mb-2 left-0 w-52 bg-white rounded-2xl border border-zinc-200 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-bottom-2 duration-150">
                      <div className="px-3 py-1.5 text-[11px] font-mono-code uppercase font-bold text-zinc-400 border-b border-zinc-100 mb-1">
                        Select Language
                      </div>
                      <div className="max-h-60 overflow-y-auto space-y-0.5">
                        {SUPPORTED_LANGUAGES.map((lang) => {
                          const isSelected = lang.code === currentLang;
                          return (
                            <button
                              key={lang.code}
                              type="button"
                              onClick={() => handleSelectLanguage(lang.code)}
                              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#FE5000]/10 text-[#FE5000] font-bold'
                                  : 'text-zinc-700 hover:bg-zinc-100 font-medium'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span>{lang.flag}</span>
                                <span>{lang.nativeName}</span>
                              </span>
                              {isSelected && <CheckCircleBoldDuotoneIcon className="w-3.5 h-3.5 text-[#FE5000]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right: Piped Social Icons (Facebook | Instagram | Medium | YouTube) */}
            <div className="flex items-center gap-3 text-zinc-500 text-xs">
              <a
                href="https://www.facebook.com/people/2XceL-Digital-Media/61593645290656/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1877F2] transition-colors p-1"
                aria-label="Facebook"
                title="Facebook: 2XceL Digital Media"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              <span className="text-zinc-300 font-light select-none">|</span>

              <a
                href="https://www.instagram.com/2xcel_digital_media"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E4405F] transition-colors p-1"
                aria-label="Instagram"
                title="Instagram: @2xcel_digital_media"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              <span className="text-zinc-300 font-light select-none">|</span>

              <a
                href="https://medium.com/@2xcelmedia"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-950 transition-colors p-1"
                aria-label="Medium"
                title="Medium: @2xcelmedia"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
                </svg>
              </a>

              <span className="text-zinc-300 font-light select-none">|</span>

              <a
                href="https://www.youtube.com/channel/UCdD8Z8RyUGIj372-fFrDhtQ"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FF0000] transition-colors p-1"
                aria-label="YouTube Channel"
                title="YouTube: 2XceL Digital Media"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Legal & Governance Dialog Modal */}
      {activeLegalModal && legalDocs[activeLegalModal] && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white text-zinc-950 border border-zinc-200 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
              <div className="flex items-center gap-2.5">
                <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000]" />
                <h4 className="font-bold font-exo text-lg sm:text-xl text-zinc-950">
                  {legalDocs[activeLegalModal].title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="p-1.5 rounded-full hover:bg-zinc-100 text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <CloseCircleBoldDuotoneIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-4 text-zinc-700 text-[15px] sm:text-[16px] leading-relaxed max-h-[65vh] overflow-y-auto pr-2">
              {legalDocs[activeLegalModal].content.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#FE5000] shrink-0 mt-2" />
                  <p>{point}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-200 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="px-6 py-3 rounded-xl bg-zinc-950 text-white font-bold text-xs uppercase tracking-wider hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Close Document
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
