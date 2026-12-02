import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bike,
  Building2,
  Coffee,
  Croissant,
  Flame,
  Languages,
  ShieldCheck,
  Store,
  Utensils,
  WifiOff,
  Zap,
} from "lucide-react";
import { BUSINESS_SOLUTIONS, FAQS, INTEGRATIONS } from "@/data/posData";

const SOLUTION_ICONS = {
  Utensils,
  Bike,
  Zap,
  Coffee,
  Croissant,
  Building2,
  Flame,
  Store,
} as const;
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
                className="group rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border p-2 transition-transform duration-200 group-hover:scale-105 ${intg.tint}`}
                  >
                    <img
                      src={intg.logo}
                      alt={`${intg.name} logo`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                    {intg.badge}
                  </span>
                </div>
                <div className="mt-3.5 text-base font-extrabold text-slate-900">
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
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_SOLUTIONS.map((sol) => {
              const Icon = SOLUTION_ICONS[sol.iconName];
              return (
                <Link
                  key={sol.slug}
                  href={`/solutions/${sol.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-400 hover:shadow-soft"
                >
                  {/* Visual Photo Header + Hybrid Badge & Icon Overlay */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={sol.image}
                      alt={sol.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-950/10 to-transparent"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-sm backdrop-blur-md">
                      {sol.badge}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-brand-600 shadow-md backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-base font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-brand-600">
                        {sol.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                        {sol.shortDesc}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-600">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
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
