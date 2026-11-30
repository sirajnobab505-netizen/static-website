import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS_SOLUTIONS, CORE_MODULES } from "@/data/posData";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Offices */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-lg font-extrabold text-white">
                R
              </div>
              <div>
                <span className="block font-display text-lg font-extrabold text-white">
                  Restora<span className="text-brand-400">POS</span> ERP
                </span>
                <span className="block text-xs text-slate-400">
                  Enterprise Restaurant Management Ecosystem
                </span>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Billing, kitchen screens, inventory, accounts and online ordering in one system — built for restaurants, cafes, cloud kitchens and multi-branch chains in Bangladesh.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              {siteConfig.offices.map((office) => (
                <div key={office.country} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <div>
                    <span className="font-semibold text-white">{office.country}: </span>
                    <span className="text-slate-400">{office.address}</span>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  {siteConfig.phoneBD} &bull; {siteConfig.phoneGlobal}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-400">
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          {/* Product Modules */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              ERP Modules
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CORE_MODULES.map((mod) => (
                <li key={mod.slug}>
                  <Link
                    href={`/modules/${mod.slug}`}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {mod.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Types */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              Business Types
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {BUSINESS_SOLUTIONS.map((sol) => (
                <li key={sol.slug}>
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {sol.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/features" className="text-slate-400 transition hover:text-white">
                  All Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-slate-400 transition hover:text-white">
                  Pricing (BDT &amp; USD)
                </Link>
              </li>
              <li>
                <Link href="/demo" className="text-slate-400 transition hover:text-white">
                  Book Live Demo
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 transition hover:text-white">
                  Contact Sales
                </Link>
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-brand-400">
                <ShieldCheck className="h-4 w-4" />
                NBR Mushak-6.3 Ready
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                Compliant with Bangladesh VAT, SD, Service Charge &amp; BIN reporting.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pb-4 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="pr-14 sm:pr-16">
            Fast, reliable restaurant software &bull; Bilingual English &amp; বাংলা Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
