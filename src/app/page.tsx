import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Languages,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { BUSINESS_SOLUTIONS, FAQS, INTEGRATIONS } from "@/data/posData";
import { HeroSection } from "@/components/HeroSection";
import { VisualProductShowcase } from "@/components/VisualProductShowcase";
import { ModuleVisualShowcase } from "@/components/ModuleVisualShowcase";
import { EcosystemTabs } from "@/components/EcosystemTabs";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SectionHeading } from "@/components/SectionHeading";

const TRUST_POINTS = [
  {
    icon: WifiOff,
    title: "Works without internet",
    desc: "Keep billing even when the Wi-Fi drops. Data syncs automatically later.",
  },
  {
    icon: ShieldCheck,
    title: "Bangladesh VAT ready",
    desc: "Print NBR Mushak-6.3 receipts with your BIN number.",
  },
  {
    icon: Languages,
    title: "বাংলা + English",
    desc: "Every staff member can use the screen in their own language.",
  },
  {
    icon: BarChart3,
    title: "10 built-in reports",
    desc: "Sales, food cost, due register, waiter performance and more.",
  },
] as const;

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Four plain-language benefits */}
      <section className="border-b border-slate-200/80 bg-slate-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_POINTS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm ring-1 ring-slate-200">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">{title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 15 features at a glance */}
      <VisualProductShowcase />

      {/* 4. Six modules */}
      <ModuleVisualShowcase />

      {/* 5. How it works */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="From the customer's order to your daily report"
            subtitle="Everything stays connected, so your staff type once and the whole restaurant stays in sync."
          />
          <EcosystemTabs />
        </div>
      </section>

      {/* 6. Integrations */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Integrations"
            title="Works with the payments and apps you already use"
            subtitle="Mobile banking, card terminals, delivery apps, tax receipts and printers — ready for Bangladesh."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {INTEGRATIONS.map((intg) => (
              <div
                key={intg.name}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-soft"
              >
                <span className="inline-block rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700">
                  {intg.badge}
                </span>
                <div className="mt-2 text-base font-extrabold text-slate-900">
                  {intg.name}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">{intg.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Business types */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who it is for"
            title="Made for every kind of restaurant"
            subtitle="From a small cafe to a multi-branch chain — pick your type to see how RestoraPOS fits."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_SOLUTIONS.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-400 hover:shadow-soft"
              >
                <div>
                  <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-700">
                    {sol.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-brand-600">
                    {sol.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {sol.shortDesc}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-600">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Pricing */}
      <section id="pricing" className="border-y border-slate-200/80 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans that grow with your restaurant"
            subtitle="Try every feature free for 14 days. Pay in BDT or USD, monthly or yearly."
          />
          <div className="mt-8">
            <PricingSection compact />
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Want to compare every feature?{" "}
            <Link href="/pricing" className="font-semibold text-brand-600 underline">
              See the full comparison
            </Link>
          </p>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions restaurant owners ask us"
          />
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 10. Final call to action */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-brand-600 px-6 py-14 text-center text-white shadow-xl sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
              See how RestoraPOS fits your restaurant
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-brand-50">
              Book a free 15-minute demo. We will show it with your own menu and answer every question.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-brand-700 shadow-lg transition hover:bg-brand-50"
              >
                Book a free demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                View pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
