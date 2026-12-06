import SectionWrapper from "@/components/common/SectionWrapper";
import { portfolioData } from "@/data/common/portfolio";
import { experience } from "@/data/home";
import { TeamGallery } from "@/components/common/TeamGallery";
import { Briefcase, Calendar, MapPin, CheckCircle2, ExternalLink, Globe, LayoutDashboard, Lock } from "lucide-react";

export function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-muted/50 py-12 sm:py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3 sm:mb-4">
            Work <span className="text-primary">Experience</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground italic">
            A journey of building, learning, and growth.
          </p>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="relative pl-5 sm:pl-8 border-l-2 border-primary/20 hover:border-primary/50 transition-colors"
            >
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary border-4 border-background" />
              
              <div className="flex flex-col sm:flex-row sm:flex-wrap justify-between items-start gap-2.5 sm:gap-4 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground flex items-center gap-2">
                    <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
                    {exp.role}
                  </h3>
                  {exp.url ? (
                    <a 
                      href={exp.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-base sm:text-lg md:text-xl font-medium text-primary/80 hover:text-primary hover:underline transition-all inline-flex items-center gap-1.5"
                    >
                      {exp.company}
                      <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4 opacity-70" />
                    </a>
                  ) : (
                    <p className="text-base sm:text-lg md:text-xl font-medium text-primary/80">{exp.company}</p>
                  )}
                </div>
                <div className="flex flex-col items-start sm:items-end text-xs sm:text-sm text-muted-foreground">
                  <span className="flex items-center gap-1 font-medium bg-primary/10 text-primary px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full mb-1">
                    <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    {exp.period}
                  </span>
                  <a 
                    href={portfolioData.contact.googleMaps} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
                  >
                    <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    {exp.location}
                  </a>
                </div>
              </div>

              <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed font-medium">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Reusable Team Gallery Component */}
              <TeamGallery images={exp.gallery} companyName={exp.company} />

              {exp.projects && (
                <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4 mt-5 sm:mt-6">
                  {exp.projects.map((project, i) => (
                    <div key={i} className="bg-background p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 border-primary/10 hover:border-primary/30 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2 sm:mb-3">
                          <h4 className="font-bold text-base sm:text-lg md:text-xl text-foreground tracking-tight">{project.name}</h4>
                          {project.liveLinks && project.liveLinks.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 shrink-0">
                              {project.liveLinks.map((link) => (
                                <a
                                  key={link.url}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] sm:text-xs font-bold hover:bg-emerald-500/20 transition-colors"
                                >
                                  {link.label} <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                        <ul className="text-xs sm:text-sm space-y-1.5 sm:space-y-2 text-foreground/70">
                          {project.highlights.map((h, j) => (
                            <li key={j} className="flex items-start gap-2.5 sm:gap-3">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                              <span className="leading-snug font-medium">{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {exp.projectCatalog && (
                <div className="mt-6 sm:mt-8 bg-background p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 border-primary/10 space-y-5 sm:space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/10 pb-3 sm:pb-4">
                    <h4 className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-foreground">
                      Complete Project Portfolio ({exp.projectCatalog.webPortals.length + exp.projectCatalog.adminPanels.length} Modules)
                    </h4>
                    <span className="text-[10px] sm:text-xs font-semibold text-muted-foreground">
                      Admin portals kept private for client security
                    </span>
                  </div>

                  {/* Live Websites */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>Live Websites</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.projectCatalog.liveWebsites.map((site) => (
                        <a
                          key={site.url}
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-semibold hover:bg-emerald-500/20 transition-colors"
                        >
                          {site.name}
                          <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Web & User Portals */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-primary/80">
                      <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>Web & User Portals (Frontend • {exp.projectCatalog.webPortals.length})</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {exp.projectCatalog.webPortals.map((name) => (
                        <span
                          key={name}
                          className="px-2.5 py-1 sm:px-3 sm:py-1 rounded-full bg-primary/5 border border-primary/15 text-foreground/85 text-[11px] sm:text-xs font-medium"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Admin Dashboards */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      <LayoutDashboard className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
                      <span>Admin Dashboards (Frontend • Private • {exp.projectCatalog.adminPanels.length})</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {exp.projectCatalog.adminPanels.map((name) => (
                        <span
                          key={name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full bg-muted/70 border border-border text-foreground/80 text-[11px] sm:text-xs font-medium"
                        >
                          <Lock className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-muted-foreground shrink-0" />
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
