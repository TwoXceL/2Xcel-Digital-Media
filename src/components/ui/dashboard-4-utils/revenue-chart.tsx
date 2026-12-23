import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { RestartCircleBoldDuotoneIcon } from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";

export interface RevenueChartPoint {
  name?: string;
  day?: string;
  revenue: number;
  bookings?: number;
}

export interface RevenueChartProps {
  data?: RevenueChartPoint[];
  isAnalyzing?: boolean;
  domain?: string | null;
}

const default60DayData: RevenueChartPoint[] = [
  { name: "Aug 2", revenue: 1450, bookings: 5 },
  { name: "Aug 16", revenue: 1820, bookings: 7 },
  { name: "Sep 1", revenue: 1640, bookings: 6 },
  { name: "Sep 14", revenue: 2480, bookings: 10 },
  { name: "Sep 24", revenue: 2210, bookings: 9 },
  { name: "Oct 1", revenue: 2950, bookings: 12 }
];

export function RevenueChart({ data = default60DayData, isAnalyzing = false, domain }: RevenueChartProps) {
  const chartData = (data && data.length > 0) ? data.map(item => ({
    ...item,
    label: item.name || item.day || "Week 1"
  })) : default60DayData.map(item => ({ ...item, label: item.name }));

  return (
    <Card className="col-span-1 md:col-span-2 bg-[#071D49]/60 border-white/10 text-white backdrop-blur-md shadow-lg relative overflow-hidden flex flex-col justify-between h-full">
      {isAnalyzing && (
        <div className="absolute inset-0 bg-[#071D49]/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-4 animate-pulse">
          <SolarMotionIcon icon={RestartCircleBoldDuotoneIcon} size={32} className="text-[#FE5000] animate-spin mb-2" />
          <span className="text-xs font-mono-code text-[#DFDFE3]">Modeling agent-driven compounding growth curve...</span>
        </div>
      )}

      <CardHeader className="pb-2 min-h-[82px] flex flex-col justify-center">
        <div>
          <CardTitle className="text-base sm:text-lg font-bold font-exo text-white leading-tight">
            Revenue & Booking Velocity {domain ? `(${domain})` : ""}
          </CardTitle>
          <CardDescription className="text-xs text-[#DFDFE3] mt-0.5">
            Projected compounding revenue curve with active 2XceL AI Agents
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-0 flex-1 flex flex-col justify-end pb-3">
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FE5000" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#FE5000" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="label" stroke="#DFDFE3" fontSize={11} tickLine={false} />
              <YAxis 
                stroke="#DFDFE3" 
                fontSize={11} 
                tickLine={false} 
                tickFormatter={(v) => v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`} 
              />
              <Tooltip 
                contentStyle={{ backgroundColor: "#000000", borderColor: "rgba(255,255,255,0.2)", borderRadius: "8px", color: "#fff" }}
                formatter={(val: any) => [`$${val.toLocaleString()}`, "Projected Revenue"]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#FE5000" strokeWidth={2.5} fillOpacity={1} fill="url(#revenueGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
