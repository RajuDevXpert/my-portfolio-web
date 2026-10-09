import Link from "next/link";
import SectionWrapper from "@/components/common/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/common/portfolio";
import { education, languages, skills } from "@/data/home";
import { GraduationCap, Languages, Code2, ArrowRight } from "lucide-react";

export function About() {
  return (
    <SectionWrapper id="about" className="py-24">
      <div className="grid gap-16 lg:grid-cols-2 items-start">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
            <div className="shrink-0">
               <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-xl rotate-3 hover:rotate-0 transition-transform duration-300">
                  <img 
                    src={portfolioData.profileImage}
                    alt={portfolioData.name}
                    className="w-full h-full"
                  />
               </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Professional <span className="text-primary">Background</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {portfolioData.summary}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-bold">Education</h3>
            </div>
            {education.map((edu, idx) => (
              <div key={idx} className="border-l-2 border-primary/20 pl-4 py-1">
                <h4 className="font-bold text-foreground">{edu.degree}</h4>
                <p className="text-sm text-muted-foreground">{edu.institution} | {edu.period}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Languages className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-bold">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <Badge key={lang} variant="secondary" className="px-4 py-1">
                  {lang}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8 bg-muted/50 p-8 rounded-3xl border-2 border-primary/10 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Code2 className="h-6 w-6 text-primary" />
            <h3 className="text-xl font-bold">Technical Expertise</h3>
          </div>
          
          <div className="grid gap-6">
            {Object.entries(skills).map(([category, skills]) => (
              <div key={category} className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-primary/70">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="outline" 
                      className="text-sm py-1.5 px-3 bg-background border-primary/20 hover:border-primary hover:bg-primary/5 transition-colors shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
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

      <div className="mt-16 flex justify-center">
        <Button 
          asChild 
          size="lg" 
          className="group rounded-full px-8 h-14 text-lg shadow-xl shadow-primary/10 hover:shadow-primary/25 transition-all hover:scale-[1.02] cursor-pointer"
        >
          <Link href="/more-info">
            Discover My Full Journey <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </SectionWrapper>
  );
}
