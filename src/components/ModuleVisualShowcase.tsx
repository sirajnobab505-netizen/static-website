import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  QrCode,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { CORE_MODULES } from "@/data/posData";

function ModulePreviewBanner({ slug }: { slug: string }) {
  switch (slug) {
    case "restaurant-pos-billing":
      return (
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 via-white to-slate-50 p-4 border border-slate-100">
          <Image
            src="/images/showcase/cloud-pos-billing.jpg"
            alt="Restaurant POS & Floor Operations Terminal"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-3 transition duration-300 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-brand-700 shadow-sm border border-brand-100">
            Offline-First Drift SQLite
          </span>
          <span className="absolute bottom-3 right-3 rounded-full bg-slate-900/90 px-2.5 py-1 text-[10px] font-bold text-white shadow">
            &lt; 3 sec Checkout
          </span>
        </div>
      );

    case "kitchen-kds-cds":
      return (
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-50 via-white to-slate-50 p-4 border border-slate-100">
          <Image
            src="/images/showcase/kds-system.jpg"
            alt="5-Station Kitchen Display System KDS"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-3 transition duration-300 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-brand-700 shadow-sm border border-brand-100">
            5 Kitchen Stations
          </span>
          <span className="absolute bottom-3 right-3 rounded-full bg-brand-600 px-2.5 py-1 text-[10px] font-bold text-white shadow">
            &lt; 80ms WebSocket
          </span>
        </div>
      );

    case "inventory-bom-purchasing":
      return (
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-amber-50/70 via-white to-brand-50/50 p-4 border border-slate-100">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-3.5 shadow-md transition duration-300 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                <Boxes className="h-4 w-4 text-brand-600" />
                Recipe BOM Auto-Deduction
              </span>
              <span className="rounded bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                Live Stock
              </span>
            </div>
            <div className="mt-2.5 space-y-2 text-[11px]">
              {[
                { item: "Chinigura Rice", qty: "42.5 kg", pct: "w-4/5", bar: "bg-brand-500" },
                { item: "Mutton (Kacchi Cut)", qty: "18.0 kg", pct: "w-3/5", bar: "bg-brand-500" },
                { item: "Pure Ghee (Low Alert)", qty: "2.4 kg", pct: "w-1/5", bar: "bg-rose-500" },
              ].map((row) => (
                <div key={row.item}>
                  <div className="flex justify-between font-semibold text-slate-700">
                    <span>{row.item}</span>
                    <span>{row.qty}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100">
                    <div className={`h-1.5 rounded-full ${row.pct} ${row.bar}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "online-ordering-qr-menu":
      return (
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-50/80 via-white to-pink-50/50 p-4 border border-slate-100">
          <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-md transition duration-300 group-hover:scale-[1.03]">
            <div className="flex-1 space-y-2">
              <div className="text-xs font-extrabold text-slate-900">
                Direct QR + Delivery Apps
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
                <span className="rounded-lg bg-brand-50 px-2 py-1.5 text-brand-700">
                  Direct Web (0%)
                </span>
                <span className="rounded-lg bg-pink-50 px-2 py-1.5 text-pink-700">
                  Foodpanda (28%)
                </span>
                <span className="rounded-lg bg-rose-50 px-2 py-1.5 text-rose-700">
                  Pathao (25%)
                </span>
                <span className="rounded-lg bg-emerald-50 px-2 py-1.5 text-emerald-700">
                  WhatsApp Bot
                </span>
              </div>
            </div>
            <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-slate-900 bg-white p-1.5">
              <QrCode className="h-12 w-12 text-slate-900" />
              <span className="text-[8px] font-bold text-slate-600">SCAN MENU</span>
            </div>
          </div>
        </div>
      );

    case "reports-bcg-nbr-finance":
      return (
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 via-white to-brand-50/60 p-4 border border-slate-100">
          <div className="grid w-full max-w-sm grid-cols-12 gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-md transition duration-300 group-hover:scale-[1.03]">
            <div className="col-span-7">
              <div className="flex items-center gap-1 text-[11px] font-extrabold text-slate-900">
                <TrendingUp className="h-3.5 w-3.5 text-brand-600" />
                BCG Matrix &amp; 10 Reports
              </div>
              <div className="mt-2.5 flex h-16 items-end gap-1.5">
                {[42, 60, 50, 78, 88, 100].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-t ${
                      i >= 4 ? "bg-brand-500" : "bg-brand-200"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-lg bg-slate-950 p-2.5 text-white">
              <div className="text-[9px] font-bold text-brand-400">NBR MUSHAK-6.3</div>
              <div className="text-sm font-extrabold">৳1,42,850</div>
              <div className="rounded bg-brand-500/20 px-1.5 py-0.5 text-center text-[9px] font-bold text-brand-300">
                Export .XLSX
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-50/70 via-white to-slate-100 p-4 border border-slate-100">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-3.5 shadow-md transition duration-300 group-hover:scale-[1.03]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-900">
                <Users className="h-4 w-4 text-brand-600" />
                HRM, RBAC &amp; Multi-Branch
              </span>
              <span className="inline-flex items-center gap-1 rounded bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                <ShieldCheck className="h-3 w-3" /> 5×17 RBAC
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="rounded-lg bg-slate-50 p-2">
                <div className="font-extrabold text-slate-900">30-Day</div>
                <div className="text-slate-500">Attendance</div>
              </div>
              <div className="rounded-lg bg-brand-50 p-2">
                <div className="font-extrabold text-brand-700">VIP CRM</div>
                <div className="text-brand-600">Loyalty Pts</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-2">
                <div className="font-extrabold text-slate-900">EN / বাংলা</div>
                <div className="text-slate-500">Multi-Tenant</div>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

export function ModuleVisualShowcase() {
  return (
    <section className="bg-slate-50/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Complete ERP Ecosystem
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Keep Your Restaurant Flawless With 6 Visual ERP Modules
          </h2>
          <p className="mt-3 text-base text-slate-600">
            See every core module at a glance — connected over one PostgreSQL &amp; Supabase Realtime backbone with zero fragmented add-ons.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {CORE_MODULES.map((mod) => (
            <article
              key={mod.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-soft transition duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl"
            >
              <div>
                {/* Rich Visual Header Preview */}
                <ModulePreviewBanner slug={mod.slug} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-700">
                    {mod.category}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {mod.metrics[0]?.value} {mod.metrics[0]?.label}
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-extrabold text-slate-900 group-hover:text-brand-600">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {mod.tagline}.
                </p>

                <ul className="mt-4 space-y-1.5">
                  {mod.highlights.slice(0, 2).map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                      <span className="line-clamp-1">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  href={`/modules/${mod.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition group-hover:gap-2.5"
                >
                  Know More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
