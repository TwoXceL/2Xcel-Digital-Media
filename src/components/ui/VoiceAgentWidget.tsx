import React, { useState } from 'react';
import {
  BotBoldDuotoneIcon,
  CloseCircleBoldDuotoneIcon,
  MinusCircleBoldDuotoneIcon,
  SquareShareLineBoldDuotoneIcon
} from '@solar-icons/react';

interface VoiceAgentWidgetProps {
  onOpenBooking?: () => void;
  onNavigateToStore?: () => void;
}

export const VoiceAgentWidget: React.FC<VoiceAgentWidgetProps> = () => {
  const [isOpen, setIsOpen] = useState(true);
  const aiStudioUrl = "https://ais-dev-vkmjtvi67rzeyaru7op42f-628436827783.us-east1.run.app/?embed=true";
  const directLaunchUrl = "https://ais-dev-vkmjtvi67rzeyaru7op42f-628436827783.us-east1.run.app/";

  return (
    <>
      {/* 1. COLLAPSED FLOATING LAUNCHER PILL */}
      {!isOpen && (
        <aside
          aria-label="AI Voice Agent Concierge Launcher"
          className="fixed bottom-20 sm:bottom-4 right-4 sm:right-4 z-[999999] select-none"
        >
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-expanded={isOpen}
            aria-label="Open Elliot AI Voice Concierge"
            className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-slate-950/95 border border-[#FE5000]/60 hover:border-[#FE5000] shadow-[0_12px_36px_rgba(0,0,0,0.85)] hover:shadow-[0_0_25px_rgba(254,80,0,0.5)] transition-all duration-300 backdrop-blur-xl cursor-pointer active:scale-95"
          >
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-[#FE5000] to-[#00B0FF] flex items-center justify-center p-0.5 shadow-md">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <BotBoldDuotoneIcon className="w-5 h-5 text-[#FE5000] group-hover:scale-110 transition-transform" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-black rounded-full animate-pulse" />
            </div>

            <div className="flex flex-col text-left">
              <div className="flex items-center gap-2">
                <span className="font-exo font-bold text-white text-[15px] leading-tight">
                  Ask Elliot
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#FE5000]/20 text-[#FE5000] text-[11px] font-mono font-bold tracking-wider uppercase border border-[#FE5000]/40">
                  AI Studio
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="flex items-end gap-0.5 h-3">
                  <span className="w-1 h-3 rounded-full bg-[#00F5D4] animate-bounce" />
                  <span className="w-1 h-4 rounded-full bg-[#FE5000] animate-bounce delay-75" />
                  <span className="w-1 h-2 rounded-full bg-[#00B0FF] animate-bounce delay-150" />
                </div>
                <span className="text-[12px] text-zinc-300 font-mono">
                  Live Voice Agent
                </span>
              </div>
            </div>
          </button>
        </aside>
      )}

      {/* 2. OFFICIAL GOOGLE AI STUDIO CLOUD RUN EMBED CONTAINER */}
      {isOpen && (
        <div
          role="region"
          aria-label="Elliot AI Voice Concierge Terminal"
          className="fixed bottom-4 right-4 z-[999999] w-[94vw] sm:w-[440px] h-[660px] max-h-[90vh] flex flex-col rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.95)] border border-white/20 bg-slate-950/95 backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header Bar with Control Actions */}
          <div className="px-4 py-2.5 bg-gradient-to-r from-[#071D49] to-[#020613] border-b border-white/15 flex items-center justify-between shrink-0 select-none">
            <div className="flex items-center gap-2.5">
              <div className="relative w-7 h-7 rounded-full bg-[#FE5000]/20 border border-[#FE5000]/60 flex items-center justify-center">
                <BotBoldDuotoneIcon className="w-4 h-4 text-[#FE5000]" />
                <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-black" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-exo font-bold text-white text-[15px] leading-none">
                  Elliot
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#00F5D4]/15 text-[#00F5D4] text-[10px] font-mono font-semibold border border-[#00F5D4]/30">
                  AI Studio
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Launch in Standalone Window (Bypasses Google Cloud Run iframe cookie restrictions) */}
              <a
                href={directLaunchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-full hover:bg-white/10 text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 text-xs font-mono"
                title="Launch in dedicated window (Bypasses Google iframe cookie block)"
                aria-label="Launch in dedicated window"
              >
                <SquareShareLineBoldDuotoneIcon className="w-4 h-4" />
                <span className="hidden sm:inline text-[11px]">Open Full</span>
              </a>

              {/* Minimize to Floating Dock */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Minimize voice agent"
                title="Minimize voice agent"
              >
                <MinusCircleBoldDuotoneIcon className="w-5 h-5" />
              </button>

              {/* Close completely */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close voice agent"
                title="Close voice agent"
              >
                <CloseCircleBoldDuotoneIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Embedded Google AI Studio Cloud Run Voice Agent */}
          <div className="flex-1 w-full h-full relative bg-white">
            <iframe
              src={aiStudioUrl}
              allow="microphone; autoplay; clipboard-write; encrypted-media; fullscreen"
              className="w-full h-full border-none bg-transparent"
              title="Elliot - 2XceL Digital Media Voice Agent"
            />
          </div>
        </div>
      )}
    </>
  );
};
