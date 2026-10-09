"use client";

import { cn } from "@/lib/utils";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import React, { useCallback, useRef, useState } from "react";

export const Lens = ({
  children,
  zoomFactor = 2,
  lensSize = 150,
  isStatic = false,
  position = { x: 0, y: 0 },
  hovering: externalHovering,
  setHovering: setExternalHovering,
}) => {
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);

  const hovering = externalHovering !== undefined ? externalHovering : isHovering;
  const setHovering = setExternalHovering || setIsHovering;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = useCallback(
    (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }
    },
    [mouseX, mouseY]
  );

  const maskImage = useMotionTemplate`radial-gradient(${lensSize / 2}px circle at ${mouseX}px ${mouseY}px, black 100%, transparent 100%)`;
  const transformOrigin = useMotionTemplate`${mouseX}px ${mouseY}px`;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden rounded-xl border bg-background"
    >
      <div className="relative z-10">{children}</div>

      {hovering && (
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
          style={{
            maskImage,
            WebkitMaskImage: maskImage,
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              transform: `scale(${zoomFactor})`,
              transformOrigin,
            }}
          >
            {children}
          </div>
        </motion.div>
      )}
    </div>
  );
};
