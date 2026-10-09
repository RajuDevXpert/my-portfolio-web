"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowLeft, 
  Download, 
  Briefcase, 
  GraduationCap, 
  Target, 
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/SectionWrapper";
import CTASection from "@/components/sections/CTASection";
import { journey } from "@/data/more-info/journey";
import { values } from "@/data/more-info/values";
import { portfolioData } from "@/data/common/portfolio";
import { Counter } from "@/components/common/Counter";


export default function MoreInfoContent() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-[25%] h-[25%] bg-primary/10 rounded-full blur-[100px] animate-pulse delay-700" />
      </div>

      {/* Header Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto w-full">
          <Link href="/" className="group flex items-center gap-2 text-foreground/80 hover:text-primary transition-all font-bold text-sm">
            <div className="h-8 w-8 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            </div>
            <span className="hidden xs:inline">Back to Home</span>
            <span className="xs:hidden">Back</span>
          </Link>
          <div className="flex items-center gap-2">
             {/* <Button asChild variant="outline" className="rounded-full gap-2 border-primary/20 bg-background/50 text-[10px] sm:text-xs h-9 px-4 hidden sm:flex hover:bg-primary/5 transition-all">
                <a href={portfolioData.documents.offerLetter} download="Raju_Pal_Offer_Letter">
                  <Download className="h-3.5 w-3.5" />
                  <span>Offer Letter</span>
                </a>
              </Button> */}
             <Button asChild className="rounded-full gap-2 text-[10px] sm:text-xs h-9 px-4 sm:px-6 shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                <a href={portfolioData.documents.resume} download>
                  <Download className="h-3.5 w-3.5" />
                  <span>Download CV</span>
                </a>
              </Button>
          </div>
        </div>
      </nav>

      <main className="overflow-x-hidden">
        {/* Interactive Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
                opacity: [0.1, 0.2, 0.1] 
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" 
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.05, 0.1, 0.05] 
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: 2 }}
              className="absolute top-1/2 -right-48 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" 
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center select-none opacity-[0.02] font-black pointer-events-none">
                <h1 className="text-[20vw] leading-none tracking-tighter uppercase">Evolution</h1>
            </div>
          </div>

          <SectionWrapper className="relative z-10 pt-32 pb-16 md:pt-48 md:pb-40 text-center">
              <motion.div className="space-y-6 sm:space-y-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase mb-4"
                >
                  <Sparkles className="h-3.5 w-3.5 fill-primary" /> Behind the Code
                </motion.div>
                <h1 className="text-4xl xs:text-6xl sm:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.85] uppercase text-center flex flex-col sm:flex-row items-center justify-center gap-x-6">
                   <motion.span 
                     initial={{ opacity: 0, x: -50 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                   >
                     THE
                   </motion.span>
                   <motion.span 
                     initial={{ opacity: 0, x: 50 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                     className="text-primary italic font-serif lowercase"
                   >
                     story
                   </motion.span>
                </h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="max-w-xl mx-auto text-sm sm:text-lg md:text-xl text-muted-foreground/80 leading-relaxed font-medium px-6"
                >
                  Discover the evolution of a developer dedicated to crafting seamless digital experiences through code and creativity.
                </motion.p>
              </motion.div>
          </SectionWrapper>
        </section>

        {/* Story Section */}
        <SectionWrapper className="py-20 sm:py-32">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-10"
              >
                <div className="space-y-4">
                  <div className="flex items-stretch gap-4">
                    <div className="w-1.5 bg-primary rounded-full shrink-0" />
                    <h2 className="text-3xl sm:text-6xl font-black tracking-tighter uppercase leading-[0.9]">
                      Who <span className="text-primary">am I ?</span>
                    </h2>
                  </div>
                  <p className="text-lg sm:text-3xl font-bold text-foreground leading-tight tracking-tight max-w-lg">
                    "I transform complex <span className="text-primary/60 italic font-serif">problems</span> into elegant, <span className="text-primary/60 italic font-serif">human-centric</span> solutions."
                  </p>
                </div>
                <div className="grid gap-6 text-base sm:text-xl text-muted-foreground font-medium leading-relaxed max-w-xl">
                  <p>
                    Started with a curiosity for how the web works, evolved into a passion for building scalable, high-performance applications that users love.
                  </p>
                  <p>
                    I specialize in the Modern Web — React, Next.js, and everything in between. My focus is on <span className="text-foreground border-b-2 border-primary/20">clean architecture</span> and pixel-perfect UIs.
                  </p>
                  
                  <div className="grid grid-cols-3 gap-4 pt-6">
                    <div className="flex flex-col gap-1">
                       <span className="text-primary font-black text-3xl sm:text-5xl leading-none tracking-tighter">
                         <Counter to={1.5} decimals={1} duration={3} suffix="+" />
                       </span>
                       <span className="text-[10px] sm:text-xs uppercase font-black tracking-widest text-muted-foreground/60">Years Exp.</span>
                    </div>
                    <div className="flex flex-col gap-1 border-l border-primary/10 pl-4">
                       <span className="text-primary font-black text-3xl sm:text-5xl leading-none tracking-tighter">
                         <Counter to={15} duration={3} suffix="+" />
                       </span>
                       <span className="text-[10px] sm:text-xs uppercase font-black tracking-widest text-muted-foreground/60">Projects</span>
                    </div>
                    <div className="flex flex-col gap-1 border-l border-primary/10 pl-4">
                       <span className="text-primary font-black text-3xl sm:text-5xl leading-none tracking-tighter">
                         <Counter to={100} duration={3} suffix="%" />
                       </span>
                       <span className="text-[10px] sm:text-xs uppercase font-black tracking-widest text-muted-foreground/60">Focus</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative group lg:justify-self-end mt-12 lg:mt-0"
              >
                <div className="relative aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-[2rem] sm:rounded-[3rem] shadow-2xl border-2 border-primary/10">
                    <img 
                      src={portfolioData.profileImage} 
                      alt={portfolioData.name}
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-2xl font-black text-white tracking-tight leading-none mb-2">{portfolioData.name}</p>
                      <p className="text-primary font-bold text-xs uppercase tracking-[0.2em]">{portfolioData.title}</p>
                    </div>
                </div>
                {/* Decorative floating elements */}
                <div className="absolute -top-6 -right-6 h-24 w-24 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-6 -left-6 h-32 w-32 bg-primary/10 rounded-full blur-3xl animate-pulse delay-500" />
              </motion.div>
            </div>
        </SectionWrapper>

        <SectionWrapper className="py-24">
            <div className="text-center mb-16">
               <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter mb-4">Core Principles</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
               {values.map((val, i) => (
                  <motion.div key={i} whileHover={{ y: -5 }} className={`p-8 rounded-[2.5rem] bg-gradient-to-br ${val.color} border border-primary/10 hover:border-primary/30 shadow-sm transition-all`}>
                     <val.icon className="h-10 w-10 text-primary mb-6" />
                     <h3 className="text-xl font-black mb-3">{val.title}</h3>
                     <p className="text-sm text-muted-foreground font-medium leading-relaxed">{val.desc}</p>
                  </motion.div>
               ))}
            </div>
        </SectionWrapper>

        <SectionWrapper className="py-24 overflow-visible">
            <div className="max-w-4xl mx-auto relative px-4">
              {/* Vertical Line - Strictly left on mobile, centered on desktop */}
              <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
              
              <div className="space-y-20 md:space-y-32">
                {journey.map((item, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, y: 50 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.8, delay: index * 0.1 }} 
                    viewport={{ once: true, margin: "-100px" }} 
                    className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                  >
                    {/* Timeline Dot/Icon */}
                    <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 z-30">
                       <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 border-primary bg-background shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-transform hover:scale-125 duration-300`}>
                          <item.icon className="h-4 w-4 text-primary" />
                       </div>
                    </div>

                    {/* Content Card */}
                    <div className="w-full md:w-[42%] ml-16 md:ml-0">
                      <div className={`group relative p-6 sm:p-10 rounded-3xl bg-card/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 shadow-xl hover:shadow-primary/5 transition-all duration-500 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                        {/* Mobile-only Year Tag */}
                        <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-black text-[10px] tracking-[0.1em] uppercase mb-4">
                          {item.year}
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 leading-tight group-hover:text-primary transition-colors">{item.title}</h3>
                        <p className="text-base sm:text-lg text-muted-foreground/90 leading-relaxed font-medium">{item.description}</p>
                        
                        {/* Decorative background element for card */}
                        <div className="absolute -z-10 inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                      </div>
                    </div>

                    {/* Desktop Year Display (Opposite side of card) */}
                    <div className={`hidden md:block w-full md:w-[42%] px-12 ${index % 2 === 0 ? "text-left" : "text-right"}`}>
                        <span className="text-6xl font-black text-primary/10 tracking-tighter transition-all group-hover:text-primary/20">{item.year.split(" - ")[0]}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
        </SectionWrapper>

        <CTASection title={<>Ready for the <span className="text-primary italic">Next Chapter?</span></>} subtitle="I am currently looking for new opportunities to build something amazing.">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <Button asChild className="rounded-full h-12 sm:h-14 px-8 sm:px-10 text-sm sm:text-base font-bold shadow-lg shadow-primary/20 transition-all w-full sm:w-auto">
                  <a href={portfolioData.documents.resume} download className="flex items-center gap-2">
                      <Download className="h-4 w-4 sm:h-5 sm:w-5" /> Download CV
                  </a>
              </Button>
              {/* <Button asChild variant="outline" className="rounded-full h-12 sm:h-14 px-8 sm:px-10 text-sm sm:text-base font-bold border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all w-full sm:w-auto">
                  <a href={portfolioData.documents.offerLetter} download="Raju_Pal_Offer_Letter" className="flex items-center gap-2">
                      <Download className="h-4 w-4 sm:h-5 sm:w-5" /> Offer Letter
                  </a>
              </Button> */}
            </div>
        </CTASection>
      </main>
    </div>
  );
}
