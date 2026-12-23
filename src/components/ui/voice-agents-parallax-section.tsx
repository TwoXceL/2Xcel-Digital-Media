'use client';

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  BotBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  GlobeBoldDuotoneIcon, 
  CheckCircleBoldDuotoneIcon, 
  BoltBoldDuotoneIcon 
} from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";

export interface VoiceAgentSectionData {
  id: number;
  tag?: string;
  icon?: React.ReactNode;
  title: string;
  description: React.ReactNode;
  reverse: boolean;
}

const voiceAgentSections: VoiceAgentSectionData[] = [
  {
    id: 1,
    tag: "AGENT ARCHITECTURE 01 • WEB CONVERSION",
    icon: <SolarMotionIcon icon={GlobeBoldDuotoneIcon} size={32} className="text-[#FE5000] mb-4" motionVariant="radar" />,
    title: "Website Hybrid Voice & Chat Agent",
    description: (
      <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#DFDFE3]">
        <p>
          Standard rule-based website chatbots frustrate buyers with rigid decision trees and dead-end "leave your email" prompts. When high-intent prospects land on your site at 2:00 AM, they expect immediate, intelligent answers. Our Website Hybrid Voice &amp; Chat Agent embeds directly into your site, giving visitors the freedom to either speak aloud using their microphone or type naturally in real time.
        </p>
        <p>
          Trained via deep vector ingestion on your entire website, documentation, pricing matrices, and FAQs, the agent resolves complex buyer objections on the spot. Instead of letting prospects bounce to a competitor, it guides qualified visitors directly into an embedded calendar widget to lock in confirmed sales appointments and fire instant alerts to your team via Slack, email, or CRM webhook.
        </p>

        {/* Capacity & Usage Thresholds */}
        <div className="pt-3 p-4 rounded-xl bg-black/60 border border-white/10 space-y-2.5">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider flex items-center gap-1.5">
            <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={14} className="text-[#FE5000]" />
            Capacity &amp; Usage Thresholds:
          </p>
          <ul className="space-y-1.5 text-xs text-[#DFDFE3]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Includes 500 interactive minutes / month</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>$0.50/minute for overage usage</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Unlimited concurrent website visitors</span>
            </li>
          </ul>
        </div>

        {/* Included Deliverables */}
        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider flex items-center gap-1.5">
            <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={14} className="text-[#FE5000]" />
            Included Deliverables:
          </p>
          <ul className="space-y-1.5 text-xs text-[#DFDFE3]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Bimodal interaction: Prospects can speak aloud or type text</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Full site context crawling (scrapes FAQs, pricing &amp; docs)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Embedded calendar scheduling widget inside chat</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Custom branding matching your website dark/light theme</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Instant lead alert via Slack / Webhook / Email</span>
            </li>
          </ul>
        </div>
      </div>
    ),
    reverse: false
  },
  {
    id: 2,
    tag: "AGENT ARCHITECTURE 02 • 24/7 INBOUND TELEPHONY",
    icon: <SolarMotionIcon icon={PhoneCallingRoundedBoldDuotoneIcon} size={32} className="text-[#FE5000] mb-4" motionVariant="pulse" />,
    title: "Inbound Voice Agent",
    description: (
      <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#DFDFE3]">
        <p>
          Over 62% of high-intent inbound phone calls occur outside standard 9-to-5 business hours or while your front desk is tied up on another line. When a prospect hits voicemail, they rarely leave a message; they simply call the next provider on Google. Our 24/7 Inbound Voice Agent answers every single call within two rings with natural, human-grade cadence and sub-800ms conversational latency.
        </p>
        <p>
          Connected directly to your company's knowledge vault and live scheduling calendars, the agent answers granular service questions, qualifies caller intent and budget, and books appointments while the caller is still on the line. For urgent high-ticket opportunities during business hours, it executes our Warm Handshake Protocol, briefing your human closer for three seconds before seamlessly bridging the live call.
        </p>

        {/* Capacity & Usage Thresholds */}
        <div className="pt-3 p-4 rounded-xl bg-black/60 border border-white/10 space-y-2.5">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider flex items-center gap-1.5">
            <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={14} className="text-[#FE5000]" />
            Capacity &amp; Usage Thresholds:
          </p>
          <ul className="space-y-1.5 text-xs text-[#DFDFE3]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Includes 500 call minutes / month</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>$0.50/minute for overage usage</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Dedicated local or toll-free telephone trunk</span>
            </li>
          </ul>
        </div>

        {/* Included Deliverables */}
        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider flex items-center gap-1.5">
            <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={14} className="text-[#FE5000]" />
            Included Deliverables:
          </p>
          <ul className="space-y-1.5 text-xs text-[#DFDFE3]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Sub-800ms conversational response latency</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Custom prompt engineering &amp; objection matrix</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Live Google Calendar / Calendly synchronization</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Immediate post-call SMS &amp; email summary dispatch</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Real-time CRM recording &amp; transcript injection</span>
            </li>
          </ul>
        </div>
      </div>
    ),
    reverse: true
  },
  {
    id: 3,
    tag: "AGENT ARCHITECTURE 03 • PROACTIVE PIPELINE SCALE",
    icon: <SolarMotionIcon icon={BotBoldDuotoneIcon} size={32} className="text-blue-500 mb-4" motionVariant="glow" />,
    title: "Outbound Sales Agent",
    description: (
      <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[#DFDFE3]">
        <p>
          Speed-to-lead is the single biggest determinant of conversion rate, yet human sales teams suffer from call reluctance, burnout, and slow follow-up times. Our autonomous Outbound Sales Agent dials web form opt-ins within 30 seconds of submission and systematically works through thousands of dormant CRM records, past quotes, and aged leads without ever taking a break.
        </p>
        <p>
          Engineered with full STIR/SHAKEN carrier compliance and local caller ID reputation monitoring, your outbound campaigns achieve maximum pickup rates across global timezones. Each call dynamically injects the prospect's name, company, and historical pain points to re-engage cold pipeline, confirm upcoming appointments to eliminate no-shows, and transfer hot buyers straight to your executive desk.
        </p>

        {/* Capacity & Usage Thresholds */}
        <div className="pt-3 p-4 rounded-xl bg-black/60 border border-white/10 space-y-2.5">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider flex items-center gap-1.5">
            <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={14} className="text-blue-400" />
            Capacity &amp; Usage Thresholds:
          </p>
          <ul className="space-y-1.5 text-xs text-[#DFDFE3]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Includes 1,000 call minutes / month</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Carrier compliance &amp; STIR/SHAKEN registration</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Automated retry algorithms</span>
            </li>
          </ul>
        </div>

        {/* Included Deliverables */}
        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider flex items-center gap-1.5">
            <SolarMotionIcon icon={CheckCircleBoldDuotoneIcon} size={14} className="text-[#FE5000]" />
            Included Deliverables:
          </p>
          <ul className="space-y-1.5 text-xs text-[#DFDFE3]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>High-intent list dialing &amp; smart timezone gating</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Dynamic variable personalization (name, industry, pain)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>No-show recovery &amp; appointment confirmation sequences</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Live call transfer to human executives upon interest</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Spam score prevention &amp; phone number reputation monitoring</span>
            </li>
          </ul>
        </div>
      </div>
    ),
    reverse: false
  }
];

function VoiceAgentParallaxCard({ section }: { section: VoiceAgentSectionData }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center start"]
  });

  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const translateContent = useTransform(scrollYProgress, [0, 1], [-40, 0]);

  return (
    <div 
      ref={sectionRef} 
      className={`min-h-screen flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 py-14 ${section.reverse ? 'lg:flex-row-reverse' : ''}`}
    >
      <motion.div style={{ y: translateContent }} className="max-w-xl flex-1">
        <div className="text-3xl md:text-5xl font-extrabold tracking-tight mt-2 text-white font-exo">
          {section.title}
        </div>
        <motion.div 
          style={{ y: translateContent }} 
          className="text-[#DFDFE3] text-base md:text-lg mt-6 leading-relaxed font-worksans"
        >
          {section.description}
        </motion.div>
      </motion.div>

      <motion.div 
        style={{ 
          opacity: opacityContent,
        }}
        className="relative rounded-2xl overflow-hidden border border-[#FE5000]/40 shadow-[0_0_60px_rgba(254,80,0,0.25)] w-full lg:w-[520px] xl:w-[620px] shrink-0 bg-[#071D49] p-6 sm:p-8 group"
      >
        {/* Background Looping Tech Video */}
        <div className="absolute inset-0 pointer-events-none opacity-25 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover filter brightness-75 contrast-125"
            src={
              section.id === 1
                ? "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-41460-large.mp4"
                : section.id === 2
                ? "https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-network-lines-41551-large.mp4"
                : "https://assets.mixkit.co/videos/preview/mixkit-cyber-network-connections-and-data-transfer-41550-large.mp4"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D49] via-[#071D49]/70 to-[#071D49]/40" />
        </div>

        {/* Live Video Feed Badge overlay */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 border border-[#FE5000]/40 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#FE5000] animate-ping" />
          <span className="text-[10px] font-mono-code font-bold text-[#FE5000] uppercase tracking-widest">
            LIVE VIDEO FEED
          </span>
        </div>

        <div className="relative z-10">
          {section.id === 1 && (
            <div className="space-y-6">
              {/* Header Status Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FE5000] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FE5000]"></span>
                  </span>
                  <span className="text-xs font-mono-code font-bold text-[#FE5000] uppercase tracking-wider">02:14:08 AM • Voice &amp; Text AI</span>
                </div>
                <span className="text-xs font-mono-code px-2.5 py-1 rounded bg-black/70 text-white border border-white/10">
                  1.8s Latency
                </span>
              </div>

              {/* Looping Audio Waveform Graphic */}
              <div className="p-4 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-code text-[#DFDFE3]">Real-Time Voice Stream</span>
                  <span className="text-xs font-mono-code text-[#FE5000] animate-pulse">Hybrid Synth Active</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 h-16">
                  {[40, 75, 25, 90, 60, 100, 45, 80, 95, 30, 85, 50, 70, 90, 35, 80, 100, 65, 40, 85, 30].map((h, i) => (
                    <motion.div 
                      key={i} 
                      animate={{
                        height: [`${h}%`, `${(h * 1.5) % 100 + 10}%`, `${h}%`]
                      }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.05
                      }}
                      className="w-1.5 rounded-full bg-gradient-to-t from-[#071D49] via-[#FE5000] to-white" 
                    />
                  ))}
                </div>
              </div>

              {/* Simulated Live Transcript with Video Pulse */}
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 text-xs text-[#DFDFE3]">
                  <span className="font-bold text-white block mb-1">Midnight Buyer (Voice):</span>
                  "Hi, I need a custom enterprise voice agent deployment for 50 locations."
                </div>
                <div className="p-3 rounded-xl bg-[#FE5000]/15 backdrop-blur-md border border-[#FE5000]/40 text-xs text-white">
                  <span className="font-bold text-[#FE5000] block mb-1">2XceL AI Agent:</span>
                  "I can configure that right now. Based on 50 locations, our Enterprise Tier includes dedicated trunking. I'm locking in your kickoff call tomorrow at 9:00 AM."
                </div>
              </div>

              {/* Calendar Confirmation Card */}
              <div className="p-4 rounded-xl bg-black/80 border border-[#FE5000]/50 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000]">
                    ✓
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white font-mono-code">CALENDAR LOCKED</div>
                    <div className="text-[11px] text-[#DFDFE3]">Tomorrow at 9:00 AM EST</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono-code px-2 py-1 rounded bg-[#FE5000] text-black font-bold">
                  0.8s SYNC
                </span>
              </div>
            </div>
          )}

          {section.id === 2 && (
            <div className="space-y-6">
              {/* Header Status Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FE5000] animate-ping" />
                  <span className="text-xs font-mono-code font-bold text-white uppercase tracking-wider">Inbound Telephony Node</span>
                </div>
                <span className="text-xs font-mono-code px-2.5 py-1 rounded bg-[#FE5000]/20 text-[#FE5000] border border-[#FE5000]/40">
                  STIR/SHAKEN Verified
                </span>
              </div>

              {/* Architecture Node Diagram */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Inbound Call</span>
                  <span className="text-xs font-bold text-white block">+1 800-2XCELED</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FE5000]/25 backdrop-blur-md border border-[#FE5000] space-y-1 shadow-[0_0_15px_rgba(254,80,0,0.3)]">
                  <span className="text-[10px] font-mono-code text-[#FE5000] block uppercase">AI Knowledge Vault</span>
                  <span className="text-xs font-bold text-white block">Sub-2s Query</span>
                </div>
                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Warm Transfer</span>
                  <span className="text-xs font-bold text-white block">Executive Desk</span>
                </div>
              </div>

              {/* Live Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Response Latency</span>
                  <span className="text-xl font-extrabold font-mono-code text-[#FE5000]">1.8s</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Knowledge Accuracy</span>
                  <span className="text-xl font-extrabold font-mono-code text-white">99.8%</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Concurrent Lines</span>
                  <span className="text-xl font-extrabold font-mono-code text-white">Unlimited</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Cost Reduction</span>
                  <span className="text-xl font-extrabold font-mono-code text-[#FE5000]">70%+</span>
                </div>
              </div>

              {/* Feature Callout: Warm Handshake Protocol */}
              <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2">
                <span className="text-xs font-bold text-[#FE5000] font-mono-code uppercase block">
                  Warm Handshake Protocol
                </span>
                <p className="text-xs text-[#DFDFE3] leading-relaxed">
                  Before transferring to a human closer, the AI agent delivers a 3-second audio brief summarizing lead intent, budget, and exact requirements.
                </p>
              </div>
            </div>
          )}

          {section.id === 3 && (
            <div className="space-y-6">
              {/* Header Status Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FE5000] animate-ping" />
                  <span className="text-xs font-mono-code font-bold text-[#FE5000] uppercase tracking-wider">Automated Outbound Scale</span>
                </div>
                <span className="text-xs font-mono-code px-2.5 py-1 rounded bg-black/70 text-white border border-white/10">
                  Global Timezones
                </span>
              </div>

              {/* Campaign Pipeline Active Matrix with Pulsing Video Indicators */}
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FE5000] animate-pulse" />
                    <span className="text-xs font-bold text-white font-mono-code">US East Region</span>
                  </div>
                  <span className="text-xs font-mono-code text-[#FE5000]">450 Outbound/hr</span>
                </div>

                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FE5000] animate-pulse" />
                    <span className="text-xs font-bold text-white font-mono-code">EU London Region</span>
                  </div>
                  <span className="text-xs font-mono-code text-[#FE5000]">380 Outbound/hr</span>
                </div>

                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#FE5000] animate-pulse" />
                    <span className="text-xs font-bold text-white font-mono-code">APAC Tokyo Region</span>
                  </div>
                  <span className="text-xs font-mono-code text-[#FE5000]">290 Outbound/hr</span>
                </div>
              </div>

              {/* Highlight Metric Banner */}
              <div className="p-5 rounded-xl bg-gradient-to-r from-[#FE5000]/25 via-black/80 to-black border border-[#FE5000]/50 flex items-center justify-between shadow-[0_0_20px_rgba(254,80,0,0.2)]">
                <div>
                  <span className="text-xs font-mono-code text-[#DFDFE3] block uppercase">Average Sales Uplift</span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono-code text-white">+65% Pipeline Growth</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono-code text-[#FE5000] uppercase block">Carrier Score</span>
                  <span className="text-lg font-bold font-mono-code text-white">99/100</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function VoiceAgentsParallaxSection() {
  return (
    <div className="bg-[#000000] text-white overflow-hidden">
      <div className='py-16 w-full flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto space-y-4'>
        <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-exo text-white leading-tight max-w-3xl mx-auto'>
          Autonomous Conversational Intelligence Architecture
        </h2>

        <p className='text-base sm:text-lg md:text-xl text-[#DFDFE3] leading-relaxed font-worksans max-w-2xl mx-auto'>
          Deploy 24/7 autonomous voice &amp; chat agents engineered to answer on the first ring, handle complex buyer objections, and drive qualified revenue around the clock.
        </p>
      </div>

      <div className="flex flex-col md:px-20 px-6 max-w-7xl mx-auto pb-20">
        {voiceAgentSections.map((section) => (
          <VoiceAgentParallaxCard key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
}

export default VoiceAgentsParallaxSection;
