import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { BUSINESS_SOLUTIONS, CORE_MODULES } from "@/data/posData";

export function generateStaticParams() {
  return BUSINESS_SOLUTIONS.map((sol) => ({ slug: sol.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = BUSINESS_SOLUTIONS.find((s) => s.slug === slug);
  if (!sol) return {};
  return {
    title: `${sol.name} POS Software`,
    description: `${sol.heroSubtitle} ${sol.shortDesc}`,
    alternates: { canonical: `/solutions/${sol.slug}` },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = BUSINESS_SOLUTIONS.find((s) => s.slug === slug);
  if (!sol) notFound();

  const recommended = CORE_MODULES.filter((m) =>
    sol.recommendedModules.includes(m.slug)
  );

  return (
    <div>
      <section className="bg-mint-wash border-b border-slate-200/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>

          <div className="mt-5 max-w-3xl">
            <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
              {sol.badge} Solution
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl">
              RestoraPOS ERP for {sol.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {sol.heroSubtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-glow hover:bg-brand-600"
              >
                Get Tailored Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:border-brand-500"
              >
                See Plans (BDT / USD)
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Challenges */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-lg font-extrabold text-slate-900">
                  Common {sol.name} Bottlenecks We Solve
                </h2>
                <ul className="mt-4 space-y-3">
                  {sol.challenges.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-500" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Key Benefits */}
            <div className="space-y-4 lg:col-span-7">
              <h2 className="text-2xl font-extrabold text-slate-900">
                How RestoraPOS ERP Streamlines Your Workflow
              </h2>
              {sol.keyBenefits.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                >
                  <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <CheckCircle2 className="h-5 w-5 text-brand-500" />
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Modules */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Recommended Modules for {sol.name}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {recommended.map((mod) => (
                <Link
                  key={mod.slug}
                  href={`/modules/${mod.slug}`}
                  className="group rounded-2xl border border-slate-200 p-5 transition hover:border-brand-400 hover:shadow-soft"
                >
                  <div className="text-base font-extrabold text-slate-900 group-hover:text-brand-600">
                    {mod.title}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {mod.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                    Explore Module <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
