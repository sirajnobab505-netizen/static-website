"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  ConciergeBell,
  Settings,
  Users,
  Utensils,
} from "lucide-react";
import { useDemoModal } from "./DemoModalContext";

const HERO_PILLARS = [
  { icon: ConciergeBell, line1: "Fast Billing", line2: "& Orders" },
  { icon: BarChart3, line1: "Real-Time", line2: "Analytics" },
  { icon: Users, line1: "Better Customer", line2: "Experience" },
  { icon: Settings, line1: "Easy Inventory", line2: "Management" },
] as const;

export function HeroSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      {/* Desktop Full-Bleed Marble Counter + POS Hardware Backdrop */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <Image
          src="/images/hero/restorapos-counter-banner.jpg"
          alt="RestoraPOS ERP Touchscreen POS Terminal, Mobile App, Barcode Scanner and Thermal Receipt Printer on a Restaurant Counter"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        {/* Clean Pure-White Mask Covering Left Baked-In Text, Fading Seamlessly Before the Plant & POS */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #ffffff 0%, #ffffff 42.5%, rgba(255,255,255,0.96) 45.5%, rgba(255,255,255,0) 50.5%)",
          }}
        />
      </div>

      {/* Signature Organic Emerald Green Corner Wave Accents (Top-Left & Bottom) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 120"
        className="pointer-events-none absolute left-0 top-0 z-10 h-20 w-44 text-brand-500/85 sm:h-24 sm:w-56"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 L240,0 C170,18 90,45 0,105 Z"
          fill="currentColor"
          opacity="0.22"
        />
        <path d="M0,0 L165,0 C110,16 55,42 0,82 Z" fill="currentColor" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 70"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-8 w-full text-brand-500 sm:h-11"
        preserveAspectRatio="none"
      >
        <path
          d="M0,70 L0,25 C120,68 280,75 460,42 C640,8 820,6 1020,46 C1180,75 1330,68 1440,35 L1440,70 Z"
          fill="currentColor"
          opacity="0.25"
        />
        <path
          d="M420,70 C560,22 760,22 920,70 Z"
          fill="#047857"
          opacity="0.9"
        />
      </svg>

      {/* Hero Foreground Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Crisp SEO Copy, Pill CTA & 4 Feature Pillars */}
          <div className="lg:col-span-6">
            {/* Soft Green Pill Tagline */}
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-100/90 px-4 py-1.5 text-xs font-bold text-brand-800 sm:text-sm">
              <Utensils className="h-3.5 w-3.5 text-brand-600" />
              <span>Smart Restaurant &bull; Better Service &bull; Higher Growth</span>
            </div>

            {/* Bold Two-Tone Display Headline */}
            <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.25rem]">
              <span className="block text-slate-950">RESTAURANT</span>
              <span className="mt-1 block text-brand-500">
                MANAGEMENT SOFTWARE
              </span>
            </h1>

            {/* Crisp Value Proposition */}
            <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-slate-700 sm:text-[17px]">
              Transform your restaurant business with{" "}
              <strong className="font-bold text-slate-900">RestoraPOS ERP</strong> — offline-first POS billing, 5-station KDS, NBR Mushak-6.3 VAT, bKash/Nagad verification, and recipe BOM inventory — all in one place.
            </p>

            {/* Iconic Green Pill CTA Button with White Arrow Circle */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openDemoModal("14-Day Free Demo")}
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 py-2.5 pl-6 pr-2.5 text-base font-bold text-white shadow-glow transition hover:from-brand-700 hover:to-brand-600"
              >
                <span>Automate Your POS Billing</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm transition group-hover:translate-x-0.5">
                  <ArrowRight className="h-4.5 w-4.5 stroke-[2.5]" />
                </span>
              </button>
            </div>

            {/* 4 Circular Green-Tinted Feature Pillars with Hairline Dividers */}
            <div className="mt-9 grid max-w-lg grid-cols-2 gap-y-5 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
              {HERO_PILLARS.map(({ icon: Icon, line1, line2 }) => (
                <div
                  key={line1}
                  className="flex flex-col items-center px-2 text-center first:pl-0"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100/90 text-brand-600 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="mt-2 text-xs font-bold leading-tight text-slate-800">
                    <div>{line1}</div>
                    <div>{line2}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile / Tablet Hardware Preview Image (Desktop shows full-bleed backdrop) */}
          <div className="lg:col-span-6 lg:hidden">
            <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-200 shadow-lg sm:h-80">
              <Image
                src="/images/hero/restorapos-counter-banner.jpg"
                alt="RestoraPOS ERP POS Terminal, Smartphone App, Scanner and Printer"
                fill
                priority
                sizes="100vw"
                className="object-cover object-right"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
