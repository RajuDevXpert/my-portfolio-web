"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

const LightboxViewer = dynamic(() => import("./LightboxViewer"), {
  ssr: false,
});

export function ImageLightbox({ open, close, slides, index = 0 }) {
  if (!open) return null;

  return <LightboxViewer open={open} close={close} slides={slides} index={index} />;
}

export function ClickableImage({
  src,
  alt,
  title,
  description,
  className,
  showHint = false,
  children,
}) {
  const [open, setOpen] = useState(false);

  const slides = [
    {
      src,
      alt: alt || title || "Image preview",
      title,
      description,
    },
  ];

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
    }
  };

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        aria-label={`View ${alt || title || "image"} in fullscreen`}
        onClick={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        className={cn(
          "relative cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          className
        )}
      >
        {children}
        {showHint && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover/item:opacity-100"
          >
            <Maximize2 className="h-4 w-4" />
          </span>
        )}
      </div>

      {open && (
        <ImageLightbox open={open} close={() => setOpen(false)} slides={slides} index={0} />
      )}
    </>
  );
}
