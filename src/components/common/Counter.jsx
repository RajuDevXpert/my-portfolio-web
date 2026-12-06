"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

export function Counter({ from = 0, to, duration = 0.8, decimals = 0, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(to);
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "100px 0px",
  });

  useEffect(() => {
    if (!inView) return;
    let rafId;
    const durationMs = Math.max(200, duration * 1000);
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(from + (to - from) * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [from, to, duration, inView]);

  return (
    <span ref={ref}>
      {prefix}
      {Number(count).toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}
