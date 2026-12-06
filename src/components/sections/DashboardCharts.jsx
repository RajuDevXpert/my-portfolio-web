"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useTheme } from "next-themes";

const data = [
  { name: "Jan", revenue: 4000, projects: 24 },
  { name: "Feb", revenue: 3000, projects: 13 },
  { name: "Mar", revenue: 2000, projects: 98 },
  { name: "Apr", revenue: 2780, projects: 39 },
  { name: "May", revenue: 1890, projects: 48 },
  { name: "Jun", revenue: 2390, projects: 38 },
  { name: "Jul", revenue: 3490, projects: 43 },
];

export default function DashboardCharts() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const primaryColor = isDark ? "#38bdf8" : "#0284c7";
  const textColor = isDark ? "#94a3b8" : "#64748b";
  const gridColor = isDark ? "rgba(203, 213, 225, 0.1)" : "rgba(0, 0, 0, 0.05)";
  const tooltipBg = isDark ? "#0f172a" : "#ffffff";
  const tooltipText = isDark ? "#f1f5f9" : "#0f172a";

  return (
    <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
      <Card className="border-none shadow-md bg-background overflow-hidden h-full">
        <CardHeader className="px-4 sm:px-6">
          <CardTitle className="text-base sm:text-lg md:text-xl">UI Performance Index</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Visualizing project load speeds and accessibility scores.</CardDescription>
        </CardHeader>
        <CardContent className="h-[240px] sm:h-[300px] md:h-[350px] w-full pt-2 sm:pt-4 pr-3 sm:pr-6 pl-2 sm:pl-6">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={primaryColor} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={primaryColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
              <XAxis
                dataKey="name"
                stroke={textColor}
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tick={{ fill: textColor }}
                dy={10}
              />
              <YAxis
                stroke={textColor}
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tick={{ fill: textColor }}
                width={36}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderRadius: "12px",
                  border: "1px solid " + gridColor,
                  boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                  color: tooltipText,
                  fontSize: "12px",
                }}
                itemStyle={{ color: primaryColor, fontWeight: "bold" }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke={primaryColor}
                fillOpacity={1}
                fill="url(#colorRev)"
                strokeWidth={3}
                animationDuration={500}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md bg-background overflow-hidden h-full">
        <CardHeader className="px-4 sm:px-6">
          <CardTitle className="text-base sm:text-lg md:text-xl">Delivery Velocity</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Consistent delivery of high-quality code and features.</CardDescription>
        </CardHeader>
        <CardContent className="h-[240px] sm:h-[300px] md:h-[350px] w-full pt-2 sm:pt-4 pr-3 sm:pr-6 pl-2 sm:pl-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
              <XAxis
                dataKey="name"
                stroke={textColor}
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tick={{ fill: textColor }}
                dy={10}
              />
              <YAxis
                stroke={textColor}
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tick={{ fill: textColor }}
                width={36}
              />
              <Tooltip
                cursor={{ fill: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" }}
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderRadius: "12px",
                  border: "1px solid " + gridColor,
                  boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                  color: tooltipText,
                  fontSize: "12px",
                }}
                itemStyle={{ color: primaryColor, fontWeight: "bold" }}
              />
              <Bar
                dataKey="projects"
                fill={primaryColor}
                radius={[6, 6, 0, 0]}
                barSize={32}
                animationDuration={500}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
