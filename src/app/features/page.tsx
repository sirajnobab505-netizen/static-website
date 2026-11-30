import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSpreadsheet, Layers } from "lucide-react";
import {
  CORE_MODULES,
  CRUCIAL_FEATURES,
  INTEGRATIONS,
  PLATFORM_ARCHITECTURE,
  TEN_REPORT_MODULES,
} from "@/data/posData";
import { VisualProductShowcase } from "@/components/VisualProductShowcase";

export const metadata: Metadata = {
  title: "All Features, 10-Module Reports & Architecture",
  description:
    "Explore every feature of RestoraPOS ERP: offline-first Flutter & Web POS, 5-station KDS, Recipe BOM inventory, NBR Mushak-6.3 VAT, bKash/Nagad/SSLCommerz, Foodpanda/Pathao tracking, and 10 analytics reports.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <div>
      {/* Header Banner */}
      <section className="bg-mint-wash border-b border-slate-200/80 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Full Product Capabilities
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Every Module &amp; Feature Inside RestoraPOS ERP
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            Engineered as one unified restaurant operating system — from sub-second offline counter billing to boardroom BCG profitability reports.
          </p>
        </div>
      </section>

      {/* Visual 5-Card Hardware Showcase */}
      <VisualProductShowcase />

      {/* 6 Core Modules Detailed */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {CORE_MODULES.map((mod, index) => (
              <div
                key={mod.slug}
                className="grid items-start gap-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-700">
                    <span className="rounded bg-brand-100 px-2 py-0.5">
                      0{index + 1}
                    </span>
                    <span>{mod.packageName}</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold text-slate-900">
                    {mod.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {mod.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {mod.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                      >
                        <div className="font-extrabold text-brand-600">{m.value}</div>
                        <div className="text-[11px] text-slate-500">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5">
                    <Link
                      href={`/modules/${mod.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
                    >
                      Open Module Page <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  {mod.capabilities.map((cap) => (
                    <div
                      key={cap.title}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-500" />
                        {cap.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10-Module Reports & BCG Matrix */}
      <section className="border-y border-slate-200 bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-300">
                <FileSpreadsheet className="h-3.5 w-3.5" />
                1-Click Excel (.xlsx) Export
              </span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                10 Built-In Restaurant Analytics &amp; Audit Reports
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TEN_REPORT_MODULES.map((rep, idx) => (
              <div
                key={rep.name}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-4"
              >
                <span className="text-xs font-bold text-brand-400">
                  Report #{idx + 1}
                </span>
                <h3 className="mt-1.5 text-sm font-extrabold text-white">
                  {rep.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {rep.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Architecture & Integrations */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
                <Layers className="h-3.5 w-3.5" />
                Modern Stack
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Multi-Platform Architecture
              </h2>
              <div className="mt-6 space-y-3">
                {PLATFORM_ARCHITECTURE.map((a) => (
                  <div key={a.layer} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{a.layer}</h3>
                      <span className="rounded bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
                        {a.tech}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{a.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
                Payments, Delivery &amp; Hardware
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Ready-to-Use Integrations
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {INTEGRATIONS.map((intg) => (
                  <div
                    key={intg.name}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="text-sm font-extrabold text-slate-900">{intg.name}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">{intg.category}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 rounded-2xl border border-brand-200 bg-brand-50/70 p-8 text-center">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Want to test all {CRUCIAL_FEATURES.length}+ workflows live?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Schedule a guided 15-minute walkthrough or launch your 14-day free trial today.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-glow hover:bg-brand-600"
              >
                Book Live Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-brand-500"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
