import React from 'react';
import { 
  CodeSquareBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon 
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';
import { CASE_STUDIES, SERVICES_DATA } from '../data/servicesData';
import { ServiceId } from '../types';

interface CaseStudiesViewProps {
  onNavigateToService: (serviceId: ServiceId) => void;
  onOpenBooking: () => void;
}

export const CaseStudiesView: React.FC<CaseStudiesViewProps> = ({
  onNavigateToService,
  onOpenBooking
}) => {
  return (
    <div className="w-full bg-transparent text-white pt-24 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="site-headline-h1 text-white">
            Client Performance & Growth Case Studies
          </h1>

          <p className="site-subheadline text-[#DFDFE3]">
            Explore how 2XceL deployed custom web architectures, autonomous AI agents, and direct-response media pipelines to drive enterprise growth.
          </p>
        </div>

        {/* Case Studies Cards */}
        <div className="space-y-12">
          {CASE_STUDIES.map((cs, idx) => (
            <div 
              key={cs.id}
              className="p-8 rounded-3xl bg-[#071D49] border border-white/10 hover:border-[#FE5000]/40 transition-all space-y-8"
            >
              {/* Header Info */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[17px] font-semibold text-[#FE5000]">Case Study 0{idx + 1}:</span>
                    <span className="text-[17px] text-[#DFDFE3]">{cs.industry}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                    {cs.client}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cs.servicesUsed.map((sId) => {
                    const srv = SERVICES_DATA[sId];
                    return (
                      <button
                        key={sId}
                        onClick={() => onNavigateToService(sId)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#000000] hover:bg-white/10 text-[17px] font-mono text-[#DFDFE3] hover:text-white border border-white/10 transition-colors cursor-pointer"
                      >
                        {srv ? srv.shortTitle : sId}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cs.metrics.map((metric, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-[#000000] border border-white/10 font-mono space-y-2">
                    <span className="text-[17px] text-[#DFDFE3] uppercase block font-semibold">{metric.label}</span>
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-extrabold text-white">{metric.value}</span>
                      <span className="text-[17px] font-bold text-[#FE5000] bg-[#FE5000]/10 px-2.5 py-1 rounded-lg border border-[#FE5000]/20">
                        {metric.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Narrative: Challenge & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[17px]">
                <div className="p-5 rounded-2xl bg-[#000000]/80 border border-red-500/20 space-y-2">
                  <span className="text-[17px] font-mono text-red-400 uppercase tracking-wider block font-bold">
                    • The Core Bottleneck & Challenge:
                  </span>
                  <p className="text-white leading-relaxed">
                    {cs.challenge}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#000000]/80 border border-[#FE5000]/30 space-y-2">
                  <span className="text-[17px] font-mono text-[#FE5000] uppercase tracking-wider block font-bold">
                    • The 2XceL Engineered Architecture:
                  </span>
                  <p className="text-white leading-relaxed">
                    {cs.solution}
                  </p>
                </div>
              </div>

              {/* Deployed Tech Stack */}
              <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <SolarMotionIcon icon={CodeSquareBoldDuotoneIcon} size={20} motion="pulse" className="text-[#FE5000]" />
                  <span className="text-[17px] font-mono text-[#DFDFE3]">Tech Stack Deployed</span>
                </div>

                <button
                  onClick={onOpenBooking}
                  className="text-[17px] font-bold text-[#FE5000] hover:underline flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <span>Schedule Call</span>
                  <AltArrowRightBoldDuotoneIcon className="w-5 h-5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#071D49] to-[#000000] border border-[#FE5000]/30 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
            Ready to Engineer Your Own Growth Telemetry?
          </h2>
          <p className="text-[17px] text-[#DFDFE3] max-w-xl mx-auto leading-relaxed">
            Book a 30-minute strategy call with our senior partners to audit your customer acquisition systems.
          </p>
          <button
            onClick={onOpenBooking}
            className="btn-glossy-navy px-8 py-3.5 rounded-full font-bold text-[18px] inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Schedule Call</span>
            <AltArrowRightBoldDuotoneIcon className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};
