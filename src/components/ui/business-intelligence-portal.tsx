'use client';

import React, { useState } from 'react';
import { 
  ChartSquareBoldDuotoneIcon, 
  MagnifierBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  CartBoldDuotoneIcon, 
  FileTextBoldDuotoneIcon, 
  LayersBoldDuotoneIcon, 
  GraphUpBoldDuotoneIcon, 
  GlobeBoldDuotoneIcon, 
  StarsBoldDuotoneIcon,
  BotBoldDuotoneIcon,
  ClockCircleBoldDuotoneIcon,
  WidgetBoldDuotoneIcon
} from '@solar-icons/react';
import { SolarMotionIcon } from '@/components/ui/SolarMotionIcon';

type TabKey = 'executive' | 'seo' | 'ppc' | 'calls' | 'ecommerce' | 'reporting';

interface IntegrationItem {
  name: string;
  category: 'seo' | 'ppc' | 'analytics' | 'crm' | 'ecommerce' | 'social' | 'email';
}

const INTEGRATIONS: IntegrationItem[] = [
  { name: 'Google Ads', category: 'ppc' },
  { name: 'Meta Ads (Facebook & IG)', category: 'ppc' },
  { name: 'Google Analytics 4 (GA4)', category: 'analytics' },
  { name: 'Google Search Console', category: 'seo' },
  { name: 'Google Business Profile', category: 'seo' },
  { name: 'CallRail', category: 'crm' },
  { name: 'WhatConverts', category: 'crm' },
  { name: 'Shopify', category: 'ecommerce' },
  { name: 'Stripe', category: 'ecommerce' },
  { name: 'HubSpot', category: 'crm' },
  { name: 'GoHighLevel', category: 'crm' },
  { name: 'TikTok Ads', category: 'ppc' },
  { name: 'LinkedIn Ads', category: 'ppc' },
  { name: 'Microsoft Advertising', category: 'ppc' },
  { name: 'Ahrefs', category: 'seo' },
  { name: 'SEMrush', category: 'seo' },
  { name: 'Moz', category: 'seo' },
  { name: 'Klaviyo', category: 'email' },
  { name: 'Mailchimp', category: 'email' },
  { name: 'WooCommerce', category: 'ecommerce' },
  { name: 'Salesforce', category: 'crm' },
  { name: 'YouTube Analytics', category: 'social' },
  { name: 'ActiveCampaign', category: 'email' },
  { name: 'Google Reviews', category: 'seo' }
];

