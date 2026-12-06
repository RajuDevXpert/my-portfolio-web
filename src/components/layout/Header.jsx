"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/mode-toggle";
import { portfolioData } from "@/data/common/portfolio";

const navItems = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  // { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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
    <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 sm:h-16 items-center justify-between px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
        <Link href="/" className="mr-4 sm:mr-6 flex items-center space-x-2">
          <span className="font-black text-lg sm:text-xl md:text-2xl bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent tracking-tighter">
            {portfolioData.name.split(' ')[0]}<span className="text-foreground">.</span>
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-1 items-center justify-center space-x-8 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => {
                if (item.href.startsWith("/#") && pathname === "/") {
                  e.preventDefault();
                  const id = item.href.replace("/#", "");
                  const element = document.getElementById(id);
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
              className={cn(
                "relative transition-colors hover:text-primary text-foreground/60 py-2 uppercase tracking-widest text-[11px] font-bold"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
 
        <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
          <ModeToggle />
          <Button asChild className="rounded-full px-5 lg:px-6 h-9 lg:h-10 text-xs lg:text-sm shadow-lg shadow-primary/20 bg-[#25D366] hover:bg-[#1fb355] text-white border-none">
            <Link href={`https://wa.me/${portfolioData.contact.whatsapp}`} target="_blank">
               <WhatsAppIcon className="mr-1.5 lg:mr-2 h-4 w-4" /> Let&apos;s Chat
            </Link>
          </Button>
        </div>
 
        {/* Mobile Navigation */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden">
          <ModeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="px-2 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
              >
                <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[82%] sm:w-[360px] p-0 border-l border-primary/10 flex flex-col bg-background">
              <SheetHeader className="sr-only">
                <SheetTitle>Navigation Menu</SheetTitle>
              </SheetHeader>
              
              {/* Sidebar Header - Exactly matching navbar height */}
              <div className="h-14 sm:h-16 flex items-center justify-between px-5 sm:px-6 border-b border-primary/5 bg-muted/5">
                <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
                  <span className="font-bold text-lg sm:text-xl bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent tracking-tighter">
                      {portfolioData.name.split(' ')[0]}<span className="text-foreground">.</span>
                  </span>
                </Link>
              </div>
 
              {/* Sidebar Menu Content */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 sm:py-6 flex flex-col">
                <div className="flex flex-col space-y-1 mb-6 sm:mb-8">
                  {navItems.map((item) => (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        onClick={(e) => {
                          setOpen(false);
                          if (item.href.startsWith("/#") && pathname === "/") {
                            e.preventDefault();
                            const id = item.href.replace("/#", "");
                            const element = document.getElementById(id);
                            if (element) {
                              element.scrollIntoView({ behavior: "smooth" });
                            }
                          }
                        }}
                        className="group flex items-center justify-between py-2.5 sm:py-3 text-sm sm:text-base font-medium border-b border-primary/5"
                      >
                        <span className="tracking-tight transition-all group-hover:text-primary group-hover:translate-x-1">
                          {item.label}
                        </span>
                        <div className="h-1.5 w-1.5 rounded-full border border-primary/20 group-hover:bg-primary transition-all duration-300" />
                      </Link>
                    </div>
                  ))}
                </div>
 
                <div className="mt-auto pt-4 sm:pt-6">
                  <Button asChild className="w-full h-11 sm:h-14 rounded-xl sm:rounded-2xl text-sm sm:text-base font-semibold shadow-lg shadow-[#25D366]/20 bg-[#25D366] hover:bg-[#1fb355] text-white border-none">
                    <Link 
                      href={`https://wa.me/${portfolioData.contact.whatsapp}`} 
                      target="_blank" 
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2.5 sm:gap-3"
                    >
                      <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5" /> 
                      Chat on WhatsApp
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Sidebar Footer */}
              {/* <div className="p-6 border-t border-primary/5 bg-muted/20">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-black tracking-widest text-muted-foreground/60">
                    Connect with me
                  </span>
                  <div className="flex gap-4">
                      <div className="h-8 w-8 rounded-full bg-background border border-primary/10 flex items-center justify-center text-[10px] font-black hover:border-primary/40 transition-colors">GH</div>
                      <div className="h-8 w-8 rounded-full bg-background border border-primary/10 flex items-center justify-center text-[10px] font-black hover:border-primary/40 transition-colors">LI</div>
                  </div>
                </div>
              </div> */}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
