"use client";

import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/common/SectionWrapper";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/common/portfolio";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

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
    { icon: Mail, href: `mailto:${portfolioData.contact.email}`, label: "Email" },
    { icon: Phone, href: `tel:${portfolioData.contact.phone}`, label: "Call" },
    { 
      icon: WhatsAppIcon, 
      href: `https://wa.me/${portfolioData.contact.whatsapp}`, 
      label: "WhatsApp",
      color: "text-[#25D366]" 
    },
  ];

  return (
    <SectionWrapper className="relative flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] pt-24 text-center overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-700 -z-10" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div variants={itemVariants} className="mb-8 relative">
          <div className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-primary to-primary/30 p-1.5 shadow-2xl">
            <div className="w-full h-full rounded-full bg-muted flex items-center justify-center overflow-hidden relative">
              <img 
                src={portfolioData.profileImage} 
                alt={portfolioData.name}
                className="w-full h-full scale-110 transition-transform duration-500 hover:scale-125"
              />
            </div>
          </div>
          <div className="absolute bottom-4 right-5 h-5 w-5 bg-background rounded-full flex items-center justify-center shadow-xl border border-primary/10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)]"></span>
            </span>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-4">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            Available for New Projects
          </span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter mb-6 leading-[1.1] px-4"
        >
          {portfolioData.name.split(' ')[0]} <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent italic">{portfolioData.name.split(' ').slice(1).join(' ')}</span>
        </motion.h1>
        
        <motion.h2
          variants={itemVariants}
          className="text-xl md:text-3xl font-bold text-foreground/80 mb-6 px-4"
        >
          {portfolioData.title}
        </motion.h2>

        <motion.p 
          variants={itemVariants}
          className="max-w-[42rem] mx-auto leading-relaxed text-muted-foreground text-base sm:text-xl sm:leading-8 mb-10 font-light px-6"
        >
          {portfolioData.summary}
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 w-full px-4"
        >
          <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 text-base sm:text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:scale-105">
            <Link href="#projects">
              View My Work <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild className="w-full sm:w-auto h-14 px-8 text-base sm:text-lg rounded-full hover:bg-primary/5 transition-all">
            <Link href="/blog">Explore Blog</Link>
          </Button>
          <Button variant="outline" size="lg" asChild className="w-full sm:w-auto h-14 px-8 text-base sm:text-lg rounded-full hover:bg-primary/5 transition-all">
            <Link href="#contact">Contact Me</Link>
          </Button>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap gap-3 sm:gap-6 justify-center items-center px-4"
        >
          {socialLinks.map((social, index) => (
            <Link 
              key={index} 
              href={social.href} 
              target="_blank" 
              className={`w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-background border-2 border-primary/10 shadow-sm hover:border-primary/40 hover:bg-primary/5 transition-all hover:scale-110 active:scale-95 duration-200 ${social.color || 'text-foreground'}`}
              title={social.label}
            >
              <social.icon className="h-5 w-5" />
            </Link>
          ))}
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
