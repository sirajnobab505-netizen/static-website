"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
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
      {/* Centered 1440px Stage so Wide 1920px+ Screens Stay Perfectly Balanced */}
      <div className="relative mx-auto max-w-[1440px]">
        {/* Bright Airy Daylight Cafe Backdrop (Seamless — Zero Hard Box Border!) */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[64%] overflow-hidden md:block">
          <Image
            src="/images/hero-bright-cafe.jpg"
            alt="Bright sunlit modern cafe ambiance"
            fill
            priority
            sizes="65vw"
            className="scale-105 object-cover object-center blur-[2.5px] brightness-[1.2] contrast-[0.94] saturate-[1.08]"
          />
          {/* High-Key White Airy Mist Overlay Matching Emerald & White Palette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.96) 14%, rgba(255,255,255,0.42) 38%, rgba(255,255,255,0.18) 88%, rgba(255,255,255,0.85) 100%)",
            }}
          />
          {/* Realistic Glossy Carrara Marble Countertop Surface */}
          <div className="absolute inset-x-0 bottom-0 h-[156px] border-t border-white/95 shadow-[0_-6px_22px_rgba(15,23,42,0.09)]">
            <Image
              src="/images/hero-marble-counter.jpg"
              alt="Polished Carrara marble restaurant countertop"
              fill
              priority
              sizes="65vw"
              className="object-cover object-top"
            />
            {/* Glossy specular sheen + soft left/right white feather fade */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.92) 10%, rgba(255,255,255,0) 26%, rgba(255,255,255,0) 90%, rgba(255,255,255,0.7) 100%)",
              }}
            />
          </div>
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
          className="pointer-events-none absolute bottom-0 left-0 z-30 h-7 w-full text-brand-500 sm:h-10"
          preserveAspectRatio="none"
        >
          <path
            d="M0,70 L0,25 C120,68 280,75 460,42 C640,8 820,6 1020,46 C1180,75 1330,68 1440,35 L1440,70 Z"
            fill="currentColor"
            opacity="0.26"
          />
          <path
            d="M360,70 C540,18 780,18 960,70 Z"
            fill="#00a651"
            opacity="0.92"
          />
        </svg>

        {/* Foreground Content Grid */}
        <div className="relative z-20 mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14">
          <div className="grid items-end gap-6 md:grid-cols-12">
            {/* Left Column: Crisp SEO Copy, Pill CTA & 4 Feature Pillars */}
            <div className="pb-12 sm:pb-14 md:col-span-6 lg:col-span-5 lg:pb-16">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-100/90 px-3.5 py-1 text-xs font-bold text-brand-800">
                <Utensils className="h-3.5 w-3.5 text-brand-600" />
                <span>Smart Restaurant &bull; Better Service &bull; Higher Growth</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-tight sm:text-4xl lg:text-[2.75rem]">
                <span className="block text-slate-950">RESTAURANT</span>
                <span className="mt-1 block text-brand-500">
                  MANAGEMENT SOFTWARE
                </span>
              </h1>

              <p className="mt-3.5 max-w-md text-sm font-medium leading-relaxed text-slate-700 sm:text-[15px]">
                Transform your restaurant business with{" "}
                <strong className="font-bold text-slate-900">RestoraPOS ERP</strong> — offline-first POS billing, 5-station KDS, NBR Mushak-6.3 VAT, bKash/Nagad verification, and recipe BOM inventory — all in one place.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openDemoModal("14-Day Free Demo")}
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 py-2 pl-5 pr-2 text-sm font-bold text-white shadow-glow transition hover:from-brand-700 hover:to-brand-600 sm:text-base"
                >
                  <span>Automate Your POS Billing</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm transition group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </button>
              </div>

              <div className="mt-7 grid max-w-md grid-cols-2 gap-y-4 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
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

            {/* Right Column: Seamless Razor-Sharp HD POS, KDS & EDC Cutouts Seated Directly ON Marble Counter */}
            <div className="md:col-span-6 lg:col-span-7">
              <div className="relative mx-auto h-[320px] w-full max-w-[660px] sm:h-[370px] lg:h-[420px]">
                {/* Top-Right Verified Badge */}
                <div className="absolute right-2 top-0 z-30 inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur">
                  <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-500 text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>
                    bKash &amp; Mushak-6.3 <strong className="text-brand-600">Ready</strong>
                  </span>
                </div>

                {/* Grounded Contact Shadows Directly Under Bases on Marble Counter */}
                <div className="pointer-events-none absolute bottom-[72px] right-[18%] z-10 h-4 w-[32%] rounded-full bg-slate-950/30 blur-md" />
                <div className="pointer-events-none absolute bottom-[48px] left-[7%] z-10 h-5 w-[48%] rounded-full bg-slate-950/35 blur-md" />
                <div className="pointer-events-none absolute bottom-[30px] right-[5%] z-20 h-4 w-[24%] rounded-full bg-slate-950/40 blur-md" />

                {/* Subtle Glossy Marble Reflection Directly Below POS Base */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[72px] left-[2%] z-10 h-[34%] w-[62%] -scale-y-100 opacity-[0.2] blur-[1px]"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 65%)",
                    maskImage:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 65%)",
                  }}
                >
                  <Image
                    src="/images/hero/pos-cutout.png"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 62vw, 420px"
                    className="object-contain object-bottom"
                  />
                </div>

                {/* Back-Right: 5-Station KDS Monitor Seated on Marble Counter */}
                <div className="absolute bottom-[74px] right-[11%] z-10 h-[62%] w-[50%] drop-shadow-[0_10px_14px_rgba(15,23,42,0.22)]">
                  <Image
                    src="/images/hero/kds-cutout.png"
                    alt="RestoraPOS ERP 5-Station Kitchen Display System"
                    fill
                    priority
                    sizes="(max-width: 768px) 50vw, 340px"
                    className="object-contain object-bottom"
                  />
                </div>

                {/* Front-Center-Left: Countertop POS Terminal + Green Handheld Seated on Marble Counter */}
                <div className="absolute bottom-[50px] left-[2%] z-20 h-[72%] w-[62%] drop-shadow-[0_12px_16px_rgba(15,23,42,0.24)]">
                  <Image
                    src="/images/hero/pos-cutout.png"
                    alt="RestoraPOS ERP Countertop POS Terminal and Handheld Waiter Device"
                    fill
                    priority
                    sizes="(max-width: 768px) 62vw, 420px"
                    className="object-contain object-bottom"
                  />
                </div>

                {/* Front-Right: Smart Card / QR EDC Payment Terminal Seated on Front of Marble Counter */}
                <div className="absolute bottom-[32px] right-[2%] z-30 h-[42%] w-[32%] drop-shadow-[0_12px_14px_rgba(15,23,42,0.3)]">
                  <Image
                    src="/images/hero/edc-cutout.png"
                    alt="RestoraPOS ERP Smart Card and QR Payment Terminal"
                    fill
                    sizes="(max-width: 768px) 32vw, 220px"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
