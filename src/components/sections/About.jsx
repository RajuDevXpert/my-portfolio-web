import Link from "next/link";
import Image from "next/image";
import SectionWrapper from "@/components/common/SectionWrapper";
import { ClickableImage } from "@/components/common/ImageLightbox";
import { DynamicSummary } from "@/components/common/DynamicExperience";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/common/portfolio";
import { education, languages, skills } from "@/data/home";
import { GraduationCap, Languages, Code2, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

const leadershipHighlights = [
  "Frontend Team Lead experience — task planning, PR code reviews, client coordination & mentoring junior developers.",
  "Built granular Role-Based Access Control (RBAC) across 50+ enterprise Admin ERP dashboards.",
  "Introduced Git security checks & GitHub Actions scans across 24 repositories to block malware and leaked secrets.",
  "Accelerated delivery & debugging with AI coding tools (Cursor AI, Claude, OpenAI Codex, GitHub Copilot, v0.dev).",
];

export function About() {
  return (
    <SectionWrapper id="about" className="py-12 sm:py-16 md:py-24">
      <div className="grid gap-10 sm:gap-12 lg:gap-16 lg:grid-cols-2 items-start">
        <div className="space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row gap-5 sm:gap-8 items-center md:items-start text-center md:text-left">
            <div className="shrink-0">
              <ClickableImage
                src={portfolioData.profileImage}
                alt={portfolioData.name}
                title={portfolioData.name}
                description={portfolioData.title}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-xl rotate-3 hover:rotate-0 transition-transform duration-300"
              >
                <Image
                  src={portfolioData.profileImage}
                  alt={portfolioData.name}
                  fill
                  sizes="(max-width: 640px) 80px, 96px"
                  className="object-cover"
                />
              </ClickableImage>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 sm:mb-4">
                Professional <span className="text-primary">Background</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                <DynamicSummary initialSummary={portfolioData.summary} />
              </p>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h3 className="text-lg sm:text-xl font-bold">Education</h3>
            </div>
            {education.map((edu, idx) => (
              <div key={idx} className="border-l-2 border-primary/20 pl-3.5 sm:pl-4 py-1">
                <h4 className="text-sm sm:text-base font-bold text-foreground">{edu.degree}</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">{edu.institution} | {edu.period}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <Languages className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h3 className="text-lg sm:text-xl font-bold">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <Badge key={lang} variant="secondary" className="px-3 py-0.5 sm:px-4 sm:py-1 text-xs sm:text-sm">
                  {lang}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4 bg-muted/40 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-primary/10">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <h3 className="text-base sm:text-lg font-bold">Leadership &amp; Engineering Impact</h3>
            </div>
            <ul className="space-y-2.5">
              {leadershipHighlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6 bg-muted/50 p-5 sm:p-8 rounded-2xl sm:rounded-3xl border-2 border-primary/10 shadow-sm">
          <div className="flex items-center gap-2.5 sm:gap-3 mb-1">
            <Code2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            <h3 className="text-lg sm:text-xl font-bold">Technical Expertise</h3>
          </div>

          <div className="grid gap-4 sm:gap-5">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="space-y-2">
                <h4 className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-primary/75">
                  {category.replace(/([A-Z])/g, " $1").trim()}
                </h4>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {items.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="text-[11px] sm:text-xs py-1 px-2.5 sm:px-3 bg-background border-primary/20 hover:border-primary hover:bg-primary/5 transition-colors shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 sm:mt-16 flex justify-center">
        <Button
          asChild
          size="lg"
          className="group rounded-full px-6 sm:px-8 h-11 sm:h-13 md:h-14 text-sm sm:text-base md:text-lg shadow-xl shadow-primary/10 hover:shadow-primary/25 transition-all hover:scale-[1.02] cursor-pointer"
        >
          <Link href="/more-info">
            Discover My Full Journey <ArrowRight className="ml-1.5 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </SectionWrapper>
  );
}
