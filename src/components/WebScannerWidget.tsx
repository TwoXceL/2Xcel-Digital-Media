import React, { useState } from 'react';
import { 
  GlobeBoldDuotoneIcon, 
  MagnifierBoldDuotoneIcon, 
  RestartBoldDuotoneIcon, 
  DangerTriangleBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  FileDownloadBoldDuotoneIcon, 
  Pulse2BoldDuotoneIcon, 
  FileTextBoldDuotoneIcon, 
  UserBoldDuotoneIcon, 
  LetterBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  LockPasswordBoldDuotoneIcon,
  CopyBoldDuotoneIcon,
  ShareBoldDuotoneIcon,
  AltArrowRightBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { executeWebsiteScan, normalizeUrl, extractDomain } from '../utils/scannerService';
import { generateAuditPdfReport } from '../utils/pdfGenerator';
import { ScanResult, ClientLeadInfo, calculateWebsiteGrade } from '../types/scanner';
import { ServiceId } from '../types';

interface WebScannerWidgetProps {
  onOpenBooking: (
    serviceId?: ServiceId,
    leadData?: { fullName?: string; email?: string; phone?: string; website?: string; }
  ) => void;
  onNavigateToService?: (serviceId: ServiceId) => void;
}

const SCAN_STEPS = [
  'Checking website address & security lock...',
  'Testing loading speed on smartphones & tablets...',
  'Inspecting Google search title & summary snippets...',
  'Checking your main homepage headline & local service keywords...',
  'Scanning website photos for missing Google descriptions...',
  'Checking phone layout, button responsiveness & code weight...',
  'Compiling your diagnostic score, issues & repair roadmap...'
];

export const WebScannerWidget: React.FC<WebScannerWidgetProps> = ({ 
  onOpenBooking,
  onNavigateToService 
}) => {
  const [urlInput, setUrlInput] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [isScanning, setIsScanning] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [hasUnlockedFullReport, setHasUnlockedFullReport] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [unlockError, setUnlockError] = useState<string | null>(null);

  // STEP 1: Fast frictionless diagnostic scan (URL only)
  const handleStartFastScan = async (sampleUrl?: string) => {
    const rawTarget = sampleUrl || urlInput;

    if (!rawTarget.trim()) {
      setErrorMessage('Please enter your website address (e.g. yourbusiness.ca)');
      return;
    }

    setErrorMessage(null);
    setIsScanning(true);
    setScanResult(null);
    setHasUnlockedFullReport(false);
    setScanStepIndex(0);
    setScanProgress(8);

    const stepInterval = setInterval(() => {
      setScanStepIndex((prev) => {
        if (prev < SCAN_STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
      setScanProgress((prev) => Math.min(94, prev + 14));
    }, 380);

    try {
      const result = await executeWebsiteScan(rawTarget);
      clearInterval(stepInterval);
      setScanProgress(100);
      setTimeout(() => {
        setIsScanning(false);
        setScanResult(result);
      }, 350);
    } catch {
      clearInterval(stepInterval);
      setIsScanning(false);
      setErrorMessage('Unable to reach this URL. Please verify the web address and try again.');
    }
  };

  // STEP 2: Unlock complete report and PDF download
  const handleUnlockFullReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setUnlockError('Please provide your first and last name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setUnlockError('Please provide a valid work email.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      setUnlockError('Please provide your direct phone number for report verification.');
      return;
    }

    setUnlockError(null);
    setIsGeneratingPdf(true);

    const lead: ClientLeadInfo = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim()
    };

    // Dispatch to CRM
    try {
      fetch('/api/crm/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'web_scanner_widget_unlock',
          leadInfo: {
            fullName: `${firstName} ${lastName}`,
            email,
            phone,
            website: scanResult?.url || urlInput,
            trackingNumber: scanResult?.trackingNumber,
            score: scanResult?.overallScore
          }
        })
      }).catch((err) => console.warn('[CRM Scanner Dispatch Notice]', err));
    } catch {
      // safe fallback
    }

    if (scanResult) {
      const updatedResult: ScanResult = {
        ...scanResult,
        leadInfo: lead
      };
      setScanResult(updatedResult);
      setHasUnlockedFullReport(true);

      try {
        await generateAuditPdfReport(updatedResult);
      } catch (err) {
        console.error('PDF Generation Error:', err);
      } finally {
        setIsGeneratingPdf(false);
      }
    } else {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!scanResult) return;
    setIsGeneratingPdf(true);
    try {
      await generateAuditPdfReport(scanResult);
    } catch (err) {
      console.error('PDF Generation Error:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleCopyShareLink = () => {
    if (!scanResult) return;
    const shareUrl = `${window.location.origin}/#scanner?ref=${encodeURIComponent(scanResult.trackingNumber)}&domain=${encodeURIComponent(scanResult.domain)}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    });
  };

  const handleReset = () => {
    setScanResult(null);
    setIsScanning(false);
    setUrlInput('');
    setErrorMessage(null);
    setHasUnlockedFullReport(false);
  };

  return (
    <div id="free-web-scanner-widget" className="w-full rounded-2xl bg-[#071D49] border border-[#FE5000]/40 shadow-2xl relative overflow-hidden transition-all duration-300">
      
      {/* Decorative ambient background accents */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#FE5000]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#00F5D4]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Widget Header Bar */}
      <div className="p-4 sm:p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 relative z-10">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#000000] border border-[#FE5000]/40 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
            <SolarMotionIcon icon={Pulse2BoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-base sm:text-lg md:text-xl font-heading text-white font-bold tracking-tight">
                Instant Website Health & SEO Assessment
              </span>
            </div>
            <p className="text-[17px] text-[#DFDFE3] mt-1 leading-relaxed">
              Scan your domain in under 10 seconds for mobile speed, ad tracking, security, and search readiness.
            </p>
          </div>
        </div>

        {scanResult && (
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 border border-[#00F5D4]/30 text-xs font-mono-code text-[#00F5D4]">
              <span>Tracking #:</span>
              <strong className="text-white">{scanResult.trackingNumber}</strong>
            </div>
            <button
              onClick={handleReset}
              className="text-xs font-mono-code text-[#DFDFE3] hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#000000]/60 border border-white/10 hover:border-white/25 transition-colors cursor-pointer"
            >
              <RestartBoldDuotoneIcon className="w-3.5 h-3.5" />
              <span>Scan Another</span>
            </button>
          </div>
        )}
      </div>

      {/* BODY CONTENT */}
      <div className="p-4 sm:p-6 relative z-10">

        {/* STEP 1: ZERO FRICTION DOMAIN INPUT */}
        {!isScanning && !scanResult && (
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleStartFastScan();
            }}
            className="space-y-5"
          >
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight">
                Inspect Your Website in 10 Seconds
              </h3>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                Enter your website address to immediately test your mobile speed, security lock, search title snippets, and conversion leaks. Zero sign-up required to see your score.
              </p>
            </div>

            {/* URL Input Box with Integrated Action */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#000000]/80 border border-white/15 space-y-3 shadow-inner">
              <label htmlFor="scanner-url-input" className="text-sm font-mono-code text-white flex items-center gap-2 font-bold">
                <SolarMotionIcon icon={GlobeBoldDuotoneIcon} size={18} motion="pulse" className="text-[#FE5000]" />
                <span>Enter Your Website Address</span>
              </label>

              <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
                <input
                  id="scanner-url-input"
                  type="text"
                  required
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="e.g. yourbusiness.ca (or https://...)"
                  className="w-full sm:flex-1 px-4 py-3.5 rounded-xl bg-black border border-white/20 text-white placeholder-slate-400 text-base focus:outline-none focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] transition-all font-mono-code"
                />

                <button
                  id="scanner-fast-submit-btn"
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold text-base transition-all shadow-[0_0_20px_-3px_rgba(254,80,0,0.4)] flex items-center justify-center gap-2 shrink-0 cursor-pointer active:scale-98"
                >
                  <MagnifierBoldDuotoneIcon className="w-5 h-5 text-black" />
                  <span>Run Free Diagnostic</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-xs font-mono-code text-[#DFDFE3] pt-1">
                <span>Instant live crawler test</span>
                <span className="flex items-center gap-1">
                  <LockPasswordBoldDuotoneIcon className="w-3.5 h-3.5 text-[#FE5000]" />
                  <span>100% Confidential • Zero Spam</span>
                </span>
              </div>
            </div>

            {errorMessage && (
              <div className="flex items-center gap-2 text-sm text-red-400 font-mono-code p-3 rounded-lg bg-red-950/40 border border-red-500/30">
                <DangerTriangleBoldDuotoneIcon className="w-4 h-4 shrink-0 text-red-400" />
                <span>{errorMessage}</span>
              </div>
            )}
          </form>
        )}

        {/* STATE 2: SCANNING IN PROGRESS */}
        {isScanning && (
          <div className="py-8 space-y-6 text-center">
            <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-[#00F5D4]/20 animate-ping" />
              <div className="absolute inset-2 rounded-full border-2 border-t-[#00F5D4] border-r-[#FE5000] border-b-transparent border-l-transparent animate-spin" />
              <SolarMotionIcon icon={Pulse2BoldDuotoneIcon} size={32} motion="pulse" className="text-[#00F5D4]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-mono-code text-[#00F5D4] uppercase tracking-wider block font-bold">
                AUDITING: {extractDomain(normalizeUrl(urlInput))}
              </span>
              <h4 className="text-xl font-bold text-white">
                {SCAN_STEPS[scanStepIndex]}
              </h4>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed max-w-xl mx-auto">
                Inspecting mobile load speeds, metadata snippets, and revenue conversion barriers.
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-[#000000] h-3 rounded-full overflow-hidden border border-white/10 max-w-md mx-auto">
              <div 
                className="bg-gradient-to-r from-[#00F5D4] to-[#FE5000] h-full transition-all duration-300 ease-out"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* STATE 3: AUDIT RESULTS VIEW */}
        {scanResult && !isScanning && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Header Score Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-black border border-white/15 flex flex-col gap-5">
              {(() => {
                const gradeDef = calculateWebsiteGrade(scanResult.overallScore);
                return (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {/* Visual Score Gauge */}
                      <div 
                        className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center border-2 font-mono-code p-2 shrink-0 shadow-lg"
                        style={{ 
                          borderColor: `${gradeDef.themeColor}90`, 
                          backgroundColor: `${gradeDef.themeColor}18`, 
                          color: gradeDef.themeColor 
                        }}
                      >
                        <span className="text-3xl font-black leading-none">{scanResult.overallScore}</span>
                        <span className="text-[11px] uppercase tracking-tight mt-1 font-bold">/ 100</span>
                      </div>

                      {/* Score Details & Badges */}
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span 
                            className="text-xs font-mono-code px-3 py-1 rounded-md font-bold"
                            style={{ 
                              backgroundColor: `${gradeDef.themeColor}25`, 
                              color: gradeDef.themeColor,
                              border: `1px solid ${gradeDef.themeColor}50`
                            }}
                          >
                            GRADE {gradeDef.grade} : {gradeDef.label}
                          </span>
                          <span className="text-xs font-mono-code px-2.5 py-1 rounded-md bg-[#00F5D4]/15 text-[#00F5D4] border border-[#00F5D4]/30">
                            REF #{scanResult.trackingNumber}
                          </span>
                        </div>
                        <div className="text-base sm:text-lg font-mono-code text-white font-bold break-all">
                          {scanResult.domain}
                        </div>
                      </div>
                    </div>

                    {/* Shareable Partner Link Button */}
                    <button
                      type="button"
                      onClick={handleCopyShareLink}
                      className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono-code text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0"
                    >
                      {copiedLink ? (
                        <>
                          <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied Partner Link!</span>
                        </>
                      ) : (
                        <>
                          <ShareBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                          <span>Share Audit with Partner</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })()}

              {/* Instant Telemetry Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-xs text-slate-300 font-mono-code block">Mobile Response Speed</span>
                  <span className="text-lg font-mono-code font-bold text-white">{scanResult.ttfbMs} ms</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-xs text-slate-300 font-mono-code block">SSL Security Lock</span>
                  <span className={`text-lg font-mono-code font-bold ${scanResult.isHttps ? 'text-emerald-400' : 'text-red-400'}`}>
                    {scanResult.isHttps ? 'Active & Encrypted' : 'Unsecured'}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-xs text-slate-300 font-mono-code block">Critical Findings</span>
                  <span className="text-lg font-mono-code font-bold text-[#FE5000]">
                    {scanResult.criticalIssues.length} Items Flagged
                  </span>
                </div>
              </div>
            </div>

            {/* UNLOCK GATE: PROGRESSIVE DISCLOSURE TO UNLOCK COMPLETE PDF & $500 VOUCHER */}
            {!hasUnlockedFullReport ? (
              <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#071D49] to-black border-2 border-[#FE5000]/60 shadow-[0_0_40px_rgba(254,80,0,0.2)] space-y-5">
                <div className="space-y-1.5 pb-2 border-b border-white/10">
                  <h3 className="text-xl sm:text-2xl font-bold font-exo text-white">
                    Unlock Your Full 10-Page Audit & $500 Implementation Voucher
                  </h3>
                  <p className="text-[17px] text-slate-200 leading-relaxed font-normal">
                    Enter your delivery details to immediately download your complete executive PDF report with itemized repair recommendations, code fixes, and verified voucher code.
                  </p>
                </div>

                <form onSubmit={handleUnlockFullReport} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-mono-code font-bold text-slate-200 mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Alex"
                        className="w-full px-3.5 py-3 rounded-xl bg-black/70 border border-white/20 text-white text-[17px] focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono-code font-bold text-slate-200 mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Morgan"
                        className="w-full px-3.5 py-3 rounded-xl bg-black/70 border border-white/20 text-white text-[17px] focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-mono-code font-bold text-slate-200 mb-1">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-3 rounded-xl bg-black/70 border border-white/20 text-white text-[17px] focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono-code font-bold text-slate-200 mb-1">
                        Direct Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(403) 555-0199"
                        className="w-full px-3.5 py-3 rounded-xl bg-black/70 border border-white/20 text-white text-[17px] focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none"
                      />
                    </div>
                  </div>

                  {unlockError && (
                    <p className="text-sm text-red-400 font-mono-code">
                      {unlockError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isGeneratingPdf}
                    className="w-full py-4 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold text-base transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 active:scale-98"
                  >
                    {isGeneratingPdf ? (
                      <>
                        <RestartBoldDuotoneIcon className="w-5 h-5 animate-spin text-black" />
                        <span>Generating Official PDF Report...</span>
                      </>
                    ) : (
                      <>
                        <FileDownloadBoldDuotoneIcon className="w-5 h-5 text-black" />
                        <span>Download Full 10-Page Audit & Claim $500 Voucher</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-emerald-950/40 border-2 border-emerald-500/50 space-y-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircleBoldDuotoneIcon className="w-6 h-6 text-emerald-400" />
                  <h4 className="text-xl font-bold font-exo text-white">
                    Audit Unlocked for {firstName} {lastName}
                  </h4>
                </div>
                <p className="text-[17px] text-slate-200 leading-relaxed font-normal">
                  Your official assessment has been recorded under reference code <strong className="text-white font-mono-code font-bold">#{scanResult.trackingNumber}</strong>. A copy has been dispatched to <strong className="text-white font-mono-code">{email}</strong>.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className="flex-1 py-3.5 px-5 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileDownloadBoldDuotoneIcon className="w-5 h-5 text-black" />
                    <span>Download PDF Audit Report</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="py-3.5 px-5 rounded-xl bg-black/60 hover:bg-black/90 text-white border border-white/20 font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShareBoldDuotoneIcon className="w-5 h-5 text-cyan-400" />
                    <span>{copiedLink ? 'Link Copied!' : 'Copy Partner Link'}</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
};
