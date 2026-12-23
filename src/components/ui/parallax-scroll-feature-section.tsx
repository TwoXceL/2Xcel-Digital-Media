'use client';

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from 'framer-motion';
import { BotBoldDuotoneIcon, PhoneCallingRoundedBoldDuotoneIcon, GlobeBoldDuotoneIcon } from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";

export interface SectionItemData {
  id: number;
  tag?: string;
  icon?: React.ReactNode;
  title: string;
  description: React.ReactNode;
  imageUrl: string;
  reverse: boolean;
}

const defaultSections: SectionItemData[] = [
  {
    id: 1,
    icon: <SolarMotionIcon icon={GlobeBoldDuotoneIcon} size={32} className="text-[#FE5000] mb-4" motionVariant="radar" />,
    title: "Starter Authority",
    description: (
      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#DFDFE3]">
        <p>
          When you choose the Starter Authority tier, you are handing off the daily administrative grind of social media management so you can focus entirely on running your business. We take your ready-to-go content assets, organize them into a structured publishing calendar, and format every single file to meet the exact technical standards of your two primary platforms.
        </p>
        <p>
          You no longer have to worry about missing optimal posting windows or fumbling with platform-specific dimensions. Our team handles the professional scheduling, queue management, and strategic keyword and hashtag tagging to ensure your message looks sharp and reaches the right eyes. At the conclusion of every month, we provide a clear performance reporting digest to review your traction, followed by a dedicated strategy review call to keep your growth on track.
        </p>

        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider">
            Capacity &amp; Usage Thresholds:
          </p>
          <ul className="space-y-1.5 pl-1">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Up to 12 published posts / month</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Distributed to 2 primary platforms</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Monthly performance reporting digest</span>
            </li>
          </ul>
        </div>

        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider">
            Included Deliverables:
          </p>
          <ul className="space-y-1.5 pl-1">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Client asset intake &amp; calendar organization</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Platform-specific file formatting &amp; queue management</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Strategic hashtag &amp; keyword tag optimization</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Professional multi-platform scheduling</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>1 dedicated monthly strategy review call</span>
            </li>
          </ul>
        </div>
      </div>
    ),
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    reverse: false
  },
  {
    id: 2,
    icon: <SolarMotionIcon icon={PhoneCallingRoundedBoldDuotoneIcon} size={32} className="text-[#FE5000] mb-4" motionVariant="pulse" />,
    title: "Growth Omnipresence",
    description: (
      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#DFDFE3]">
        <p>
          When your business is ready to capture serious market share, staying active on a single channel is no longer enough. You need to blanket multiple feeds with dynamic video and visual content without letting the administrative overhead drain your internal resources. Upgrading to this tier gives you a powerhouse operational engine that ensures your brand is aggressively visible across four major platforms, turning scattered posting efforts into a synchronized, high-frequency publishing machine that commands attention daily.
        </p>
        <p>
          Choosing this level means you hand off the complex daily logistics of managing multi-format media assets, weekly performance tracking, and direct audience touchpoints. Our team takes your finished video edits, carousels, and written posts, mapping them out into an airtight schedule that hits every algorithm precisely when your audience is most active. Backed by dedicated Slack communication, weekly optimization sprints, and lead magnet integration, your marketing apparatus runs at peak efficiency so you can focus entirely on closing the high-value deals we generate.
        </p>

        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider">
            Capacity &amp; Usage Thresholds:
          </p>
          <ul className="space-y-1.5 pl-1">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Up to 24 multi-format assets published / month (Text, Carousels, Short-form)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Distributed across 4 primary platforms</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Weekly analytics and optimization sprints</span>
            </li>
          </ul>
        </div>

        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider">
            Included Deliverables:
          </p>
          <ul className="space-y-1.5 pl-1">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Everything included in the Starter Authority tier</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>8 high-retention short-form video edits complete with kinetic subtitles</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Custom thumbnails and high-contrast carousel designs</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Inbound comment monitoring alerts and custom response templates</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Lead magnet CTA integration and trackable link management</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE5000] shrink-0" />
              <span>Direct Slack communication channel with your dedicated creative producer</span>
            </li>
          </ul>
        </div>
      </div>
    ),
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
    reverse: true
  },
  {
    id: 3,
    icon: <SolarMotionIcon icon={BotBoldDuotoneIcon} size={32} className="text-blue-500 mb-4" motionVariant="glow" />,
    title: "Enterprise Growth",
    description: (
      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#DFDFE3]">
        <p>
          When market dominance and industry leadership are the primary objectives, sporadic posting and basic maintenance will not cut it. You need a relentless, high-frequency presence that positions your brand and executive leadership at the absolute forefront of your industry across every major channel. Stepping up to this enterprise tier places your entire digital footprint on autopilot, deploying an aggressive publishing strategy that floods feeds with your client-provided video, longform essays, and visual assets multiple times every single day.
        </p>
        <p>
          Choosing this elite level means your executive team is entirely liberated from the content execution loop while our specialists run a sophisticated, high-volume multi-platform operation. We handle the intense scheduling load for your assets with complete flexibility across up to 8 social platforms, orchestrating active community engagement sprints, systematic file organization, and case study syndication tracking. Backed by bi-weekly executive briefings and comprehensive oversight, your brand operates with the scale and velocity of an in-house media department without the massive internal overhead.
        </p>

        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider">
            Capacity &amp; Usage Thresholds:
          </p>
          <ul className="space-y-1.5 pl-1">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>90+ multi-format assets managed and scheduled / month (Minimum 3 posts a day, 7 days a week)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Distributed flexibly across any combination of up to 8 social platforms (including LinkedIn, X, Instagram, YouTube, and TikTok)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Bi-weekly executive briefing and optimization calls</span>
            </li>
          </ul>
        </div>

        <div className="pt-2 space-y-2">
          <p className="font-bold text-white font-mono-code uppercase text-xs tracking-wider">
            Included Deliverables:
          </p>
          <ul className="space-y-1.5 pl-1">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Everything included in the Starter and Growth tiers (asset intake, calendar organization, platform formatting, queue management, hashtag optimization, inbound comment monitoring alerts, custom response templates, lead magnet CTA integration, trackable link management, and dedicated team communication channels)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Professional queueing, formatting, and scheduling for client-provided longform essays, articles, and data assets</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Active community engagement sprints including outbound commenting execution support</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>Quarterly case study syndication and distribution tracking</span>
            </li>
          </ul>
        </div>
      </div>
    ),
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    reverse: false
  }
];

