import Link from "next/link";
import { Github, Linkedin, Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/common/portfolio";

export function Footer() {
  const WhatsAppIcon = (props) => (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );

  const socialLinks = [
    { icon: Github, href: portfolioData.socials.github, label: "GitHub" },
    { icon: Linkedin, href: portfolioData.socials.linkedin, label: "LinkedIn" },
    { icon: WhatsAppIcon, href: `https://wa.me/${portfolioData.contact.whatsapp}`, label: "WhatsApp" },
    { icon: Mail, href: `mailto:${portfolioData.contact.email}`, label: "Email" },
  ];

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 pt-8 sm:pt-10 pb-4 md:px-8 lg:pt-12 lg:pb-4">
        <div className="grid gap-8 sm:gap-12 md:gap-8 lg:grid-cols-2">
          <div className="space-y-4 sm:space-y-6">
             <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent tracking-tighter">
                {portfolioData.name.split(' ')[0]}<span className="text-foreground">.</span>
             </h3>
            <p className="text-muted-foreground leading-relaxed max-w-md text-sm sm:text-base md:text-lg">
              {portfolioData.title} specialized in building high-performance web applications with React.js and Next.js.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              {socialLinks.map((social, idx) => (
                <Button key={idx} variant="outline" size="icon" className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 rounded-full hover:bg-primary hover:text-white transition-all shadow-sm" asChild>
                  <Link href={social.href} target="_blank" aria-label={social.label}>
                    <social.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            <div className="space-y-3 sm:space-y-4">
              <h4 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-foreground">Navigation</h4>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-muted-foreground font-medium">
                <li><Link href="/#about" className="hover:text-primary transition-colors font-medium">About Me</Link></li>
                <li><Link href="/#experience" className="hover:text-primary transition-colors font-medium">Experience</Link></li>
                <li><Link href="/#projects" className="hover:text-primary transition-colors font-medium">Projects</Link></li>
                <li><Link href="/#contact" className="hover:text-primary transition-colors font-medium">Contact Me</Link></li>
              </ul>
            </div>

            {/* <div className="space-y-3 sm:space-y-4">
              <h4 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-foreground">Blog & Resources</h4>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-muted-foreground font-medium">
                <li><Link href="/blog" className="hover:text-primary transition-colors font-bold text-primary/80">Latest Articles</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div> */}

            <div className="space-y-3 sm:space-y-4">
              <h4 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-foreground">Contact</h4>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-muted-foreground font-medium">
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <a href={`mailto:${portfolioData.contact.email}`} className="hover:text-primary transition-colors truncate">
                    {portfolioData.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <a href={`tel:${portfolioData.contact.phone}`} className="hover:text-primary transition-colors">
                    {portfolioData.contact.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <a 
                    href={portfolioData.contact.googleMaps} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-primary transition-colors leading-tight"
                  >
                    {portfolioData.contact.address}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-6 sm:mt-8 border-t pt-3.5 sm:pt-4 flex flex-col md:flex-row justify-between items-center gap-2 sm:gap-4 text-xs sm:text-sm font-medium text-muted-foreground text-center md:text-left">
          <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
          <div className="flex gap-4 sm:gap-8 items-center">
            {/* <Link href="/privacy-policy" className="hover:text-primary">Privacy</Link>
            <Link href="/terms" className="hover:text-primary">Terms</Link> */}
            <span className="text-primary/60 italic hidden sm:inline">Built with Next.js & Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
