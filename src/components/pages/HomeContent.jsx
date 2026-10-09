"use client";

import dynamic from "next/dynamic";
import { SectionLoader } from "@/components/common/Loader";
import { Hero } from "@/components/sections/Hero"; // Hero is usually better to load quickly
import { portfolioData } from "@/data/common/portfolio";
import { MessageSquare } from "lucide-react";

// Lazy Loaded Sections
const About = dynamic(() => import("@/components/sections/About").then(mod => mod.About), { 
    loading: () => <SectionLoader />,
    ssr: false 
});
const Experience = dynamic(() => import("@/components/sections/Experience").then(mod => mod.Experience), { 
    loading: () => <SectionLoader />,
    ssr: false 
});
const Projects = dynamic(() => import("@/components/sections/Projects").then(mod => mod.Projects), { 
    loading: () => <SectionLoader />,
    ssr: false 
});
const Contact = dynamic(() => import("@/components/sections/Contact").then(mod => mod.ContactUs || mod.Contact), { 
    loading: () => <SectionLoader />,
    ssr: false 
});
const DashboardPreview = dynamic(() => import("@/components/sections/DashboardPreview").then(mod => mod.DashboardPreview), { 
    loading: () => <SectionLoader />,
    ssr: false 
});
const CTASection = dynamic(() => import("@/components/sections/CTASection"), { 
    loading: () => <SectionLoader />,
    ssr: false 
});
export default function HomeContent() {
  const WhatsAppIcon = (props) => (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );

  return (
    <div className="flex flex-col gap-0">
      <Hero />
      
      <About />

      <Experience />

      <Projects />

      {/* Stats / Impact Section */}
      <DashboardPreview />

      {/* CTA Section */}
      <CTASection
        title={(
          <>
            <span className="text-foreground/90">BUILD YOUR NEXT </span>
            <span className="text-foreground/90 md:mt-2 block">WITH ME</span>
            <br className="hidden md:block" />
          </>
        )}
        subtitle="Ready to transform your ideas into world-class digital experiences? Let's build something exceptional together."
      >
          <a 
            href={`https://wa.me/${portfolioData.contact.whatsapp}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative bg-[#25D366] text-white px-6 py-4 sm:px-10 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#25D366]/20 flex items-center justify-center gap-2 sm:gap-3 w-full sm:w-auto whitespace-nowrap h-16"
          >
              <WhatsAppIcon className="h-6 w-6 group-hover:rotate-12 transition-transform" />
              Chat on WhatsApp
          </a>
          <a 
            href={`mailto:${portfolioData.contact.email}`}
            className="bg-background/80 border-2 border-primary/20 text-foreground px-6 py-4 sm:px-10 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-primary/5 hover:border-primary/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center w-full sm:w-auto backdrop-blur-md whitespace-nowrap h-16"
          >
              Hire Me via Email
          </a>
      </CTASection>

      <Contact />
    </div>
  );
}