function ParallaxSectionCard({ section }: { section: SectionItemData }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center start"]
  });

  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const clipProgress = useTransform(scrollYProgress, [0, 0.7], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const translateContent = useTransform(scrollYProgress, [0, 1], [-50, 0]);

  return (
    <div 
      ref={sectionRef} 
      className={`min-h-screen flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 py-12 ${section.reverse ? 'lg:flex-row-reverse' : ''}`}
    >
      <motion.div style={{ y: translateContent }} className="max-w-xl flex-1">
        <div className="text-3xl md:text-5xl font-bold tracking-tight mt-2 text-white font-exo">{section.title}</div>
        <motion.div 
          style={{ y: translateContent }} 
          className="text-[#DFDFE3] text-base md:text-lg mt-6 leading-relaxed"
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

        {/* Social Engine Live Status Badge overlay */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 border border-[#FE5000]/40 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#FE5000] animate-ping" />
          <span className="text-[10px] font-mono-code font-bold text-[#FE5000] uppercase tracking-widest">
            LIVE SYNDICATION FEED
          </span>
        </div>

        <div className="relative z-10">
          {section.id === 1 && (
            <div className="space-y-5">
              {/* Header Status Bar */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FE5000] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FE5000]"></span>
                  </span>
                  <span className="text-xs font-mono-code font-bold text-[#FE5000] uppercase tracking-wider">
                    Publishing Queue Active
                  </span>
                </div>
                <span className="text-xs font-mono-code px-2.5 py-1 rounded bg-black/70 text-white border border-white/10">
                  2 Platforms Synced
                </span>
              </div>

              {/* Scheduled Queue Items */}
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span className="text-[#FE5000] font-bold">Instagram (Reels / 9:16)</span>
                    <span className="text-[#FE5000] font-bold">Queued • 1:15 PM</span>
                  </div>
                  <p className="text-xs text-white font-exo font-bold">Foundational Brand Positioning Video</p>
                  <p className="text-[11px] text-[#DFDFE3]">Optimized aspect ratio, kinetic hooks, strategic hashtags tagged.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono-code">
                    <span className="text-[#FE5000] font-bold">LinkedIn (Company Feed)</span>
                    <span className="text-[#FE5000] font-bold">Queued • 8:30 AM</span>
                  </div>
                  <p className="text-xs text-white font-exo font-bold">Executive Authority Document Post</p>
                  <p className="text-[11px] text-[#DFDFE3]">High-contrast carousel formatting with web traffic routing links.</p>
                </div>
              </div>

              {/* Performance Digest Confirmation */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#071D49] via-black to-[#071D49] border border-[#FE5000]/40 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000] font-bold">
                    ✓
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white font-mono-code">MONTHLY REPORTING DIGEST</div>
                    <div className="text-[11px] text-[#DFDFE3]">Dedicated 1-on-1 strategy review call locked</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono-code px-2 py-1 rounded bg-[#FE5000] text-black font-bold">
                  12 POSTS / MO
                </span>
              </div>
            </div>
          )}

          {section.id === 2 && (
            <div className="space-y-5">
              {/* Header Status Bar */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FE5000] animate-ping" />
                  <span className="text-xs font-mono-code font-bold text-white uppercase tracking-wider">
                    4-Channel Syndication Hub
                  </span>
                </div>
                <span className="text-xs font-mono-code px-2.5 py-1 rounded bg-[#FE5000]/20 text-[#FE5000] border border-[#FE5000]/40">
                  Short-Form Video Engine
                </span>
              </div>

              {/* Platform Distribution Matrix */}
              <div className="grid grid-cols-4 gap-2 text-center">
                {['Instagram', 'TikTok', 'Shorts', 'LinkedIn'].map((channel, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 space-y-0.5">
                    <span className="text-[10px] font-mono-code text-[#FE5000] block uppercase font-bold">{channel}</span>
                    <span className="text-xs font-bold text-white block">Active</span>
                  </div>
                ))}
              </div>

              {/* Creative Deliverables Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Short-Form Edits</span>
                  <span className="text-xl font-extrabold font-mono-code text-[#FE5000]">8 Kinetic Edits</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Total Monthly Assets</span>
                  <span className="text-xl font-extrabold font-mono-code text-white">24 Assets</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Inbound Alerts</span>
                  <span className="text-xl font-extrabold font-mono-code text-white">&lt; 5m Alert</span>
                </div>
                <div className="p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Slack Channel</span>
                  <span className="text-xl font-extrabold font-mono-code text-[#FE5000]">Direct Producer</span>
                </div>
              </div>

              {/* Lead Magnet Feature Callout */}
              <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-1.5">
                <span className="text-xs font-bold text-[#FE5000] font-mono-code uppercase block">
                  Lead Magnet CTA &amp; Link Tracking
                </span>
                <p className="text-xs text-[#DFDFE3] leading-relaxed">
                  Every published asset features trackable CTA architecture driving qualified viewers straight into your website lead funnels.
                </p>
              </div>
            </div>
          )}

          {section.id === 3 && (
            <div className="space-y-5">
              {/* Header Status Bar */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping" />
                  <span className="text-xs font-mono-code font-bold text-white uppercase tracking-wider">
                    Enterprise Omnipresence Matrix
                  </span>
                </div>
                <span className="text-xs font-mono-code px-2.5 py-1 rounded bg-[#071D49] text-white border border-white/20">
                  8 Platforms Active
                </span>
              </div>

              {/* High Frequency Pipeline Status */}
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-bold font-mono-code text-white">
                    <span className="w-2 h-2 rounded-full bg-[#FE5000]" />
                    <span>Daily Publishing Velocity</span>
                  </div>
                  <span className="font-mono-code text-[#FE5000] font-bold">Minimum 3 Posts / Day</span>
                </div>

                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-bold font-mono-code text-white">
                    <span className="w-2 h-2 rounded-full bg-white" />
                    <span>Community Outbound Sprints</span>
                  </div>
                  <span className="font-mono-code text-white">Active Commenting</span>
                </div>

                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-bold font-mono-code text-white">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    <span>Executive Briefing Calls</span>
                  </div>
                  <span className="font-mono-code text-white">Bi-Weekly Strategy</span>
                </div>
              </div>

              {/* Total Monthly Scale Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#FE5000]/25 via-black/90 to-blue-900/30 border border-[#FE5000]/50 flex items-center justify-between shadow-[0_0_20px_rgba(254,80,0,0.2)]">
                <div>
                  <span className="text-[10px] font-mono-code text-[#DFDFE3] block uppercase">Monthly Publishing Volume</span>
                  <span className="text-xl sm:text-2xl font-black font-mono-code text-white">90+ Multi-Format Assets</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono-code text-[#FE5000] uppercase block">Coverage</span>
                  <span className="text-sm font-bold font-mono-code text-white">7 Days / Week</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export const Component = () => {
  return (
    <div className="bg-[#000000] text-white overflow-hidden">
      <div className='py-16 w-full flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto space-y-5'>
        <h2 className='text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-exo text-white leading-tight max-w-3xl mx-auto'>
          Dominate Every Feed With High-Yield Content
        </h2>

        <p className='text-base sm:text-lg md:text-xl text-[#DFDFE3] leading-relaxed font-worksans max-w-2xl mx-auto'>
          Stop losing 20 hours a week to manual posting. We manage, schedule, and optimize your multi-platform presence so your brand stays relentlessly active while you focus on growing your business.
        </p>
      </div>

      <div className="flex flex-col md:px-20 px-6 max-w-7xl mx-auto pb-20">
        {defaultSections.map((section) => (
          <ParallaxSectionCard key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
};

export const ParallaxScrollFeatureSection = Component;
export default Component;
