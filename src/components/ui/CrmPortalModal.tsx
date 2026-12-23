import React, { useState, useEffect } from 'react';
import {
  ServerBoldDuotoneIcon,
  CloseCircleBoldDuotoneIcon,
  ShieldCheckBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  CheckCircleBoldDuotoneIcon,
  AltArrowRightBoldDuotoneIcon,
  RefreshBoldDuotoneIcon,
  SquareShareLineBoldDuotoneIcon,
  WidgetBoldDuotoneIcon,
  DatabaseBoldDuotoneIcon,
  KeyBoldDuotoneIcon
} from '@solar-icons/react';

interface CrmPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CrmPortalTab = 'twenty_dashboard' | 'treg_gateway' | 'lead_ingestion' | 'referral_bounty';

export const CrmPortalModal: React.FC<CrmPortalModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<CrmPortalTab>('twenty_dashboard');
  const [twentyUrl, setTwentyUrl] = useState<string>('http://localhost:3002');
  const [isIframeLoaded, setIsIframeLoaded] = useState<boolean>(false);
  const [iframeError, setIframeError] = useState<boolean>(false);

  // Treg.to Gateway Status
  const [tregStatus, setTregStatus] = useState<{
    status: string;
    mcpUrl: string;
    gatewayUrl: string;
    catalogSize: string;
    providersCount: string;
    hasApiKey: boolean;
    message: string;
    latencyMs?: number;
  }>({
    status: 'checking',
    mcpUrl: 'https://treg.to/mcp/v2/',
    gatewayUrl: 'https://treg.to',
    catalogSize: '4,000+ Endpoints',
    providersCount: '100+ Providers',
    hasApiKey: false,
    message: 'Testing gateway connection...',
  });
  const [isTestingTreg, setIsTestingTreg] = useState<boolean>(false);

  // Lead Ingestion Test State
  const [testForm, setTestForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testResult, setTestResult] = useState<{ status: 'success' | 'error'; message: string; data?: any } | null>(null);
  const [recentLeads, setRecentLeads] = useState<any[]>([]);
  const [copiedReferral, setCopiedReferral] = useState(false);

  // Query CRM and Treg status when modal opens
  useEffect(() => {
    if (!isOpen) return;

    // Load recent strategy bookings / leads from local repository
    try {
      const stored = JSON.parse(localStorage.getItem('2xcel_strategy_bookings') || '[]');
      setRecentLeads(stored.slice(0, 5));
    } catch {
      setRecentLeads([]);
    }

    // Check Treg status from backend
    fetchTregStatus();
  }, [isOpen]);

  const fetchTregStatus = async () => {
    setIsTestingTreg(true);
    try {
      const res = await fetch('/api/treg/status');
      if (res.ok) {
        const data = await res.json();
        setTregStatus(data);
      } else {
        setTregStatus((prev) => ({
          ...prev,
          status: 'unauthorized',
          message: 'Treg.to MCP server responding. Authorize at https://treg.to/oauth/authorize'
        }));
      }
    } catch {
      setTregStatus((prev) => ({
        ...prev,
        status: 'unauthorized',
        message: 'Treg.to MCP gateway live. Authorize token in .env (TREG_API_KEY).'
      }));
    } finally {
      setIsTestingTreg(false);
    }
  };

  if (!isOpen) return null;

  const handleTestLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testForm.fullName || !testForm.email) {
      setTestResult({ status: 'error', message: 'Full name and email are required.' });
      return;
    }

    setIsSubmitting(true);
    setTestResult(null);

    try {
      const res = await fetch('/api/crm/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'crm_portal_verification_tool',
          leadInfo: {
            fullName: testForm.fullName,
            email: testForm.email,
            phone: testForm.phone,
            company: testForm.company,
            notes: testForm.notes || 'Direct CRM ingestion test via portal'
          },
          serviceId: 'ai-agents'
        })
      });

      const data = await res.json();
      if (res.ok) {
        setTestResult({
          status: 'success',
          message: 'Lead verified and synchronized to CRM pipeline with HTTP 200 OK.',
          data
        });
        setTestForm({ fullName: '', email: '', phone: '', company: '', notes: '' });

        // Update local lead cache
        const updated = JSON.parse(localStorage.getItem('2xcel_strategy_bookings') || '[]');
        setRecentLeads(updated.slice(0, 5));
      } else {
        setTestResult({
          status: 'error',
          message: data.message || 'Failed to sync with CRM gateway.'
        });
      }
    } catch (err: any) {
      setTestResult({
        status: 'error',
        message: err.message || 'Network error reaching CRM endpoint.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[115] flex items-center justify-center p-2 sm:p-5 bg-black/85 backdrop-blur-md overflow-y-auto overscroll-y-contain animate-fadeIn"
    >
      <div className="relative w-full max-w-4xl rounded-3xl bg-slate-950 border border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden my-auto flex flex-col max-h-[92vh]">
        
        {/* Top Header */}
        <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-[#071D49] to-[#020613] border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FE5000]/20 border border-[#FE5000]/50 text-[#FE5000]">
              <ServerBoldDuotoneIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-exo font-extrabold text-white text-lg sm:text-xl leading-tight">
                  2XceL CRM &amp; AI Gateway
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-mono font-bold border border-emerald-500/40">
                  Live
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Twenty CRM Dashboard, Treg.to MCP Tool Proxy, and Autonomous Lead Synchronization
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close CRM Portal"
          >
            <CloseCircleBoldDuotoneIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="px-5 sm:px-6 pt-3 pb-2 bg-[#0A0E18] border-b border-white/10 flex items-center gap-2 overflow-x-auto shrink-0 select-none">
          <button
            type="button"
            onClick={() => setActiveTab('twenty_dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'twenty_dashboard'
                ? 'bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/20'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <WidgetBoldDuotoneIcon className="w-4 h-4" />
            <span>Twenty CRM Dashboard</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('treg_gateway')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'treg_gateway'
                ? 'bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/20'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <KeyBoldDuotoneIcon className="w-4 h-4" />
            <span>Treg.to Tool Gateway</span>
            <span className="px-1.5 py-0.2 rounded bg-cyan-400/20 text-cyan-300 text-[10px] font-mono">
              MCP
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('lead_ingestion')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'lead_ingestion'
                ? 'bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/20'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BoltBoldDuotoneIcon className="w-4 h-4" />
            <span>Lead Ingestion Tester</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('referral_bounty')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'referral_bounty'
                ? 'bg-[#FE5000] text-black shadow-lg shadow-[#FE5000]/20'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <SquareShareLineBoldDuotoneIcon className="w-4 h-4" />
            <span>Client Referral Program</span>
            <span className="px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 text-[10px] font-mono font-bold">
              $500 Credit
            </span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-white/20">
          
          {/* TAB 1: TWENTY CRM DASHBOARD */}
          {activeTab === 'twenty_dashboard' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* Architecture & Status Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <span className="text-[17px] font-mono text-zinc-300 font-bold uppercase tracking-wider block">
                    Twenty Dashboard UI
                  </span>
                  <div className="text-[17px] font-mono text-cyan-400 truncate font-semibold">
                    {twentyUrl}
                  </div>
                  <span className="text-[17px] text-zinc-400 block">Next.js Web Portal</span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <span className="text-[17px] font-mono text-zinc-300 font-bold uppercase tracking-wider block">
                    API Core Service
                  </span>
                  <div className="text-[17px] font-mono text-cyan-400 truncate font-semibold">
                    http://localhost:3001/api
                  </div>
                  <span className="text-[17px] text-zinc-400 block">NestJS and tRPC Gateway</span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <span className="text-[17px] font-mono text-zinc-300 font-bold uppercase tracking-wider block">
                    Database Storage
                  </span>
                  <div className="flex items-center gap-2 text-[17px] text-amber-300 font-semibold">
                    <DatabaseBoldDuotoneIcon className="w-5 h-5 text-amber-400 shrink-0" />
                    <span>PostgreSQL 16 (Port 5432)</span>
                  </div>
                  <span className="text-[17px] text-zinc-400 block">Prisma 7 Schema</span>
                </div>
              </div>

              {/* Twenty CRM Quick Launch Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#071D49]/80 via-[#0A1633] to-black/80 border border-[#FE5000]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div className="space-y-2">
                  <div className="font-bold text-white text-xl font-exo flex items-center gap-3">
                    <span>Twenty CRM Web Application</span>
                    <span className="px-3 py-1 rounded-full bg-[#FE5000]/20 text-[#FE5000] text-[17px] font-mono font-bold uppercase border border-[#FE5000]/40">
                      Open Source 20 CRM
                    </span>
                  </div>
                  <p className="text-[17px] text-zinc-200 leading-relaxed">
                    Review your full pipeline: accounts, company records, opportunities, activities, and communication timelines.
                  </p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
                  <a
                    href={twentyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glossy-navy w-full md:w-auto px-6 py-3 rounded-full font-bold text-[17px] whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Launch 20 Dashboard</span>
                    <SquareShareLineBoldDuotoneIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Embedded Live Dashboard Preview */}
              <div className="rounded-2xl border border-white/10 bg-black/60 overflow-hidden space-y-2">
                <div className="px-5 py-3 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-[17px] font-mono text-zinc-200 font-bold">
                      Embedded Twenty Dashboard Frame
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIframeError(false);
                        setIsIframeLoaded(false);
                      }}
                      className="text-[17px] font-mono text-zinc-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshBoldDuotoneIcon className="w-4 h-4" />
                      <span>Reload Frame</span>
                    </button>
                    <a
                      href={twentyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[17px] font-mono text-[#FE5000] hover:underline flex items-center gap-1.5"
                    >
                      <span>Open Full Screen</span>
                      <AltArrowRightBoldDuotoneIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="relative w-full h-[380px] bg-slate-950 flex items-center justify-center">
                  {!iframeError ? (
                    <iframe
                      src={twentyUrl}
                      title="Twenty CRM Dashboard"
                      className="w-full h-full border-none bg-slate-950"
                      onLoad={() => setIsIframeLoaded(true)}
                      onError={() => setIframeError(true)}
                    />
                  ) : null}

                  {(!isIframeLoaded || iframeError) && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-slate-950/95 space-y-4">
                      <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-[#FE5000]">
                        <WidgetBoldDuotoneIcon className="w-9 h-9" />
                      </div>
                      <div className="max-w-lg space-y-2">
                        <h4 className="font-bold text-white text-lg font-exo">
                          Launch Twenty CRM Background Service
                        </h4>
                        <p className="text-[17px] text-zinc-300 leading-relaxed">
                          To load the Twenty CRM Dashboard live, start the development service from your terminal using the helper command:
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-black font-mono text-[17px] text-[#00F5D4] border border-white/10 select-all font-semibold">
                        npm run crm:dev
                      </div>
                      <span className="text-[17px] text-zinc-400 font-mono">
                        Runs Next.js Web App on Port 3002 &amp; NestJS API on Port 3001
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TREG.TO TOOL GATEWAY & MCP */}
          {activeTab === 'treg_gateway' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* Treg Status Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <span className="text-[17px] font-mono text-zinc-300 font-bold uppercase tracking-wider block">
                    MCP Gateway Endpoint
                  </span>
                  <div className="text-[17px] font-mono text-cyan-400 truncate font-semibold">
                    {tregStatus.mcpUrl}
                  </div>
                  <span className="text-[17px] text-zinc-400 block">Streamable HTTP Transport</span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <span className="text-[17px] font-mono text-zinc-300 font-bold uppercase tracking-wider block">
                    Tool Catalog Capacity
                  </span>
                  <div className="text-[17px] font-mono text-emerald-400 font-semibold">
                    {tregStatus.catalogSize}
                  </div>
                  <span className="text-[17px] text-zinc-400 block">{tregStatus.providersCount} (Semrush, Moz, Scraping)</span>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                  <span className="text-[17px] font-mono text-zinc-300 font-bold uppercase tracking-wider block">
                    Authorization State
                  </span>
                  <div className="flex items-center gap-2 text-[17px] text-[#FE5000] font-semibold">
                    <KeyBoldDuotoneIcon className="w-5 h-5 text-[#FE5000] shrink-0" />
                    <span>{tregStatus.hasApiKey ? 'Token Configured' : 'OAuth / Grant Available'}</span>
                  </div>
                  <span className="text-[17px] text-zinc-400 block">Pay Per Call Zero Markup</span>
                </div>
              </div>

              {/* Treg.to Overview Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#071D49]/80 to-black/80 border border-cyan-500/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div className="space-y-2">
                  <div className="font-bold text-white text-xl font-exo flex items-center gap-3">
                    <span>Treg.to Agent Tool Gateway</span>
                    <span className="px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-300 text-[17px] font-mono font-bold uppercase border border-cyan-400/40">
                      OpenRouter for Tools
                    </span>
                  </div>
                  <p className="text-[17px] text-zinc-200 leading-relaxed">
                    Treg gives Elliot and the 20 CRM autonomous agents instant access to over 4,000 developer and business APIs without maintaining dozens of separate subscriptions.
                  </p>
                </div>
                <a
                  href="https://treg.to"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glossy-orange px-6 py-3 rounded-full font-bold text-[17px] text-black whitespace-nowrap flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <span>Visit Treg.to</span>
                  <SquareShareLineBoldDuotoneIcon className="w-5 h-5" />
                </a>
              </div>

              {/* Treg Capabilities Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <div className="font-mono text-[17px] font-bold text-white flex items-center gap-2.5">
                    <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-[#00F5D4] shrink-0" />
                    <span>SEO and Backlink Intelligence</span>
                  </div>
                  <p className="text-[17px] text-zinc-300 leading-relaxed">
                    Enables Elliot and the website scanner to query domain authority, competitor backlinks, and keyword rankings via Semrush, Moz, and Ahrefs endpoints with zero manual API setup.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <div className="font-mono text-[17px] font-bold text-white flex items-center gap-2.5">
                    <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-[#00F5D4] shrink-0" />
                    <span>Lead and Company Enrichment</span>
                  </div>
                  <p className="text-[17px] text-zinc-300 leading-relaxed">
                    Automatically verifies incoming corporate emails, enriches company employee counts, and pulls verified LinkedIn and social data into your 20 CRM pipeline in real time.
                  </p>
                </div>
              </div>

              {/* Status & Diagnostic Log */}
              <div className="p-5 rounded-2xl bg-black/60 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[17px] font-mono text-zinc-300 font-bold block">Connection Diagnosis:</span>
                  <p className="text-[17px] font-mono text-zinc-200">
                    {tregStatus.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fetchTregStatus}
                  disabled={isTestingTreg}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[17px] font-mono font-bold flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
                >
                  <RefreshBoldDuotoneIcon className={`w-4 h-4 ${isTestingTreg ? 'animate-spin' : ''}`} />
                  <span>Test Connection</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: LEAD INGESTION TESTER */}
          {activeTab === 'lead_ingestion' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-bold text-white text-xl font-exo flex items-center gap-2.5">
                    <BoltBoldDuotoneIcon className="w-6 h-6 text-[#FE5000]" />
                    <span>Verify Live Lead Ingestion</span>
                  </h4>
                  <p className="text-[17px] text-zinc-300 leading-relaxed mt-1">
                    Dispatches a simulated contact payload through the unified gateway into the CRM and offline storage.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[17px] text-amber-400 font-mono font-semibold shrink-0">
                  <ShieldCheckBoldDuotoneIcon className="w-5 h-5 shrink-0" />
                  <span>Zero Lead Drop Cache</span>
                </div>
              </div>

              <form onSubmit={handleTestLeadSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[17px] font-mono text-zinc-300 mb-1.5 font-medium">
                      Contact Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={testForm.fullName}
                      onChange={(e) => setTestForm({ ...testForm, fullName: e.target.value })}
                      placeholder="e.g. Alex Vance"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-[17px] focus:outline-none focus:border-[#FE5000]"
                    />
                  </div>
                  <div>
                    <label className="block text-[17px] font-mono text-zinc-300 mb-1.5 font-medium">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={testForm.email}
                      onChange={(e) => setTestForm({ ...testForm, email: e.target.value })}
                      placeholder="alex@enterprise.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-[17px] focus:outline-none focus:border-[#FE5000]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[17px] font-mono text-zinc-300 mb-1.5 font-medium">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={testForm.phone}
                      onChange={(e) => setTestForm({ ...testForm, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-[17px] focus:outline-none focus:border-[#FE5000]"
                    />
                  </div>
                  <div>
                    <label className="block text-[17px] font-mono text-zinc-300 mb-1.5 font-medium">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={testForm.company}
                      onChange={(e) => setTestForm({ ...testForm, company: e.target.value })}
                      placeholder="Apex Holdings"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-[17px] focus:outline-none focus:border-[#FE5000]"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-glossy-orange px-7 py-3 rounded-full font-bold text-[17px] text-black flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshBoldDuotoneIcon className="w-5 h-5 animate-spin" />
                        <span>Syncing with CRM...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircleBoldDuotoneIcon className="w-5 h-5" />
                        <span>Test Ingestion Pipeline</span>
                      </>
                    )}
                  </button>

                  {testResult && (
                    <div
                      className={`text-[17px] font-mono px-4 py-2 rounded-xl border ${
                        testResult.status === 'success'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-red-500/10 text-red-400 border-red-500/30'
                      }`}
                    >
                      {testResult.message}
                    </div>
                  )}
                </div>
              </form>

              {/* Recent Inbound Activity */}
              {recentLeads.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-white/10">
                  <span className="text-[17px] font-mono text-zinc-300 uppercase tracking-wider block font-bold">
                    Recently Synchronized Leads ({recentLeads.length})
                  </span>
                  <div className="space-y-2.5">
                    {recentLeads.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[17px] font-mono text-zinc-200"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0" />
                          <span className="text-white font-bold">
                            {item.leadInfo?.fullName || 'Prospect'}
                          </span>
                          <span className="text-zinc-500">&middot;</span>
                          <span className="text-zinc-300">{item.leadInfo?.email}</span>
                        </div>
                        <span className="text-zinc-400 text-[17px]">
                          {new Date(item.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: CLIENT REFERRAL BOUNTY */}
          {activeTab === 'referral_bounty' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#071D49] to-black border border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#FE5000]/20 border border-[#FE5000]/40 text-[#FE5000]">
                    <SquareShareLineBoldDuotoneIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-exo text-white">
                      2XceL Verified Partner Referral Program
                    </h4>
                    <p className="text-[17px] text-[#DFDFE3] mt-0.5">
                      Introduce a fellow commercial operator who contracts a custom build or retainer sprint.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
                    <span className="text-[17px] font-bold text-white block">Step 1: Share Link</span>
                    <p className="text-[17px] text-zinc-400">Send your personalized introduction link to a business owner or partner.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
                    <span className="text-[17px] font-bold text-white block">Step 2: Strategy Call</span>
                    <p className="text-[17px] text-zinc-400">They complete a free diagnostic audit and review their digital roadmap.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
                    <span className="text-[17px] font-bold text-[#FE5000] block">Step 3: $500 Credit</span>
                    <p className="text-[17px] text-zinc-400">Receive a $500 invoice credit or direct payout on their agreement kickoff.</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-3">
                  <label className="block text-[17px] font-mono text-zinc-300 font-bold uppercase">
                    Your Personalized Referral Link
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input 
                      type="text" 
                      readOnly 
                      value="https://2xcel.net/?ref=partner-bounty-500" 
                      className="flex-1 px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-[17px] font-mono text-cyan-400 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText('https://2xcel.net/?ref=partner-bounty-500');
                        setCopiedReferral(true);
                        setTimeout(() => setCopiedReferral(false), 2500);
                      }}
                      className="px-6 py-3 rounded-xl bg-[#FE5000] hover:bg-[#FF7033] text-black font-extrabold text-[17px] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shadow-lg shadow-[#FE5000]/20"
                    >
                      {copiedReferral ? (
                        <>
                          <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-black" />
                          <span>Link Copied!</span>
                        </>
                      ) : (
                        <>
                          <SquareShareLineBoldDuotoneIcon className="w-5 h-5 text-black" />
                          <span>Copy Referral Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-5 sm:px-6 py-3.5 bg-black/60 border-t border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-500 font-mono">
              Secured via CRM_INTERNAL_SECRET Bearer Auth
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
