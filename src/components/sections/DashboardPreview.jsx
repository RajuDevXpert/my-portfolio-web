"use client";

import React, { useEffect, useState } from "react";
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
import SectionWrapper from "@/components/common/SectionWrapper";
import { TrendingUp, Users, Zap, DollarSign } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

const data = [
  { name: "Jan", revenue: 4000, projects: 24 },
  { name: "Feb", revenue: 3000, projects: 13 },
  { name: "Mar", revenue: 2000, projects: 98 },
  { name: "Apr", revenue: 2780, projects: 39 },
  { name: "May", revenue: 1890, projects: 48 },
  { name: "Jun", revenue: 2390, projects: 38 },
  { name: "Jul", revenue: 3490, projects: 43 },
];

import { useInView } from "react-intersection-observer";

const dashboardStats = [
  { label: "Successful Projects", value: 20, suffix: "+", icon: Zap, color: "text-blue-500" },
  { label: "Tech Stack Items", value: 15, suffix: "+", icon: TrendingUp, color: "text-green-500" },
  { label: "UI Components", value: 200, suffix: "+", icon: Users, color: "text-yellow-500" },
  { label: "Happy Clients", value: 10, suffix: "+", icon: DollarSign, color: "text-emerald-500" },
];

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = parseInt(value);
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function DashboardPreview() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <div className="h-[600px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );

  const isDark = resolvedTheme === "dark";
  
  // Use high-contrast vibrant colors that work in both modes
  // We use hex colors here because Recharts 2.x handles them more reliably than CSS variables in SVG filters
  const primaryColor = isDark ? "#38bdf8" : "#0284c7"; // Sky 400 in dark, Sky 600 in light
  const textColor = isDark ? "#94a3b8" : "#64748b"; // Slate 400 in dark, Slate 500 in light
  const gridColor = isDark ? "rgba(203, 213, 225, 0.1)" : "rgba(0, 0, 0, 0.05)"; 
  const tooltipBg = isDark ? "#0f172a" : "#ffffff";
  const tooltipText = isDark ? "#f1f5f9" : "#0f172a";

  return (
    <SectionWrapper className="bg-muted/60 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
          Data-Driven <span className="text-primary">Results</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Delivering high-performance, accessible, and scalable user interfaces that provide measurable impact on user engagement.
        </p>
      </motion.div>
 
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {dashboardStats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 border-primary/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-background hover:shadow-md transition-all hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium tracking-wide opacity-70">{stat.label}</CardTitle>
                <div className="p-2 rounded-lg bg-primary/5">
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold tracking-tight">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
        >
            <Card className="border-none shadow-md bg-background overflow-hidden h-full">
            <CardHeader>
                <CardTitle>UI Performance Index</CardTitle>
                <CardDescription>Visualizing project load speeds and accessibility scores.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] w-full pt-4 pr-6">
                <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={primaryColor} stopOpacity={0.4}/>
                        <stop offset="95%" stopColor={primaryColor} stopOpacity={0}/>
                    </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                    <XAxis 
                        dataKey="name" 
                        stroke={textColor} 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tick={{ fill: textColor }}
                        dy={10}
                    />
                    <YAxis 
                        stroke={textColor} 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tick={{ fill: textColor }}
                        width={40}
                    />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: tooltipBg,
                            borderRadius: '12px', 
                            border: '1px solid ' + gridColor, 
                            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                            color: tooltipText
                        }}
                        itemStyle={{ color: primaryColor, fontWeight: 'bold' }}
                    />
                    <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke={primaryColor} 
                        fillOpacity={1} 
                        fill="url(#colorRev)" 
                        strokeWidth={4}
                        animationDuration={2000}
                    />
                </AreaChart>
                </ResponsiveContainer>
            </CardContent>
            </Card>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
        >
            <Card className="border-none shadow-md bg-background overflow-hidden h-full">
            <CardHeader>
                <CardTitle>Delivery Velocity</CardTitle>
                <CardDescription>Consistent delivery of high-quality code and features.</CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] w-full pt-4 pr-6">
                <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                    <XAxis 
                        dataKey="name" 
                        stroke={textColor} 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tick={{ fill: textColor }}
                        dy={10}
                    />
                    <YAxis 
                        stroke={textColor} 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tick={{ fill: textColor }}
                        width={40}
                    />
                    <Tooltip 
                        cursor={{fill: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}}
                        contentStyle={{ 
                            backgroundColor: tooltipBg,
                            borderRadius: '12px', 
                            border: '1px solid ' + gridColor, 
                            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                            color: tooltipText
                        }}
                        itemStyle={{ color: primaryColor, fontWeight: 'bold' }}
                    />
                    <Bar 
                        dataKey="projects" 
                        fill={primaryColor} 
                        radius={[6, 6, 0, 0]} 
                        barSize={40}
                        animationDuration={2000}
                    />
                </BarChart>
                </ResponsiveContainer>
            </CardContent>
            </Card>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
