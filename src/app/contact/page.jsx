import dynamic from "next/dynamic";
import SectionWrapper from "@/components/common/SectionWrapper";
import { Mail, Phone, MapPin } from "lucide-react";
import { SectionLoader } from "@/components/common/Loader";

import { portfolioData } from "@/lib/data";

const Contact = dynamic(() => import("@/components/sections/Contact").then(mod => mod.ContactUs || mod.Contact), {
  loading: () => <SectionLoader />,
});

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-muted/30 py-20">
        <SectionWrapper className="py-0 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
                Contact <span className="text-primary">Me</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
                Ready to start your next project? specialized in turning ideas into reality.
            </p>
        </SectionWrapper>
      </div>

      <SectionWrapper className="pb-0">
         <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
            <a href={`mailto:${portfolioData.contact.email}`} className="flex flex-col items-center text-center p-6 bg-background border rounded-2xl shadow-sm hover:border-primary/30 transition-colors">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                    <Mail className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Email</h3>
                <p className="text-muted-foreground">{portfolioData.contact.email}</p>
            </a>
             <a href={`tel:${portfolioData.contact.phone}`} className="flex flex-col items-center text-center p-6 bg-background border rounded-2xl shadow-sm hover:border-primary/30 transition-colors">
                 <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                    <Phone className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Phone</h3>
                <p className="text-muted-foreground">{portfolioData.contact.phone}</p>
            </a>
             <a href={portfolioData.contact.googleMaps} target="_blank" className="flex flex-col items-center text-center p-6 bg-background border rounded-2xl shadow-sm hover:border-primary/30 transition-colors">
                 <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                    <MapPin className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Location</h3>
                <p className="text-muted-foreground">{portfolioData.contact.address}</p>
            </a>
         </div>
      </SectionWrapper>

      <Contact />
    </div>
  );
}
