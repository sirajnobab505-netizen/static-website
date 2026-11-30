import Image from "next/image";
import Link from "next/link";
import { WifiOff, Cloud } from "lucide-react";

function CdsMonitorVisual() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-white px-3 py-2">
      {/* Monitor Bezel */}
      <div className="w-full max-w-[230px] overflow-hidden rounded-lg border-[4px] border-slate-900 bg-white shadow-md">
        <div className="grid grid-cols-12 text-[7px]">
          {/* Left Dark Sidebar */}
          <div className="col-span-3 bg-slate-900 p-1.5 text-slate-300">
            <div className="mb-1.5 h-2 w-6 rounded bg-brand-500" />
            <div className="space-y-1">
              <div className="h-1 w-full rounded bg-slate-700" />
              <div className="h-1 w-4/5 rounded bg-slate-700" />
              <div className="h-1 w-full rounded bg-brand-500/60" />
              <div className="h-1 w-3/4 rounded bg-slate-700" />
            </div>
          </div>
          {/* 3 Status Columns */}
          <div className="col-span-9 grid grid-cols-3 gap-1 p-1.5">
            <div>
              <div className="rounded bg-amber-500 px-1 py-0.5 text-center font-bold text-white">
                Preparing
              </div>
              <div className="mt-1 space-y-1">
                {["#104", "#105", "#106"].map((n) => (
                  <div
                    key={n}
                    className="rounded border border-slate-200 bg-slate-50 py-1 text-center font-extrabold text-slate-800"
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="rounded bg-brand-500 px-1 py-0.5 text-center font-bold text-white">
                Ready
              </div>
              <div className="mt-1 space-y-1">
                {["#101", "#102", "#103"].map((n) => (
                  <div
                    key={n}
                    className="rounded border border-brand-200 bg-brand-50 py-1 text-center font-extrabold text-brand-700"
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="rounded bg-slate-800 px-1 py-0.5 text-center font-bold text-white">
                Pickup
              </div>
              <div className="mt-1 space-y-1">
                {["#098", "#099"].map((n) => (
                  <div
                    key={n}
                    className="rounded border border-slate-200 bg-white py-1 text-center font-bold text-slate-500"
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Monitor Stand */}
      <div className="h-4 w-5 bg-gradient-to-b from-slate-700 to-slate-800" />
      <div className="h-1.5 w-16 rounded-full bg-slate-800 shadow-sm" />
    </div>
  );
}

function OfflineOnlinePosVisual() {
  return (
    <div className="flex h-full w-full items-end justify-center gap-2 bg-white px-3 py-3">
      {/* Dual-Screen Countertop POS */}
      <div className="flex flex-col items-center">
        <div className="w-[155px] overflow-hidden rounded-lg border-[4px] border-slate-900 bg-slate-50 shadow-md">
          <div className="flex items-center justify-between bg-slate-900 px-1.5 py-0.5 text-[6px] font-bold text-white">
            <span>RestoraPOS</span>
            <span className="inline-flex items-center gap-0.5 text-brand-400">
              <Cloud className="h-2 w-2" /> Synced
            </span>
          </div>
          <div className="grid grid-cols-12 gap-1 p-1.5">
            <div className="col-span-7 grid grid-cols-2 gap-1">
              {[
                "bg-amber-100",
                "bg-emerald-100",
                "bg-rose-100",
                "bg-sky-100",
              ].map((bg, i) => (
                <div key={i} className={`h-6 rounded ${bg} border border-black/5`} />
              ))}
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded bg-white p-1 border border-slate-200">
              <div className="space-y-0.5">
                <div className="h-1 w-full rounded bg-slate-200" />
                <div className="h-1 w-3/4 rounded bg-slate-200" />
              </div>
              <div className="rounded bg-brand-500 py-0.5 text-center text-[6px] font-bold text-white">
                ৳1,420
              </div>
            </div>
          </div>
        </div>
        {/* Stand + Printer Base */}
        <div className="h-2.5 w-6 bg-slate-300" />
        <div className="flex h-5 w-24 items-center justify-center rounded-b-lg rounded-t-sm border border-slate-200 bg-gradient-to-b from-slate-100 to-slate-200 shadow-sm">
          <div className="h-1 w-10 rounded-full bg-slate-400" />
        </div>
      </div>

      {/* Handheld Offline Flutter POS */}
      <div className="w-[54px] overflow-hidden rounded-xl border-2 border-slate-800 bg-white shadow-lg">
        <div className="flex items-center justify-center gap-0.5 bg-orange-500 py-1 text-[6px] font-bold text-white">
          <WifiOff className="h-2 w-2" /> Offline
        </div>
        <div className="space-y-1 p-1">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="h-4 rounded bg-amber-100" />
            <div className="h-4 rounded bg-emerald-100" />
            <div className="h-4 rounded bg-rose-100" />
            <div className="h-4 rounded bg-sky-100" />
          </div>
          <div className="rounded bg-brand-500 py-0.5 text-center text-[6px] font-bold text-white">
            PAY
          </div>
        </div>
      </div>
    </div>
  );
}

const SHOWCASE_ITEMS = [
  {
    title: "Cloud POS Billing",
    subtitle: "80mm/58mm & NBR Mushak-6.3",
    href: "/modules/restaurant-pos-billing",
    type: "image" as const,
    src: "/images/showcase/cloud-pos-billing.jpg",
    alt: "RestoraPOS ERP Cloud POS Billing Terminal and Mobile Handheld POS",
  },
  {
    title: "KDS System",
    subtitle: "5-Station Go WebSocket Kitchen",
    href: "/modules/kitchen-kds-cds",
    type: "image" as const,
    src: "/images/showcase/kds-system.jpg",
    alt: "RestoraPOS ERP Kitchen Display System KDS Monitor",
  },
  {
    title: "CDS (Customer Waiting Display)",
    subtitle: "Live Preparing & Ready Queue",
    href: "/modules/kitchen-kds-cds",
    type: "cds" as const,
  },
  {
    title: "Online/Offline POS",
    subtitle: "Flutter Drift/SQLite Auto-Sync",
    href: "/modules/restaurant-pos-billing",
    type: "offline" as const,
  },
  {
    title: "Multiple Payment System",
    subtitle: "bKash, Nagad, SSLCommerz & EDC",
    href: "/modules/reports-bcg-nbr-finance",
    type: "image" as const,
    src: "/images/showcase/multiple-payment-system.jpg",
    alt: "RestoraPOS ERP Multiple Payment System Terminal for bKash, Nagad, Rocket, SSLCommerz and Cards",
  },
];

export function VisualProductShowcase() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            At A Glance
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Everything Your Counter, Kitchen &amp; Guests See
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            One connected hardware-ready ecosystem — click any screen to explore how it works.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SHOWCASE_ITEMS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-soft transition duration-200 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-xl"
            >
              <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-contain p-1 transition duration-300 group-hover:scale-105"
                  />
                ) : item.type === "cds" ? (
                  <div className="h-full w-full transition duration-300 group-hover:scale-105">
                    <CdsMonitorVisual />
                  </div>
                ) : (
                  <div className="h-full w-full transition duration-300 group-hover:scale-105">
                    <OfflineOnlinePosVisual />
                  </div>
                )}
              </div>

              <h3 className="mt-4 text-base font-extrabold leading-snug text-slate-900 group-hover:text-brand-600">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {item.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
