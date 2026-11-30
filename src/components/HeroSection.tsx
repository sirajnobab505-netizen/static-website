"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChefHat,
  CreditCard,
  Play,
  Receipt,
  ShieldCheck,
  Smartphone,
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

type PreviewTab = "pos" | "kds" | "payment" | "receipt";

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(TYPEWRITER_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<PreviewTab>("pos");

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
          className="object-cover object-right opacity-90"
        />
        {/* Smooth Left-to-Right White Fade (Matches High-Contrast Split Banner) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, #ffffff 0%, #ffffff 42%, rgba(255,255,255,0.92) 56%, rgba(255,255,255,0.35) 75%, rgba(15,23,42,0.22) 100%)",
          }}
        />
        {/* Mobile readability scrim */}
        <div className="absolute inset-0 bg-white/75 lg:hidden" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-3.5 py-1.5 text-xs font-bold text-brand-700 shadow-sm">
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

          {/* Right Hardware & Live POS Showcase Over Warm Restaurant Backdrop */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* Floating Top-Left Live Payment Pill */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-lg backdrop-blur">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>
                    bKash Verified <strong className="text-brand-600">৳1,417.50</strong>
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-slate-950/90 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-brand-400" />
                  Today Sales: <span className="text-brand-400">৳64,200</span>
                </div>
              </div>

              {/* Main Countertop Hardware Card */}
              <div className="overflow-hidden rounded-3xl border border-white/70 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:p-5">
                {/* Interactive Hardware Mode Switcher */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-800">
                    All-In-One Counter &amp; Kitchen Suite
                  </span>
                  <div className="flex items-center gap-1 rounded-full bg-slate-100 p-1 text-[11px] font-bold">
                    {(
                      [
                        { id: "pos", label: "POS", icon: CreditCard },
                        { id: "kds", label: "KDS", icon: ChefHat },
                        { id: "payment", label: "MFS / EDC", icon: Smartphone },
                        { id: "receipt", label: "Mushak-6.3", icon: Receipt },
                      ] as const
                    ).map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveTab(id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
                          activeTab === id
                            ? "bg-brand-500 text-white shadow-sm"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Visual Stage */}
                {activeTab === "pos" && (
                  <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-slate-100 bg-white sm:h-64">
                    <Image
                      src="/images/showcase/cloud-pos-billing.jpg"
                      alt="RestoraPOS ERP Countertop POS Terminal and Handheld Waiter Device"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-contain p-3"
                    />
                  </div>
                )}

                {activeTab === "kds" && (
                  <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-slate-100 bg-white sm:h-64">
                    <Image
                      src="/images/showcase/kds-system.jpg"
                      alt="RestoraPOS ERP 5-Station Kitchen Display System"
                      fill
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-contain p-3"
                    />
                  </div>
                )}

                {activeTab === "payment" && (
                  <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-slate-100 bg-white sm:h-64">
                    <Image
                      src="/images/showcase/multiple-payment-system.jpg"
                      alt="RestoraPOS ERP bKash, Nagad, Rocket, SSLCommerz and EDC Card Payment Terminal"
                      fill
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-contain p-3"
                    />
                  </div>
                )}

                {activeTab === "receipt" && (
                  <div className="flex h-56 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:h-64">
                    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-[11px] text-slate-800 shadow-sm">
                      <div className="text-center font-bold">
                        <div>GRAND FEAST FINE DINING</div>
                        <div className="text-[10px] font-normal text-slate-500">
                          Banani, Dhaka &bull; BIN: 001928374-0101
                        </div>
                        <div className="mt-1 inline-block rounded bg-slate-900 px-2 py-0.5 text-[9px] text-white">
                          NBR MUSHAK-6.3 TAX INVOICE
                        </div>
                      </div>
                      <div className="my-2 border-y border-dashed border-slate-300 py-1.5">
                        <div className="flex justify-between">
                          <span>2× Royal Mutton Kacchi</span>
                          <span>৳960.00</span>
                        </div>
                        <div className="flex justify-between">
                          <span>1× Naga BBQ Wings</span>
                          <span>৳390.00</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                          <span>VAT (5% Mushak)</span>
                          <span>৳67.50</span>
                        </div>
                      </div>
                      <div className="flex justify-between text-xs font-bold">
                        <span>NET PAYABLE</span>
                        <span className="text-brand-700">৳1,417.50</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Device Ecosystem Bar */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-50 px-2 py-2">
                    <div className="text-[10px] font-medium text-slate-500">Terminals</div>
                    <div className="text-xs font-extrabold text-slate-900">Web + Flutter</div>
                  </div>
                  <div className="rounded-xl bg-brand-50 px-2 py-2">
                    <div className="text-[10px] font-medium text-brand-700">KDS Sync</div>
                    <div className="text-xs font-extrabold text-brand-700">&lt; 80ms Live</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 px-2 py-2">
                    <div className="text-[10px] font-medium text-slate-500">Payments</div>
                    <div className="text-xs font-extrabold text-slate-900">bKash / EDC</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
