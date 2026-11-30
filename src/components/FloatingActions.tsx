"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-center gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          title="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md backdrop-blur transition hover:border-brand-500 hover:text-brand-600"
        >
          <ArrowUp className="h-4.5 w-4.5" />
        </button>
      )}
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20RestoraPOS%20Team%2C%20I%20would%20like%20a%20free%20demo.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-white shadow-glow transition hover:scale-105 hover:bg-brand-600"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
