export interface CartLineItem {
  id?: string;
  name: string;
  type: string;
  amount?: number;
  pillar?: string;
  desc?: string;
  slug?: string;
}

import React, { useState } from "react";
import { 
  CloseCircleBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon, 
  CardBoldDuotoneIcon, 
  StarsBoldDuotoneIcon, 
  LockPasswordBoldDuotoneIcon, 
  CopyBoldDuotoneIcon, 
  QrCodeBoldDuotoneIcon, 
  LinkSquareBoldDuotoneIcon,
  WalletMoneyBoldDuotoneIcon,
  BillListBoldDuotoneIcon,
  ClockCircleBoldDuotoneIcon,
  SendSquareBoldDuotoneIcon,
  FileDownloadBoldDuotoneIcon,
  RestartCircleBoldDuotoneIcon
} from "@solar-icons/react";
import { SolarMotionIcon } from "../SolarMotionIcon";
import { Button } from "@/components/ui/button";
import { generateSettlementAgreementPdf } from "@/utils/auditInvoicePdfGenerator";
import { CRYPTO_WALLETS, COINBASE_COMMERCE_CHECKOUT_URL } from "@/config/crypto";

export interface CheckoutSettlementModalProps {
  isOpen: boolean;
  onClose: () => void;
  oneTimeTotal: number;
  upfrontDeposit: number;
  completionBalance: number;
  monthlyTotal: number;
  isAnnualContract: boolean;
  selectedItems: { name: string; type: string; desc?: string; slug?: string }[];
  initialPaymentMethod?: "paypal" | "coinbase";
  settlementType?: "service_contract" | "digital_product";
  onOpenBooking?: () => void;
}

