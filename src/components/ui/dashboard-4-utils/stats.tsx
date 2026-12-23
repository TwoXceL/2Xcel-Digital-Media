import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRightUpBoldDuotoneIcon, ArrowRightDownBoldDuotoneIcon, RestartCircleBoldDuotoneIcon } from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";

export interface StatItem {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  description: string;
}

export interface DashboardStatsProps {
  stats?: StatItem[];
  isAnalyzing?: boolean;
}

const defaultStats: StatItem[] = [
  {
    title: "Projected Monthly Recovery",
    value: "$14,800.00",
    change: "+20% ticket recovery",
    trend: "up",
    description: "from missed opportunities"
  },
  {
    title: "Est. Missed Leads",
    value: "32 / mo",
    change: "18% after-hours visitors",
    trend: "up",
    description: "after-hours & missed ringers"
  },
  {
    title: "Inbound Call Recovery Rate",
    value: "92.6%",
    change: "1st ring answer",
    trend: "up",
    description: "vs 30% voicemail drops"
  },
  {
    title: "Outbound Sales Potential",
    value: "500+ Dials / Day",
    change: "Multi-channel speed",
    trend: "up",
    description: "automated prospecting limits"
  }
];

export function DashboardStats({ stats = defaultStats, isAnalyzing = false }: DashboardStatsProps) {
  return (
    <div className="col-span-1 md:col-span-2 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => {
        return (
          <Card 
            key={i} 
            className="bg-[#071D49]/70 border-white/10 text-white shadow-xl backdrop-blur-md text-center flex flex-col justify-between py-2 transition-all duration-500 relative overflow-hidden"
          >
            {isAnalyzing && (
              <div className="absolute inset-0 bg-[#071D49]/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-4 animate-pulse">
                <SolarMotionIcon icon={RestartCircleBoldDuotoneIcon} size={24} className="text-[#FE5000] animate-spin mb-2" />
                <span className="text-xs font-mono-code text-[#DFDFE3]">Calculating local business metrics...</span>
              </div>
            )}

            <CardHeader className="flex flex-col items-center justify-center pb-2 pt-5 px-4">
              <CardTitle className="text-[17px] font-bold font-exo text-[#DFDFE3] tracking-wide text-center">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pb-5 px-4">
              <div className="text-3xl sm:text-4xl font-extrabold font-exo text-white my-1 tracking-tight">
                {stat.value}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2 text-[17px] text-[#DFDFE3]">
                <span className={stat.trend === "up" ? "text-[#FE5000] font-bold flex items-center" : "text-rose-400 font-bold flex items-center"}>
                  {stat.trend === "up" ? <SolarMotionIcon icon={ArrowRightUpBoldDuotoneIcon} size={18} className="mr-0.5" /> : <SolarMotionIcon icon={ArrowRightDownBoldDuotoneIcon} size={18} className="mr-0.5" />}
                  {stat.change}
                </span>
                <span className="text-[#DFDFE3] opacity-90">{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
