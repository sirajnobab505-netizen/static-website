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
      {/* Razor-Sharp 1920px HD Warm Restaurant Backdrop on Right Side */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] md:block">
        <Image
          src="/images/hero-restaurant-bg.jpg"
          alt="Warm modern restaurant dining ambiance"
          fill
          priority
          sizes="56vw"
          className="object-cover object-center"
        />
        {/* Smooth Pure-White Left Feather Blending Into White Left Column */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.92) 12%, rgba(255,255,255,0.28) 38%, rgba(15,23,42,0.12) 100%)",
          }}
        />
        {/* Clean Bright Marble-Tone Countertop Horizon at Bottom */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(248,250,252,0.88) 60%, #ffffff 100%)",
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
      <div className="relative z-20 mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-8 md:grid-cols-12">
          {/* Left Crisp SEO Copy, Pill CTA & 4 Feature Pillars */}
          <div className="md:col-span-6 lg:col-span-6">
            {/* Soft Green Pill Tagline */}
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-100/90 px-3.5 py-1 text-xs font-bold text-brand-800">
              <Utensils className="h-3.5 w-3.5 text-brand-600" />
              <span>Smart Restaurant &bull; Better Service &bull; Higher Growth</span>
            </div>

            {/* Bold Two-Tone Display Headline */}
            <h1 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-tight sm:text-4xl lg:text-[2.85rem]">
              <span className="block text-slate-950">RESTAURANT</span>
              <span className="mt-1 block text-brand-500">
                MANAGEMENT SOFTWARE
              </span>
            </h1>

            {/* Crisp Value Proposition */}
            <p className="mt-3.5 max-w-lg text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
              Transform your restaurant business with{" "}
              <strong className="font-bold text-slate-900">RestoraPOS ERP</strong> — offline-first POS billing, 5-station KDS, NBR Mushak-6.3 VAT, bKash/Nagad verification, and recipe BOM inventory — all in one place.
            </p>

            {/* Iconic Green Pill CTA Button with White Arrow Circle */}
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

            {/* 4 Circular Green-Tinted Feature Pillars with Hairline Dividers */}
            <div className="mt-7 grid max-w-lg grid-cols-2 gap-y-4 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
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

          {/* Right Razor-Sharp HD Transparent POS, KDS & EDC Hardware Cutouts */}
          <div className="md:col-span-6 lg:col-span-6">
            <div className="relative mx-auto h-[290px] w-full max-w-[580px] sm:h-[340px] lg:h-[380px]">
              {/* Floating Verified Pill */}
              <div className="absolute right-0 top-0 z-30 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-800 shadow-lg backdrop-blur">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                <span>
                  bKash &amp; Mushak-6.3 <strong className="text-brand-600">Ready</strong>
                </span>
              </div>

              {/* Back-Right: Razor-Sharp KDS Monitor Cutout */}
              <div className="absolute right-0 top-6 z-10 h-[62%] w-[56%] drop-shadow-[0_22px_28px_rgba(15,23,42,0.34)]">
                <Image
                  src="/images/hero/kds-cutout.png"
                  alt="RestoraPOS ERP 5-Station Kitchen Display System"
                  fill
                  priority
                  sizes="(max-width: 768px) 55vw, 330px"
                  className="object-contain object-bottom"
                />
              </div>

              {/* Front-Center-Left: Razor-Sharp Countertop POS + Handheld Cutout */}
              <div className="absolute bottom-2 left-0 z-20 h-[78%] w-[70%] drop-shadow-[0_26px_34px_rgba(15,23,42,0.4)]">
                <Image
                  src="/images/hero/pos-cutout.png"
                  alt="RestoraPOS ERP Countertop POS Terminal and Handheld Waiter Device"
                  fill
                  priority
                  sizes="(max-width: 768px) 70vw, 410px"
                  className="object-contain object-bottom"
                />
              </div>

              {/* Front-Right: Razor-Sharp Smart Card / QR EDC Terminal Cutout */}
              <div className="absolute bottom-1 right-1 z-30 h-[46%] w-[38%] drop-shadow-[0_18px_24px_rgba(15,23,42,0.38)]">
                <Image
                  src="/images/hero/edc-cutout.png"
                  alt="RestoraPOS ERP Smart Card and QR Payment Terminal"
                  fill
                  sizes="(max-width: 768px) 38vw, 220px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