export function CheckoutSettlementModal({
  isOpen,
  onClose,
  oneTimeTotal: initialOneTimeTotal,
  upfrontDeposit: initialUpfrontDeposit,
  completionBalance,
  monthlyTotal,
  isAnnualContract,
  selectedItems: initialSelectedItems,
  initialPaymentMethod = "paypal",
  settlementType
}: CheckoutSettlementModalProps) {
  const [paymentRail, setPaymentRail] = useState<"paypal" | "coinbase">(initialPaymentMethod);
  const [step, setStep] = useState<"configure" | "processing" | "confirmed">("configure");

  const isDigitalProduct = settlementType === "digital_product" || completionBalance === 0;
  const [includeTripwireSprint, setIncludeTripwireSprint] = useState(false);

  const oneTimeTotal = isDigitalProduct && includeTripwireSprint 
    ? initialOneTimeTotal + 497 
    : initialOneTimeTotal;

  const upfrontDeposit = isDigitalProduct && includeTripwireSprint 
    ? initialUpfrontDeposit + 497 
    : initialUpfrontDeposit;

  const selectedItems = isDigitalProduct && includeTripwireSprint 
    ? [
        ...initialSelectedItems,
        {
          name: "Done-For-You Installation and 48-Hour Sprint Deployment",
          type: "White-Glove Engineering Sprint",
          desc: "Complete setup, API keys, webhook routing, domain configuration, and functional QA test by senior engineers within 48 hours.",
          amount: 497
        }
      ]
    : initialSelectedItems;

  /* Crypto TXID Verification State */
  const [txidInput, setTxidInput] = useState("");
  const [isSubmittingTxid, setIsSubmittingTxid] = useState(false);
  const [txidSuccess, setTxidSuccess] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [claimUrl, setClaimUrl] = useState<string | null>(null);

  const handleSubmitTxid = async () => {
    if (!txidInput.trim()) return;
    setIsSubmittingTxid(true);
    setPaymentError(null);
    try {
      const res = await fetch('/api/crypto/submit-txid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          txid: txidInput.trim(),
          cryptoSymbol: selectedCrypto,
          amount: cryptoRates[selectedCrypto],
          email,
          fullName,
          company,
          selectedItems
        })
      });
      const data = await res.json();
      if (data.success) {
        setTxidSuccess(data.txid);
      } else {
        setPaymentError(data.message || 'We could not record that transaction. Please try again.');
      }
    } catch {
      setPaymentError('We could not record that transaction. Please try again.');
    } finally {
      setIsSubmittingTxid(false);
    }
  };

  /* Customer Details Form */
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");

  /* Coinbase Crypto Selection */
  const [selectedCrypto, setSelectedCrypto] = useState<"USDC" | "USDT" | "ETH">("USDC");
  const [copiedAddress, setCopiedAddress] = useState(false);

  /* Live PayPal Order State */
  const [paypalApproveUrl, setPaypalApproveUrl] = useState<string | null>(null);
  const [paypalOrderId, setPaypalOrderId] = useState<string | null>(null);
  const [paypalCaptured, setPaypalCaptured] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  // Calculate Next Recurring Retainer Billing Date
  const nextBillingDateObj = new Date();
  if (isAnnualContract) {
    // 3 Months Free Promo: Starts month 4 (90 days)
    nextBillingDateObj.setDate(nextBillingDateObj.getDate() + 90);
  } else {
    // Standard Retainer: Starts on handover / 30 days
    nextBillingDateObj.setDate(nextBillingDateObj.getDate() + 30);
  }
  const formattedNextBillingDate = nextBillingDateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleDownloadAgreementPdf = async () => {
    setIsDownloadingPdf(true);
    try {
      const doc = await generateSettlementAgreementPdf({
        invoiceNumber: `INV-2XCEL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        trackingNumber: `AGR-2XCEL-${Math.floor(100000 + Math.random() * 900000)}`,
        dateStr: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        fullName,
        email,
        phone,
        company,
        oneTimeTotal,
        upfrontDeposit,
        completionBalance,
        monthlyTotal,
        isAnnualContract,
        nextBillingDate: formattedNextBillingDate,
        selectedItems,
        paypalOrderId: paypalOrderId || undefined,
        paymentRail,
      });
      doc.save(`2XceL-Agreement-${(company || fullName || 'Client').replace(/\s+/g, '_')}.pdf`);
    } catch {
      // fallback
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  if (!isOpen) return null;

  // Exact crypto conversions for preview in USD
  const usdAmount = upfrontDeposit;
  const cryptoRates: Record<string, string> = {
    USDT: `${usdAmount.toFixed(2)} USDT`,
    USDC: `${usdAmount.toFixed(2)} USDC`,
    BTC: `${(usdAmount / 68500).toFixed(4)} BTC`,
    ETH: `${(usdAmount / 3450).toFixed(3)} ETH`,
    SOL: `${(usdAmount / 185).toFixed(2)} SOL`,
  };

  const mockCryptoAddresses: Record<string, string> = {
    USDT: "0xB67E9D7182cDBAab513FF7345Ba45E5fE252aA9A",
    USDC: "0xB67E9D7182cDBAab513FF7345Ba45E5fE252aA9A",
    BTC: "bc1q2xcelgrowthagency482094721998492019482",
    ETH: "0xB67E9D7182cDBAab513FF7345Ba45E5fE252aA9A",
    SOL: "2XceLGrowthAgencySolanaSettlementVault8821",
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const handleCompleteSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStep("processing");
    setPaymentError(null);
    setPaypalOrderId(null);
    setPaypalApproveUrl(null);

    // Save lead capture data locally and dispatch to CRM
    try {
      const orderRecord = {
        fullName,
        email,
        phone,
        company,
        paymentRail,
        selectedCrypto: paymentRail === "coinbase" ? selectedCrypto : undefined,
        oneTimeTotal,
        upfrontDeposit,
        completionBalance,
        monthlyTotal,
        selectedItems,
        timestamp: new Date().toISOString()
      };
      const existing = JSON.parse(localStorage.getItem("2xcel_settlement_orders") || "[]");
      existing.unshift(orderRecord);
      localStorage.setItem("2xcel_settlement_orders", JSON.stringify(existing.slice(0, 50)));

      // Dispatch to CRM work queue
      fetch('/api/crm/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: isDigitalProduct ? 'digital_store_checkout' : 'service_pricing_checkout',
          leadInfo: { fullName, email, phone, company },
          selectedItems,
          orderTotal: upfrontDeposit,
        })
      }).catch(() => {});

      // If PayPal rail, create real order via backend API
      if (paymentRail === "paypal") {
        const primarySlug = (selectedItems[0] as any)?.slug || '';
        const orderDescription = isDigitalProduct
          ? `2XceL Digital Toolkit - ${selectedItems[0]?.name || 'Digital Download'}`
          : `2XceL 50% Deposit ($${upfrontDeposit.toLocaleString()})${monthlyTotal > 0 ? ` + $${monthlyTotal.toLocaleString()}/mo retainer starts ${formattedNextBillingDate}` : ''}`;

        const payRes = await fetch('/api/paypal/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: upfrontDeposit,
            currency: 'USD',
            description: orderDescription.substring(0, 127),
            items: selectedItems,
            productSlug: primarySlug,
            monthlyTotal,
            completionBalance,
            nextBillingDate: formattedNextBillingDate,
            isAnnualContract,
          })
        });

        const payData = await payRes.json();
        if (payData.success && payData.orderId) {
          setPaypalOrderId(payData.orderId);
          setPaypalApproveUrl(payData.approveUrl);
        } else {
          setPaymentError(payData.error || 'PayPal could not start this payment. You have not been charged.');
        }
      }
    } catch {
      setPaymentError('We could not start this payment. You have not been charged. Please try again.');
    }

    setTimeout(() => {
      setStep("confirmed");
    }, 1200);
  };

  const handleCapturePayPal = async () => {
    if (!paypalOrderId) return;
    setPaymentError(null);
    try {
      const capRes = await fetch('/api/paypal/capture-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: paypalOrderId,
        })
      });
      const capData = await capRes.json();
      if (capData.success) {
        setPaypalCaptured(true);
        setClaimUrl(capData.claimUrl);
      } else {
        setPaymentError(capData.error || 'PayPal has not confirmed this payment yet.');
      }
    } catch {
      setPaymentError('We could not check the payment. Please try again.');
    }
  };

  return (
    <div 
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto overscroll-contain"
    >
      <div className="relative w-full max-w-3xl bg-[#071D49] border-2 border-[#FE5000]/60 rounded-3xl shadow-[0_0_60px_-10px_rgba(254,80,0,0.3)] text-white my-auto max-h-[94vh] flex flex-col overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-[#071D49] via-[#0B2A6B] to-[#071D49] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FE5000]/20 border border-[#FE5000]/40 flex items-center justify-center text-[#FE5000]">
              <SolarMotionIcon icon={BillListBoldDuotoneIcon} size={18} motion="pulse" className="text-[#FE5000]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold font-exo text-white leading-tight">
                {isDigitalProduct 
                  ? "Digital Tool Checkout" 
                  : "2XceL Project Checkout"}
              </h3>
              <p className="text-xs text-[#DFDFE3]">
                {isDigitalProduct 
                  ? "One-time purchase with immediate download after payment" 
                  : "50% Kickoff Deposit today • 50% Final Balance on completion"}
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

        {/* Modal Scrollable Body */}
        <div data-modal-scroll="true" className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 overscroll-contain">
          
          {step === "configure" && (
            <div className="space-y-5">

              {/* 1. Pricing Schedule Callout */}
              {isDigitalProduct ? (
                <div className="px-4 py-3.5 rounded-2xl bg-black/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-base sm:text-lg font-bold text-white line-clamp-1">
                      {selectedItems[0]?.name || "2XceL Digital Toolkit"}
                    </span>
                    <span className="text-xs text-[#DFDFE3] block mt-0.5">
                      Single Business License &middot; Ready-to-Use Templates &amp; Files
                    </span>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <div className="flex items-baseline sm:justify-end gap-2">
                      <span className="text-xl sm:text-2xl font-black font-exo text-white">
                        ${oneTimeTotal.toLocaleString()} USD
                      </span>
                      <span className="text-xs font-bold text-[#FE5000] font-mono-code bg-[#071D49] border border-[#FE5000]/40 px-2 py-0.5 rounded-lg">
                        {oneTimeTotal} USDT
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-black/60 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <span className="text-xs font-mono-code text-[#DFDFE3] uppercase block">
                        Total Project Scope Value:
                      </span>
                      <span className="text-xl sm:text-2xl font-black font-exo text-white">
                        ${oneTimeTotal.toLocaleString()} USD
                      </span>
                    </div>
                    {monthlyTotal > 0 && (
                      <div className="text-right">
                        <span className="text-xs font-mono-code text-[#DFDFE3] uppercase block">
                          Monthly Retainer:
                        </span>
                        <span className="text-lg font-bold font-mono-code text-[#FE5000]">
                          +${monthlyTotal.toLocaleString()}/mo
                        </span>
                      </div>
                    )}
                  </div>

                  {/* 50 / 50 Split Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-[#071D49]/60 border border-[#FE5000]/30 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono-code text-white font-bold uppercase flex items-center gap-1.5">
                          <ShieldCheckBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" /> 50% Deposit Due Today
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-[#FE5000]/20 text-white font-mono-code">
                          Sprint Kickoff
                        </span>
                      </div>
                      <span className="text-2xl font-black font-mono-code text-white block">
                        ${upfrontDeposit.toLocaleString()} USD
                      </span>
                      <p className="text-[11px] text-[#DFDFE3] font-worksans">
                        Locks production schedule and initiates discovery & architecture.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono-code text-[#DFDFE3] font-bold uppercase flex items-center gap-1.5">
                          <ClockCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" /> 50% Final Balance
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-white font-mono-code">
                          On Launch
                        </span>
                      </div>
                      <span className="text-2xl font-black font-mono-code text-white/90 block">
                        ${completionBalance.toLocaleString()} USD
                      </span>
                      <p className="text-[11px] text-[#DFDFE3] font-worksans">
                        Billed via scheduled invoice only after your full verification and approval.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Select Payment Settlement Rail */}
              <div className="space-y-3">
                <label className="block text-xs font-mono-code text-white uppercase font-bold tracking-wider">
                  Select Preferred Settlement Rail:
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* PayPal Option */}
                  <div
                    onClick={() => setPaymentRail("paypal")}
                    className={`checkout-rail-card p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-2.5 ${
                      paymentRail === "paypal"
                        ? "checkout-rail-card-selected bg-[#0B2A6B] border-[#FE5000] shadow-[0_0_25px_-5px_rgba(254,80,0,0.45)]"
                        : "checkout-rail-card-unselected bg-black/50 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-[#0070BA]/20 border border-[#0070BA]/40 flex items-center justify-center font-bold text-[#0070BA] text-sm shrink-0">
                          <CardBoldDuotoneIcon className="w-5 h-5 text-[#0070BA]" />
                        </div>
                        <div>
                          <span className="text-[17px] font-bold block font-exo rail-card-title text-white">
                            PayPal &amp; Cards
                          </span>
                          <span className="text-[14px] font-medium block rail-card-subtitle text-[#DFDFE3]">
                            Debit, Credit or PayPal Balance
                          </span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        paymentRail === "paypal" ? "border-[#FE5000] bg-[#FE5000]" : "border-white/30"
                      }`}>
                        {paymentRail === "paypal" && <div className="w-2 h-2 rounded-full bg-black" />}
                      </div>
                    </div>

                    <p className="text-[14px] leading-relaxed pt-1 rail-card-desc text-[#DFDFE3]">
                      Instant settlement with purchase protection. Supports PayPal Pay in 4 installment financing.
                    </p>
                  </div>

                  {/* Coinbase Commerce Option */}
                  <div
                    onClick={() => setPaymentRail("coinbase")}
                    className={`checkout-rail-card p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-2.5 ${
                      paymentRail === "coinbase"
                        ? "checkout-rail-card-selected bg-[#0B2A6B] border-[#FE5000] shadow-[0_0_25px_-5px_rgba(254,80,0,0.45)]"
                        : "checkout-rail-card-unselected bg-black/50 border-white/10 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-[#0052FF]/20 border border-[#0052FF]/40 flex items-center justify-center font-bold text-[#0052FF] text-sm shrink-0">
                          <WalletMoneyBoldDuotoneIcon className="w-5 h-5 text-[#0052FF]" />
                        </div>
                        <div>
                          <span className="text-[17px] font-bold block font-exo rail-card-title text-white">
                            Coinbase &amp; Crypto Rails
                          </span>
                          <span className="text-[14px] font-bold font-mono-code block rail-card-subtitle text-[#FE5000]">
                            USDC, USDT, ETH
                          </span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        paymentRail === "coinbase" ? "border-[#FE5000] bg-[#FE5000]" : "border-white/30"
                      }`}>
                        {paymentRail === "coinbase" && <div className="w-2 h-2 rounded-full bg-black" />}
                      </div>
                    </div>

                    <p className="text-[14px] leading-relaxed pt-1 rail-card-desc text-[#DFDFE3]">
                      Direct on-chain crypto settlement. Instant digital delivery upon blockchain confirmation.
                    </p>
                    {isDigitalProduct && (
                      <div className="text-[14px] font-bold font-mono-code pt-0.5 rail-crypto-payable text-[#FE5000]">
                        Payable in: {oneTimeTotal} USDT / USDC
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. Rail Specific Options */}
              {paymentRail === "coinbase" && (
                <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-code text-white uppercase font-bold flex items-center gap-2">
                      <WalletMoneyBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" /> Select Settlement Cryptocurrency:
                    </span>
                    <span className="text-[11px] font-mono-code text-[#FE5000] font-bold">
                      Rate Locked for 60 Mins
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {(["USDC", "USDT", "ETH"] as const).map((coin) => (
                      <button
                        key={coin}
                        type="button"
                        onClick={() => setSelectedCrypto(coin)}
                        className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                          selectedCrypto === coin
                            ? "bg-[#FE5000] text-black border-[#FE5000] font-extrabold shadow-md"
                            : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                        }`}
                      >
                        <span className="block text-xs font-bold">{coin}</span>
                        <span className="block text-[10px] opacity-90 mt-0.5">
                          {cryptoRates[coin]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tripwire One-Click Upsell for Digital Products */}
              {isDigitalProduct && (
                <div 
                  onClick={() => setIncludeTripwireSprint(!includeTripwireSprint)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer select-none ${
                    includeTripwireSprint 
                      ? 'bg-[#0B2A6B]/90 border-[#FE5000] shadow-[0_0_25px_-5px_rgba(254,80,0,0.45)]' 
                      : 'bg-black/50 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 flex-1">
                      <span className="inline-block text-xs font-bold font-mono-code text-[#FE5000] bg-[#FE5000]/10 px-2 py-0.5 rounded border border-[#FE5000]/30 uppercase">
                        Optional 48-Hour Sprint Add-On
                      </span>
                      <h4 className="text-[17px] font-bold text-white leading-snug">
                        Add Done-For-You Installation and 48-Hour Sprint Deployment (+$497)
                      </h4>
                      <p className="text-[14px] text-[#DFDFE3] leading-relaxed">
                        Want our senior engineers to install, configure API keys, connect webhooks, and run functional testing for your business within 48 hours? Check this box to include white-glove setup.
                      </p>
                    </div>

                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-1 transition-all ${
                      includeTripwireSprint ? 'bg-[#FE5000] border-[#FE5000] text-black' : 'border-white/30 bg-black/40'
                    }`}>
                      {includeTripwireSprint && (
                        <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-black" />
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Customer Contact Details */}
              <form onSubmit={handleCompleteSubmission} className="space-y-4 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">
                      Full Name <span className="text-[#FE5000]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-2.5 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">
                      Email Address <span className="text-[#FE5000]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sarah@company.com"
                      className="w-full px-4 py-2.5 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">
                      Phone Number (SMS Milestone Alerts)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(403) 555-0199"
                      className="w-full px-4 py-2.5 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code text-[#DFDFE3] uppercase mb-1">
                      Business or Domain Name
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="mybrand.com"
                      className="w-full px-4 py-2.5 bg-black/70 border border-white/20 focus:border-[#FE5000] rounded-xl text-sm text-white outline-none"
                    />
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    className="w-full py-6 bg-gradient-to-r from-[#FE5000] to-[#FF7033] hover:from-[#FF7033] hover:to-[#FE5000] text-black font-extrabold font-exo text-base rounded-xl shadow-xl shadow-[#FE5000]/30 transition-all gap-2 cursor-pointer"
                  >
                    {paymentRail === "paypal" ? (
                      <>
                        <span>
                          {isDigitalProduct 
                            ? `Pay in Full via PayPal ($${oneTimeTotal.toLocaleString()} USD)` 
                            : `Pay 50% Deposit via PayPal ($${upfrontDeposit.toLocaleString()} USD)`}
                        </span>
                        <AltArrowRightBoldDuotoneIcon className="w-5 h-5" />
                      </>
                    ) : (
                      <>
                        <span>
                          {isDigitalProduct 
                            ? `Generate Crypto Charge (${cryptoRates[selectedCrypto]})` 
                            : `Generate Coinbase Crypto Charge ($${upfrontDeposit.toLocaleString()} USD)`}
                        </span>
                        <WalletMoneyBoldDuotoneIcon className="w-5 h-5" />
                      </>
                    )}
                  </Button>
                  
                  <div className="flex items-center justify-center gap-2 text-xs text-[#DFDFE3] font-mono-code mt-3">
                    <LockPasswordBoldDuotoneIcon className="w-3.5 h-3.5 text-[#FE5000]" />
                    <span>
                      {isDigitalProduct 
                        ? "Instant Cryptographic Delivery • Zero Hidden Fees • Verified License Key" 
                        : "50% Milestones Secured • Zero Hidden Fees • SLA Backed"}
                    </span>
                  </div>
                </div>
              </form>

            </div>
          )}

          {/* STEP: PROCESSING */}
          {step === "processing" && (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full border-4 border-[#FE5000] border-t-transparent animate-spin mx-auto" />
              <h4 className="text-xl font-bold font-exo text-white">
                Generating Official {paymentRail === "paypal" ? "PayPal" : "Coinbase Crypto"} Settlement Session...
              </h4>
              <p className="text-xs text-[#DFDFE3] max-w-sm mx-auto font-mono-code">
                {isDigitalProduct 
                  ? `Setting up your payment of $${oneTimeTotal} USD.` 
                  : `Locking 50% kickoff deposit ($${upfrontDeposit.toLocaleString()} USD) and compiling your itemized project agreement.`}
              </p>
            </div>
          )}

          {/* STEP: CONFIRMED / READY TO SETTLE */}
          {step === "confirmed" && (
            <div className="py-6 space-y-6 animate-fadeIn">
              <div className="p-5 rounded-2xl bg-[#071D49] border border-[#FE5000]/50 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#FE5000]/20 text-[#FE5000] flex items-center justify-center mx-auto border border-[#FE5000]/40">
                  <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={24} motion="pulse" className="text-[#FE5000]" />
                </div>
                <h4 className="text-xl font-bold font-exo text-white">
                  {isDigitalProduct 
                    ? (paypalCaptured ? "Payment Received" : "Complete Your Payment") 
                    : (paypalCaptured ? "Deposit Received" : "Complete Your Deposit")}
                </h4>
                <p className="text-xs text-[#DFDFE3] max-w-md mx-auto">
                  {isDigitalProduct 
                    ? (paypalCaptured ? "Your download is ready below." : "Your download unlocks here once the payment is confirmed.")
                    : `Your 50% kickoff deposit for ${email}.`}
                </p>
                {paymentError && (
                  <p role="alert" className="text-sm font-bold text-[#FE5000] max-w-md mx-auto">{paymentError}</p>
                )}
              </div>

              {/* PAYPAL CONFIRMATION CARD */}
              {paymentRail === "paypal" && (
                <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-xs font-mono-code text-[#DFDFE3]">Settlement Method:</span>
                    <span className="text-xs font-mono-code text-white font-bold">PayPal Gateway</span>
                  </div>
                  {isDigitalProduct ? (
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <span className="text-xs font-mono-code text-[#DFDFE3]">{paypalCaptured ? "Total Paid:" : "Total Due:"}</span>
                      <span className="text-xl font-black font-mono-code text-[#FE5000]">${oneTimeTotal.toLocaleString()} USD</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <span className="text-xs font-mono-code text-[#DFDFE3]">Initial 50% Deposit:</span>
                        <span className="text-xl font-black font-mono-code text-[#FE5000]">${upfrontDeposit.toLocaleString()} USD</span>
                      </div>
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <span className="text-xs font-mono-code text-[#DFDFE3]">Final 50% Milestone (On Launch):</span>
                        <span className="text-sm font-mono-code text-white">${completionBalance.toLocaleString()} USD</span>
                      </div>
                      {monthlyTotal > 0 && (
                        <div className="pt-3 pb-1 border-t border-white/10 space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono-code text-[#DFDFE3]">Scheduled Monthly Retainer:</span>
                            <span className="text-base font-bold font-mono-code text-[#FE5000]">
                              ${monthlyTotal.toLocaleString()} USD / month
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs font-mono-code">
                            <span className="text-[#DFDFE3]">Billing Cadence:</span>
                            <span className="text-white">Monthly (Every 30 Days)</span>
                          </div>
                          <div className="flex items-center justify-between text-xs font-mono-code">
                            <span className="text-[#DFDFE3]">Next Scheduled Billing Date:</span>
                            <span className="text-white font-bold">{formattedNextBillingDate}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs font-mono-code">
                            <span className="text-[#DFDFE3]">Next Invoice Amount:</span>
                            <span className="text-[#FE5000] font-extrabold text-sm">${monthlyTotal.toLocaleString()} USD</span>
                          </div>
                          {isAnnualContract ? (
                            <div className="p-2.5 rounded-lg bg-[#FE5000]/15 border border-[#FE5000]/30 text-xs text-[#FE5000] font-mono-code">
                              ★ 3 Months Free Promo Active: First 3 months billed at $0.00. First recurring charge of ${monthlyTotal.toLocaleString()} USD initiates on {formattedNextBillingDate}.
                            </div>
                          ) : (
                            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[11px] text-[#DFDFE3] font-mono-code">
                              Contract terms: Monthly retainer commences upon verified deployment handover ({formattedNextBillingDate}).
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {paypalOrderId && (
                    <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-mono-code">
                      <span className="text-[#DFDFE3]">PayPal Order ID:</span>
                      <span className="text-[#FE5000] font-bold">{paypalOrderId}</span>
                    </div>
                  )}

                  {paypalCaptured ? (
                    <div className="p-3.5 rounded-xl bg-[#071D49] border border-[#FE5000]/60 text-[#FE5000] text-center font-bold text-sm flex items-center justify-center gap-2">
                      <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-[#FE5000]" />
                      <span>Payment Verified & Captured via PayPal!</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {paypalApproveUrl && <a
                        href={paypalApproveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 rounded-xl bg-[#0070BA] hover:bg-[#005ea6] text-white font-bold font-exo text-sm flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                      >
                        <span>Open PayPal Secure Payment Gateway</span>
                        <LinkSquareBoldDuotoneIcon className="w-4 h-4" />
                      </a>}
                      
                      {paypalOrderId && (
                        <button
                          type="button"
                          onClick={handleCapturePayPal}
                          className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono-code text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/20"
                        >
                          <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                          <span>Verify Completed PayPal Payment</span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Download Agreement PDF Button */}
                  {!isDigitalProduct && (
                    <div className="pt-2 border-t border-white/10">
                      <Button
                        type="button"
                        onClick={handleDownloadAgreementPdf}
                        disabled={isDownloadingPdf}
                        className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold font-exo text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/20 shadow-md"
                      >
                        {isDownloadingPdf ? (
                          <SolarMotionIcon icon={RestartCircleBoldDuotoneIcon} size={16} className="animate-spin text-[#FE5000]" />
                        ) : (
                          <FileDownloadBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                        )}
                        <span>
                          {isDownloadingPdf ? "Generating Official Contract PDF..." : "Download Itemized Agreement & Milestone Invoice (PDF)"}
                        </span>
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* COINBASE & CRYPTO RAILS SETTLEMENT CARD */}
              {paymentRail === "coinbase" && (
                <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-5">
                  {/* Currency Selection Pills */}
                  <div className="space-y-2">
                    <span className="text-xs font-mono-code text-[#DFDFE3] uppercase block font-bold">
                      Select Deposit Cryptocurrency:
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {(["USDC", "USDT", "ETH"] as const).map((coin) => (
                        <button
                          key={coin}
                          type="button"
                          onClick={() => setSelectedCrypto(coin)}
                          className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer ${
                            selectedCrypto === coin
                              ? "bg-[#FE5000] text-black border-[#FE5000] font-extrabold shadow-md"
                              : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                          }`}
                        >
                          <span className="block text-xs font-bold font-mono-code">{coin}</span>
                          <span className="block text-[10px] opacity-80 mt-0.5 font-mono-code">{CRYPTO_WALLETS[coin].networkBadge}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-xs font-mono-code text-[#DFDFE3]">Exact Deposit Amount:</span>
                    <span className="text-xl font-black font-mono-code text-[#FE5000]">{cryptoRates[selectedCrypto]}</span>
                  </div>

                  {!isDigitalProduct && monthlyTotal > 0 && (
                    <div className="pt-2 pb-1 border-b border-white/10 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono-code text-[#DFDFE3]">Scheduled Monthly Retainer:</span>
                        <span className="text-base font-bold font-mono-code text-[#FE5000]">
                          ${monthlyTotal.toLocaleString()} USD / month
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-mono-code">
                        <span className="text-[#DFDFE3]">Next Scheduled Billing Date:</span>
                        <span className="text-white font-bold">{formattedNextBillingDate}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-mono-code">
                        <span className="text-[#DFDFE3]">Next Invoice Amount:</span>
                        <span className="text-[#FE5000] font-extrabold text-sm">${monthlyTotal.toLocaleString()} USD</span>
                      </div>
                    </div>
                  )}

                  {/* High Contrast Scannable QR Code and Wallet Details */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center gap-4">
                    <div className="p-2.5 rounded-xl bg-white shrink-0 shadow-lg border border-white/20 flex flex-col items-center">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(CRYPTO_WALLETS[selectedCrypto].address)}`}
                        alt={`${selectedCrypto} Wallet QR Code`}
                        className="w-32 h-32 object-contain"
                        loading="lazy"
                      />
                      <span className="text-[10px] font-mono-code font-bold text-black mt-1">Scan via Mobile Wallet</span>
                    </div>

                    <div className="space-y-2.5 w-full min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded bg-[#FE5000]/20 text-[#FE5000] border border-[#FE5000]/30 uppercase">
                          {CRYPTO_WALLETS[selectedCrypto].networkBadge}
                        </span>
                        <span className="text-xs font-mono-code text-white font-bold truncate">
                          {CRYPTO_WALLETS[selectedCrypto].network}
                        </span>
                      </div>

                      <div>
                        <span className="text-[11px] font-mono-code text-[#DFDFE3] uppercase block mb-1">
                          Dedicated {selectedCrypto} Receiving Address:
                        </span>
                        <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-black font-mono-code text-xs text-[#FE5000] break-all border border-white/10">
                          <span className="select-all">{CRYPTO_WALLETS[selectedCrypto].address}</span>
                          <button
                            type="button"
                            onClick={() => handleCopy(CRYPTO_WALLETS[selectedCrypto].address)}
                            className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white shrink-0 cursor-pointer"
                            title="Copy address"
                          >
                            {copiedAddress ? <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" /> : <CopyBoldDuotoneIcon className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <p className="text-[12px] font-mono-code text-[#DFDFE3]/90 leading-relaxed">
                        {CRYPTO_WALLETS[selectedCrypto].instructions}
                      </p>
                    </div>
                  </div>

                  {/* Blockchain Transaction Verification (TXID) Box */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                    <label className="text-xs font-mono-code text-white uppercase font-bold flex items-center gap-2">
                      <ShieldCheckBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                      Submit Transaction Hash (TXID)
                    </label>
                    <p className="text-[12px] font-mono-code text-[#DFDFE3] leading-relaxed">
                      Broadcasting your transaction? Paste your blockchain transaction hash (TXID) below. We confirm it on the blockchain, then email your files.
                    </p>
                    {txidSuccess ? (
                      <div className="space-y-3">
                        <div className="p-3 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-mono-code text-xs flex items-center gap-2">
                          <CheckCircleBoldDuotoneIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="break-all">Transaction received, waiting for our confirmation: {txidSuccess.slice(0, 16)}...</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-center gap-2">
                        <input
                          type="text"
                          value={txidInput}
                          onChange={(e) => setTxidInput(e.target.value)}
                          placeholder="Paste transaction hash / TXID..."
                          className="w-full sm:flex-1 px-3 py-2.5 rounded-lg bg-black/60 border border-white/20 text-white font-mono-code text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#FE5000]"
                        />
                        <button
                          type="button"
                          onClick={handleSubmitTxid}
                          disabled={isSubmittingTxid || !txidInput.trim()}
                          className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#FE5000] hover:bg-[#e04700] disabled:opacity-50 text-black font-bold font-mono-code text-xs cursor-pointer transition-all shrink-0"
                        >
                          {isSubmittingTxid ? 'Sending...' : 'Submit Transaction'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Alternative: Coinbase Commerce Portal */}
                  <a
                    href={COINBASE_COMMERCE_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-xl bg-[#0052FF] hover:bg-[#0045d8] text-white font-bold font-exo text-sm flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                  >
                    <span>Open Coinbase Commerce Gateway</span>
                    <LinkSquareBoldDuotoneIcon className="w-4 h-4" />
                  </a>

                  {!isDigitalProduct && (
                    <div className="pt-2 border-t border-white/10">
                      <Button
                        type="button"
                        onClick={handleDownloadAgreementPdf}
                        disabled={isDownloadingPdf}
                        className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold font-exo text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/20 shadow-md"
                      >
                        {isDownloadingPdf ? (
                          <SolarMotionIcon icon={RestartCircleBoldDuotoneIcon} size={16} className="animate-spin text-[#FE5000]" />
                        ) : (
                          <FileDownloadBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                        )}
                        <span>
                          {isDownloadingPdf ? "Generating Official Contract PDF..." : "Download Itemized Agreement & Milestone Invoice (PDF)"}
                        </span>
                      </Button>
                    </div>
                  )}
                </div>
              )}
              {claimUrl && (
                <a
                  href={claimUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-bold font-exo text-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <FileDownloadBoldDuotoneIcon className="w-5 h-5 text-black" />
                  <span>Download Your Files (link works for 72 hours)</span>
                </a>
              )}

              <Button
                variant="outline"
                onClick={onClose}
                className="w-full border-white/20 text-white hover:bg-white/10 text-xs py-2.5 cursor-pointer"
              >
                Done / Close Window
              </Button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
