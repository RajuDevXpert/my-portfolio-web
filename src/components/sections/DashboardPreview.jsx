"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import SectionWrapper from "@/components/common/SectionWrapper";
import { TrendingUp, Users, Zap, DollarSign } from "lucide-react";
import { useInView } from "react-intersection-observer";

const dashboardStats = [
  { label: "Successful Projects", value: 45, suffix: "+", icon: Zap, color: "text-blue-500" },
  { label: "Tech Stack Items", value: 25, suffix: "+", icon: TrendingUp, color: "text-green-500" },
  { label: "UI Components", value: 300, suffix: "+", icon: Users, color: "text-yellow-500" },
  { label: "Happy Clients", value: 15, suffix: "+", icon: DollarSign, color: "text-emerald-500" },
];

function ChartsSkeleton() {
  return (
    <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
      <Card className="border-none shadow-md bg-background overflow-hidden h-full">
        <CardHeader className="px-4 sm:px-6">
          <CardTitle className="text-base sm:text-lg md:text-xl">UI Performance Index</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Visualizing project load speeds and accessibility scores.</CardDescription>
        </CardHeader>
        <CardContent className="h-[240px] sm:h-[300px] md:h-[350px] w-full pt-2 sm:pt-4 px-4 sm:px-6">
          <div className="h-full w-full rounded-xl bg-muted/40 animate-pulse" />
        </CardContent>
      </Card>
      <Card className="border-none shadow-md bg-background overflow-hidden h-full">
        <CardHeader className="px-4 sm:px-6">
          <CardTitle className="text-base sm:text-lg md:text-xl">Delivery Velocity</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Consistent delivery of high-quality code and features.</CardDescription>
        </CardHeader>
        <CardContent className="h-[240px] sm:h-[300px] md:h-[350px] w-full pt-2 sm:pt-4 px-4 sm:px-6">
          <div className="h-full w-full rounded-xl bg-muted/40 animate-pulse" />
        </CardContent>
      </Card>
    </div>
  );
}

const DashboardCharts = dynamic(() => import("./DashboardCharts"), {
  ssr: false,
  loading: () => <ChartsSkeleton />,
});

function Counter({ value, suffix }) {
  const [count, setCount] = useState(value);
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "100px 0px",
  });

  useEffect(() => {
    if (!inView) return;
    let rafId;
    const end = parseInt(value, 10);
    const duration = 650;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function DashboardPreview() {
  const { ref: chartsRef, inView: chartsNearViewport } = useInView({
    triggerOnce: true,
    rootMargin: "350px 0px",
  });

  return (
    <SectionWrapper className="bg-muted/60 relative">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 sm:mb-4">
          Data-Driven <span className="text-primary">Results</span>
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
          Delivering high-performance, accessible, and scalable user interfaces that provide measurable impact on user engagement.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        {dashboardStats.map((stat, i) => (
          <Card
            key={i}
            className="border-2 border-primary/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-background hover:shadow-md transition-all hover:-translate-y-1 py-4 sm:py-6 gap-3 sm:gap-6"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-1 sm:pb-2 space-y-0 px-3.5 sm:px-6">
              <CardTitle className="text-xs sm:text-sm font-medium tracking-wide opacity-70 leading-tight">{stat.label}</CardTitle>
              <div className="p-1.5 sm:p-2 rounded-lg bg-primary/5 shrink-0">
                <stat.icon className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent className="px-3.5 sm:px-6">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div ref={chartsRef}>
        {chartsNearViewport ? <DashboardCharts /> : <ChartsSkeleton />}
      </div>
    </SectionWrapper>
  );
}
