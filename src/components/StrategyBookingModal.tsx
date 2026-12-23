import React, { useState } from 'react';
import { 
  CloseCircleBoldDuotoneIcon, 
  CalendarBoldDuotoneIcon, 
  ClockCircleBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  UserBoldDuotoneIcon, 
  LetterBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  BuildingsBoldDuotoneIcon, 
  StarsBoldDuotoneIcon,
  BotBoldDuotoneIcon,
  CodeSquareBoldDuotoneIcon,
  GraphUpBoldDuotoneIcon,
  VideocameraRecordBoldDuotoneIcon,
  LayersMinimalisticBoldDuotoneIcon,
  GitBranchBoldDuotoneIcon,
  ServerBoldDuotoneIcon,
  LayersBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { ServiceId } from '../types';

interface StrategyBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: ServiceId;
  initialData?: {
    fullName?: string;
    email?: string;
    phone?: string;
    website?: string;
    notes?: string;
  };
}

interface ServiceOptionItem {
  id: string;
  label: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string; size?: number | string }>;
}

const SERVICE_OPTIONS: ServiceOptionItem[] = [
  { 
    id: 'custom-web', 
    label: 'Custom Web Design & Marketing Backend', 
    tagline: 'High-speed React web systems & custom codebases',
    icon: CodeSquareBoldDuotoneIcon 
  },
  { 
    id: 'ai-agents', 
    label: 'AI Voice & Chat Agents', 
    tagline: '24/7 missed call answering & high-ticket outbound sales',
    icon: BotBoldDuotoneIcon 
  },
  { 
    id: 'social-distribution', 
    label: 'Social Media Content & Distribution Engine', 
    tagline: 'High-authority video reels and multi-platform content',
    icon: GraphUpBoldDuotoneIcon 
  },
  { 
    id: 'ad-video', 
    label: 'Video & Ad Management', 
    tagline: 'High-converting video production & ad campaigns',
    icon: VideocameraRecordBoldDuotoneIcon 
  },
  { 
    id: 'enterprise-strategy', 
    label: 'Marketing Strategy & Fractional CMO', 
    tagline: 'Full-funnel offer strategy & executive growth steering',
    icon: LayersMinimalisticBoldDuotoneIcon 
  },
  { 
    id: 'automations-workflows', 
    label: 'Automations & Workflows', 
    tagline: 'Custom CRM middleware, API syncs & lead workflows',
    icon: GitBranchBoldDuotoneIcon 
  },
  { 
    id: 'business-intelligence', 
    label: 'Business Intelligence & Reporting', 
    tagline: 'Unified marketing command centers & real-time reporting',
    icon: ServerBoldDuotoneIcon 
  },
  { 
    id: 'multi-bundle', 
    label: 'Tri-Channel Growth Bundle (All 3 Systems)', 
    tagline: 'AI Voice + Turnkey Social Media + Fast Custom Web',
    icon: StarsBoldDuotoneIcon 
  },
  { 
    id: 'custom-scope', 
    label: 'Custom Engineering & Growth Sprint', 
    tagline: 'Bespoke custom architecture for specialized requirements',
    icon: LayersBoldDuotoneIcon 
  },
];