export function BusinessIntelligencePortal() {
  const [activeTab, setActiveTab] = useState<TabKey>('executive');
  const [integrationFilter, setIntegrationFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('Last 30 Days');

  const filteredIntegrations = integrationFilter === 'all' 
    ? INTEGRATIONS 
    : INTEGRATIONS.filter(item => item.category === integrationFilter);

  return (
    <div className="w-full bg-[#000000] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-1/3 w-96 h-96 bg-[#071D49] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FE5000]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* 1. Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h2 className="site-headline-h2 text-white">
            Full-Spectrum Business Intelligence &amp; Reporting Suite
          </h2>
          <p className="site-subheadline text-[#DFDFE3] max-w-3xl mx-auto">
            Engineered by 2XceL Digital Media. Consolidate your marketing channels, SEO rank tracking, paid advertising, phone call attribution, and client reporting into one real-time system.
          </p>
        </div>

        {/* 2. Interactive Mock Portal Stage */}
        <div className="rounded-3xl border-2 border-[#FE5000]/50 bg-[#071D49]/90 shadow-[0_0_50px_-10px_rgba(254,80,0,0.3)] overflow-hidden">
          
          {/* Mock Browser / Portal Navigation Bar */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-[#071D49] via-[#0A2660] to-[#071D49] border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Title & Status */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000] shrink-0">
                <SolarMotionIcon icon={WidgetBoldDuotoneIcon} size={24} motionVariant="pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-exo font-bold text-lg sm:text-xl text-white">
                    2XceL Executive Intelligence Hub
                  </h3>
                  <span className="px-2.5 py-0.5 rounded bg-[#FE5000]/15 text-[#FE5000] border border-[#FE5000]/40 text-xs font-mono-code font-bold uppercase tracking-wider">
                    Live Telemetry Synced
                  </span>
                </div>
                <p className="text-sm text-[#DFDFE3] mt-0.5">
                  Real-time client portal with automated scheduled PDF and web reporting
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/60 border border-white/10 text-xs sm:text-sm font-mono-code text-[#DFDFE3]">
                <SolarMotionIcon icon={ClockCircleBoldDuotoneIcon} size={16} className="text-[#FE5000]" />
                <select 
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="bg-transparent text-white font-bold outline-none cursor-pointer"
                >
                  <option value="Last 7 Days" className="bg-[#071D49] text-white">Last 7 Days</option>
                  <option value="Last 30 Days" className="bg-[#071D49] text-white">Last 30 Days</option>
                  <option value="This Quarter" className="bg-[#071D49] text-white">This Quarter</option>
                  <option value="Year to Date" className="bg-[#071D49] text-white">Year to Date</option>
                </select>
              </div>

              <div className="px-4 py-2 rounded-xl bg-[#FE5000] text-black font-exo font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow-md">
                <SolarMotionIcon icon={FileTextBoldDuotoneIcon} size={16} />
                <span>Export PDF</span>
              </div>
            </div>

          </div>

          {/* Interactive Channel Tabs */}
          <div className="px-4 pt-3 bg-black/50 border-b border-white/10 flex items-center gap-1 overflow-x-auto">
            {[
              { id: 'executive', label: 'Executive Overview', icon: ChartSquareBoldDuotoneIcon },
              { id: 'seo', label: 'SEO & Rank Tracking', icon: MagnifierBoldDuotoneIcon },
              { id: 'ppc', label: 'PPC & Paid Ads', icon: GraphUpBoldDuotoneIcon },
              { id: 'calls', label: 'Call Tracking & CRM', icon: PhoneCallingRoundedBoldDuotoneIcon },
              { id: 'ecommerce', label: 'E-Commerce Revenue', icon: CartBoldDuotoneIcon },
              { id: 'reporting', label: 'Automated Reports', icon: FileTextBoldDuotoneIcon }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as TabKey)}
                  className={`px-4 py-3 text-sm sm:text-base font-exo font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'border-[#FE5000] text-[#FE5000] bg-white/[0.04]'
                      : 'border-transparent text-[#DFDFE3] hover:text-white hover:bg-white/[0.02]'
                  }`}
                >
                  <SolarMotionIcon icon={Icon} size={18} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Screen Content */}
          <div className="p-5 sm:p-7 space-y-6">
            
            {/* TAB 1: EXECUTIVE OVERVIEW */}
            {activeTab === 'executive' && (
              <div className="space-y-6">
                {/* AI Executive Summary Card */}
                <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-950/60 via-black to-[#071D49] border border-[#FE5000]/40 space-y-2.5">
                  <div className="flex items-center gap-2 text-sm sm:text-base font-mono-code text-[#FE5000] font-bold uppercase tracking-wider">
                    <SolarMotionIcon icon={StarsBoldDuotoneIcon} size={18} className="text-[#FE5000]" motionVariant="glow" />
                    AI-Generated Executive Summary ({dateRange})
                  </div>
                  <p className="text-base sm:text-lg text-white font-worksans leading-relaxed">
                    Overall blended ROAS increased by <strong>+18.4%</strong> across Meta and Google Ads, generating <strong>$84,320 in attributed revenue</strong> from $16,200 ad spend. Organic search rankings for high-intent local keywords rose into the top 3 on Google Local 3-Pack, capturing <strong>42 first-time phone calls</strong> via CallRail.
                  </p>
                </div>

                {/* KPI Metric Tiles */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Blended ROAS</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">5.21x</span>
                    <span className="text-sm sm:text-base text-[#FE5000] font-bold block font-mono-code">+18.4% vs last period</span>
                  </div>

                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Total Attributed Revenue</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">$84,320</span>
                    <span className="text-sm sm:text-base text-[#DFDFE3] font-bold block font-mono-code">Across Shopify &amp; Stripe</span>
                  </div>

                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Qualified Inbound Leads</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">218 Leads</span>
                    <span className="text-sm sm:text-base text-[#DFDFE3] font-bold block font-mono-code">Calls + Form Opt-ins</span>
                  </div>

                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Blended Cost Per Lead</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">$74.31</span>
                    <span className="text-sm sm:text-base text-[#FE5000] font-bold block font-mono-code">-12.8% reduction in CPA</span>
                  </div>
                </div>

                {/* Multi-Channel Table */}
                <div className="p-5 sm:p-6 rounded-2xl bg-black/60 border border-white/10 space-y-4">
                  <span className="font-exo font-bold text-white text-base sm:text-lg block">
                    Cross-Channel Blended Performance Table
                  </span>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm sm:text-base text-left font-worksans">
                      <thead className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase border-b border-white/10 pb-3 font-bold tracking-wider">
                        <tr>
                          <th className="py-3 px-2">Marketing Channel</th>
                          <th className="py-3 px-2">Ad Spend</th>
                          <th className="py-3 px-2">Clicks</th>
                          <th className="py-3 px-2">Conversions</th>
                          <th className="py-3 px-2">Cost / Conv</th>
                          <th className="py-3 px-2">ROAS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 font-mono-code">
                        <tr>
                          <td className="py-3.5 px-2 font-bold text-white">Google Search &amp; PMax</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">$8,450.00</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">2,940</td>
                          <td className="py-3.5 px-2 text-white font-semibold">108 leads</td>
                          <td className="py-3.5 px-2 text-white font-bold">$78.24</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">5.8x</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-2 font-bold text-white">Meta Ads (FB &amp; IG)</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">$5,800.00</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">4,120</td>
                          <td className="py-3.5 px-2 text-white font-semibold">82 leads</td>
                          <td className="py-3.5 px-2 text-white font-bold">$70.73</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">4.6x</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-2 font-bold text-white">TikTok Direct Response</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">$1,950.00</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">3,410</td>
                          <td className="py-3.5 px-2 text-white font-semibold">28 leads</td>
                          <td className="py-3.5 px-2 text-white font-bold">$69.64</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">4.2x</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-2 font-bold text-[#FE5000]">Organic Search &amp; GMB</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">$0.00</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">8,920</td>
                          <td className="py-3.5 px-2 text-white font-semibold">142 calls</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">$0.00</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">Pure Margin</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: SEO & RANK TRACKING */}
            {activeTab === 'seo' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Keywords in Top 3</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">28 Terms</span>
                    <span className="text-sm sm:text-base text-[#FE5000] font-bold block font-mono-code">+7 new positions this month</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Google Local 3-Pack Presence</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">84.2%</span>
                    <span className="text-sm sm:text-base text-white block font-mono-code">Map coverage across target geo</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Site Health Audit Score</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">98 / 100</span>
                    <span className="text-sm sm:text-base text-white font-bold block font-mono-code">Zero 404 errors or missing tags</span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-black/60 border border-white/10 space-y-4">
                  <span className="font-exo font-bold text-white text-base sm:text-lg block">
                    Daily Geo-Targeted Keyword Rank Tracker
                  </span>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm sm:text-base text-left font-worksans">
                      <thead className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase border-b border-white/10 pb-3 font-bold tracking-wider">
                        <tr>
                          <th className="py-3 px-2">Target Keyword</th>
                          <th className="py-3 px-2">Search Volume</th>
                          <th className="py-3 px-2">Current Rank</th>
                          <th className="py-3 px-2">Change</th>
                          <th className="py-3 px-2">Map Pack</th>
                          <th className="py-3 px-2">Top Local Competitor</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 font-mono-code">
                        <tr>
                          <td className="py-3.5 px-2 font-bold text-white">commercial web architecture</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">2,400 / mo</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">#2</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">+3 positions</td>
                          <td className="py-3.5 px-2 text-white font-bold">Position 1</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">Apex Digital (#4)</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-2 font-bold text-white">enterprise voice ai developer</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">1,850 / mo</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">#1</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">+1 position</td>
                          <td className="py-3.5 px-2 text-white font-bold">Position 1</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">VoiceLogic Group (#3)</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-2 font-bold text-white">automated crm workflow builds</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">3,100 / mo</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">#3</td>
                          <td className="py-3.5 px-2 text-[#FE5000] font-bold">+4 positions</td>
                          <td className="py-3.5 px-2 text-white font-bold">Position 2</td>
                          <td className="py-3.5 px-2 text-[#DFDFE3]">SyncCloud (#1)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: PPC & PAID ADS */}
            {activeTab === 'ppc' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Total Ad Spend</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">$16,200</span>
                    <span className="text-sm sm:text-base text-[#DFDFE3] block">Google + Meta + TikTok</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Average CPC</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">$1.84</span>
                    <span className="text-sm sm:text-base text-[#FE5000] font-bold block">-8% vs benchmark</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Average CTR</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">4.18%</span>
                    <span className="text-sm sm:text-base text-white font-bold block">High ad relevancy</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Conversion Rate</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">7.82%</span>
                    <span className="text-sm sm:text-base text-white block">Opt-in and booking rate</span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-black/60 border border-white/10 space-y-3">
                  <span className="font-exo font-bold text-white text-base sm:text-lg block">
                    Active Ad Set Relevancy &amp; Creative Fatigue Tracker
                  </span>
                  <p className="text-sm sm:text-base text-[#DFDFE3] leading-relaxed">
                    The 2XceL Intelligence Engine monitors creative fatigue, tracking ad frequency and rising CPCs to signal when new 3-second hook variations should be deployed.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 4: CALL TRACKING & CRM */}
            {activeTab === 'calls' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">First-Time Inbound Callers</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">142 Calls</span>
                    <span className="text-sm sm:text-base text-[#DFDFE3] font-bold block">Tracked via CallRail</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Average Call Duration</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">4m 12s</span>
                    <span className="text-sm sm:text-base text-white block">High qualification rate</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">HubSpot Won Deals</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">38 Deals</span>
                    <span className="text-sm sm:text-base text-white font-bold block">$142,000 in pipeline</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-black/60 border border-white/10 text-sm sm:text-base text-[#DFDFE3] space-y-2 leading-relaxed">
                  <span className="font-bold text-white font-exo text-base sm:text-lg block">Call Attribution Matching:</span>
                  <p>Every inbound call is tied to the exact Google Ads campaign, keyword, or organic search term that prompted the dial, feeding closed-loop attribution directly into your reporting dashboard.</p>
                </div>
              </div>
            )}

            {/* TAB 5: E-COMMERCE REVENUE */}
            {activeTab === 'ecommerce' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Shopify Gross Sales</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">$124,800</span>
                    <span className="text-sm sm:text-base text-[#FE5000] font-bold block">+24% vs last period</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Average Order Value</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-[#FE5000] block">$148.50</span>
                    <span className="text-sm sm:text-base text-white block">Across 840 orders</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Returning Customer Rate</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">32.4%</span>
                    <span className="text-sm sm:text-base text-[#DFDFE3] font-bold block">Klaviyo retention sync</span>
                  </div>
                  <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-1.5">
                    <span className="text-xs sm:text-sm font-mono-code text-[#DFDFE3] uppercase block font-bold tracking-wider">Refund Rate</span>
                    <span className="text-3xl sm:text-4xl font-black font-mono-code text-white block">1.2%</span>
                    <span className="text-sm sm:text-base text-[#DFDFE3] font-bold block">Stripe chargeback health</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: AUTOMATED REPORT BUILDER */}
            {activeTab === 'reporting' && (
              <div className="space-y-6">
                <div className="p-5 sm:p-6 rounded-2xl bg-black/70 border border-[#FE5000]/40 space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <span className="font-exo font-bold text-white text-lg sm:text-xl">
                       Automated Report Generator
                    </span>
                    <span className="text-xs sm:text-sm font-mono-code text-[#FE5000] font-bold">Active Schedule: Weekly Monday 8:00 AM</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#DFDFE3] leading-relaxed">
                    Set up beautiful PDF and web reports that build themselves automatically. Choose your metric widgets, add custom written commentary, and schedule automated email dispatch with client approval workflows.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 text-sm font-mono-code">
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
                      <span className="text-[#FE5000] font-bold block text-base">Custom Delivery Cadence</span>
                      <span className="text-[#DFDFE3] block leading-snug">Daily, weekly, bi-weekly, or monthly automated dispatch.</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
                      <span className="text-[#FE5000] font-bold block text-base">Approval Workflows</span>
                      <span className="text-[#DFDFE3] block leading-snug">Review draft reports before automated release to clients.</span>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-1">
                      <span className="text-[#FE5000] font-bold block text-base">Executive Presentation Mode</span>
                      <span className="text-[#DFDFE3] block leading-snug">Clean fullscreen presentation view for stakeholder meetings.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* 3. The 6 Core Enterprise Services & Resources */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <h3 className="site-headline-h2 text-white">
              Complete 2XceL Business Intelligence Architecture
            </h3>
            <p className="site-subheadline text-[#DFDFE3]">
              Every tool, resource, and data pipeline included in our Business Intelligence service tiers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#071D49]/70 border border-white/10 hover:border-[#FE5000]/50 transition-all space-y-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000]">
                <SolarMotionIcon icon={FileTextBoldDuotoneIcon} size={24} motionVariant="pulse" />
              </div>
              <h4 className="text-xl font-bold font-exo text-white">
                Automated Client Reporting Engine
              </h4>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans">
                Eliminate manual spreadsheet formatting. Drag-and-drop report builder generates scheduled PDF and web reports on daily, weekly, or monthly cadences with automated email delivery and approval workflows.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#071D49]/70 border border-white/10 hover:border-[#FE5000]/50 transition-all space-y-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000]">
                <SolarMotionIcon icon={GlobeBoldDuotoneIcon} size={24} motionVariant="radar" />
              </div>
              <h4 className="text-xl font-bold font-exo text-white">
                24/7 Custom-Branded Client Portals
              </h4>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans">
                Give stakeholders on-demand, 24/7 access to live interactive dashboards on your dedicated custom domain (such as portal.yourcompany.com). Configured with your brand identity, custom color palettes, and role-based permissions.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#071D49]/70 border border-white/10 hover:border-[#FE5000]/50 transition-all space-y-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000]">
                <SolarMotionIcon icon={MagnifierBoldDuotoneIcon} size={24} motionVariant="pulse" />
              </div>
              <h4 className="text-xl font-bold font-exo text-white">
                Built-in SEO Tools &amp; Rank Tracking
              </h4>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans">
                Geo-located keyword rank tracking across Google desktop, mobile, and Google Local 3-Pack Map rankings. Includes a Technical Site Auditor scanning for 404s, page speed bottlenecks, and metadata errors.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#071D49]/70 border border-white/10 hover:border-[#FE5000]/50 transition-all space-y-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000]">
                <SolarMotionIcon icon={LayersBoldDuotoneIcon} size={24} motionVariant="float" />
              </div>
              <h4 className="text-xl font-bold font-exo text-white">
                Multi-Channel Marketing Integrations
              </h4>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans">
                Native API connectors pulling data directly from Google Ads, Meta Ads, GA4, CallRail, Shopify, HubSpot, GoHighLevel, TikTok, LinkedIn, Ahrefs, SEMrush, Klaviyo, and Stripe with zero middleware bloat or recurring connector surcharges.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#071D49]/70 border border-white/10 hover:border-[#FE5000]/50 transition-all space-y-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000]">
                <SolarMotionIcon icon={GraphUpBoldDuotoneIcon} size={24} motionVariant="pulse" />
              </div>
              <h4 className="text-xl font-bold font-exo text-white">
                Cross-Channel Blended Formulas
              </h4>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans">
                Merge disparate data streams into custom calculated metrics. Calculate blended ROAS, blended customer acquisition cost (CAC), and multi-channel revenue attribution without maintaining fragile Excel sheets.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#071D49]/70 border border-white/10 hover:border-[#FE5000]/50 transition-all space-y-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FE5000]/20 border border-[#FE5000] flex items-center justify-center text-[#FE5000]">
                <SolarMotionIcon icon={BotBoldDuotoneIcon} size={24} motionVariant="glow" />
              </div>
              <h4 className="text-xl font-bold font-exo text-white">
                AI-Powered Executive Summaries
              </h4>
              <p className="text-[17px] text-[#DFDFE3] leading-relaxed font-worksans">
                Automated AI insights parse campaign performance, highlight weekly channel wins, explain budget shifts, and draft plain-English executive summaries directly inside scheduled reports.
              </p>
            </div>

          </div>
        </div>

        {/* 4. Supported Marketing Integrations Directory */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#071D49]/50 border border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold font-exo text-white">
                Integrated Marketing Data Directory
              </h3>
              <p className="text-sm sm:text-base text-[#DFDFE3] font-worksans mt-1">
                Native API connectors pulling real-time data with zero coding required.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono-code">
              {['all', 'ppc', 'seo', 'analytics', 'crm', 'ecommerce'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setIntegrationFilter(cat)}
                  className={`px-3.5 py-2 rounded-xl border transition-all cursor-pointer uppercase font-bold ${
                    integrationFilter === cat
                      ? 'bg-[#FE5000] text-black border-[#FE5000]'
                      : 'bg-black/50 text-[#DFDFE3] border-white/10 hover:border-white/30'
                  }`}
                >
                  {cat === 'all' ? 'All Integrations' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {filteredIntegrations.map((item, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-xl bg-black/60 border border-white/10 hover:border-[#FE5000]/50 transition-all flex items-center gap-2.5"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#FE5000] shrink-0" />
                <span className="text-sm font-bold text-white font-exo truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default BusinessIntelligencePortal;
