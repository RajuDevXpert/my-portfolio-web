"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { ImageLightbox } from "@/components/common/ImageLightbox";

export function TeamGallery({ images, companyName }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const { ref: viewRef, inView } = useInView({
    threshold: 0,
    rootMargin: "120px 0px",
  });

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const pointerStartXRef = useRef(0);
  const pointerStartYRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const targetNudgeRef = useRef(0);

  const normalizedImages = (images || []).map((img) =>
    typeof img === "string" ? { url: img, caption: "Team Moment" } : img
  );

  const wrapOffset = useCallback((val) => {
    const half = halfWidthRef.current;
    if (!half || half <= 0) return 0;
    let next = val % half;
    if (next > 0) next -= half;
    return next;
  }, []);

  // Measure track half-width accurately across responsive breakpoints
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
      offsetRef.current = wrapOffset(offsetRef.current);
      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [normalizedImages.length, wrapOffset]);

  // Smooth rAF loop: autoplay + inertia + arrow nudges (runs only while inView)
  useEffect(() => {
    if (!inView || normalizedImages.length === 0) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId;
    let lastTime = performance.now();
    const AUTO_SPEED = 45; // px per second

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      if (track && halfWidthRef.current > 0 && !isDraggingRef.current) {
        let delta = 0;

        // Smooth arrow button nudge
        if (Math.abs(targetNudgeRef.current) > 0.5) {
          const step = targetNudgeRef.current * Math.min(1, dt * 10);
          delta += step;
          targetNudgeRef.current -= step;
        } else {
          targetNudgeRef.current = 0;
        }

        // Release inertia after manual swipe/drag
        if (Math.abs(velocityRef.current) > 2) {
          delta += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.05, dt);
        } else {
          velocityRef.current = 0;
        }

        // Continuous infinite autoplay when idle
        if (
          !prefersReducedMotion &&
          !isHoveredRef.current &&
          lightboxIndex === null &&
          Math.abs(targetNudgeRef.current) < 1
        ) {
          delta -= AUTO_SPEED * dt;
        }

        if (delta !== 0) {
          offsetRef.current = wrapOffset(offsetRef.current + delta);
          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, lightboxIndex, normalizedImages.length, wrapOffset]);

  if (!images || images.length === 0) return null;

  const displayImages = [...normalizedImages, ...normalizedImages];

  const slides = normalizedImages.map((img) => ({
    src: img.url,
    alt: `${companyName} - ${img.caption}`,
    title: img.caption,
    description: companyName,
  }));

  const handlePointerDown = (e) => {
    // Only primary mouse button or touch/pen
    if (e.pointerType === "mouse" && e.button !== 0) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    pointerStartXRef.current = e.clientX;
    pointerStartYRef.current = e.clientY;
    dragStartOffsetRef.current = offsetRef.current;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    velocityRef.current = 0;
    targetNudgeRef.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - pointerStartXRef.current;
    const dy = e.clientY - pointerStartYRef.current;

    if (!hasDraggedRef.current) {
      if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
        hasDraggedRef.current = true;
        viewportRef.current?.setPointerCapture?.(e.pointerId);
      } else if (Math.abs(dy) > 10 && e.pointerType !== "mouse") {
        // Vertical scroll gesture on mobile: release horizontal drag
        isDraggingRef.current = false;
        return;
      } else {
        return;
      }
    }

    const now = performance.now();
    const dt = Math.max((now - lastPointerTimeRef.current) / 1000, 0.008);
    const instantVx = (e.clientX - lastPointerXRef.current) / dt;
    velocityRef.current = velocityRef.current * 0.4 + instantVx * 0.6;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;

    offsetRef.current = wrapOffset(dragStartOffsetRef.current + dx);
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    }
  };

  const handlePointerEnd = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (viewportRef.current?.hasPointerCapture?.(e.pointerId)) {
      viewportRef.current.releasePointerCapture(e.pointerId);
    }
    // Reset click suppression shortly after pointerup
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 50);
  };

  const handleSlideBy = (direction) => {
    const step = typeof window !== "undefined" && window.innerWidth < 640 ? 268 : 360;
    velocityRef.current = 0;
    targetNudgeRef.current += direction * step;
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
      offsetRef.current = wrapOffset(offsetRef.current - e.deltaX);
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
    }
  };

  return (
    <div ref={viewRef} className="mt-6 mb-8 sm:mt-10 sm:mb-12 relative overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6 px-1 sm:px-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="h-[2px] w-6 sm:w-10 bg-primary/40 rounded-full shrink-0" />
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] text-primary/80 truncate">
            {companyName} • Professional Culture
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="hidden sm:inline text-[11px] text-muted-foreground font-medium mr-1">
            {normalizedImages.length} photos • Slide or Click
          </span>
          <button
            type="button"
            onClick={() => handleSlideBy(1)}
            aria-label={`Previous ${companyName} photo`}
            className="h-7 w-7 sm:h-8 sm:w-8 rounded-full border border-primary/20 bg-background/90 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleSlideBy(-1)}
            aria-label={`Next ${companyName} photo`}
            className="h-7 w-7 sm:h-8 sm:w-8 rounded-full border border-primary/20 bg-background/90 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onWheel={handleWheel}
        className="relative overflow-hidden py-3 sm:py-4 select-none cursor-grab active:cursor-grabbing"
        style={{ contain: "layout paint", touchAction: "pan-y" }}
      >
        <div
          ref={trackRef}
          className="flex w-max gap-3 sm:gap-5 pr-3 sm:pr-5 will-change-transform"
        >
          {displayImages.map((img, i) => {
            const actualIndex = i % normalizedImages.length;
            return (
              <div
                key={`${img.url}-${i}`}
                role="button"
                tabIndex={0}
                aria-label={`View ${companyName} - ${img.caption} in fullscreen`}
                onClick={() => {
                  if (hasDraggedRef.current) return;
                  setLightboxIndex(actualIndex);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(actualIndex);
                  }
                }}
                className="relative h-44 w-64 sm:h-56 sm:w-80 md:h-64 md:w-96 rounded-2xl sm:rounded-[2rem] overflow-hidden border border-primary/10 shadow-lg shrink-0 group/item transition-colors duration-300 hover:border-primary/30 bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Image
                  src={img.url}
                  alt={`${companyName} - ${img.caption}`}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 256px, (max-width: 768px) 320px, 384px"
                  loading="lazy"
                  className="object-cover transition-transform duration-500 group-hover/item:scale-105 pointer-events-none"
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover/item:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>

                {/* Lightweight Caption Overlay */}
                <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 z-20 pointer-events-none">
                  <div className="bg-black/75 border border-white/10 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl translate-y-24 group-hover/item:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-bold text-xs sm:text-sm tracking-tight">{img.caption}</p>
                    <p className="text-white/60 text-[9px] sm:text-[10px] uppercase font-bold mt-0.5 sm:mt-1 tracking-widest">{companyName}</p>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        open={lightboxIndex !== null}
        close={() => setLightboxIndex(null)}
        slides={slides}
        index={lightboxIndex ?? 0}
      />
    </div>
  );
}
