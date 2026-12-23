import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { RestartCircleBoldDuotoneIcon } from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";

export interface AfterHoursPoint {
  date?: string;
  time?: string;
  captured?: number;
  leads?: number;
  missedWithoutAI?: number;
}

export interface RefundReturnRateChartProps {
  data?: AfterHoursPoint[];
  isAnalyzing?: boolean;
  domain?: string | null;
}

const default30DayData: AfterHoursPoint[] = [
  { date: "Sep 1", captured: 28, missedWithoutAI: 18 },
  { date: "Sep 7", captured: 19, missedWithoutAI: 14 },
  { date: "Sep 14", captured: 41, missedWithoutAI: 26 },
  { date: "Sep 21", captured: 31, missedWithoutAI: 20 },
  { date: "Sep 28", captured: 52, missedWithoutAI: 34 },
  { date: "Oct 1", captured: 38, missedWithoutAI: 25 },
];

export function RefundReturnRateChart({ data = default30DayData, isAnalyzing = false, domain }: RefundReturnRateChartProps) {
  /* Normalize data array to ensure label and numeric values are present */
  const chartData = (data && data.length > 0) ? data.map(item => ({
    ...item,
    capturedVal: item.captured !== undefined ? item.captured : (item.leads !== undefined ? item.leads : 0),
    label: item.time || item.date || "00:00"
  })) : default30DayData.map(item => ({ ...item, capturedVal: item.captured, label: item.date }));

  return (
    <Card className="col-span-1 bg-[#071D49]/60 border-white/10 text-white backdrop-blur-md shadow-lg relative overflow-hidden flex flex-col justify-between h-full">
      {isAnalyzing && (
        <div className="absolute inset-0 bg-[#071D49]/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-4 animate-pulse">
          <SolarMotionIcon icon={RestartCircleBoldDuotoneIcon} size={24} className="text-[#FE5000] animate-spin mb-2" />
          <span className="text-xs font-mono-code text-[#DFDFE3]">Simulating 24/7 AI Voice & Chat intercept...</span>
        </div>
      )}

      <CardHeader className="pb-2 min-h-[82px] flex flex-col justify-center">
        <div className="flex flex-col gap-1 w-full">
          <CardTitle className="text-base font-bold font-exo text-white leading-tight w-full">
            After-Hours Lead Capture Velocity {domain ? `(${domain})` : ""}
          </CardTitle>
          <CardDescription className="text-xs text-[#DFDFE3] leading-relaxed">
            Active 24/7 lead interception across midnight and peak off-hour buckets
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-0 flex-1 flex flex-col justify-end pb-3">
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="label" stroke="#DFDFE3" fontSize={10} tickLine={false} tickFormatter={(val) => val.split(" ")[0]} />
              <YAxis stroke="#DFDFE3" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: "#000000", borderColor: "rgba(255,255,255,0.2)", borderRadius: "8px", color: "#fff" }} 
                formatter={(val: any) => [`${val} Calls Intercepted`, ""]}
              />
              <Bar dataKey="capturedVal" name="Captured Leads" fill="#FE5000" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
