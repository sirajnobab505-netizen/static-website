import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  ChefHat,
  Cpu,
  MonitorSmartphone,
  QrCode,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import {
  BUSINESS_SOLUTIONS,
  CORE_MODULES,
  CRUCIAL_FEATURES,
  FAQS,
  INTEGRATIONS,
  PLATFORM_ARCHITECTURE,
  TESTIMONIALS,
} from "@/data/posData";
import { HeroSection } from "@/components/HeroSection";
import { VisualProductShowcase } from "@/components/VisualProductShowcase";
import { EcosystemTabs } from "@/components/EcosystemTabs";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";

const moduleIconMap = {
  MonitorSmartphone,
  ChefHat,
  Boxes,
  QrCode,
  BarChart3,
  Users,
};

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

      {/* 1. Hero Section with Live Interactive POS/Floor/KDS/Mushak Preview */}
      <HeroSection />

      {/* 2. Key Metrics & Trust Strip */}
      <section className="border-y border-slate-200/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
            {[
              { value: "100%", label: "Offline-First POS Uptime (Drift/SQLite)" },
              { value: "< 80ms", label: "Go WebSocket KDS Ticket Sync" },
              { value: "10 Modules", label: "Built-In Reports & BCG Menu Matrix" },
              { value: "EN & বাংলা", label: "Bilingual Staff UI & Kitchen Notes" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-slate-50 px-4 py-5">
                <div className="font-display text-3xl font-extrabold text-brand-600 sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-xs font-semibold text-slate-600 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 Visual 5-Card Hardware & Screen Showcase */}
      <VisualProductShowcase />

      {/* 3. Core 6 ERP Modules ("Keep Your Restaurant Flawless With RestoraPOS ERP") */}
      <section className="bg-slate-50/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              Complete ERP Ecosystem
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              6 Modular Powerhouses Built to Run Your Entire Restaurant
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every module in RestoraPOS ERP connects natively over one PostgreSQL &amp; Supabase Realtime data backbone — zero fragmented third-party add-ons.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_MODULES.map((mod) => {
              const Icon = moduleIconMap[mod.iconName];
              return (
                <article
                  key={mod.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-brand-300"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        {mod.category}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-extrabold text-slate-900 group-hover:text-brand-600">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {mod.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {mod.highlights.slice(0, 2).map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      href={`/modules/${mod.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition group-hover:gap-2.5"
                    >
                      Explore Module
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive 4-Step Platform Walkthrough */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              How It Works Together
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              From Table Order to Kitchen Bump to NBR VAT Audit — In Real Time
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore how each layer of RestoraPOS ERP eliminates manual errors, protects food margins, and speeds up table turns.
            </p>
          </div>

          <EcosystemTabs />
        </div>
      </section>

      {/* 5. Crucial Features Grid (12 Real Repo Capabilities) */}
      <section className="bg-subtle-grid border-y border-slate-200/80 bg-slate-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
                Crucial Features
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Built for Real Restaurant Pressure — Not Generic Retail
              </h2>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:border-brand-500 hover:text-brand-600"
            >
              View Full Feature Matrix
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CRUCIAL_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:border-brand-300 hover:shadow-soft"
              >
                <span className="inline-block rounded-md bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-700">
                  {feat.tag}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-slate-900">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bangladesh & Global Integrations + Multi-Platform Tech Architecture */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-300">
                <Cpu className="h-3.5 w-3.5" />
                Enterprise Architecture
              </span>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
                Engineered for Speed, Local Payments &amp; Zero Downtime
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Unlike legacy PHP templates that freeze during dinner rush, RestoraPOS ERP combines a Next.js Web ERP, Go 1.22 WebSocket backend, Flutter offline-first desktop/mobile apps, and PostgreSQL/Supabase Realtime sync.
              </p>

              <div className="mt-7 space-y-3">
                {PLATFORM_ARCHITECTURE.map((layer) => (
                  <div
                    key={layer.layer}
                    className="rounded-xl border border-slate-800 bg-slate-900/90 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white">{layer.layer}</span>
                      <span className="rounded bg-brand-500/20 px-2 py-0.5 text-[11px] font-semibold text-brand-300">
                        {layer.tech}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {layer.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">
                      Native Bangladesh &amp; Global Integrations
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      MFS verification, delivery aggregators, tax compliance &amp; thermal hardware
                    </p>
                  </div>
                  <ShieldCheck className="h-7 w-7 text-brand-400" />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {INTEGRATIONS.map((intg) => (
                    <div
                      key={intg.name}
                      className="rounded-xl border border-slate-800 bg-slate-950/90 p-3.5 transition hover:border-brand-500/60"
                    >
                      <span className="inline-block rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-brand-300">
                        {intg.badge}
                      </span>
                      <div className="mt-2 text-sm font-extrabold text-white">
                        {intg.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-400">
                        {intg.category}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Business Types ("No Matter What Type of Restaurant You Run") */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              Tailored By Concept
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Built for Every Restaurant Model — From Cafes to Multi-Branch Franchises
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_SOLUTIONS.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:-translate-y-1 hover:border-brand-400 hover:bg-white hover:shadow-soft"
              >
                <div>
                  <span className="inline-block rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold text-brand-700">
                    {sol.badge}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-brand-600">
                    {sol.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {sol.shortDesc}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                  See Workflow <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Transparent Dual-Currency Pricing Right on Homepage */}
      <section id="pricing" className="bg-mint-wash border-y border-slate-200/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              Transparent Pricing
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Simple Plans in BDT (৳) &amp; USD ($) — Scale As You Grow
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Start with a 14-day full-feature trial. Switch between monthly and annual billing or compare every module on our{" "}
              <Link href="/pricing" className="font-semibold text-brand-600 underline">
                full pricing page
              </Link>
              .
            </p>
          </div>

          <div className="mt-8">
            <PricingSection compact />
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              Customer Impact
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Trusted by High-Volume Restaurants &amp; Cloud Kitchens
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.author}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <div className="inline-block rounded-full bg-brand-100 px-2.5 py-0.5 text-[11px] font-bold text-brand-700">
                    {t.metric}
                  </div>
                  <div className="mt-2 text-sm font-extrabold text-slate-900">
                    {t.author}
                  </div>
                  <div className="text-xs text-slate-500">
                    {t.role}, {t.restaurant}
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Everything You Need to Know Before Switching
            </h2>
          </div>

          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 11. Pre-Footer High-Converting CTA Banner */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 via-brand-500 to-emerald-600 px-6 py-14 text-center text-white shadow-2xl sm:px-12">
            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold sm:text-4xl">
              Ready to Automate Billing, Kitchen KDS, Inventory &amp; NBR VAT?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-brand-50 sm:text-base">
              Book a 15-minute live walkthrough of RestoraPOS ERP tailored to your menu, hardware, and branch count — plus enjoy a 14-day free trial.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-brand-700 shadow-lg transition hover:bg-brand-50"
              >
                Book Free Live Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Compare Pricing Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
