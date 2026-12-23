import React, { useState } from 'react';
import { 
  VideoFrameBoldDuotoneIcon, 
  Code2BoldDuotoneIcon, 
  BotBoldDuotoneIcon, 
  Routing2BoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  ArrowRightBoldDuotoneIcon, 
  VolumeLoudBoldDuotoneIcon, 
  VolumeCrossBoldDuotoneIcon,
  StarsBoldDuotoneIcon,
  BoltBoldDuotoneIcon,
  Pulse2BoldDuotoneIcon,
  PhoneCallingRoundedBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from '@/components/ui/SolarMotionIcon';
import { ServiceId } from '../../types';

interface InteractiveMediaStageProps {
  onNavigateToService?: (serviceId: ServiceId) => void;
  onOpenBooking: () => void;
}

type ChannelId = 'video' | 'web' | 'voice' | 'automation';

export const InteractiveMediaStage: React.FC<InteractiveMediaStageProps> = ({
  onNavigateToService,
  onOpenBooking
}) => {
  const [activeChannel, setActiveChannel] = useState<ChannelId>('video');
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [activeDeviceView, setActiveDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [voiceCallStep, setVoiceCallStep] = useState<number>(2);

  const channels = [
    {
      id: 'video' as ChannelId,
      label: 'Performance Video Creative',
      shortLabel: 'Video Creative',
      icon: <SolarMotionIcon icon={VideoFrameBoldDuotoneIcon} size={20} motionVariant="pulse" />,
      serviceId: 'ad-video' as ServiceId,
      headline: 'Direct-Response Commercial Video That Converts Feeds Into Revenue',
      badgeMetric: '+82% Hook Retention Rate'
    },
    {
      id: 'web' as ChannelId,
      label: 'Sub-Second Custom Web',
      shortLabel: 'Custom Web',
      icon: <SolarMotionIcon icon={Code2BoldDuotoneIcon} size={20} motionVariant="glow" />,
      serviceId: 'custom-web' as ServiceId,
      headline: 'High-Performance React Infrastructure Built for Sub-Second Speed',
      badgeMetric: '450ms Average Load Time'
    },
    {
      id: 'voice' as ChannelId,
      label: '24/7 AI Voice Intake',
      shortLabel: 'AI Voice Agents',
      icon: <SolarMotionIcon icon={BotBoldDuotoneIcon} size={20} motionVariant="radar" />,
      serviceId: 'ai-agents' as ServiceId,
      headline: 'Autonomous Inbound Reception Answering Every Call Within 2 Rings',
      badgeMetric: '100% Pickup Rate 24/7'
    },
    {
      id: 'automation' as ChannelId,
      label: 'Cloud Automations & CRM',
      shortLabel: 'Automations',
      icon: <SolarMotionIcon icon={Routing2BoldDuotoneIcon} size={20} motionVariant="float" />,
      serviceId: 'automations-workflows' as ServiceId,
      headline: 'Synchronized Middleware Connecting Your Leads, CRM, and Billing',
      badgeMetric: 'Under 3-Second Lead Relay'
    }
  ];

  const currentChannelData = channels.find(c => c.id === activeChannel) || channels[0];

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden">
      
      {/* Ambient background glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#071D49]/80 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#FE5000]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Section Headline */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h2 className="site-headline-h2 text-white">
            Experience the Engineered Architecture in Real Time
          </h2>
          <p className="site-subheadline text-[#DFDFE3] max-w-3xl mx-auto">
            Switch between active channels to preview our custom web codebases, high-ticket video ads, autonomous AI voice intake, and instant cloud pipelines.
          </p>
        </div>

        {/* 1. CHANNEL SELECTION TABS (MINIMUM 17PX TYPOGRAPHY) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
          {channels.map((chan) => {
            const isActive = activeChannel === chan.id;
            return (
              <button
                key={chan.id}
                type="button"
                onClick={() => setActiveChannel(chan.id)}
                className={`p-4 rounded-2xl flex items-center gap-3 transition-all cursor-pointer border text-left card-hover-elevate ${
                  isActive
                    ? 'bg-gradient-to-r from-[#071D49] to-[#041230] border-[#FE5000] text-white shadow-[0_0_25px_rgba(254,80,0,0.3)]'
                    : 'bg-[#071D49]/40 border-white/10 text-[#DFDFE3] hover:border-white/30 hover:bg-[#071D49]/70'
                }`}
              >
                <div className={`p-2.5 rounded-xl shrink-0 ${
                  isActive ? 'bg-[#FE5000] text-black shadow-md' : 'bg-white/10 text-[#FE5000]'
                }`}>
                  {chan.icon}
                </div>
                <div className="min-w-0">
                  <span className="block font-bold font-exo text-[17px] text-white truncate">
                    {chan.shortLabel}
                  </span>
                  <span className={`block text-xs font-mono-code font-bold truncate ${
                    isActive ? 'text-[#FE5000]' : 'text-zinc-400'
                  }`}>
                    {chan.badgeMetric}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 2. THE THEATER SCREEN FRAME */}
        <div className="rounded-3xl bg-gradient-to-b from-zinc-900 to-black p-2 sm:p-3 border border-white/20 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] max-w-6xl mx-auto">
          
          {/* Top Bezel Status Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-black/80 rounded-t-2xl border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-[#FE5000]/80" />
              <span className="ml-3 text-xs sm:text-sm font-mono-code text-zinc-400">
                2XceL Studio Console: {currentChannelData.label}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-xs font-mono-code text-[#FE5000]">
                <span className="w-2 h-2 rounded-full bg-[#FE5000] animate-ping" />
                Live Engine Feed
              </span>
            </div>
          </div>

          {/* MAIN SCREEN CANVAS */}
          <div className="relative bg-[#040E24] rounded-b-2xl overflow-hidden min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] flex items-center justify-center border-t border-black">
            
            {/* ================= CHANNEL 1: VIDEO CREATIVE ================= */}
            {activeChannel === 'video' && (
              <div className="relative w-full h-full min-h-[480px] flex flex-col justify-between p-6 sm:p-10">
                <video
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                  src="https://assets.mixkit.co/videos/preview/mixkit-funny-prairie-dog-looking-around-42774-large.mp4"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Top overlay controls */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="px-4 py-1.5 rounded-full bg-black/70 border border-white/20 backdrop-blur-md text-white font-mono-code text-sm flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FE5000] animate-pulse" />
                    <span>Commercial Video Production: Gopher Hole Museum Spot</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-3 rounded-xl bg-black/70 hover:bg-black border border-white/20 text-white transition-all cursor-pointer"
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  >
                    {isMuted ? <SolarMotionIcon icon={VolumeCrossBoldDuotoneIcon} size={20} className="text-zinc-400" /> : <SolarMotionIcon icon={VolumeLoudBoldDuotoneIcon} size={20} className="text-[#FE5000]" />}
                  </button>
                </div>

                {/* Bottom Story & Metrics Panel */}
                <div className="relative z-10 max-w-2xl space-y-3">
                  <div className="p-5 rounded-2xl bg-[#071D49]/90 border border-[#FE5000]/50 backdrop-blur-md shadow-2xl space-y-2">
                    <h3 className="text-2xl font-bold font-exo text-white">
                      Psychology-Driven Video Hooks Built for Paid Media Scaling
                    </h3>
                    <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                      Every production combines cinematic commercial filming with strict 3-second retention hooks engineered to lower cost per lead across Meta, TikTok, and YouTube.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-4 text-[17px] font-mono-code text-white">
                      <span className="text-[#FE5000] font-bold">+82% 3-Second Retention</span>
                      <span className="text-white/30">•</span>
                      <span>4K Master Exports</span>
                      <span className="text-white/30">•</span>
                      <span>Turnkey Scripting</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================= CHANNEL 2: SUB-SECOND CUSTOM WEB ================= */}
            {activeChannel === 'web' && (
              <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between space-y-6">
                
                {/* Responsive Viewport Switcher */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-black/60 p-1.5 rounded-xl border border-white/10">
                    <button
                      onClick={() => setActiveDeviceView('desktop')}
                      className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                        activeDeviceView === 'desktop' ? 'bg-[#FE5000] text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Desktop Viewport
                    </button>
                    <button
                      onClick={() => setActiveDeviceView('mobile')}
                      className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                        activeDeviceView === 'mobile' ? 'bg-[#FE5000] text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Mobile Responsive
                    </button>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FE5000]/10 border border-[#FE5000]/30 text-[#FE5000] font-mono-code text-sm font-bold">
                    <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={16} />
                    <span>Google Lighthouse Performance Score: 99 / 100</span>
                  </div>
                </div>

                {/* Simulated Web Application Canvas */}
                <div className="flex-1 flex items-center justify-center py-6">
                  <div className={`transition-all duration-500 rounded-2xl bg-black border border-white/20 p-6 shadow-2xl flex flex-col justify-between ${
                    activeDeviceView === 'desktop' ? 'w-full max-w-3xl min-h-[260px]' : 'w-72 min-h-[340px]'
                  }`}>
                    <div className="flex items-center justify-between pb-4 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FE5000]" />
                        <span className="font-bold font-exo text-white text-base">Client Experience Architecture</span>
                      </div>
                      <span className="font-mono-code text-xs text-[#FE5000]">Load Time: 420ms</span>
                    </div>

                    <div className="py-6 space-y-4 text-center">
                      <h4 className="text-xl sm:text-2xl font-extrabold font-exo text-white">
                        Zero Bloat. Instant Conversions. Hand-Crafted Code.
                      </h4>
                      <p className="text-[17px] text-[#DFDFE3] max-w-xl mx-auto font-worksans">
                        No bulky WordPress plugins or slow drag-and-drop templates. We engineer lightweight React and Next.js applications that load before your prospects can bounce.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm font-mono-code text-zinc-400">
                      <span>✓ 100% Code Ownership</span>
                      <span>✓ Built-In Autonomous CRM</span>
                      <span>✓ Sub-Second Core Web Vitals</span>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-[17px] text-[#DFDFE3]">
                    Includes custom database routing, integrated lead pipelines, and complete ownership with zero ongoing seat licenses.
                  </p>
                </div>
              </div>
            )}

            {/* ================= CHANNEL 3: 24/7 AI VOICE INTAKE ================= */}
            {activeChannel === 'voice' && (
              <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between space-y-6">
                
                {/* Voice Call Status Header */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-black/60 border border-white/15">
                    <span className="w-3 h-3 rounded-full bg-[#FE5000] animate-ping" />
                    <span className="font-mono-code text-sm text-white font-bold">
                      Simulated Inbound Call: Active at 9:14 PM (After Hours)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {[1, 2, 3].map((step) => (
                      <button
                        key={step}
                        onClick={() => setVoiceCallStep(step)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono-code font-bold transition-all cursor-pointer ${
                          voiceCallStep === step ? 'bg-[#FE5000] text-black' : 'bg-white/10 text-zinc-400'
                        }`}
                      >
                        Scenario 0{step}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animated Voice Soundwave & Live Transcript */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  
                  {/* Left: Waveform & Audio Simulator */}
                  <div className="p-6 rounded-2xl bg-black/80 border border-white/15 space-y-5 text-center flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#FE5000]/15 border border-[#FE5000]/40 flex items-center justify-center text-[#FE5000]">
                      <SolarMotionIcon icon={PhoneCallingRoundedBoldDuotoneIcon} size={32} motionVariant="pulse" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-mono-code text-zinc-400 uppercase tracking-widest block">
                        Direct Inbound Line
                      </span>
                      <h4 className="text-xl font-bold font-exo text-white">
                        AI Voice Agent Answering
                      </h4>
                    </div>

                    {/* Soundwave Bars */}
                    <div className="flex items-center justify-center gap-1.5 h-12 w-full max-w-xs">
                      {[40, 70, 95, 60, 85, 100, 75, 50, 90, 65, 45, 80, 55].map((h, i) => (
                        <span
                          key={i}
                          className="w-1.5 rounded-full bg-gradient-to-t from-[#071D49] to-[#FE5000] transition-all duration-300"
                          style={{ 
                            height: `${h}%`,
                            animation: `pulseGlow ${1 + (i % 3) * 0.4}s ease-in-out infinite alternate`
                          }}
                        />
                      ))}
                    </div>

                    <span className="text-xs font-mono-code text-[#FE5000]">
                      Sub-800ms Voice Response Latency
                    </span>
                  </div>

                  {/* Right: Live Transcript & Qualification Ledger */}
                  <div className="p-6 rounded-2xl bg-[#071D49]/80 border border-white/15 space-y-4">
                    <span className="text-xs font-bold font-mono-code text-[#FE5000] uppercase tracking-wider block">
                      Live Intake & Lead Verification:
                    </span>

                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 space-y-1">
                        <span className="text-xs font-mono-code text-zinc-400 block">Caller Audio Transcript:</span>
                        <p className="text-[17px] text-white font-medium italic">
                          "Hi, we need to remodel our commercial building next month. Are you available for a proposal next Thursday morning?"
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[#DFDFE3]">Caller Verification:</span>
                          <span className="text-white font-bold font-mono-code">Decision Maker Verified</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[#DFDFE3]">Project Budget:</span>
                          <span className="text-[#FE5000] font-bold font-mono-code">$45,000 to $70,000 Range</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[#DFDFE3]">Calendar Slot:</span>
                          <span className="text-white font-bold font-mono-code">Thursday 10:00 AM Alberta Time Locked</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-[17px] text-[#DFDFE3]">
                    Answers after-hours, eliminates missed voicemails, and locks high-intent appointments straight into your calendar 24 hours a day.
                  </p>
                </div>
              </div>
            )}

            {/* ================= CHANNEL 4: CLOUD AUTOMATIONS & CRM ================= */}
            {activeChannel === 'automation' && (
              <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between space-y-6">
                
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <span className="px-4 py-2 rounded-xl bg-black/60 border border-white/15 font-mono-code text-sm text-white font-bold">
                    Single-Stream Automation Queue: Active Pipeline
                  </span>
                  <span className="text-xs font-mono-code text-[#FE5000]">
                    Execution Time: 1.84 Seconds Total
                  </span>
                </div>

                {/* Kinetic Pipeline Diagram */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 py-4">
                  {[
                    { step: '01', title: 'Website Form Submission', note: 'Lead arrives with verified UTM parameters', icon: <SolarMotionIcon icon={Code2BoldDuotoneIcon} size={20} className="text-[#FE5000]" /> },
                    { step: '02', title: 'Instant CRM Dispatch', note: 'Contact created & deal stage initialized', icon: <SolarMotionIcon icon={Pulse2BoldDuotoneIcon} size={20} className="text-[#FE5000]" /> },
                    { step: '03', title: 'SMS & Calendar Alert', note: 'Sales rep gets instant text with full dossier', icon: <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={20} className="text-amber-400" /> },
                    { step: '04', title: 'Invoice & QuickBooks Sync', note: 'Zero manual data entry or accounting delays', icon: <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={20} className="text-[#FE5000]" /> }
                  ].map((node, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-black/80 border border-white/15 flex flex-col justify-between space-y-4 card-hover-elevate relative group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-code text-xs px-2 py-0.5 rounded bg-white/10 text-zinc-300">
                          Step {node.step}
                        </span>
                        <div className="p-2 rounded-lg bg-white/5">
                          {node.icon}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-lg font-bold font-exo text-white leading-snug">
                          {node.title}
                        </h4>
                        <p className="text-[17px] text-[#DFDFE3] leading-relaxed">
                          {node.note}
                        </p>
                      </div>

                      {i < 3 && (
                        <div className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-[#FE5000]">
                          &rarr;
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#071D49]/70 border border-[#FE5000]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                  <p className="text-[17px] text-white">
                    <strong>100% Client Tool Ownership:</strong> We engineer and maintain the pipeline, while you own your accounts and customer data directly.
                  </p>
                  <span className="text-[17px] font-bold font-mono-code text-[#FE5000] shrink-0">
                    $500 / month on-demand
                  </span>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Stage Action Strip */}
          <div className="p-4 sm:p-5 bg-black/90 rounded-b-2xl border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-0.5 text-center sm:text-left">
              <span className="text-[17px] font-bold text-white block">
                {currentChannelData.headline}
              </span>
              <span className="text-[17px] text-[#DFDFE3] block">
                Engineered to your exact operational specifications with zero template restrictions.
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
              {onNavigateToService && (
                <button
                  type="button"
                  onClick={() => onNavigateToService(currentChannelData.serviceId)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-[17px] border border-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer card-hover-elevate"
                >
                  <span>Explore {currentChannelData.shortLabel}</span>
                  <SolarMotionIcon icon={ArrowRightBoldDuotoneIcon} size={20} />
                </button>
              )}

              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold text-[17px] transition-all shadow-[0_0_25px_-5px_rgba(254,80,0,0.5)] flex items-center justify-center gap-2 cursor-pointer btn-shimmer whitespace-nowrap"
              >
                <span>Schedule Consultation</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
