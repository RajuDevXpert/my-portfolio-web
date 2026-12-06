import SectionWrapper from "@/components/common/SectionWrapper";
import { cn } from "@/lib/utils";

const CTASection = ({ 
  title, 
  subtitle, 
  children, 
  className 
}) => {
  return (
    <SectionWrapper className={cn("py-10 sm:py-16 md:py-24", className)}>
      <div className="relative p-6 sm:p-12 md:p-20 rounded-3xl sm:rounded-[3rem] md:rounded-[4rem] bg-card/95 border-2 border-primary/10 text-center overflow-hidden shadow-2xl group">
        {/* Lightweight Static Background Elements (zero backdrop-blur-3xl / pulse repaint) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-primary/5 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
          <div
            className="absolute top-0 left-0 w-full h-full opacity-10"
            style={{ backgroundImage: 'radial-gradient(var(--primary) 1.5px, transparent 1.5px)', backgroundSize: '40px 40px' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 15% 15%, color-mix(in oklab, var(--primary) 10%, transparent) 0%, transparent 45%), radial-gradient(circle at 85% 85%, color-mix(in oklab, var(--primary) 10%, transparent) 0%, transparent 45%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-5 sm:space-y-8">
            <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-tight sm:leading-none">
              {title}
            </h2>
            
            {subtitle && (
              <p className="text-foreground/60 max-w-2xl mx-auto text-sm sm:text-lg md:text-xl font-medium leading-relaxed">
                {subtitle}
              </p>
            )}
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center items-center pt-2 sm:pt-4">
              {children}
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default CTASection;
