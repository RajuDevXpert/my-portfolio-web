"use client";

import SectionWrapper from "@/components/common/SectionWrapper";
import { portfolioData } from "@/data/common/portfolio";
import { experience } from "@/data/home";
import { motion } from "framer-motion";
import { TeamGallery } from "@/components/common/TeamGallery";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-muted/50 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Work <span className="text-primary">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground italic">
            A journey of building, learning, and growth.
          </p>
        </div>

        <div className="space-y-12">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-primary/20 hover:border-primary/50 transition-colors"
            >
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary border-4 border-background" />
              
              <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    {exp.role}
                  </h3>
                  {exp.url ? (
                    <a 
                      href={exp.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-xl font-medium text-primary/80 hover:text-primary hover:underline transition-all"
                    >
                      {exp.company}
                    </a>
                  ) : (
                    <p className="text-xl font-medium text-primary/80">{exp.company}</p>
                  )}
                </div>
                <div className="flex flex-col items-end text-sm text-muted-foreground">
                  <span className="flex items-center gap-1 font-medium bg-primary/10 text-primary px-3 py-1 rounded-full mb-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </span>
                  <a 
                    href={portfolioData.contact.googleMaps} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </a>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed font-medium">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Reusable Team Gallery Component */}
              <TeamGallery images={exp.gallery} companyName={exp.company} />

              {exp.projects && (
                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                  {exp.projects.map((project, i) => (
                    <div key={i} className="bg-background p-6 rounded-3xl border-2 border-primary/10 hover:border-primary/30 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                      <h4 className="font-bold text-xl mb-3 text-foreground tracking-tight">{project.name}</h4>
                      <ul className="text-sm space-y-2 text-foreground/70">
                        {project.highlights.map((h, j) => (
                          <li key={j} className="flex items-center gap-3">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                            <span className="leading-tight font-medium">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
