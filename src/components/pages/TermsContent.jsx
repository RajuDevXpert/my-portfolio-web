"use client";

import SectionWrapper from "@/components/common/SectionWrapper";
import { Scale } from "lucide-react";
import { BackButton } from "@/components/common/BackButton";

import { termsAndConditions } from "@/data/terms";

export default function TermsContent() {
  return (
    <SectionWrapper className="md:py-10 py-10">
      <BackButton />

      <header className="mb-12 text-center px-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-bold mb-8">
              <Scale className="h-4 w-4" /> Legal Agreement
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Terms & <span className="text-primary italic">Conditions</span></h1>
          <p className="text-muted-foreground text-lg">Last Updated: {termsAndConditions.lastUpdated}</p>
      </header>

      <div className="prose prose-lg dark:prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed w-full">
        {termsAndConditions.sections.map((section, idx) => (
          <section key={idx}>
            <h2 className="text-2xl font-bold text-foreground mb-4">{section.title}</h2>
            <p>{section.content}</p>
            {section.list && (
              <ul className="list-disc pl-6 space-y-2">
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
