import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Pulse2BoldDuotoneIcon, 
  GlobeBoldDuotoneIcon, 
  PhoneCallingRoundedBoldDuotoneIcon, 
  PhoneBoldDuotoneIcon, 
  RestartCircleBoldDuotoneIcon 
} from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";

export interface SpeedToLeadChannel {
  name: string;
  category: string;
  heroValue: string;
  heroLabel: string;
  progressPct: number;
  statusText: string;
  color: string;
  icon?: any;
}

export interface TelemetryData {
  webResponse?: string;
  webCapture?: string;
  inboundRings?: string;
  inboundRes?: string;
  outboundDials?: string;
  outboundConn?: string;
}

export interface CategoryRankChartProps {
  data?: SpeedToLeadChannel[];
  telemetry?: TelemetryData;
  isAnalyzing?: boolean;
  domain?: string | null;
}

const defaultChannels: SpeedToLeadChannel[] = [
  {
    name: "Website Hybrid",
    category: "Traffic Conversion",
    heroValue: "1.8s",
    heroLabel: "Avg Response",
    progressPct: 94.2,
    statusText: "94.2% capture rate before bounce",
    color: "#FE5000",
    icon: GlobeBoldDuotoneIcon
  },
  {
    name: "Inbound Voice",
    category: "Call Handling",
    heroValue: "1.2 Rings",
    heroLabel: "Time to Answer",
    progressPct: 88.4,
    statusText: "88.4% first-contact resolution",
    color: "#FE5000",
    icon: PhoneCallingRoundedBoldDuotoneIcon
  },
  {
    name: "Outbound Sales",
    category: "Prospecting Scale & Conversion",
    heroValue: "342",
    heroLabel: "AVG Calls",
    progressPct: 78.0,
    statusText: "14.8% connection rate (12% to 18% meetings booked)",
    color: "#FFFFFF",
    icon: PhoneBoldDuotoneIcon
  }
];

export function CategoryRankChart({ data, telemetry, isAnalyzing = false, domain }: CategoryRankChartProps) {
  let channels: SpeedToLeadChannel[] = defaultChannels;

  if (telemetry) {
    channels = [
      {
        name: "Website Hybrid",
        category: "Traffic Conversion",
        heroValue: telemetry.webResponse?.split(" ")[0] || "1.8s",
        heroLabel: "Avg Response",
        progressPct: parseFloat(telemetry.webCapture || "94.2") || 94.2,
        statusText: telemetry.webCapture?.includes("capture") ? telemetry.webCapture : `${telemetry.webCapture || "94.2%"} capture rate before bounce`,
        color: "#FE5000",
        icon: GlobeBoldDuotoneIcon
      },
      {
        name: "Inbound Voice",
        category: "Call Handling",
        heroValue: telemetry.inboundRings?.split(" ")[0] ? `${telemetry.inboundRings.split(" ")[0]} Rings` : "1.2 Rings",
        heroLabel: "Time to Answer",
        progressPct: parseFloat(telemetry.inboundRes || "88.4") || 88.4,
        statusText: telemetry.inboundRes?.includes("resolution") ? telemetry.inboundRes : `${telemetry.inboundRes || "88.4%"} first-contact resolution`,
        color: "#FE5000",
        icon: PhoneCallingRoundedBoldDuotoneIcon
      },
      {
        name: "Outbound Sales",
        category: "Prospecting Scale & Conversion",
        heroValue: telemetry.outboundDials?.split(" ")[0] || "342",
        heroLabel: "AVG Calls",
        progressPct: 78.0,
        statusText: telemetry.outboundConn?.includes("connection") ? telemetry.outboundConn : `${telemetry.outboundConn || "14.8%"} connection rate (12% to 18% meetings booked)`,
        color: "#FFFFFF",
        icon: PhoneBoldDuotoneIcon
      }
    ];
  } else if (data && data.length > 0) {
    channels = data.map((item, idx) => ({
      ...item,
      icon: item.icon || (idx === 0 ? GlobeBoldDuotoneIcon : idx === 1 ? PhoneCallingRoundedBoldDuotoneIcon : PhoneBoldDuotoneIcon)
    }));
  }

  return (
    <Card className="col-span-1 bg-[#071D49]/60 border-white/10 text-white backdrop-blur-md shadow-lg flex flex-col justify-between relative overflow-hidden">
      {isAnalyzing && (
        <div className="absolute inset-0 bg-[#071D49]/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-4 animate-pulse">
          <SolarMotionIcon icon={RestartCircleBoldDuotoneIcon} size={24} className="text-[#FE5000] animate-spin mb-2" />
          <span className="text-xs font-mono-code text-[#DFDFE3]">Auditing live response velocity...</span>
        </div>
      )}

      <CardHeader className="pb-2">
        <div className="flex flex-col gap-1 w-full">
          <CardTitle className="text-base font-bold font-exo text-white leading-tight w-full flex items-center gap-2">
            <SolarMotionIcon icon={Pulse2BoldDuotoneIcon} size={16} className="text-[#FE5000] shrink-0" />
            <span>Speed-to-Lead Performance {domain ? `(${domain})` : ""}</span>
          </CardTitle>
          <CardDescription className="text-xs text-[#DFDFE3] leading-relaxed">
            Live response velocity across web, phone, and outbound
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-1 pb-4 space-y-3 flex-1 flex flex-col justify-around">
        {channels.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <div 
              key={idx} 
              className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all flex flex-col gap-2 relative overflow-hidden"
            >
              {/* Top Accent bar */}
              <div 
                className="absolute top-0 left-0 h-[2px] w-full" 
                style={{ backgroundColor: item.color }} 
              />

              {/* Header row: Icon, Channel Name, Category & Hero Value */}
              <div className="flex items-center justify-between gap-2 w-full">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div 
                    className="p-2 rounded-lg flex items-center justify-center shrink-0 border"
                    style={{ 
                      backgroundColor: `${item.color}15`, 
                      borderColor: `${item.color}30`,
                      color: item.color 
                    }}
                  >
                    <SolarMotionIcon icon={IconComp} size={16} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold font-exo text-white truncate leading-tight">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-[#DFDFE3] font-mono-code leading-tight">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-sm font-extrabold font-exo text-white block leading-none" style={{ color: item.color }}>
                    {item.heroValue}
                  </span>
                  <span className="text-[9px] text-[#DFDFE3] font-mono-code uppercase block mt-0.5">
                    {item.heroLabel}
                  </span>
                </div>
              </div>

              {/* Progress Bar Track */}
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden my-0.5">
                <div 
                  className="h-full rounded-full transition-all duration-500" 
                  style={{ width: `${item.progressPct}%`, backgroundColor: item.color }}
                />
              </div>

              {/* Operational Status Text */}
              <p className="text-[11px] text-[#DFDFE3] leading-snug font-sans">
                {item.statusText}
              </p>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