export const StrategyBookingModal: React.FC<StrategyBookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
  initialData
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState<string>(initialServiceId || 'custom-web');
  const [timeline, setTimeline] = useState<string>('immediate');
  const [budget, setBudget] = useState<string>('5k-10k');
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: initialData?.fullName || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    company: '',
    website: initialData?.website || '',
    bottleneck: initialData?.notes || ''
  });

  // Sync initialData if modal opens with new pre-filled data
  React.useEffect(() => {
    if (isOpen) {
      if (initialServiceId) setSelectedService(initialServiceId);
      if (initialData) {
        setFormData(prev => ({
          ...prev,
          fullName: initialData.fullName ?? prev.fullName,
          email: initialData.email ?? prev.email,
          phone: initialData.phone ?? prev.phone,
          website: initialData.website ?? prev.website,
          bottleneck: initialData.notes ?? prev.bottleneck,
        }));
      }
    }
  }, [isOpen, initialServiceId, initialData]);

  const [selectedDate, setSelectedDate] = useState<string>('Tomorrow, 2:00 PM EST');

  if (!isOpen) return null;

  const handleSubmitStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) {
      setFormError('Please provide both your full name and work email to proceed.');
      return;
    }
    setFormError(null);
    setStep(2);
  };

  const handleConfirmBooking = () => {
    try {
      const leadPayload = {
        source: 'strategy_booking_modal',
        leadInfo: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          website: formData.website,
          notes: formData.bottleneck,
          scheduledSlot: selectedDate,
          timeline,
          budget,
        },
        serviceId: selectedService,
      };

      // 1. Dispatch to server CRM lead ingestion
      fetch('/api/crm/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload),
      }).catch((err) => console.warn('[CRM Lead Dispatch Warning]', err));

      // 2. Safe local repository backup
      if (typeof window !== 'undefined' && window.localStorage) {
        const stored = JSON.parse(localStorage.getItem('2xcel_strategy_bookings') || '[]');
        stored.unshift({ ...leadPayload, timestamp: new Date().toISOString() });
        localStorage.setItem('2xcel_strategy_bookings', JSON.stringify(stored.slice(0, 50)));
      }
    } catch {
      // safe fallback
    }
    setStep(3);
  };

  const availableSlots = [
    'Tomorrow, 10:00 AM EST',
    'Tomorrow, 2:00 PM EST',
    'Tomorrow, 4:30 PM EST',
    'Thursday, 11:00 AM EST',
    'Thursday, 3:00 PM EST',
    'Friday, 1:00 PM EST'
  ];

  const selectedServiceLabel =
    SERVICE_OPTIONS.find(s => s.id === selectedService)?.label || selectedService;

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-modal-scroll="true"
      onWheel={(e) => e.stopPropagation()}
      className="fixed inset-0 z-[110] flex items-start sm:items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-y-contain"
    >
      <div 
        id="strategy-booking-modal"
        data-inner-scroll="true"
        onWheel={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-y-contain bg-[#071D49] border border-[#FE5000]/40 rounded-3xl shadow-[0_0_60px_-10px_rgba(254,80,0,0.25)] p-6 sm:p-8 text-white relative animate-in fade-in zoom-in-95 duration-200 my-auto scrollbar-thin scrollbar-thumb-white/30"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2.5 rounded-xl bg-black/60 text-zinc-300 hover:text-white hover:border-white/30 border border-white/10 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <CloseCircleBoldDuotoneIcon className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pb-6 border-b border-white/15 space-y-3">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white tracking-tight">
            {step === 3 ? 'Call Confirmed' : 'Schedule Call'}
          </h2>
          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
            {step === 3 
              ? 'Your consultation session has been placed on our senior partner calendar.'
              : 'Direct consultation with our engineering directors. Zero sales pitching, strictly architectural analysis.'}
          </p>

          {/* Call Info Strip Directly Below Subheadline */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3 text-sm sm:text-base font-semibold">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FE5000]/15 border border-[#FE5000]/30 text-[#FE5000]">
              <SolarMotionIcon icon={ClockCircleBoldDuotoneIcon} size={18} motion="pulse" className="text-[#FE5000] shrink-0" />
              <span>30-Minute Consultation</span>
            </div>
            {formData.website && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#00F5D4]/15 border border-[#00F5D4]/30 text-[#00F5D4]">
                <SolarMotionIcon icon={StarsBoldDuotoneIcon} size={18} motion="glow" className="text-[#00F5D4] shrink-0" />
                <span>Auditing: {formData.website.replace(/^https?:\/\//i, '').replace(/\/$/, '')} (Audit Rebate Active)</span>
              </div>
            )}
          </div>
        </div>

        {/* STEP 1: Details & Qualifications */}
        {step === 1 && (
          <form onSubmit={handleSubmitStep1} className="py-6 space-y-6 text-left">
            {/* Service Selection */}
            <div className="space-y-2">
              <label className="text-sm sm:text-base font-bold text-white block">
                Primary Service of Interest:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1.5 border border-white/10 rounded-2xl bg-black/40">
                {SERVICE_OPTIONS.map((srv) => {
                  const Icon = srv.icon;
                  const isSelected = selectedService === srv.id;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setSelectedService(srv.id)}
                      className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-[#FE5000]/15 border-[#FE5000] text-white shadow-md'
                          : 'bg-black/60 border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${isSelected ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-[#FE5000]'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <span className="font-bold text-[15px] block truncate text-white">
                          {srv.label}
                        </span>
                        <span className="text-[13px] text-zinc-400 block line-clamp-1">
                          {srv.tagline}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-sm sm:text-base font-bold text-white block">
                  Full Name *
                </label>
                <div className="relative">
                  <UserBoldDuotoneIcon className="w-5 h-5 text-zinc-400 absolute left-3.5 top-4" />
                  <input
                    type="text"
                    required
                    placeholder="Marcus Vance"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#000000] border border-white/20 text-base sm:text-lg text-white placeholder:text-zinc-500 focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm sm:text-base font-bold text-white block">
                  Work Email *
                </label>
                <div className="relative">
                  <LetterBoldDuotoneIcon className="w-5 h-5 text-zinc-400 absolute left-3.5 top-4" />
                  <input
                    type="email"
                    required
                    placeholder="m.vance@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#000000] border border-white/20 text-base sm:text-lg text-white placeholder:text-zinc-500 focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm sm:text-base font-bold text-white block">
                  Phone / WhatsApp
                </label>
                <div className="relative">
                  <PhoneCallingRoundedBoldDuotoneIcon className="w-5 h-5 text-zinc-400 absolute left-3.5 top-4" />
                  <input
                    type="tel"
                    placeholder="(403) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#000000] border border-white/20 text-base sm:text-lg text-white placeholder:text-zinc-500 focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm sm:text-base font-bold text-white block">
                  Company / Website URL
                </label>
                <div className="relative">
                  <BuildingsBoldDuotoneIcon className="w-5 h-5 text-zinc-400 absolute left-3.5 top-4" />
                  <input
                    type="text"
                    placeholder="https://company.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#000000] border border-white/20 text-base sm:text-lg text-white placeholder:text-zinc-500 focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Target Budget & Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              <div className="space-y-2">
                <label className="text-sm sm:text-base font-bold text-white block">
                  Target Implementation Budget
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: '3k-5k', label: '$3.5k - $5k' },
                    { id: '5k-10k', label: '$5k - $10k' },
                    { id: '10k+', label: '$10k+' }
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBudget(b.id)}
                      className={`py-3 px-2 rounded-xl border text-center text-sm sm:text-base font-bold transition-all cursor-pointer ${
                        budget === b.id 
                          ? 'bg-[#FE5000] border-[#FE5000] text-black font-extrabold shadow-lg shadow-[#FE5000]/30' 
                          : 'bg-[#000000] border-white/20 text-zinc-200 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm sm:text-base font-bold text-white block">
                  Target Deployment Timeline
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { id: 'immediate', label: '14-Day Sprint' },
                    { id: '30days', label: 'Within 30 Days' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTimeline(t.id)}
                      className={`py-3 px-3 rounded-xl border text-center text-sm sm:text-base font-bold transition-all cursor-pointer ${
                        timeline === t.id 
                          ? 'bg-[#FE5000] border-[#FE5000] text-black font-extrabold shadow-lg shadow-[#FE5000]/30' 
                          : 'bg-[#000000] border-white/20 text-zinc-200 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Bottleneck */}
            <div className="space-y-2">
              <label className="text-sm sm:text-base font-bold text-white block">
                What is your primary conversion or operational bottleneck?
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Missed customer inquiries after hours, slow website loading speed, or manual data entry between systems..."
                value={formData.bottleneck}
                onChange={(e) => {
                  setFormData({ ...formData, bottleneck: e.target.value });
                  if (formError) setFormError(null);
                }}
                className="w-full p-4 rounded-xl bg-[#000000] border border-white/20 text-base sm:text-lg text-white placeholder:text-zinc-500 focus:border-[#FE5000] focus:ring-1 focus:ring-[#FE5000] outline-none resize-none transition-colors"
              />
            </div>

            {formError && (
              <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-sm text-red-400 font-mono-code flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 px-6 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold text-base sm:text-lg transition-all shadow-lg shadow-[#FE5000]/30 flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
            >
              <span>Next: Select Date & Time Slot</span>
              <AltArrowRightBoldDuotoneIcon className="w-5 h-5" />
            </button>
          </form>
        )}

        {/* STEP 2: Time Slot Picker */}
        {step === 2 && (
          <div className="py-6 space-y-6">
            <div className="p-4 rounded-xl bg-[#000000] border border-white/10 flex items-center justify-between text-sm sm:text-base font-medium">
              <span className="text-zinc-200">Meeting With: Senior Engineering Partner</span>
              <span className="text-[#FE5000] font-mono font-bold">Duration: 30 Mins</span>
            </div>

            <div className="space-y-3">
              <label className="text-sm sm:text-base font-bold text-white block">
                Select Your Strategy Slot:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {availableSlots.map((slot, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedDate(slot)}
                    className={`p-4 rounded-xl border text-left text-sm sm:text-base font-mono transition-all flex items-center justify-between cursor-pointer ${
                      selectedDate === slot
                        ? 'bg-[#FE5000] border-[#FE5000] text-black font-extrabold shadow-lg shadow-[#FE5000]/30'
                        : 'bg-[#000000] border-white/20 text-white hover:border-white/40'
                    }`}
                  >
                    <span>{slot}</span>
                    {selectedDate === slot && <CheckCircleBoldDuotoneIcon className="w-5 h-5 text-black" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#071D49] border border-white/15 text-sm sm:text-base text-zinc-200 space-y-2">
              <span className="text-white font-bold block text-base sm:text-lg">What we will review on this call:</span>
              <p>• Forensic breakdown of your current website conversion rate</p>
              <p>• Live demonstration of voice AI and automations matching your industry</p>
              <p>• Fixed turnkey quote with clear milestone deliverables</p>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-base font-bold cursor-pointer transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="w-2/3 py-4 rounded-xl bg-[#FE5000] text-black font-extrabold text-base sm:text-lg hover:bg-[#FE5000]/90 shadow-lg shadow-[#FE5000]/30 cursor-pointer transition-all"
              >
                Confirm Call
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Confirmed Success State */}
        {step === 3 && (
          <div className="py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-[#FE5000]/15 border border-[#FE5000] text-[#FE5000] flex items-center justify-center mx-auto">
              <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={36} motion="pulse" className="text-[#FE5000]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                Call Locked In!
              </h3>
              <p className="text-base sm:text-lg text-zinc-200 max-w-md mx-auto">
                A calendar invitation and Google Meet link have been dispatched to <strong className="text-white">{formData.email || 'your email'}</strong>.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#000000] border border-white/15 max-w-md mx-auto text-sm sm:text-base font-mono text-left space-y-2.5">
              <div className="flex justify-between">
                <span className="text-zinc-400">Scheduled Time:</span>
                <span className="text-[#FE5000] font-bold">{selectedDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Duration:</span>
                <span className="text-white font-bold">30 Minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Partner Lead:</span>
                <span className="text-white">Director of Systems Architecture</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-zinc-400 shrink-0">Service Focus:</span>
                <span className="text-white text-right truncate">{selectedServiceLabel}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-base border border-white/20 transition-colors cursor-pointer"
            >
              Return to Website
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
