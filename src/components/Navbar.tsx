"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  MonitorSmartphone,
  ChefHat,
  Boxes,
  QrCode,
  BarChart3,
  Users,
} from "lucide-react";
import { BUSINESS_SOLUTIONS, CORE_MODULES } from "@/data/posData";
import { useDemoModal } from "./DemoModalContext";

const iconMap = {
  MonitorSmartphone,
  ChefHat,
  Boxes,
  QrCode,
  BarChart3,
  Users,
};

export function Navbar() {
  const { openDemoModal } = useDemoModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"products" | "solutions" | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5" aria-label="RestoraPOS ERP Home">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-lg font-extrabold text-white shadow-glow">
            R
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg font-extrabold tracking-tight text-slate-900">
              Restora<span className="text-brand-500">POS</span>
              <span className="ml-1.5 rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-700">
                ERP
              </span>
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Ultimate Restaurant Automation
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {/* Products Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("products")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "products" ? null : "products")}
              className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-600"
            >
              Products
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openMenu === "products" ? "rotate-180 text-brand-600" : ""
                }`}
              />
            </button>

            {openMenu === "products" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-[680px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                      RestoraPOS ERP Core Modules
                    </span>
                    <Link
                      href="/features"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-brand-600"
                    >
                      Explore all features <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {CORE_MODULES.map((mod) => {
                      const Icon = iconMap[mod.iconName];
                      return (
                        <Link
                          key={mod.slug}
                          href={`/modules/${mod.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-brand-50/70"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                            <Icon className="h-4.5 w-4.5" />
                          </span>
                          <div>
                            <div className="text-sm font-bold text-slate-900 group-hover:text-brand-700">
                              {mod.shortTitle}
                            </div>
                            <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                              {mod.tagline}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Business Types Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("solutions")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "solutions" ? null : "solutions")}
              className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-600"
            >
              Business Types
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openMenu === "solutions" ? "rotate-180 text-brand-600" : ""
                }`}
              />
            </button>

            {openMenu === "solutions" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-[620px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
                  <div className="mb-3 border-b border-slate-100 pb-2.5 text-xs font-bold uppercase tracking-wider text-brand-600">
                    Tailored For Every Hospitality Vertical
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {BUSINESS_SOLUTIONS.map((sol) => (
                      <Link
                        key={sol.slug}
                        href={`/solutions/${sol.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="group rounded-xl p-2.5 transition hover:bg-brand-50/70"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-900 group-hover:text-brand-700">
                            {sol.name}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 group-hover:bg-brand-100 group-hover:text-brand-700">
                            {sol.badge}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                          {sol.shortDesc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/features"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-600"
          >
            Features
          </Link>
          <Link
            href="/pricing"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-600"
          >
            Pricing
          </Link>
          <Link
            href="/contact"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-600"
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/demo"
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Live Demo
          </Link>
          <button
            type="button"
            onClick={() => openDemoModal("14-Day Free Trial")}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-600"
          >
            Free Trial
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 lg:hidden">
          <div className="space-y-4">
            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-600">
                Core Modules
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {CORE_MODULES.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/modules/${m.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-brand-50"
                  >
                    {m.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-600">
                Quick Links
              </div>
              <div className="flex flex-col gap-1">
                <Link
                  href="/features"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-brand-50"
                >
                  All Features &amp; Reports
                </Link>
                <Link
                  href="/pricing"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-brand-50"
                >
                  Pricing (BDT / USD)
                </Link>
                <Link
                  href="/demo"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-brand-50"
                >
                  Book Live Demo
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-brand-50"
                >
                  Contact Sales
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDemoModal("14-Day Free Trial");
              }}
              className="w-full rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-glow"
            >
              Start 14-Day Free Trial
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
