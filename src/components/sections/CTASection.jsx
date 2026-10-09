"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/common/SectionWrapper";
import { cn } from "@/lib/utils";

const CTASection = ({ 
  title, 
  subtitle, 
  children, 
  className 
}) => {
  return (
    <SectionWrapper className={cn("py-12 sm:py-24", className)}>
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative p-10 sm:p-20 rounded-[4rem] bg-card/40 backdrop-blur-3xl border-2 border-primary/10 text-center overflow-hidden shadow-2xl group"
      >
        {/* Reusable Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-primary/5 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
          <div className="absolute top-0 left-0 w-full h-full opacity-10" 
               style={{ backgroundImage: 'radial-gradient(var(--primary) 1.5px, transparent 1.5px)', backgroundSize: '40px 40px' }} />
          <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[100px] animate-pulse delay-700" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              {title}
            </h2>
            
            {subtitle && (
              <p className="text-foreground/60 max-w-2xl mx-auto text-lg sm:text-xl font-medium leading-relaxed">
                {subtitle}
              </p>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center pt-4">
              {children}
            </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
};

export default CTASection;
