"use client";

import { Code, Smartphone, Layout, BarChart, Server, Globe, Check } from "lucide-react";
import SectionWrapper from "@/components/common/SectionWrapper";
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const serviceList = [
  {
    icon: Globe,
    title: "Web Platforms",
    description: "High-performance, responsive websites built with Next.js & React. SEO optimized and accessible.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications using React Native for iOS and Android.",
  },
  {
    icon: Layout,
    title: "UI/UX Strategy",
    description: "User-centered design that looks amazing and functions perfectly. From Figma to Production.",
  },
  {
    icon: Server,
    title: "Systems Architecture",
    description: "Scalable server-side solutions, API development, and robust database architecture.",
  },
  {
    icon: Code,
    title: "Code Modernization",
    description: "Updating legacy codebases to modern standards for better performance and maintainability.",
  },
  {
    icon: BarChart,
    title: "Technical Consulting",
    description: "Expert advice on technology stacks, architecture planning, and engineering best practices.",
  },
];

const pricingPlans = [
  {
    name: "Consultation",
    price: "$150",
    description: "Strategy session to plan your technology architecture.",
    features: ["60-Min Video Call", "Tech Stack Roadmap", "Development Estimate", "Basic SEO Audit"],
    cta: "Book Call",
    popular: false,
  },
  {
    name: "Standard Project",
    price: "$2,500+",
    description: "Complete MVP for startups and small businesses.",
    features: ["Custom Web Application", "Landing Page + Dashboard", "Database Setup", "Standard Deployment", "30 Days Support"],
    cta: "Start Project",
    popular: true,
  },
  {
    name: "Venture/Retainer",
    price: "Custom",
    description: "Ongoing partnership for long-term product growth.",
    features: ["Priority Feature Dev", "Performance Monitoring", "Monthly Security Audits", "Scalability Planning", "Weekly Sync Calls"],
    cta: "Get a Quote",
    popular: false,
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-muted/30 py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,var(--primary-foreground)_0%,transparent_50%)] opacity-30" />
        <SectionWrapper className="py-0 text-center relative z-10">
             <Badge className="mb-4 bg-primary/10 text-primary border-none text-sm px-4 py-1">Premium Solutions</Badge>
            <h1 className="text-5xl font-black tracking-tight lg:text-7xl mb-6">
                GROW YOUR <span className="text-primary italic">BUSINESS</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10 leading-relaxed font-light">
                Engineering excellence meets creative vision. I build digital products that drive revenue and user engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="rounded-full px-10 h-14 text-lg" asChild>
                    <Link href="/contact">Start a Project</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg" asChild>
                    <Link href="#pricing">See Pricing</Link>
                </Button>
            </div>
        </SectionWrapper>
      </div>

      <SectionWrapper>
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 tracking-tighter sm:text-4xl">Service Spectrum</h2>
            <p className="text-muted-foreground">Comprehensive technology solutions tailored to your specific needs.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {serviceList.map((service, index) => (
                <Card key={index} className="transition-all hover:shadow-2xl group border-primary/5 hover:border-primary/20">
                    <CardHeader>
                        <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                            <service.icon className="h-7 w-7" />
                        </div>
                        <CardTitle className="text-2xl font-bold tracking-tight">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="text-lg leading-relaxed text-muted-foreground/90">
                            {service.description}
                        </CardDescription>
                    </CardContent>
                </Card>
            ))}
        </div>
      </SectionWrapper>
      
      {/* Pricing Section - THE EARNING ENGINE */}
      <SectionWrapper id="pricing" className="bg-muted/30">
        <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 tracking-tighter sm:text-5xl">Clear & Honest <span className="text-primary">Pricing</span></h2>
            <p className="text-muted-foreground max-w-xl mx-auto">No hidden fees. Just high-quality software development delivered on time.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, i) => (
                <Card key={i} className={`flex flex-col relative ${plan.popular ? 'border-primary ring-2 ring-primary/20 scale-105 z-10' : 'border-primary/5'}`}>
                    {plan.popular && (
                        <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                            <Badge className="bg-primary hover:bg-primary text-primary-foreground shadow-lg px-3 py-1 text-xs uppercase tracking-widest font-bold">Best Value</Badge>
                        </div>
                    )}
                    <CardHeader>
                        <CardTitle className="text-xl font-bold tracking-tight uppercase text-muted-foreground">{plan.name}</CardTitle>
                        <div className="mt-4 flex items-baseline">
                            <span className="text-5xl font-black tracking-tighter">{plan.price}</span>
                            {plan.name === "Consultation" && <span className="ml-1 text-muted-foreground">/ session</span>}
                        </div>
                        <CardDescription className="mt-4 text-base font-medium leading-relaxed">{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <ul className="space-y-4 pt-4 border-t border-muted">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start text-sm font-medium">
                                    <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter className="pt-8">
                        <Button className={`w-full h-12 rounded-xl text-lg font-bold shadow-md hover:shadow-xl transition-shadow ${plan.popular ? 'bg-primary' : ''}`} asChild>
                            <Link href="/contact">{plan.cta}</Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="text-center py-24">
        <div className="max-w-3xl mx-auto bg-primary text-primary-foreground p-12 rounded-[32px] overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-16 translate-x-16" />
            <h2 className="text-3xl font-black mb-4 tracking-tighter">HAVE A CUSTOM PROJECT?</h2>
            <p className="text-xl opacity-90 mb-10 font-light italic">
                &quot;Every vision is unique. Let&apos;s build a custom plan that aligns perfectly with your business goals.&quot;
            </p>
            <Button size="lg" variant="secondary" asChild className="rounded-full px-12 h-14 text-lg font-bold shadow-2xl">
                <Link href="/contact">Get a Custom Quote</Link>
            </Button>
        </div>
      </SectionWrapper>
    </div>
  );
}
