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
        "flex items-center gap-2 text-primary font-medium mb-6 hover:gap-3 transition-all group cursor-pointer",
        className
      )}
    >
      <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
      {label}
    </button>
  );
};
