"use client";

import { motion } from "framer-motion";

export const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <motion.div 
           animate={{ rotate: 360 }}
           transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
           className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full"
        />
        <p className="text-primary font-bold animate-pulse">Loading Raju's Portfolio...</p>
      </div>
    </div>
  );
};

export const SectionLoader = () => {
    return (
        <div className="w-full py-20 flex flex-col items-center justify-center gap-4">
             <div className="h-10 w-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
             <p className="text-xs text-muted-foreground">Loading section...</p>
        </div>
    );
};
