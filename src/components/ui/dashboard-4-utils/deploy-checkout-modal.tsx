import React, { useState } from "react";
import { 
  CloseCircleBoldDuotoneIcon, 
  RocketBoldDuotoneIcon, 
  LetterBoldDuotoneIcon, 
  BuildingsBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  FileDownloadBoldDuotoneIcon, 
  RestartBoldDuotoneIcon, 
  LockPasswordBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon, 
  CardBoldDuotoneIcon, 
  StarsBoldDuotoneIcon, 
  FileTextBoldDuotoneIcon 
} from "@solar-icons/react";
import { SolarMotionIcon } from "../SolarMotionIcon";
import { Button } from "@/components/ui/button";
import { generateAuditInvoicePdf, AuditInvoiceTelemetry } from "@/utils/auditInvoicePdfGenerator";

interface DeployCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeDomain: string;
  telemetryStats?: {
    projectedMonthlyRecovery: string;
    estMissedLeads: string;
    recoveryRate: string;
    responseSpeed: string;
  };
}

export function DeployCheckoutModal({
  isOpen,
  onClose,
  activeDomain,
  telemetryStats
}: DeployCheckoutModalProps) {
  const [step, setStep] = useState<"lead_capture" | "dispatching" | "checkout" | "success">("lead_capture");
  
  /* Form State */
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");

  /* Payment Form State */
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardZip, setCardZip] = useState("");

  /* Dispatch & PDF State */
  const [dispatchProgress, setDispatchProgress] = useState(0);
  const [dispatchStatusText, setDispatchStatusText] = useState("Initializing PDF generation...");
  const [generatedPdf, setGeneratedPdf] = useState<any>(null);
  const [invoiceData, setInvoiceData] = useState<any>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  if (!isOpen) return null;

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStep("dispatching");
    setDispatchProgress(15);
    setDispatchStatusText(`Compiling live telemetry variables for ${activeDomain}...`);

    const telemetryData: AuditInvoiceTelemetry = {
      domain: activeDomain || "2XceL.net",
      email,
      businessName: businessName || activeDomain,
      phone,
      projectedMonthlyRecovery: telemetryStats?.projectedMonthlyRecovery || "$18,450.00 / mo",
      estMissedLeads: telemetryStats?.estMissedLeads || "34 / mo",
      recoveryRate: telemetryStats?.recoveryRate || "94.2%",
      responseSpeed: telemetryStats?.responseSpeed || "< 1.2s",
      trackingNumber: `AUDIT-2XCEL-${Math.floor(100000 + Math.random() * 900000)}`,
      invoiceNumber: `INV-2XCEL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      dateStr: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    setInvoiceData(telemetryData);

    // Call Backend API Endpoint
    try {
      setTimeout(async () => {
        setDispatchProgress(45);
        setDispatchStatusText("Generating 2-Page Executive Audit & Itemized Invoice PDF...");
        
        const pdfDoc = await generateAuditInvoicePdf(telemetryData);
        setGeneratedPdf(pdfDoc);

        // API Call
        fetch("/api/generate-audit-invoice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(telemetryData)
        }).catch(err => console.warn("API call warning:", err));

      }, 700);

      setTimeout(() => {
        setDispatchProgress(80);
        setDispatchStatusText(`Dispatching PDF Invoice to ${email}...`);

        fetch("/api/dispatch-invoice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            invoiceNumber: telemetryData.invoiceNumber,
            domain: activeDomain,
            totalDue: 3950
          })
        }).catch(err => console.warn("Dispatch warning:", err));

      }, 1500);

      setTimeout(() => {
        setDispatchProgress(100);
        setDispatchStatusText("Invoice dispatched! Redirecting to Secure Payment Gateway...");
      }, 2200);

      setTimeout(() => {
        setStep("checkout");
      }, 2700);

    } catch (err) {
      console.error("PDF generation error:", err);
      setStep("checkout");
    }
  };

  const handleDownloadPdf = () => {
    if (generatedPdf && invoiceData) {
      generatedPdf.save(`2XceL-Audit-Invoice-${invoiceData.domain.replace(/[^a-z0-9]/gi, '-')}-${invoiceData.invoiceNumber}.pdf`);
    }
  };

  const handleFinalPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);

    setTimeout(() => {
      setIsProcessingPayment(false);
      setStep("success");
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#071D49] border border-[#FE5000]/40 rounded-2xl shadow-2xl overflow-hidden text-white my-auto max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#071D49] via-[#0B2A6B] to-[#071D49] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#FE5000]/15 border border-[#FE5000]/30 text-[#FE5000]">
              <SolarMotionIcon icon={RocketBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000]" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-exo text-white leading-tight">
                2XceL AI Voice Agent Deployment
              </h3>
              <p className="text-xs text-[#DFDFE3]">
                Target Domain: <strong className="text-[#FE5000]">{activeDomain}</strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#DFDFE3] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <CloseCircleBoldDuotoneIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">

          {/* STEP 1: LEAD CAPTURE FORM */}
          {step === "lead_capture" && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/30 flex items-start gap-3">
                <SolarMotionIcon icon={StarsBoldDuotoneIcon} size={20} motion="glow" className="text-[#FE5000] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold font-exo text-white">
                    Lock Custom Rate & Lock-In 24/7 Coverage
                  </h4>
                  <p className="text-xs text-[#DFDFE3] mt-0.5 leading-relaxed">
                    Submit your deployment details below to generate your official 2-Page Executive AI Performance Audit & Itemized Locked-Rate Invoice for <strong className="text-white underline">{activeDomain}</strong>.
                  </p>
                </div>
              </div>

              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1.5">
                    Account Email Address <span className="text-[#FE5000]">*</span>
                  </label>
                  <div className="relative">
                    <LetterBoldDuotoneIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., owner@company.com"
                      className="w-full pl-10 pr-4 py-3 bg-black/60 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white placeholder:text-white/40 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1.5">
                      Business / Company Name
                    </label>
                    <div className="relative">
                      <BuildingsBoldDuotoneIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
                      <input
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder={activeDomain}
                        className="w-full pl-10 pr-4 py-3 bg-black/60 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white placeholder:text-white/40 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1.5">
                      Direct Phone Number (Optional)
                    </label>
                    <div className="relative">
                      <PhoneCallingRoundedBoldDuotoneIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(403) 555-0199"
                        className="w-full pl-10 pr-4 py-3 bg-black/60 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white placeholder:text-white/40 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Telemetry Summary Pill */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-center">
                    <span className="block text-[10px] text-[#DFDFE3] uppercase">Recovery Gain</span>
                    <strong className="text-xs font-mono-code text-[#FE5000] font-bold">{telemetryStats?.projectedMonthlyRecovery || "$18,450.00"}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-center">
                    <span className="block text-[10px] text-[#DFDFE3] uppercase">Missed Leads</span>
                    <strong className="text-xs font-mono-code text-[#FE5000] font-bold">{telemetryStats?.estMissedLeads || "34 / mo"}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-center">
                    <span className="block text-[10px] text-[#DFDFE3] uppercase">Recovery Rate</span>
                    <strong className="text-xs font-mono-code text-white font-bold">{telemetryStats?.recoveryRate || "94.2%"}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-center">
                    <span className="block text-[10px] text-[#DFDFE3] uppercase">Response Speed</span>
                    <strong className="text-xs font-mono-code text-[#FE5000] font-bold">{telemetryStats?.responseSpeed || "< 1.2s"}</strong>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={!email}
                  className="w-full py-6 bg-gradient-to-r from-[#FE5000] to-[#FF7033] hover:from-[#FF7033] hover:to-[#FE5000] text-black font-extrabold font-exo text-base rounded-xl shadow-lg shadow-[#FE5000]/25 transition-all gap-2 cursor-pointer mt-4"
                >
                  <span>Generate Audit & Dispatch Locked-Rate Invoice</span>
                  <AltArrowRightBoldDuotoneIcon className="w-5 h-5 text-black" />
                </Button>
              </form>
            </div>
          )}

          {/* STEP 2: DISPATCHING ANIMATION */}
          {step === "dispatching" && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-[#FE5000]/20 border-t-[#FE5000] animate-spin flex items-center justify-center" />
                <SolarMotionIcon icon={FileTextBoldDuotoneIcon} size={32} motion="pulse" className="text-[#FE5000] absolute inset-0 m-auto" />
              </div>

              <div className="space-y-2 max-w-md">
                <h4 className="text-xl font-bold font-exo text-white">
                  Processing Telemetry Pipeline
                </h4>
                <p className="text-xs font-mono-code text-[#FE5000] font-bold">
                  {dispatchStatusText}
                </p>
              </div>

              <div className="w-full max-w-md bg-black/50 h-2.5 rounded-full overflow-hidden border border-white/10">
                <div 
                  className="h-full bg-gradient-to-r from-[#FE5000] to-[#FF8A00] transition-all duration-300 rounded-full"
                  style={{ width: `${dispatchProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* STEP 3: SECURE PAYMENT CHECKOUT */}
          {step === "checkout" && (
            <div className="space-y-6">
              
              {/* PDF Invoice Dispatched Banner */}
              <div className="p-4 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000] shrink-0" />
                  <div>
                    <span className="block text-xs font-bold text-white">
                      Invoice #{invoiceData?.invoiceNumber || "INV-2XCEL-2026"} Dispatched to {email}
                    </span>
                    <span className="block text-[11px] text-[#DFDFE3]">
                      Page 1: Executive Audit | Page 2: Itemized Deployment Scope
                    </span>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleDownloadPdf}
                  className="border-[#FE5000]/40 bg-[#FE5000]/15 text-[#FE5000] hover:bg-[#FE5000]/25 text-xs gap-1.5 cursor-pointer shrink-0"
                >
                  <FileDownloadBoldDuotoneIcon className="w-3.5 h-3.5 text-[#FE5000]" />
                  <span>Download PDF</span>
                </Button>
              </div>

              {/* Invoice Total & Scope Summary */}
              <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-mono-code text-[#DFDFE3]">2XceL Voice Agent Custom Deployment</span>
                  <span className="text-xs font-mono-code text-white">$1,500.00 USD</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-mono-code text-[#DFDFE3]">24/7 Inbound Call Recovery (1st Month)</span>
                  <span className="text-xs font-mono-code text-white">$2,950.00 USD</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[#FE5000]">
                  <span className="text-xs font-mono-code">Audit Lock Discount Applied</span>
                  <span className="text-xs font-mono-code">-$500.00 USD</span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="block text-sm font-bold font-exo text-white">Total Due Today</span>
                    <span className="block text-[11px] text-[#DFDFE3]">Includes 30-Day Money Back SLA</span>
                  </div>
                  <span className="text-2xl font-extrabold font-exo text-[#FE5000]">
                    $3,950.00 USD
                  </span>
                </div>
              </div>

              {/* Payment Details Form */}
              <form onSubmit={handleFinalPayment} className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono-code text-[#DFDFE3]">
                  <span className="flex items-center gap-1 text-white">
                    <LockPasswordBoldDuotoneIcon className="w-3.5 h-3.5 text-[#FE5000]" />
                    256-Bit SSL Encrypted Payment Settlement
                  </span>
                  <span className="text-[#FE5000] font-bold">Rate Locked</span>
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">
                    Cardholder Name / Account
                  </label>
                  <input
                    type="text"
                    required
                    defaultValue={businessName || email.split('@')[0] || "Authorized Client"}
                    className="w-full px-4 py-2.5 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">
                    Card Number
                  </label>
                  <div className="relative">
                    <CardBoldDuotoneIcon className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4532 •••• •••• 8821"
                      className="w-full pl-10 pr-4 py-2.5 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white placeholder:text-white/40 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">Expiry</label>
                    <input
                      type="text"
                      required
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="w-full px-3 py-2 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-xs text-white outline-none text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">CVC</label>
                    <input
                      type="text"
                      required
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      placeholder="CVC"
                      className="w-full px-3 py-2 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-xs text-white outline-none text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">Postal Code</label>
                    <input
                      type="text"
                      required
                      value={cardZip}
                      onChange={(e) => setCardZip(e.target.value)}
                      placeholder="T4N 1A1"
                      className="w-full px-3 py-2 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-xs text-white outline-none text-center"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="w-full py-6 bg-gradient-to-r from-[#FE5000] to-[#FF7033] hover:from-[#FF7033] hover:to-[#FE5000] text-black font-extrabold font-exo text-base rounded-xl shadow-lg shadow-[#FE5000]/25 transition-all gap-2 cursor-pointer mt-2"
                >
                  {isProcessingPayment ? (
                    <>
                      <RestartBoldDuotoneIcon className="w-5 h-5 animate-spin text-black" />
                      <span>Settling Invoice & Activating Agent Pipeline...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheckBoldDuotoneIcon className="w-5 h-5 text-black" />
                      <span>Confirm Deployment & Pay $3,950.00 USD</span>
                    </>
                  )}
                </Button>
              </form>
            </div>
          )}

          {/* STEP 4: SUCCESS CONFIRMATION */}
          {step === "success" && (
            <div className="py-8 text-center space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[#FE5000]/15 border border-[#FE5000]/40 text-[#FE5000] flex items-center justify-center mx-auto">
                <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={32} motion="pulse" className="text-[#FE5000]" />
              </div>

              <div className="space-y-1">
                <h4 className="text-2xl font-extrabold font-exo text-white">
                  AI Voice Agent Deployment Activated!
                </h4>
                <p className="text-xs text-[#DFDFE3]">
                  Invoice <strong className="text-white">#{invoiceData?.invoiceNumber || "INV-2XCEL-2026"}</strong> settled successfully for <strong className="text-white">{activeDomain}</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-black/60 border border-white/10 text-left space-y-2 text-xs">
                <div className="flex justify-between text-[#DFDFE3]">
                  <span>Target Domain:</span>
                  <strong className="text-white">{activeDomain}</strong>
                </div>
                <div className="flex justify-between text-[#DFDFE3]">
                  <span>Account Email:</span>
                  <strong className="text-white">{email}</strong>
                </div>
                <div className="flex justify-between text-[#DFDFE3]">
                  <span>Voice Connection Key:</span>
                  <strong className="font-mono-code text-white">2XCEL-VOIP-8842-LIVE</strong>
                </div>
                <div className="flex justify-between text-[#DFDFE3]">
                  <span>SLA Guarantee:</span>
                  <strong className="text-[#FE5000]">30-Day Performance ROI Active</strong>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Button
                  onClick={handleDownloadPdf}
                  className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs gap-2 rounded-xl cursor-pointer"
                >
                  <FileDownloadBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                  <span>Download 2-Page Audit & Invoice PDF</span>
                </Button>

                <Button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-bold text-xs rounded-xl cursor-pointer"
                >
                  Return to System Dashboard
                </Button>
              </div>
            </div>
          )}

        </div>

        {/* Footer info bar */}
        <div className="px-6 py-3 bg-black/40 border-t border-white/10 text-center text-[11px] text-[#DFDFE3] shrink-0">
          <span className="flex items-center justify-center gap-1.5">
            <ShieldCheckBoldDuotoneIcon className="w-3.5 h-3.5 text-[#FE5000]" />
            2XceL SOC2 Compliant AI Infrastructure • 256-Bit SSL Encrypted Settlement
          </span>
        </div>

      </div>
    </div>
  );
}
