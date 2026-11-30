"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChefHat,
  MonitorSmartphone,
  QrCode,
} from "lucide-react";

const TABS = [
  {
    id: "pos",
    label: "1. POS & Floor Operations",
    icon: MonitorSmartphone,
    headline: "Sub-Second Billing That Never Stops — Even Offline",
    description:
      "Run Web POS or native Flutter apps on Windows, Android, and tablets. Manage visual floor zones, split bills, merge tables, verify bKash/Nagad/Rocket TrxIDs, and protect cash drawers with Manager PIN void audits.",
    bullets: [
      "Offline-first Drift/SQLite local DB with automatic Supabase Realtime sync",
      "Visual floor zones with Vacant, Occupied, Reserved, Billing & Cleaning states",
      "4 thermal receipt layouts: 80mm, 58mm, NBR Mushak-6.3 & Modern QR Brand",
      "4-digit staff PIN fast switch + end-of-shift cash drawer Z-Reports",
    ],
    href: "/modules/restaurant-pos-billing",
    statTitle: "Shift Cash Drawer Z-Report",
    stats: [
      { k: "Cash Collected", v: "৳64,200" },
      { k: "bKash / Nagad / Rocket", v: "৳51,850" },
      { k: "City / BRAC Card POS", v: "৳26,800" },
      { k: "Drawer Variance", v: "৳0.00 (Matched)" },
    ],
  },
  {
    id: "kds",
    label: "2. Kitchen KDS, CDS & BOM",
    icon: ChefHat,
    headline: "Sync Waiters, Chefs & Inventory to the Gram",
    description:
      "Route orders instantaneously over Go WebSockets to 5 kitchen stations, show live totals on Customer Display Screens (CDS), and deduct raw ingredients automatically using Recipe Bill of Materials (BOM).",
    bullets: [
      "Dedicated queues for Main Kitchen, Grill, Bar, Dessert & Fry with audio alerts",
      "Bilingual Bangla & English kitchen notes for zero preparation mistakes",
      "Automated Recipe BOM stock deduction & real-time low-stock alerts",
      "Built-in Kitchen Waste & Spoilage log tied directly to food margin reports",
    ],
    href: "/modules/kitchen-kds-cds",
    statTitle: "Live Kitchen & Stock Telemetry",
    stats: [
      { k: "WebSocket Broadcast", v: "< 80ms" },
      { k: "Routed Stations", v: "5 Active" },
      { k: "Auto BOM Deduction", v: "Enabled" },
      { k: "Low-Stock Alerts", v: "2 Items Flagged" },
    ],
  },
  {
    id: "omni",
    label: "3. Online, QR & Delivery",
    icon: QrCode,
    headline: "Own Direct Orders & Track Every Delivery App Commission",
    description:
      "Launch your SEO-friendly Next.js online ordering portal with live order tracking, QR table ordering, WhatsApp order alerts, and exact commission tracking for Foodpanda, Pathao Food, and HungryNaki.",
    bullets: [
      "Commission-free branded storefront with menu search, Halal tags & live tracking",
      "QR table self-ordering that sends tickets directly to POS & Kitchen KDS",
      "Automatic net payout calculator for Foodpanda (28%), Pathao (25%) & HungryNaki (20%)",
      "WhatsApp ordering & instant digital receipt delivery to guests",
    ],
    href: "/modules/online-ordering-qr-menu",
    statTitle: "Channel Profitability Snapshot",
    stats: [
      { k: "Direct Web & QR Orders", v: "0% Commission" },
      { k: "Foodpanda Net Audit", v: "28% Fee Tracked" },
      { k: "Pathao Food Net Audit", v: "25% Fee Tracked" },
      { k: "HungryNaki Net Audit", v: "20% Fee Tracked" },
    ],
  },
  {
    id: "reports",
    label: "4. 10-Module Reports & VAT",
    icon: BarChart3,
    headline: "Boardroom Analytics, BCG Menu Matrix & NBR Compliance",
    description:
      "Replace scattered spreadsheets with 10 specialized restaurant reports, 1-click Excel (.xlsx) export, Due Register (বাকি খাতা), Daily Income/Expense P&L, and full Bangladesh NBR Mushak-6.3 VAT compliance.",
    bullets: [
      "BCG Menu Matrix plotting dish popularity vs. profit margin (Stars to Dogs)",
      "Digital Due Register (বাকি খাতা) for corporate accounts & VIP credit tabs",
      "Waiter Performance, Food Margin, Waste, Purchase & Void Audit reports",
      "1-click Excel (.xlsx) export + inclusive/exclusive VAT, SD & Service Charge",
    ],
    href: "/modules/reports-bcg-nbr-finance",
    statTitle: "Executive Intelligence Suite",
    stats: [
      { k: "Built-In Reports", v: "10 Modules" },
      { k: "Spreadsheet Export", v: "1-Click .xlsx" },
      { k: "Tax Format", v: "NBR Mushak-6.3" },
      { k: "RBAC Security", v: "5 Roles × 17" },
    ],
  },
] as const;

export function EcosystemTabs() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]["id"]>("pos");
  const current = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <div className="mt-10">
      {/* Tab Headers */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4" role="tablist">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-bold transition ${
                isActive
                  ? "border-brand-500 bg-brand-500 text-white shadow-glow"
                  : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/50"
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${isActive ? "text-white" : "text-brand-500"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Panel */}
      <div className="mt-6 grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {current.headline}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {current.description}
          </p>

          <ul className="mt-6 space-y-3">
            {current.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <Link
              href={current.href}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-600"
            >
              Deep-Dive Into This Module
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
                {current.statTitle}
              </span>
              <span className="rounded-full bg-brand-500/20 px-2.5 py-0.5 text-[10px] font-bold text-brand-300">
                Live Module
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {current.stats.map((row) => (
                <div
                  key={row.k}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm"
                >
                  <span className="text-slate-400">{row.k}</span>
                  <span className="font-bold text-white">{row.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
