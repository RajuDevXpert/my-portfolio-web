"use client";

import { useEffect } from "react";
import Script from "next/script";

/**
 * AdSense Component
 * This is a placeholder for Google AdSense.
 * Replace YOUR_CLIENT_ID with actual AdSense client ID when approved.
 */
const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-XXXXXXXXXXXXXXX";

export default function AdSense({ slot, style = { display: "block" }, format = "auto", responsive = "true" }) {
  useEffect(() => {
    const loadAd = () => {
      try {
        if (typeof window !== "undefined" && window.adsbygoogle) {
          const ads = document.querySelectorAll(".adsbygoogle:not([data-adsbygoogle-status])");
          if (ads.length > 0) {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
          }
        }
      } catch (e) {
        console.error("AdSense error:", e);
      }
    };

    const timer = setTimeout(loadAd, 500);
    return () => clearTimeout(timer);
  }, [slot]);

  return (
    <div className="my-8 flex justify-center overflow-hidden rounded-xl border border-dashed border-primary/20 bg-primary/5 p-4 min-h-[100px] w-full relative group">
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 z-10">
        <p className="text-xs text-primary font-medium">AdSense Placeholder (Slot: {slot})</p>
      </div>
      <ins
        className="adsbygoogle"
        style={{ ...style, width: "100%" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive}
      ></ins>
    </div>
  );
}

// Global script component (only loads when a valid client ID is configured)
export const AdSenseScript = () => {
  if (!ADSENSE_CLIENT_ID || ADSENSE_CLIENT_ID === "ca-pub-XXXXXXXXXXXXXXX") {
    return null;
  }

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      crossOrigin="anonymous"
      strategy="lazyOnload"
    />
  );
};
