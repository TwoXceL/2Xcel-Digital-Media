import React from 'react';
import { CodeSquareBoldDuotoneIcon, ClockCircleBoldDuotoneIcon } from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { ServiceId } from '../types';
import { SERVICES_DATA, GLOBAL_RATE_ANCHOR } from '../data/servicesData';
import logoHorizontalDark from '@/assets/brand/2xcel-logo-horizontal-dark.svg';

interface FooterProps {
  onNavigate: (view: string, serviceId?: ServiceId) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <footer className="w-full bg-[#000000] border-t border-white/10 text-white pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Column (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={logoHorizontalDark} 
                alt="2XceL Digital Media" 
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </div>
            
            <p className="text-xs sm:text-sm text-[#DFDFE3] leading-relaxed max-w-sm">
              High-converting digital media and autonomous growth engineering. Sub-second web systems, 24/7 AI voice agents, and direct-response performance media.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#DFDFE3]">
              <a 
                href="https://2xcel.net" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-[#00F5D4] transition-colors"
              >
                Website: <span className="text-white font-mono-code underline underline-offset-2">https://2xcel.net</span>
              </a>
              <a 
                href="mailto:contact@2xcel.net" 
                className="hover:text-[#FE5000] transition-colors"
              >
                Direct: <span className="text-white font-mono-code underline underline-offset-2">contact@2xcel.net</span>
              </a>
            </div>

            {/* Official Social Media Channels */}
            <div className="pt-1">
              <span className="text-[11px] font-mono-code text-zinc-400 uppercase tracking-wider block mb-2 font-semibold">
                Official Channels
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://www.facebook.com/people/2XceL-Digital-Media/61593645290656/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="2XceL on Facebook"
                  title="Facebook: 2XceL Digital Media"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#FE5000] text-zinc-300 hover:text-black border border-white/10 hover:border-[#FE5000] flex items-center justify-center transition-all cursor-pointer shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/2xcel_digital_media"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="2XceL on Instagram"
                  title="Instagram: @2xcel_digital_media"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#FE5000] text-zinc-300 hover:text-black border border-white/10 hover:border-[#FE5000] flex items-center justify-center transition-all cursor-pointer shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                <a
                  href="https://medium.com/@2xcelmedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="2XceL on Medium"
                  title="Medium: @2xcelmedia"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#FE5000] text-zinc-300 hover:text-black border border-white/10 hover:border-[#FE5000] flex items-center justify-center transition-all cursor-pointer shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com/@2xcelmedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="2XceL on YouTube"
                  title="YouTube: @2xcelmedia"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#FE5000] text-zinc-300 hover:text-black border border-white/10 hover:border-[#FE5000] flex items-center justify-center transition-all cursor-pointer shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#071D49] border border-white/10 text-xs font-mono-code space-y-1 max-w-sm">
              <div className="flex items-center gap-2 text-[#FE5000]">
                <ClockCircleBoldDuotoneIcon size={16} />
                <span className="font-bold">Global Engineering Rate Anchor</span>
              </div>
              <p className="text-[#DFDFE3] text-[11px]">
                Standard out-of-scope sprint builds: <strong className="text-white">{GLOBAL_RATE_ANCHOR.formatted}</strong>
              </p>
            </div>
          </div>

          {/* 7 Services Column (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-mono-code text-[#DFDFE3] uppercase tracking-wider block">
              7 Standalone Core Offerings
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {Object.values(SERVICES_DATA).map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => onNavigate('service', srv.id as ServiceId)}
                  className="text-left text-[#DFDFE3] hover:text-[#FE5000] transition-colors truncate py-1"
                >
                  {srv.pageNumber}. {srv.shortTitle}
                </button>
              ))}
            </div>
          </div>

          {/* Architecture Links & CTA (1 col) */}
          <div className="space-y-3">
            <span className="text-xs font-mono-code text-[#DFDFE3] uppercase tracking-wider block">
              System Navigation
            </span>
            <div className="space-y-2 text-xs">
              <div>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-[#DFDFE3] hover:text-white transition-colors"
                >
                  Homepage Architecture
                </button>
              </div>
              <div>
                <button
                  onClick={() => onNavigate('pricing')}
                  className="text-[#DFDFE3] hover:text-white transition-colors"
                >
                  Master Pricing Matrix
                </button>
              </div>
              <div>
                <button
                  onClick={() => onNavigate('case-studies')}
                  className="text-[#DFDFE3] hover:text-white transition-colors"
                >
                  Empirical Case Studies
                </button>
              </div>
              <div>
                <button
                  onClick={() => onNavigate('store')}
                  className="text-[#DFDFE3] hover:text-white transition-colors"
                >
                  Digital Store Catalog
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="btn-glossy-navy w-full py-2.5 px-3 rounded-full font-bold text-xs text-center cursor-pointer"
              >
                Schedule Call
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[#DFDFE3]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FE5000]" />
            <span>2XceL Digital Media Corp. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Obsidian & Futuretech Design System</span>
            <span>•</span>
            <span>No Template Bloatware Guarantee</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
