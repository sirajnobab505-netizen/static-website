"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  CheckCircle2,
  ChefHat,
  CreditCard,
  LayoutGrid,
  Play,
  Receipt,
} from "lucide-react";
import { useDemoModal } from "./DemoModalContext";

const TYPEWRITER_PHRASES = [
  "Restaurant POS Billing",
  "Offline-First Flutter POS",
  "5-Station Kitchen KDS",
  "NBR Mushak-6.3 VAT ERP",
  "Recipe BOM & Inventory",
  "QR & Online Ordering",
];

type PreviewTab = "pos" | "floor" | "kds" | "receipt";

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(TYPEWRITER_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<PreviewTab>("pos");

  // Smooth typewriter effect matching the reference hero
  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount < currentPhrase.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 65);
    } else if (!isDeleting && charCount === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1900);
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
    <section className="relative overflow-hidden bg-mint-wash pb-16 pt-12 sm:pt-16 lg:pb-20 lg:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Hero Headline + Typewriter */}
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.9rem]">
            RestoraPOS ERP — Versatile &amp; Secure
            <span className="mt-2 block min-h-[1.25em] text-brand-500">
              {typedText}
              <span className="typewriter-cursor" aria-hidden="true" />
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-[17px]">
            Run your restaurant with complete offline-first POS billing, 5-station KDS, recipe BOM inventory, NBR Mushak-6.3 VAT receipts, bKash/Nagad/SSLCommerz verification, Foodpanda &amp; Pathao tracking, and bilingual English &amp; বাংলা support.
          </p>

          {/* Centered Dual Pill CTAs (Watch/Explore + Get Free Demo) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/features"
              className="inline-flex items-center gap-2.5 rounded-full bg-brand-100 px-6 py-3 text-sm font-bold text-brand-700 transition hover:bg-brand-200/80"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-white">
                <Play className="ml-0.5 h-3 w-3 fill-current" />
              </span>
              Explore Features
            </Link>

            <button
              type="button"
              onClick={() => openDemoModal("14-Day Free Demo")}
              className="inline-flex items-center justify-center rounded-full bg-brand-500 px-7 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-brand-600"
            >
              Get Free Demo
            </button>
          </div>
        </div>

        {/* Centered Full-Width White Showcase Card with Floating KPI Cards + Interactive POS */}
        <div className="relative mx-auto mt-12 max-w-5xl rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_70px_-20px_rgba(15,23,42,0.12)] sm:p-8">
          {/* Top Mode Switcher Strip */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
              Live RestoraPOS ERP Preview &bull; Grand Feast Banani
            </div>
            <div className="flex flex-wrap items-center gap-1 rounded-full bg-slate-100 p-1 text-xs font-bold">
              {(
                [
                  { id: "pos", label: "POS Terminal", icon: CreditCard },
                  { id: "floor", label: "Floor Plan", icon: LayoutGrid },
                  { id: "kds", label: "Kitchen KDS", icon: ChefHat },
                  { id: "receipt", label: "Mushak-6.3", icon: Receipt },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition ${
                    activeTab === id
                      ? "bg-brand-500 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Composition: Left Floating KPIs | Center Visual Screen | Right Floating KPIs */}
          <div className="grid items-center gap-5 lg:grid-cols-12">
            {/* Left Floating KPI Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1 lg:gap-4">
              {/* Stock in Hand */}
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-soft">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Stock in Hand</div>
                  <div className="text-sm font-extrabold text-brand-600">228 Items</div>
                  <div className="text-[10px] text-slate-400">BOM Auto-Sync</div>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-brand-500 text-[10px] font-extrabold text-brand-700">
                  65%
                </div>
              </div>

              {/* Payment Done */}
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-soft">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Payment Done</div>
                  <div className="text-base font-extrabold text-brand-600">৳1,417.50</div>
                  <div className="text-[10px] font-semibold text-pink-600">bKash Verified</div>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white shadow-sm">
                  <Check className="h-5 w-5 stroke-[2.5]" />
                </span>
              </div>

              {/* Total Transactions */}
              <div className="col-span-2 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-soft sm:col-span-1">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-brand-500 text-brand-600">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Total Transactions</div>
                  <div className="text-base font-extrabold text-brand-600">৳1,42,850</div>
                </div>
              </div>
            </div>

            {/* Centerpiece Live Screen / Hardware Showcase */}
            <div className="lg:col-span-6">
              {activeTab === "pos" && (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-white shadow-xl">
                  <div className="relative h-44 w-full bg-white sm:h-52">
                    <Image
                      src="/images/showcase/cloud-pos-billing.jpg"
                      alt="RestoraPOS ERP Touchscreen POS Terminal and Handheld Device"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-contain p-3"
                    />
                  </div>
                  <div className="grid grid-cols-3 divide-x divide-slate-800 border-t border-slate-800 bg-slate-900 px-3 py-3 text-center">
                    <div>
                      <div className="text-[10px] text-slate-400">Active Table</div>
                      <div className="text-xs font-extrabold text-white">T-04 (Dine-In)</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Offline Sync</div>
                      <div className="text-xs font-extrabold text-brand-400">Drift SQLite OK</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Language</div>
                      <div className="text-xs font-extrabold text-white">EN / বাংলা</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "floor" && (
                <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white shadow-xl">
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-bold">Visual Floor Zones</span>
                    <div className="flex gap-2 text-[10px]">
                      <span className="text-brand-400">● Vacant</span>
                      <span className="text-amber-400">● Occupied</span>
                      <span className="text-sky-400">● Billing</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: "T-01", status: "Occupied", amt: "৳2,150", cls: "border-amber-500/40 bg-amber-500/10 text-amber-300" },
                      { id: "T-02", status: "Vacant", amt: "Ready", cls: "border-brand-500/40 bg-brand-500/10 text-brand-300" },
                      { id: "T-03", status: "Reserved", amt: "8:00 PM", cls: "border-violet-500/40 bg-violet-500/10 text-violet-300" },
                      { id: "T-04", status: "Billing", amt: "৳1,418", cls: "border-sky-500/40 bg-sky-500/10 text-sky-300" },
                      { id: "VIP-1", status: "Occupied", amt: "৳8,940", cls: "border-amber-500/40 bg-amber-500/10 text-amber-300" },
                      { id: "T-06", status: "Vacant", amt: "Ready", cls: "border-brand-500/40 bg-brand-500/10 text-brand-300" },
                    ].map((t) => (
                      <div key={t.id} className={`rounded-xl border p-2.5 ${t.cls}`}>
                        <div className="text-xs font-extrabold">{t.id}</div>
                        <div className="mt-1 text-[10px] opacity-85">{t.status}</div>
                        <div className="text-xs font-bold text-white">{t.amt}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "kds" && (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-white shadow-xl">
                  <div className="relative h-44 w-full bg-white sm:h-52">
                    <Image
                      src="/images/showcase/kds-system.jpg"
                      alt="RestoraPOS ERP 5-Station Kitchen Display System"
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-contain p-3"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-800 bg-slate-900 px-4 py-2.5 text-xs">
                    <span className="font-bold text-brand-400">
                      Main Kitchen &bull; Grill &bull; Bar &bull; Dessert &bull; Fry
                    </span>
                    <span className="text-[11px] text-slate-400">&lt; 80ms WebSocket</span>
                  </div>
                </div>
              )}

              {activeTab === "receipt" && (
                <div className="mx-auto max-w-xs rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-[11px] text-slate-800 shadow-inner">
                  <div className="text-center font-bold">
                    <div>GRAND FEAST FINE DINING</div>
                    <div className="text-[10px] font-normal text-slate-500">
                      Banani, Dhaka-1213 &bull; BIN: 001928374-0101
                    </div>
                    <div className="mt-1 inline-block rounded bg-slate-900 px-2 py-0.5 text-[9px] text-white">
                      NBR MUSHAK-6.3 TAX INVOICE
                    </div>
                  </div>
                  <div className="my-2.5 border-y border-dashed border-slate-300 py-2">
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
                  <div className="mt-2 text-center text-[10px] text-brand-700">
                    Paid via bKash &bull; Wi-Fi &amp; Review QR Included
                  </div>
                </div>
              )}
            </div>

            {/* Right Floating KPI Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-3 lg:grid-cols-1 lg:gap-4">
              {/* Today Order with Green Spark Bars */}
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-soft">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Today Order</div>
                  <div className="text-xl font-extrabold text-brand-600">48</div>
                  <div className="text-[10px] text-slate-400">Dine-in + QR</div>
                </div>
                <div className="flex items-end gap-1 h-10">
                  {[40, 55, 48, 70, 85, 100].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className="w-1.5 rounded-full bg-brand-400/80"
                    />
                  ))}
                </div>
              </div>

              {/* Weekly Orders */}
              <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-3.5 shadow-soft">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Total Order in Week</div>
                  <div className="text-base font-extrabold text-brand-600">318</div>
                  <div className="text-[10px] text-slate-400">Last Week: 274</div>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-brand-500 text-[10px] font-extrabold text-brand-700">
                  82%
                </div>
              </div>

              {/* Today Sale Amount */}
              <div className="col-span-2 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-soft sm:col-span-1">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] border-brand-500 text-xs font-extrabold text-slate-800">
                  70%
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Today Sale Amount</div>
                  <div className="text-base font-extrabold text-brand-600">৳64,200</div>
                  <div className="text-[10px] text-slate-400">Yesterday: ৳54,800</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
