"use client";

import SectionWrapper from "@/components/common/SectionWrapper";
import { Scale } from "lucide-react";
import { BackButton } from "@/components/common/BackButton";
import { termsAndConditions } from "@/data/terms";

export default function TermsContent() {
  return (
    <SectionWrapper className="py-8 sm:py-10">
      <BackButton />

      <header className="mb-8 sm:mb-12 text-center px-2 sm:px-4">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs sm:text-sm font-bold mb-5 sm:mb-8">
          <Scale className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Legal Agreement
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight mb-4 sm:mb-6">
          Terms & <span className="text-primary italic">Conditions</span>
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base md:text-lg">
          Last Updated: {termsAndConditions.lastUpdated}
        </p>
      </header>

      <div className="prose prose-sm sm:prose-base md:prose-lg dark:prose-invert max-w-none space-y-6 sm:space-y-8 text-muted-foreground leading-relaxed w-full">
        {termsAndConditions.sections.map((section, idx) => (
          <section key={idx}>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-2.5 sm:mb-4">{section.title}</h2>
            <p className="text-sm sm:text-base">{section.content}</p>
            {section.list && (
              <ul className="list-disc pl-5 sm:pl-6 space-y-1.5 sm:space-y-2 text-sm sm:text-base">
                {section.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </SectionWrapper>
  );
}
