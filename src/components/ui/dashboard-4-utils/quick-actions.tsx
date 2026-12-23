import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  RocketBoldDuotoneIcon, 
  FileTextBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  ShieldCheckBoldDuotoneIcon, 
  LockKeyholeBoldDuotoneIcon, 
  CpuBoldDuotoneIcon,
  RestartCircleBoldDuotoneIcon
} from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";

interface QuickActionsProps {
  onOpenBooking?: () => void;
  onDownloadPDF?: () => void;
  onOpenDeployModal?: () => void;
}

export function QuickActions({ onOpenBooking, onDownloadPDF, onOpenDeployModal }: QuickActionsProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (onDownloadPDF) {
      setIsExporting(true);
      try {
        await onDownloadPDF();
      } finally {
        setIsExporting(false);
      }
    } else {
      alert("Generating live PDF telemetry report...");
    }
  };

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-4 bg-[#071D49]/80 border border-[#FE5000]/40 text-white backdrop-blur-md shadow-2xl p-4 sm:p-5 relative overflow-hidden">
      
      {/* Top Header Row */}
      <CardHeader className="p-0 pb-4">
        <div className="flex flex-col items-center justify-center text-center space-y-1">
          <CardTitle className="text-lg sm:text-xl font-extrabold font-exo text-white flex items-center justify-center gap-2">
            Enterprise AI Deployment & Telemetry Controls
          </CardTitle>
          <p className="text-xs sm:text-sm text-[#DFDFE3] leading-relaxed max-w-2xl mx-auto">
            Lock your custom rate, export executive audit reports, or trigger live voice agent simulations
          </p>
        </div>
      </CardHeader>

      {/* Main 3-Column Organized Action Cards */}
      <CardContent className="p-0 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          
          {/* Card 1: Primary Deploy Action */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#FE5000]/20 via-[#071D49]/60 to-[#071D49] border border-[#FE5000]/40 flex flex-col justify-between gap-3 relative overflow-hidden group">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono-code text-[#FE5000] font-bold">
                <span className="flex items-center gap-1">
                  <SolarMotionIcon icon={RocketBoldDuotoneIcon} size={14} motionVariant="pulse" />
                  Primary Action
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[#FE5000]/20 text-[10px]">Phase 3</span>
              </div>
              <h4 className="text-sm font-bold font-exo text-white pt-1">
                Deploy AI Agents & Lock Rate
              </h4>
              <p className="text-[11px] text-[#DFDFE3] leading-snug">
                Lock your custom growth tier and dispatch deployment instructions
              </p>
            </div>

            <Button 
              size="lg"
              onClick={onOpenDeployModal}
              className="w-full bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold font-exo text-xs py-5 rounded-lg shadow-lg shadow-[#FE5000]/25 transition-all gap-2 cursor-pointer"
            >
              <SolarMotionIcon icon={RocketBoldDuotoneIcon} size={16} className="text-black shrink-0" />
              <span>Deploy & Lock Rate</span>
            </Button>
          </div>

          {/* Card 2: Executive Report PDF */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono-code text-[#FE5000] font-bold">
                <span className="flex items-center gap-1">
                  <SolarMotionIcon icon={FileTextBoldDuotoneIcon} size={14} className="text-[#FE5000]" />
                  Documentation
                </span>
                <span className="text-[10px] text-[#DFDFE3]">PDF Report</span>
              </div>
              <h4 className="text-sm font-bold font-exo text-white pt-1">
                Executive Audit Report
              </h4>
              <p className="text-[11px] text-[#DFDFE3] leading-snug">
                Download verified client assessment, scope breakdown, and ROI forecast
              </p>
            </div>

            <Button 
              size="sm" 
              onClick={handleExport}
              disabled={isExporting}
              className="w-full bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold font-exo text-xs py-5 rounded-lg shadow-lg shadow-[#FE5000]/25 transition-all gap-1.5 cursor-pointer"
            >
              {isExporting ? (
                <SolarMotionIcon icon={RestartCircleBoldDuotoneIcon} size={14} className="animate-spin text-black" />
              ) : (
                <SolarMotionIcon icon={FileTextBoldDuotoneIcon} size={14} className="text-black" />
              )}
              {isExporting ? "Generating PDF..." : "Export Audit PDF"}
            </Button>
          </div>

          {/* Card 3: Test Voice Demo */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono-code text-[#FE5000] font-bold">
                <span className="flex items-center gap-1">
                  <SolarMotionIcon icon={PhoneCallingRoundedBoldDuotoneIcon} size={14} className="text-[#FE5000]" motionVariant="pulse" />
                  Live Simulation
                </span>
                <span className="text-[10px] text-[#DFDFE3]">24/7 Agent</span>
              </div>
              <h4 className="text-sm font-bold font-exo text-white pt-1">
                Test Inbound Voice Demo
              </h4>
              <p className="text-[11px] text-[#DFDFE3] leading-snug">
                Simulate a real-time 0-hold time phone call with our AI Voice Agent
              </p>
            </div>

            <Button 
              size="sm" 
              onClick={onOpenBooking}
              className="w-full bg-[#FE5000] hover:bg-[#FE5000]/90 text-black font-extrabold font-exo text-xs py-5 rounded-lg shadow-lg shadow-[#FE5000]/25 transition-all gap-1.5 cursor-pointer"
            >
              <SolarMotionIcon icon={PhoneCallingRoundedBoldDuotoneIcon} size={14} className="text-black" />
              <span>Test Voice Demo</span>
            </Button>
          </div>

        </div>

        {/* Organized System Security & Compliance Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs text-[#DFDFE3]">
          <div className="flex items-center gap-2">
            <SolarMotionIcon icon={ShieldCheckBoldDuotoneIcon} size={16} className="text-[#FE5000] shrink-0" />
            <span className="font-medium text-white">Security & Compliance Status:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#DFDFE3] text-[10px] font-mono-code font-bold">
              <SolarMotionIcon icon={LockKeyholeBoldDuotoneIcon} size={12} className="text-[#FE5000]" />
              SOC2 Type II
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#DFDFE3] text-[10px] font-mono-code font-bold">
              <SolarMotionIcon icon={CpuBoldDuotoneIcon} size={12} className="text-[#FE5000]" />
              Instant 0-Hold Routing
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#DFDFE3] text-[10px] font-mono-code font-bold">
              256-Bit Encrypted Data
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
