"use client";

import Link from "next/link";
import { Github, ExternalLink, Code2 } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/SectionWrapper";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/common/portfolio";
import { projects } from "@/data/home";

export function Projects() {
  return (
    <SectionWrapper id="projects" className="py-24">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 leading-tight">
          <span>Featured <span className="text-primary">Projects</span></span>
          <span className="bg-primary/10 text-primary border border-primary/20 text-[10px] sm:text-[14px] px-4 py-1.5 rounded-full font-black uppercase tracking-tighter animate-bounce flex items-center gap-2 whitespace-nowrap">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Coming Soon
          </span>
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground italic">
          High-performance web tools currently in the final stages of development.
        </p>
      </motion.div>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="p-0 flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-2xl border-2 border-primary/10 bg-background group shadow-[0_10px_40px_rgba(0,0,0,0.06)] dark:shadow-none">
                <div className="relative aspect-video bg-muted/50 flex items-center justify-center overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent group-hover:opacity-100 transition-opacity opacity-50" />
                   <Code2 className="h-16 w-16 text-primary/40 group-hover:scale-110 group-hover:text-primary transition-all duration-500" />
                   
                   {/* Prominent Overlay Badge */}
                   <div className="absolute inset-0 flex items-center justify-center bg-black/5 backdrop-blur-[1px]">
                     <div className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-black text-sm shadow-2xl rotate-[-5deg] border-2 border-primary-foreground/20 tracking-tighter shadow-primary/40">
                       PROJECTION LIVE SOON 🚀
                     </div>
                   </div>

                   <div className="absolute bottom-4 right-4 flex gap-2">
                     {project.tags.slice(0, 2).map(tag => (
                       <Badge key={tag} className="bg-background/90 backdrop-blur text-foreground border-primary/20 shadow-sm text-[10px]">
                         {tag}
                       </Badge>
                     ))}
                   </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-2xl font-bold">{project.title}</CardTitle>
                    <Badge className="bg-primary/10 text-primary border-primary/20 animate-pulse text-[10px] uppercase tracking-wider font-black px-3 py-1 rounded-full">
                      Coming Soon
                    </Badge>
                  </div>
                  <CardDescription className="text-base text-foreground/70 leading-relaxed font-medium">
                    {project.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {project.points?.map((point, i) => (
                      <li key={i} className="flex items-start text-sm text-foreground/80 leading-snug">
                        <span className="mr-2 text-primary font-bold mt-0.5">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="grid grid-cols-2 gap-2 pt-6 pb-6 mt-auto border-t border-primary/5">
                  <Button disabled variant="secondary" className="rounded-full cursor-not-allowed opacity-50 px-0 h-11 grayscale !pointer-events-auto">
                    <div className="flex items-center justify-center gap-1.5 w-full text-muted-foreground">
                      <ExternalLink className="h-3.5 w-3.5" /> 
                      <span className="text-[11px] font-bold uppercase tracking-tight">Details</span>
                    </div>
                  </Button>
                  <Button disabled variant="outline" className="rounded-full border-primary/10 cursor-not-allowed opacity-50 px-0 h-11 grayscale !pointer-events-auto">
                    <div className="flex items-center justify-center gap-1.5 w-full text-muted-foreground">
                      <Github className="h-3.5 w-3.5" /> 
                      <span className="text-[11px] font-bold uppercase tracking-tight">Github</span>
                    </div>
                  </Button>
                </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
