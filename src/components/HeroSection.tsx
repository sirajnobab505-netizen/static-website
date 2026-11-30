"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Play,
  ShieldCheck,
  WifiOff,
  Zap,
} from "lucide-react";
import { useDemoModal } from "./DemoModalContext";

const TYPEWRITER_PHRASES = [
  "POS BILLING",
  "KITCHEN KDS",
  "NBR MUSHAK VAT",
  "INVENTORY BOM",
  "DELIVERY PROFIT",
];

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(TYPEWRITER_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount < currentPhrase.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 65);
    } else if (!isDeleting && charCount === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 35);
    } else {
      setIsDeleting(false);
      setPhraseIdx((i) => (i + 1) % TYPEWRITER_PHRASES.length);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, phraseIdx]);

  const typedText = TYPEWRITER_PHRASES[phraseIdx].slice(0, charCount);

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      {/* Full-Bleed Warm Restaurant Ambiance Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-restaurant-bg.jpg"
          alt="Warm modern restaurant dining ambiance"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-95"
        />
        {/* Smooth Left-to-Right White Fade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, #ffffff 0%, #ffffff 40%, rgba(255,255,255,0.93) 53%, rgba(255,255,255,0.28) 73%, rgba(15,23,42,0.18) 100%)",
          }}
        />
        {/* Soft Bottom Counter Horizon Gradient on Right */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.88) 72%, #ffffff 100%)",
          }}
        />
        {/* Mobile readability scrim */}
        <div className="absolute inset-0 bg-white/80 lg:hidden" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 sm:pt-18 lg:px-8 lg:pb-12 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-6 lg:pb-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/95 px-3.5 py-1.5 text-xs font-bold text-brand-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-500" />
              RestoraPOS ERP &bull; Offline-First Cloud Restaurant Suite
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[1.12] tracking-tight text-brand-600 sm:text-4xl lg:text-[2.85rem]">
              Restaurant Management Software
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Transform all your operations with{" "}
              <strong className="font-bold text-slate-900">RestoraPOS ERP</strong> — offline-first Flutter &amp; Web billing, 5-station KDS, NBR Mushak-6.3 VAT, bKash/Nagad verification, and Foodpanda/Pathao commission tracking.
            </p>

            {/* Bold Dynamic Highlight Line (Typewriter) */}
            <div className="mt-5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              <span className="text-brand-600">AUTOMATE YOUR </span>
              <span className="text-slate-900">{typedText}</span>
              <span className="typewriter-cursor" aria-hidden="true" />
            </div>

            {/* Dual Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openDemoModal("14-Day Free Demo")}
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-brand-600"
              >
                Get Free Demo
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/features"
                className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/95 px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-brand-400 hover:text-brand-700"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-white">
                  <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                </span>
                Explore Features
              </Link>
            </div>

            {/* Compact Trust Badges */}
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 shadow-sm">
                <WifiOff className="h-3.5 w-3.5 text-brand-500" />
                100% Offline Ready
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
                NBR Mushak-6.3 VAT
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 shadow-sm">
                <Zap className="h-3.5 w-3.5 text-brand-500" />
                EN &amp; বাংলা UI
              </span>
            </div>
          </div>

          {/* Right Seamless Transparent POS Hardware Composition (No White Box!) */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto h-[320px] w-full max-w-[600px] sm:h-[390px] lg:h-[430px]">
              {/* Subtle Floating Glass Badge Top-Right */}
              <div className="absolute right-0 top-2 z-30 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-white">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span>
                  bKash &amp; Nagad <strong className="text-brand-600">Verified</strong>
                </span>
              </div>

              {/* Back-Right: KDS Kitchen Display Monitor Cutout */}
              <div className="absolute right-0 top-10 z-10 h-[58%] w-[56%] drop-shadow-[0_22px_28px_rgba(15,23,42,0.35)]">
                <Image
                  src="/images/hero/kds-cutout.png"
                  alt="RestoraPOS ERP 5-Station Kitchen Display System"
                  fill
                  priority
                  sizes="(max-width: 1024px) 55vw, 340px"
                  className="object-contain object-bottom"
                />
              </div>

              {/* Front-Center-Left: Main Countertop POS Terminal + Handheld Cutout */}
              <div className="absolute bottom-2 left-0 z-20 h-[74%] w-[68%] drop-shadow-[0_26px_34px_rgba(15,23,42,0.42)]">
                <Image
                  src="/images/hero/pos-cutout.png"
                  alt="RestoraPOS ERP Countertop POS Terminal and Handheld Waiter App"
                  fill
                  priority
                  sizes="(max-width: 1024px) 70vw, 420px"
                  className="object-contain object-bottom"
                />
              </div>

              {/* Front-Right: Smart Wireless Card/QR EDC Payment Terminal Cutout */}
              <div className="absolute bottom-1 right-2 z-30 h-[44%] w-[38%] drop-shadow-[0_20px_24px_rgba(15,23,42,0.4)]">
                <Image
                  src="/images/hero/edc-cutout.png"
                  alt="RestoraPOS ERP Smart Card and QR Payment Terminal"
                  fill
                  sizes="(max-width: 1024px) 40vw, 230px"
                  className="object-contain object-bottom"
                />
              </div>

              {/* Subtle Floating Bottom-Left Live Telemetry Pill */}
              <div className="absolute bottom-4 left-2 z-30 hidden items-center gap-2 rounded-full border border-white/70 bg-slate-950/90 px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xl backdrop-blur-md sm:inline-flex">
                <span className="h-2 w-2 rounded-full bg-brand-400" />
                Live Sync: <span className="text-brand-400">&lt; 80ms KDS</span> &bull; Drift Offline OK
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
