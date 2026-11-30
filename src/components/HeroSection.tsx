"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  CreditCard,
  LayoutGrid,
  PlayCircle,
  Receipt,
  ShieldCheck,
  WifiOff,
  Zap,
} from "lucide-react";
import { useDemoModal } from "./DemoModalContext";

const ROTATING_PHRASES = [
  "Offline-First POS Billing",
  "5-Station Kitchen KDS",
  "NBR Mushak-6.3 VAT ERP",
  "Recipe BOM & Inventory",
  "QR & Delivery Sync",
];

type PreviewTab = "pos" | "floor" | "kds" | "receipt";

export function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<PreviewTab>("pos");

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-mint-wash pb-20 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-500" />
              Next.js Web POS &bull; Flutter Offline App &bull; Go Real-Time KDS
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] text-slate-900 sm:text-5xl lg:text-[3.25rem]">
              Complete Restaurant Automation with{" "}
              <span className="block text-brand-500">{ROTATING_PHRASES[phraseIdx]}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Run Dine-in, Takeaway, Delivery, and Cloud Kitchens from one lightning-fast ERP. Built with{" "}
              <strong className="font-semibold text-slate-800">100% offline-first billing</strong>,{" "}
              <strong className="font-semibold text-slate-800">NBR Mushak-6.3 VAT</strong>,{" "}
              <strong className="font-semibold text-slate-800">bKash/Nagad/SSLCommerz</strong> verification,{" "}
              <strong className="font-semibold text-slate-800">Foodpanda &amp; Pathao</strong> commission tracking, and bilingual{" "}
              <strong className="font-semibold text-slate-800">English &amp; বাংলা</strong> support.
            </p>

            {/* Primary Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openDemoModal("14-Day Free Trial")}
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-brand-600"
              >
                Start 14-Day Free Trial
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-brand-400 hover:text-brand-700"
              >
                <PlayCircle className="h-4.5 w-4.5 text-brand-500" />
                Explore All Features
              </Link>
            </div>

            {/* Trust Micro-Badges */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { icon: WifiOff, text: "Works 100% Offline" },
                { icon: ShieldCheck, text: "NBR Mushak-6.3 Ready" },
                { icon: Zap, text: "< 80ms WebSocket KDS" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  <Icon className="h-4 w-4 shrink-0 text-brand-500" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Live RestoraPOS ERP Terminal Mockup */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Main App Window */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-white shadow-2xl">
                {/* Window Chrome + Interactive Mode Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-400" />
                    <span className="ml-2 text-xs font-semibold text-slate-300">
                      Grand Feast Banani &bull; Live POS
                    </span>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-slate-800 p-1 text-[11px] font-semibold">
                    {(
                      [
                        { id: "pos", label: "POS", icon: CreditCard },
                        { id: "floor", label: "Floor", icon: LayoutGrid },
                        { id: "kds", label: "KDS", icon: ChefHat },
                        { id: "receipt", label: "Mushak-6.3", icon: Receipt },
                      ] as const
                    ).map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveTab(id)}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                          activeTab === id
                            ? "bg-brand-500 text-white"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Screen Body */}
                <div className="p-4 sm:p-5">
                  {activeTab === "pos" && (
                    <div className="grid gap-4 sm:grid-cols-12">
                      <div className="space-y-2.5 sm:col-span-7">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="font-semibold text-white">Menu Quick Grid</span>
                          <span className="rounded bg-brand-500/20 px-2 py-0.5 text-[10px] font-bold text-brand-300">
                            EN / বাংলা
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { name: "Royal Mutton Kacchi", price: "৳480", tag: "HALAL • Star" },
                            { name: "Beef Tehari Special", price: "৳340", tag: "Main Kitchen" },
                            { name: "Naga BBQ Wings", price: "৳390", tag: "Grill • Extra Hot" },
                            { name: "Borhani Pitcher", price: "৳220", tag: "Bar Station" },
                          ].map((item) => (
                            <div
                              key={item.name}
                              className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5"
                            >
                              <div className="text-xs font-bold text-white">{item.name}</div>
                              <div className="mt-1 flex items-center justify-between">
                                <span className="text-[10px] text-slate-400">{item.tag}</span>
                                <span className="text-xs font-extrabold text-brand-400">
                                  {item.price}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-brand-500/30 bg-brand-500/10 px-3 py-2 text-[11px]">
                          <span className="font-semibold text-brand-300">
                            Drift/SQLite Offline Sync Active
                          </span>
                          <span className="text-brand-200">0 pending</span>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-3.5 sm:col-span-5">
                        <div>
                          <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs">
                            <span className="font-bold text-white">Table T-04</span>
                            <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                              Dine-In
                            </span>
                          </div>
                          <div className="mt-2.5 space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-slate-300">2× Mutton Kacchi</span>
                              <span className="font-semibold">৳960</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-300">1× Naga BBQ Wings</span>
                              <span className="font-semibold">৳390</span>
                            </div>
                            <div className="flex justify-between text-[11px] text-slate-400">
                              <span>NBR VAT (5%)</span>
                              <span>৳67.50</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 border-t border-slate-800 pt-2.5">
                          <div className="flex items-center justify-between text-sm font-extrabold">
                            <span>Total</span>
                            <span className="text-brand-400">৳1,417.50</span>
                          </div>
                          <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                            <span className="rounded-lg bg-pink-600/90 py-1.5 text-center text-white">
                              bKash Verified
                            </span>
                            <span className="rounded-lg bg-brand-500 py-1.5 text-center text-white">
                              Print &amp; KOT
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "floor" && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-white">Banani Flagship — Floor Zones</span>
                        <div className="flex gap-2 text-[10px]">
                          <span className="text-brand-400">● Vacant</span>
                          <span className="text-amber-400">● Occupied</span>
                          <span className="text-sky-400">● Billing</span>
                          <span className="text-violet-400">● Reserved</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { id: "T-01", seats: "4 Seats", status: "Occupied", total: "৳2,150", cls: "border-amber-500/40 bg-amber-500/10 text-amber-300" },
                          { id: "T-02", seats: "2 Seats", status: "Vacant", total: "Ready", cls: "border-brand-500/40 bg-brand-500/10 text-brand-300" },
                          { id: "T-03", seats: "6 Seats", status: "Reserved", total: "8:00 PM", cls: "border-violet-500/40 bg-violet-500/10 text-violet-300" },
                          { id: "T-04", seats: "4 Seats", status: "Billing", total: "৳1,418", cls: "border-sky-500/40 bg-sky-500/10 text-sky-300" },
                          { id: "VIP-1", seats: "10 Seats", status: "Occupied", total: "৳8,940", cls: "border-amber-500/40 bg-amber-500/10 text-amber-300" },
                          { id: "T-06", seats: "4 Seats", status: "Vacant", total: "Ready", cls: "border-brand-500/40 bg-brand-500/10 text-brand-300" },
                        ].map((t) => (
                          <div key={t.id} className={`rounded-xl border p-3 ${t.cls}`}>
                            <div className="flex items-center justify-between text-xs font-extrabold">
                              <span>{t.id}</span>
                              <span className="text-[10px] opacity-80">{t.seats}</span>
                            </div>
                            <div className="mt-2 text-[11px] font-semibold">{t.status}</div>
                            <div className="text-xs font-bold text-white">{t.total}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "kds" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">Live Kitchen Display (Go WebSocket)</span>
                        <span className="rounded bg-brand-500/20 px-2 py-0.5 text-[10px] font-bold text-brand-300">
                          5 Stations Online
                        </span>
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        <div className="rounded-xl border border-amber-500/40 bg-slate-900 p-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-amber-300">MAIN KITCHEN &bull; #KOT-108</span>
                            <span className="text-[11px] text-slate-400">04:12</span>
                          </div>
                          <ul className="mt-2 space-y-1 text-xs text-slate-200">
                            <li>2× Royal Mutton Kacchi Biryani</li>
                            <li className="text-[11px] text-amber-300">Note: কম ঝাল, এক্সট্রা আলু</li>
                          </ul>
                          <div className="mt-3 rounded-lg bg-brand-500 py-1.5 text-center text-[11px] font-bold text-white">
                            Tap to Bump Ready
                          </div>
                        </div>
                        <div className="rounded-xl border border-rose-500/40 bg-slate-900 p-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-rose-300">GRILL STATION &bull; #KOT-109</span>
                            <span className="text-[11px] text-slate-400">02:45</span>
                          </div>
                          <ul className="mt-2 space-y-1 text-xs text-slate-200">
                            <li>1× Naga BBQ Wings (Extra Hot)</li>
                            <li>2× Reshmi Kebab Platter</li>
                          </ul>
                          <div className="mt-3 rounded-lg bg-slate-800 py-1.5 text-center text-[11px] font-bold text-slate-200">
                            Preparing...
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "receipt" && (
                    <div className="mx-auto max-w-xs rounded-xl bg-white p-4 font-mono text-[11px] text-slate-800 shadow-inner">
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
                          <span>2× Mutton Kacchi</span>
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
                        <span>৳1,417.50</span>
                      </div>
                      <div className="mt-2 text-center text-[10px] text-brand-700">
                        Paid via bKash (TrxID: BK89A2F1) &bull; Wi-Fi QR Included
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Floating KPI Strip below Terminal */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Today's Net Sales", value: "৳1,42,850", sub: "+18% vs yesterday" },
                  { label: "Active Tables", value: "14 / 18", sub: "3 Floor Zones" },
                  { label: "Delivery Net", value: "৳38,400", sub: "After App Fees" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-slate-200/90 bg-white p-3 shadow-soft"
                  >
                    <div className="text-[11px] font-medium text-slate-500">{kpi.label}</div>
                    <div className="mt-0.5 font-display text-base font-extrabold text-slate-900 sm:text-lg">
                      {kpi.value}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-brand-600">
                      <CheckCircle2 className="h-3 w-3" />
                      {kpi.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
