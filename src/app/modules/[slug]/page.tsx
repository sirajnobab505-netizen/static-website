import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CORE_MODULES } from "@/data/posData";

export function generateStaticParams() {
  return CORE_MODULES.map((mod) => ({ slug: mod.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mod = CORE_MODULES.find((m) => m.slug === slug);
  if (!mod) return {};
  return {
    title: mod.title,
    description: mod.description,
    alternates: { canonical: `/modules/${mod.slug}` },
  };
}

export default async function ModuleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = CORE_MODULES.find((m) => m.slug === slug);
  if (!mod) notFound();

  const otherModules = CORE_MODULES.filter((m) => m.slug !== mod.slug).slice(0, 3);

  return (
    <div>
      <section className="bg-mint-wash border-b border-slate-200/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/features"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Features
          </Link>

          <div className="mt-5 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
                {mod.packageName} &bull; {mod.category}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl">
                {mod.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {mod.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-glow hover:bg-brand-600"
                >
                  Book Live Walkthrough <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-brand-500"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                <h2 className="text-sm font-bold uppercase tracking-wider text-brand-600">
                  Key Performance Benchmarks
                </h2>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {mod.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl bg-slate-50 p-3 text-center">
                      <div className="font-display text-lg font-extrabold text-slate-900">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{m.label}</div>
                    </div>
                  ))}
                </div>
                <ul className="mt-6 space-y-2.5">
                  {mod.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep-Dive Capabilities */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            What&apos;s Included in {mod.shortTitle}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {mod.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <h3 className="text-lg font-extrabold text-slate-900">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.detail}</p>
              </div>
            ))}
          </div>

          {/* Related Modules */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <h3 className="text-xl font-extrabold text-slate-900">
              Explore Other RestoraPOS ERP Modules
            </h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {otherModules.map((other) => (
                <Link
                  key={other.slug}
                  href={`/modules/${other.slug}`}
                  className="group rounded-2xl border border-slate-200 p-5 transition hover:border-brand-400 hover:shadow-soft"
                >
                  <div className="text-base font-extrabold text-slate-900 group-hover:text-brand-600">
                    {other.shortTitle}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">{other.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
