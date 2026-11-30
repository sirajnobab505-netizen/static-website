"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { PRICING_TIERS } from "@/data/posData";
import { useDemoModal } from "./DemoModalContext";

export function PricingSection({ compact = false }: { compact?: boolean }) {
  const { openDemoModal } = useDemoModal();
  const [currency, setCurrency] = useState<"BDT" | "USD">("BDT");
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");

  return (
    <div>
      {/* Interactive Currency & Billing Controls */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* Currency Toggle */}
        <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setCurrency("BDT")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              currency === "BDT"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            BDT (৳) Bangladesh
          </button>
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              currency === "USD"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            USD ($) Global
          </button>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              billing === "monthly"
                ? "bg-brand-500 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              billing === "annual"
                ? "bg-brand-500 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Annual
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                billing === "annual"
                  ? "bg-white/20 text-white"
                  : "bg-brand-100 text-brand-700"
              }`}
            >
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {PRICING_TIERS.map((tier) => {
          const amount =
            currency === "BDT"
              ? billing === "annual"
                ? tier.priceAnnualBDT
                : tier.priceMonthlyBDT
              : billing === "annual"
              ? tier.priceAnnualUSD
              : tier.priceMonthlyUSD;

          const symbol = currency === "BDT" ? "৳" : "$";
          const formatted =
            amount !== null ? `${symbol}${amount.toLocaleString("en-US")}` : "Custom";

          return (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 transition ${
                tier.highlighted
                  ? "border-brand-500 bg-slate-950 text-white shadow-2xl ring-2 ring-brand-500/30"
                  : "border-slate-200 bg-white text-slate-900 shadow-soft hover:border-brand-300"
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3.5 left-6 inline-flex items-center gap-1 rounded-full bg-brand-500 px-3 py-1 text-xs font-bold text-white shadow-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  {tier.badge}
                </div>
              )}

              <div>
                <h3 className="text-xl font-extrabold">{tier.name}</h3>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    tier.highlighted ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {tier.subtitle}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-extrabold tracking-tight">
                    {formatted}
                  </span>
                  {amount !== null && (
                    <span
                      className={`text-xs font-semibold ${
                        tier.highlighted ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      / outlet / mo
                    </span>
                  )}
                </div>

                {amount !== null && billing === "annual" && (
                  <p
                    className={`mt-1 text-[11px] font-semibold ${
                      tier.highlighted ? "text-brand-400" : "text-brand-600"
                    }`}
                  >
                    Billed annually &bull; 20% discount applied
                  </p>
                )}

                <ul className="mt-6 space-y-2.5 text-sm">
                  {(compact ? tier.highlights.slice(0, 6) : tier.highlights).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.highlighted ? "text-brand-400" : "text-brand-500"
                        }`}
                      />
                      <span
                        className={`text-xs leading-snug ${
                          tier.highlighted ? "text-slate-200" : "text-slate-600"
                        }`}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openDemoModal(`${tier.name} (${currency} ${billing})`)}
                className={`mt-8 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-bold transition ${
                  tier.highlighted
                    ? "bg-brand-500 text-white shadow-glow hover:bg-brand-400"
                    : "bg-slate-900 text-white hover:bg-brand-600"
                }`}
              >
                {tier.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        All plans include free remote onboarding, 14-day full-feature trial, and bilingual English &amp; বাংলা support. No hidden setup fees on Annual plans.
      </p>
    </div>
  );
}
