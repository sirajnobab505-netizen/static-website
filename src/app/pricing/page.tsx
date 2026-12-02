import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { PRICING_COMPARISON_ROWS } from "@/data/posData";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Pricing Plans (BDT & USD)",
  description:
    "Transparent RestoraPOS ERP pricing in BDT (৳) and USD ($). Compare Starter, Pro, Enterprise, and Custom Franchise plans with monthly or annual billing.",
  alternates: { canonical: "/pricing" },
};

function CellValue({ val }: { val: boolean | string }) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (val === false) {
    return <Minus className="mx-auto h-4 w-4 text-slate-300" />;
  }
  return <span className="text-xs font-bold text-slate-800">{val}</span>;
}

export default function PricingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-mint-wash border-b border-slate-200/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              Flexible SaaS Plans
            </span>
            <h1 className="mt-4 text-4xl font-extrabold text-slate-900 sm:text-5xl">
              Simple, Predictable Pricing for Every Restaurant
            </h1>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Switch effortlessly between BDT (৳) and USD ($), save 10% with annual billing, and start every plan with a 14-day full-feature trial.
            </p>
          </div>

          <div className="mt-10">
            <PricingSection />
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Detailed Module Comparison
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Compare every RestoraPOS ERP capability across Starter, Pro, Enterprise, and Custom Franchise tiers.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 shadow-soft">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <th className="px-5 py-4">Feature / Module</th>
                  <th className="px-4 py-4 text-center">Starter</th>
                  <th className="bg-brand-50 px-4 py-4 text-center text-brand-800">
                    Pro (Popular)
                  </th>
                  <th className="px-4 py-4 text-center">Enterprise</th>
                  <th className="px-4 py-4 text-center">Custom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PRICING_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <span className="mr-2 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                        {row.category}
                      </span>
                      <span className="font-semibold text-slate-800">{row.feature}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <CellValue val={row.starter} />
                    </td>
                    <td className="bg-brand-50/40 px-4 py-3.5 text-center">
                      <CellValue val={row.pro} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <CellValue val={row.enterprise} />
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <CellValue val={row.custom} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Common Questions About Plans &amp; Onboarding
          </h2>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
