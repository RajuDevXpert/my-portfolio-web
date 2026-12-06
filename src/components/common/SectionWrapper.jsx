import React from "react";
import { cn } from "@/lib/utils";

const SectionWrapper = ({
  children,
  className,
  ...props
}) => {
  return (
    <section
      className={cn(
        "py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto w-full",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
};

export default SectionWrapper;
