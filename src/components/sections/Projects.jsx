import { ExternalLink, Code2, Lock, Globe, Sparkles, Radio, Calculator, Gem } from "lucide-react";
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
import { personalProjects, projects } from "@/data/home";

function renderCardIcon(title, isLive, isPersonal) {
  const iconClass =
    "h-12 w-12 sm:h-16 sm:w-16 text-primary/45 group-hover:scale-110 group-hover:text-primary transition-transform duration-500";
  if (!isLive) return <Code2 className={iconClass} />;
  if (isPersonal) {
    if (title.includes("SmartCalXpro")) return <Calculator className={iconClass} />;
    if (title.includes("Chhath")) return <Radio className={iconClass} />;
    return <Gem className={iconClass} />;
  }
  return <Globe className={iconClass} />;
}

function ProjectCard({ project, isPersonal = false }) {
  const liveLinks = project.liveLinks || (project.liveUrl ? [{ label: "Visit Live Website", url: project.liveUrl }] : []);
  const isLive = liveLinks.length > 0;

  return (
    <Card
      className={`p-0 flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-2xl border-2 bg-background group shadow-[0_10px_40px_rgba(0,0,0,0.06)] dark:shadow-none ${
        isPersonal ? "border-primary/25 hover:border-primary/50" : "border-primary/10"
      }`}
    >
      <div className="relative aspect-video bg-muted/50 flex items-center justify-center overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br transition-opacity opacity-60 group-hover:opacity-100 ${
            isPersonal ? "from-primary/25 via-primary/5 to-transparent" : "from-primary/20 to-transparent"
          }`}
        />
        {renderCardIcon(project.title, isLive, isPersonal)}

        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-1.5">
          {isPersonal && (
            <Badge className="bg-primary text-primary-foreground border-none text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow inline-flex items-center gap-1">
              <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              Self-Built Product
            </Badge>
          )}
          <Badge
            className={
              isLive
                ? "bg-emerald-500 text-white border-none text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full shadow"
                : "bg-background/90 text-foreground border-primary/20 text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full"
            }
          >
            {project.badge || (isLive ? "Live Platform" : project.status || "Production")}
          </Badge>
        </div>

        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex flex-wrap justify-end gap-1.5 sm:gap-2 max-w-[90%]">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} className="bg-background/95 text-foreground border-primary/20 shadow-sm text-[10px] sm:text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <CardHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
        <div className="flex justify-between items-start gap-2 mb-1.5 sm:mb-2">
          <CardTitle className="text-lg sm:text-xl md:text-2xl font-bold leading-snug">
            {project.title}
          </CardTitle>
        </div>
        <CardDescription className="text-xs sm:text-sm md:text-base text-foreground/70 leading-relaxed font-medium">
          {project.summary}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 px-4 sm:px-6">
        <ul className="space-y-2 sm:space-y-3">
          {project.points?.map((point, i) => (
            <li key={i} className="flex items-start text-xs sm:text-sm text-foreground/80 leading-snug">
              <span className="mr-2 text-primary font-bold mt-0.5">•</span>
              {point}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="px-4 sm:px-6 pt-4 sm:pt-6 pb-4 sm:pb-6 mt-auto border-t border-primary/5">
        {isLive ? (
          <div className={`grid gap-2 w-full ${liveLinks.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
            {liveLinks.map((link) => (
              <Button key={link.url} asChild className="w-full rounded-full h-10 sm:h-11 text-xs sm:text-sm font-bold shadow-md shadow-primary/15">
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 sm:gap-2">
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                </a>
              </Button>
            ))}
          </div>
        ) : (
          <div className="w-full h-10 sm:h-11 rounded-full bg-muted/60 border border-border flex items-center justify-center gap-2 text-muted-foreground text-xs sm:text-sm font-semibold">
            <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>Private Client / Internal Admin</span>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}

export function Projects() {
  return (
    <SectionWrapper id="projects" className="py-12 sm:py-16 md:py-24">
      <div className="mb-10 sm:mb-16 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4 sm:mb-6 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 leading-tight">
          <span>Featured <span className="text-primary">Projects</span></span>
          <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] sm:text-xs md:text-sm px-3 py-1 sm:px-4 sm:py-1.5 rounded-full font-black uppercase tracking-tighter flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Live Products &amp; Client Work
          </span>
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-muted-foreground italic px-2">
          Independently shipped personal products, AdSense-monetized web tools, live client platforms, and enterprise admin dashboards.
        </p>
      </div>

      {/* Self-Built Personal Products */}
      <div className="max-w-6xl mx-auto mb-12 sm:mb-16">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight">
              Personal Products <span className="text-primary">(Self-Built &amp; Live)</span>
            </h3>
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground font-medium">
            End-to-end architecture, UI/UX, SEO &amp; AdSense monetization
          </span>
        </div>

        <div className="grid gap-5 sm:gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {personalProjects.map((project, index) => (
            <ProjectCard key={`personal-${index}`} project={project} isPersonal />
          ))}
        </div>
      </div>

      {/* Client & Enterprise Platforms */}
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight">
              Client &amp; Enterprise <span className="text-primary">Platforms</span>
            </h3>
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground font-medium">
            Production websites &amp; multi-role admin dashboards
          </span>
        </div>

        <div className="grid gap-5 sm:gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={`client-${index}`} project={project} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
