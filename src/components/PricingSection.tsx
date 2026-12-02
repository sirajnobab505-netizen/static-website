"use client";

import React, { useState } from "react";
import { ArrowRight, Building2, Check } from "lucide-react";
import { PRICING_TIERS } from "@/data/posData";
import { useDemoModal } from "./DemoModalContext";

export function PricingSection({ compact = false }: { compact?: boolean }) {
  const { openDemoModal } = useDemoModal();
  const [currency, setCurrency] = useState<"BDT" | "USD">("BDT");
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");

  const mainTiers = PRICING_TIERS.filter((tier) => tier.id !== "custom");
  const customTier = PRICING_TIERS.find((tier) => tier.id === "custom");

  const isAnnual = billing === "annual";

  return (
    <div className="mx-auto max-w-6xl">
      {/* Interactive Billing Switch & Currency Controls */}
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        {/* Image-1 Style Glowing Toggle Switch */}
        <div className="inline-flex items-center gap-3 text-sm">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`font-medium transition-colors ${
              !isAnnual ? "text-slate-900 font-semibold" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Bill Monthly
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isAnnual}
            aria-label="Toggle annual billing"
            onClick={() => setBilling(isAnnual ? "monthly" : "annual")}
            className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full bg-[#141715] p-1 shadow-inner transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-gradient-to-br from-[#86efac] via-[#5eead4] to-[#34d399] shadow-[0_0_12px_rgba(74,222,128,0.65)] transition-transform duration-200 ease-out ${
                isAnnual ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={`font-medium transition-colors ${
              isAnnual ? "text-slate-900 font-semibold" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Bill Yearly{" "}
            <span className="text-emerald-700 font-semibold">(save 10%)</span>
          </button>
        </div>

        {/* Divider on desktop */}
        <span className="hidden h-5 w-px bg-slate-200 sm:inline-block" aria-hidden="true" />

        {/* Compact Currency Segmented Control */}
        <div className="inline-flex rounded-full border border-slate-200/90 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setCurrency("BDT")}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
              currency === "BDT"
                ? "bg-[#18181b] text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            BDT (৳)
          </button>
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
              currency === "USD"
                ? "bg-[#18181b] text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      {/* Main 3-Column Pricing Cards Grid */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
        {mainTiers.map((tier) => {
          const amount =
            currency === "BDT"
              ? isAnnual
                ? tier.priceAnnualBDT
                : tier.priceMonthlyBDT
              : isAnnual
              ? tier.priceAnnualUSD
              : tier.priceMonthlyUSD;

          const symbol = currency === "BDT" ? "৳" : "$";
          const formatted =
            amount !== null ? `${symbol}${amount.toLocaleString("en-US")}` : "Custom";

          const isHighlighted = Boolean(tier.highlighted);
          const featureList = compact ? tier.highlights.slice(0, 6) : tier.highlights;

          return (
            <div
              key={tier.id}
              className={`relative flex flex-col overflow-hidden rounded-[24px] p-7 sm:p-8 transition-all duration-200 ${
                isHighlighted
                  ? "border border-emerald-400/20 bg-[#121614] text-white shadow-[0_28px_64px_-18px_rgba(6,44,28,0.58)] lg:-my-3 lg:py-10"
                  : "border border-slate-200/80 bg-white text-slate-900 shadow-[0_14px_38px_-14px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-16px_rgba(15,23,42,0.12)]"
              }`}
            >
              {/* Ambient Emerald Glow for Featured Card */}
              {isHighlighted && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(115% 85% at 92% 98%, rgba(52, 211, 153, 0.38) 0%, rgba(16, 110, 72, 0.24) 38%, rgba(18, 22, 20, 0) 74%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(85% 45% at 50% 0%, rgba(255, 255, 255, 0.055) 0%, transparent 70%)",
                    }}
                  />
                </>
              )}

              <div className="relative z-10 flex h-full flex-col">
                {/* Plan Title & Inner Top-Right Badge */}
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className={`text-lg font-bold tracking-tight ${
                      isHighlighted ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#6ee7b7] to-[#86efac] px-3 py-1 text-[11px] font-bold tracking-tight text-[#0c1f17] shadow-[0_2px_10px_rgba(110,231,183,0.3)]">
                      {tier.badge}
                    </span>
                  )}
                </div>

                {/* Price + Short Description Side-by-Side */}
                <div className="mt-4 flex items-start gap-4">
                  <div className="shrink-0">
                    <div className="font-display text-4xl font-extrabold leading-none tracking-tight sm:text-[42px]">
                      {formatted}
                    </div>
                    {amount !== null && (
                      <div
                        className={`mt-1.5 text-[11px] font-medium ${
                          isHighlighted ? "text-slate-400" : "text-slate-400"
                        }`}
                      >
                        / outlet / mo
                      </div>
                    )}
                  </div>

                  <p
                    className={`pt-0.5 text-xs leading-relaxed ${
                      isHighlighted ? "text-slate-300/90" : "text-slate-500"
                    }`}
                  >
                    {tier.subtitle}
                  </p>
                </div>

                {/* Billing Discount Note */}
                <p
                  className={`mt-3 text-[11px] font-medium ${
                    isAnnual
                      ? isHighlighted
                        ? "text-emerald-300/90"
                        : "text-emerald-700"
                      : isHighlighted
                      ? "text-slate-400"
                      : "text-slate-400"
                  }`}
                >
                  {isAnnual
                    ? "Billed annually • 10% discount applied"
                    : "Billed monthly • switch to yearly to save 10%"}
                </p>

                {/* Primary CTA Button (Above Features) */}
                <button
                  type="button"
                  onClick={() => openDemoModal(`${tier.name} (${currency} ${billing})`)}
                  className={`group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-all duration-150 active:scale-[0.99] ${
                    isHighlighted
                      ? "bg-gradient-to-r from-[#6ee7b7] via-[#7ef0b8] to-[#86efac] font-bold text-[#0c1f17] shadow-[0_8px_24px_-4px_rgba(110,231,183,0.45)] hover:brightness-105"
                      : "bg-[#18181b] text-white shadow-sm hover:bg-[#27272a]"
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>

                {/* Subtle Divider */}
                <div
                  className={`my-6 h-px w-full ${
                    isHighlighted ? "bg-white/10" : "bg-slate-100"
                  }`}
                />

                {/* Feature Checklist */}
                <ul className="space-y-3 text-sm">
                  {featureList.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 stroke-[2] ${
                          isHighlighted ? "text-emerald-300" : "text-slate-700"
                        }`}
                      />
                      <span
                        className={`text-[13px] leading-snug ${
                          isHighlighted ? "text-slate-200/95" : "text-slate-600"
                        }`}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom Franchise Horizontal Enterprise Banner */}
      {customTier && (
        <div className="mt-7 rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(15,23,42,0.06)] sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                  <Building2 className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-bold tracking-tight text-slate-900">
                  {customTier.name}
                </h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  6+ Outlets &amp; Franchises
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-500">{customTier.subtitle}</p>

              <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {customTier.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[2] text-slate-700" />
                    <span className="text-[13px] leading-snug text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 border-t border-slate-100 pt-5 lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="text-left lg:text-right">
                <div className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
                  Custom
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  Tailored SLA &amp; dedicated cloud
                </div>
              </div>
              <button
                type="button"
                onClick={() => openDemoModal(`${customTier.name} (${currency} ${billing})`)}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#18181b] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#27272a] active:scale-[0.99]"
              >
                {customTier.ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="mt-7 text-center text-xs text-slate-500">
        All plans include free remote onboarding, 14-day full-feature trial, and bilingual English &amp; বাংলা support. No hidden setup fees on Annual plans.
      </p>
    </div>
  );
}
