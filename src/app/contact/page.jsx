import SectionWrapper from "@/components/common/SectionWrapper";
import { Mail, Phone, MapPin } from "lucide-react";
import { Contact } from "@/components/sections/Contact";
import { portfolioData } from "@/lib/data";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-muted/30 py-12 sm:py-16 md:py-20">
        <SectionWrapper className="py-0 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 sm:mb-6">
                Contact <span className="text-primary">Me</span>
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-xl text-muted-foreground">
                Ready to start your next project? Specialized in turning ideas into reality.
            </p>
        </SectionWrapper>
      </div>

      <SectionWrapper className="pb-0">
         <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-16 max-w-5xl mx-auto">
            <a href={`mailto:${portfolioData.contact.email}`} className="flex flex-col items-center text-center p-4 sm:p-6 bg-background border rounded-2xl shadow-sm hover:border-primary/30 transition-colors">
                <div className="h-10 w-10 sm:h-12 sm:w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3 sm:mb-4">
                    <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">Email</h3>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground break-all">{portfolioData.contact.email}</p>
            </a>
             <a href={`tel:${portfolioData.contact.phone}`} className="flex flex-col items-center text-center p-4 sm:p-6 bg-background border rounded-2xl shadow-sm hover:border-primary/30 transition-colors">
                 <div className="h-10 w-10 sm:h-12 sm:w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3 sm:mb-4">
                    <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">Phone</h3>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground">{portfolioData.contact.phone}</p>
            </a>
             <a href={portfolioData.contact.googleMaps} target="_blank" className="flex flex-col items-center text-center p-4 sm:p-6 bg-background border rounded-2xl shadow-sm hover:border-primary/30 transition-colors sm:col-span-2 md:col-span-1">
                 <div className="h-10 w-10 sm:h-12 sm:w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3 sm:mb-4">
                    <MapPin className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2">Location</h3>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground">{portfolioData.contact.address}</p>
            </a>
         </div>
      </SectionWrapper>

      <Contact />
    </div>
  );
}
