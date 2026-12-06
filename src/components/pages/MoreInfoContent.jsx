import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/SectionWrapper";
import { ClickableImage } from "@/components/common/ImageLightbox";
import CTASection from "@/components/sections/CTASection";
import { journey } from "@/data/more-info/journey";
import { values } from "@/data/more-info/values";
import { portfolioData } from "@/data/common/portfolio";
import { Counter } from "@/components/common/Counter";
import { DynamicExperienceCounter } from "@/components/common/DynamicExperience";

export default function MoreInfoContent() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      {/* Lightweight Static Background Glow */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-50 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, color-mix(in oklab, var(--primary) 7%, transparent) 0%, transparent 45%), radial-gradient(circle at 85% 75%, color-mix(in oklab, var(--primary) 8%, transparent) 0%, transparent 45%)",
        }}
      />

      {/* Header Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/90 backdrop-blur-md">
        <div className="flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6 md:px-8 max-w-7xl mx-auto w-full">
          <Link href="/" className="group flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors font-bold text-xs sm:text-sm">
            <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:-translate-x-1 transition-transform" />
            </div>
            <span className="hidden xs:inline">Back to Home</span>
            <span className="xs:hidden">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-full gap-1.5 sm:gap-2 text-[11px] sm:text-xs h-8 sm:h-9 px-3.5 sm:px-6 shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform">
              <a href={portfolioData.documents.resume} download>
                <Download className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>Download CV</span>
              </a>
            </Button>
          </div>
        </div>
      </nav>

      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center select-none opacity-[0.02] font-black pointer-events-none">
              <h1 className="text-[20vw] leading-none tracking-tighter uppercase">Evolution</h1>
            </div>
          </div>

          <SectionWrapper className="relative z-10 pt-20 pb-12 sm:pt-28 sm:pb-16 md:pt-40 md:pb-32 text-center">
            <div className="space-y-4 sm:space-y-8 md:space-y-10">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] sm:text-xs font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-4">
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-primary" /> Behind the Code
              </div>
              <h1 className="text-4xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.9] sm:leading-[0.85] uppercase text-center flex flex-col sm:flex-row items-center justify-center gap-x-6">
                <span>THE</span>
                <span className="text-primary italic font-serif lowercase">story</span>
              </h1>
              <p className="max-w-xl mx-auto text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground/80 leading-relaxed font-medium px-2 sm:px-6">
                Discover the evolution of a developer dedicated to crafting seamless digital experiences through code and creativity.
              </p>
            </div>
          </SectionWrapper>
        </section>

        {/* Story Section */}
        <SectionWrapper className="py-12 sm:py-20 md:py-28">
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6 sm:space-y-10">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-stretch gap-3 sm:gap-4">
                  <div className="w-1 sm:w-1.5 bg-primary rounded-full shrink-0" />
                  <h2 className="text-2xl sm:text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.95]">
                    Who <span className="text-primary">am I ?</span>
                  </h2>
                </div>
                <p className="text-base sm:text-2xl md:text-3xl font-bold text-foreground leading-tight tracking-tight max-w-lg">
                  &quot;I transform complex <span className="text-primary/60 italic font-serif">problems</span> into elegant, <span className="text-primary/60 italic font-serif">human-centric</span> solutions.&quot;
                </p>
              </div>
              <div className="grid gap-4 sm:gap-6 text-sm sm:text-base md:text-xl text-muted-foreground font-medium leading-relaxed max-w-xl">
                <p>
                  Started with a curiosity for how the web works, evolved into a passion for building scalable, high-performance applications that users love.
                </p>
                <p>
                  I specialize in the Modern Web — React, Next.js, and everything in between. My focus is on <span className="text-foreground border-b-2 border-primary/20">clean architecture</span> and pixel-perfect UIs.
                </p>

                <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 sm:pt-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-primary font-black text-2xl sm:text-4xl md:text-5xl leading-none tracking-tighter">
                      <DynamicExperienceCounter />
                    </span>
                    <span className="text-[9px] sm:text-xs uppercase font-black tracking-wider sm:tracking-widest text-muted-foreground/60">Years Exp.</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-primary/10 pl-3 sm:pl-4">
                    <span className="text-primary font-black text-2xl sm:text-4xl md:text-5xl leading-none tracking-tighter">
                      <Counter to={60} duration={1} suffix="+" />
                    </span>
                    <span className="text-[9px] sm:text-xs uppercase font-black tracking-wider sm:tracking-widest text-muted-foreground/60">Projects</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-primary/10 pl-3 sm:pl-4">
                    <span className="text-primary font-black text-2xl sm:text-4xl md:text-5xl leading-none tracking-tighter">
                      <Counter to={100} duration={1} suffix="%" />
                    </span>
                    <span className="text-[9px] sm:text-xs uppercase font-black tracking-wider sm:tracking-widest text-muted-foreground/60">Focus</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group lg:justify-self-end mt-6 sm:mt-10 lg:mt-0 w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[400px] mx-auto lg:mx-0">
              <ClickableImage
                src={portfolioData.profileImage}
                alt={portfolioData.name}
                title={portfolioData.name}
                description={portfolioData.title}
                showHint
                className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] shadow-2xl border-2 border-primary/10 bg-muted"
              >
                <Image
                  src={portfolioData.profileImage}
                  alt={portfolioData.name}
                  fill
                  sizes="(max-width: 640px) 320px, 400px"
                  className="object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                  <p className="text-lg sm:text-2xl font-black text-white tracking-tight leading-none mb-1.5 sm:mb-2">{portfolioData.name}</p>
                  <p className="text-primary font-bold text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em]">{portfolioData.title}</p>
                </div>
              </ClickableImage>
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper className="py-12 sm:py-20 md:py-24">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter mb-3 sm:mb-4">Core Principles</h2>
          </div>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, i) => (
              <div key={i} className={`p-5 sm:p-8 rounded-2xl sm:rounded-[2.5rem] bg-gradient-to-br ${val.color} border border-primary/10 hover:border-primary/30 hover:-translate-y-1 shadow-sm transition-all`}>
                <val.icon className="h-8 w-8 sm:h-10 sm:w-10 text-primary mb-4 sm:mb-6" />
                <h3 className="text-lg sm:text-xl font-black mb-2 sm:mb-3">{val.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper className="py-12 sm:py-20 md:py-24 overflow-visible">
          <div className="max-w-4xl mx-auto relative px-2 sm:px-4">
            <div className="absolute left-3.5 sm:left-8 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

            <div className="space-y-10 sm:space-y-20 md:space-y-32">
              {journey.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center gap-6 sm:gap-12 md:gap-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="absolute left-0 sm:left-4 md:left-1/2 md:-translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 z-30">
                    <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full flex items-center justify-center border-2 border-primary bg-background shadow-md transition-transform hover:scale-125 duration-300">
                      <item.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
                    </div>
                  </div>

                  <div className="w-full md:w-[42%] pl-10 sm:pl-16 md:pl-0">
                    <div className={`group relative p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-card/95 border border-primary/10 hover:border-primary/30 shadow-xl hover:shadow-primary/5 transition-all duration-300 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="inline-block px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-primary/10 text-primary font-black text-[9px] sm:text-[10px] tracking-[0.1em] uppercase mb-3 sm:mb-4">
                        {item.year}
                      </div>
                      <h3 className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight mb-2.5 sm:mb-4 leading-tight group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="text-sm sm:text-base md:text-lg text-muted-foreground/90 leading-relaxed font-medium">{item.description}</p>
                      <div className="absolute -z-10 inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl sm:rounded-3xl" />
                    </div>
                  </div>

                  <div className={`hidden md:block w-full md:w-[42%] px-12 ${index % 2 === 0 ? "text-left" : "text-right"}`}>
                    <span className="text-5xl lg:text-6xl font-black text-primary/10 tracking-tighter transition-colors group-hover:text-primary/20">{item.year.split(" - ")[0]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>

        <CTASection title={<>Ready for the <span className="text-primary italic">Next Chapter?</span></>} subtitle="I am currently looking for new opportunities to build something amazing.">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center w-full sm:w-auto">
            <Button asChild className="rounded-full h-11 sm:h-13 md:h-14 px-6 sm:px-10 text-sm sm:text-base font-bold shadow-lg shadow-primary/20 transition-all w-full sm:w-auto">
              <a href={portfolioData.documents.resume} download className="flex items-center gap-2">
                <Download className="h-4 w-4 sm:h-5 sm:w-5" /> Download CV
              </a>
            </Button>
          </div>
        </CTASection>
      </main>
    </div>
  );
}
