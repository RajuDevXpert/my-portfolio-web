"use client";

import { motion } from "framer-motion";

export function TeamGallery({ images, companyName }) {
  if (!images || images.length === 0) return null;

  // Normalize images to handle both strings and objects
  const normalizedImages = images.map(img => 
    typeof img === 'string' ? { url: img, caption: "Team Moment" } : img
  );

  // Duplicate images for infinite scroll effect
  const displayImages = [...normalizedImages, ...normalizedImages, ...normalizedImages];

  return (
    <div className="mt-10 mb-12 relative overflow-hidden">
      <div className="flex items-center gap-3 mb-6 px-2">
        <div className="h-[2px] w-10 bg-primary/40 rounded-full" />
        <span className="text-xs font-black uppercase tracking-[0.2em] text-primary/80">
          {companyName} • Professional Culture
        </span>
      </div>
      
      <div className="relative">
        <div className="flex gap-5 overflow-hidden py-4">
          <motion.div 
            animate={{ x: [0, -1500] }}
            transition={{ 
              duration: 50, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="flex gap-5 shrink-0"
          >
            {displayImages.map((img, i) => (
              <div 
                key={i} 
                className="relative h-56 w-80 md:h-64 md:w-96 rounded-[2rem] overflow-hidden border border-primary/10 shadow-xl shrink-0 group/item transition-all duration-500 hover:border-primary/30"
              >
                <img 
                  src={img.url} 
                  alt={`${companyName} - ${img.caption}`} 
                  className="w-full h-full object-cover transition-all duration-1000 group-hover/item:scale-110" 
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop";
                    e.target.className = "w-full h-full object-cover grayscale opacity-30";
                  }}
                />
                
                {/* Modern Caption Overlay */}
                <div className="absolute inset-x-4 bottom-4 z-20">
                    <div className="bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-2xl translate-y-20 group-hover/item:translate-y-0 transition-transform duration-500">
                        <p className="text-white font-bold text-sm tracking-tight">{img.caption}</p>
                        <p className="text-white/60 text-[10px] uppercase font-bold mt-1 tracking-widest">{companyName}</p>
                    </div>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
