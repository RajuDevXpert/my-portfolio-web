"use client";

import SectionWrapper from "@/components/common/SectionWrapper";
import { ShieldAlert } from "lucide-react";
import { BackButton } from "@/components/common/BackButton";
import { privacyPolicy } from "@/data/privacy";

export default function PrivacyContent() {
  return (
    <SectionWrapper className="py-10 md:py-10">
      <BackButton />

      <header className="mb-12 text-center px-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-bold mb-8">
              <ShieldAlert className="h-4 w-4" /> Privacy Matters
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Privacy <span className="text-primary italic">Policy</span></h1>
          <p className="text-muted-foreground text-lg">Last Updated: {privacyPolicy.lastUpdated}</p>
      </header>

      <div className="prose prose-lg dark:prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed w-full">
        {privacyPolicy.sections.map((section, idx) => (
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
            {section.link && (
               <p>
                  Users may opt out of personalized advertising by visiting <a href={section.link.url} target="_blank" className="text-primary underline">{section.link.text}</a>.
               </p>
            )}
          </section>
        ))}
      </div>
    </SectionWrapper>
  );
}
