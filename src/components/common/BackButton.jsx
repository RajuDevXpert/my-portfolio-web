"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export const BackButton = ({ className, label = "Back" }) => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className={cn(
        "flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base text-primary font-medium mb-4 sm:mb-6 hover:gap-2.5 sm:hover:gap-3 transition-all group cursor-pointer",
        className
      )}
    >
      <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:-translate-x-1" />
      {label}
    </button>
  );
};
