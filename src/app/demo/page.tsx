"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, ShieldCheck, Sparkles } from "lucide-react";

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    restaurant: "",
    phone: "",
    email: "",
    businessType: "Fine Dining Restaurant",
    outlets: "1 Outlet",
  });

  return (
    <section className="bg-mint-wash py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Value Prop */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              14-Day Free Trial + Live Walkthrough
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-5xl">
              See RestoraPOS ERP Running With Your Own Menu
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Book a 15-minute live walkthrough with our onboarding team. We will show you offline billing, kitchen screens, NBR Mushak-6.3 VAT receipts, bKash/Nagad checkout, and daily profit reports using your own menu.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Clock,
                  title: "Go Live in Under 24 Hours",
                  desc: "We import your menu items, categories, recipes, and tax settings for free.",
                },
                {
                  icon: ShieldCheck,
                  title: "No Credit Card Required",
                  desc: "Test billing, kitchen screens, inventory, and online ordering risk-free for 14 days.",
                },
                {
                  icon: CheckCircle2,
                  title: "Hardware & Printer Check Included",
                  desc: "Verify compatibility with your existing 80mm/58mm thermal printers and tablets.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">{title}</h2>
                    <p className="mt-0.5 text-xs text-slate-600">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                    Your Demo Is Confirmed!
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Thanks, <span className="font-bold text-slate-900">{form.name}</span>. Our onboarding engineer will contact you on{" "}
                    <span className="font-bold text-slate-900">{form.phone}</span> shortly to launch your 14-day sandbox for{" "}
                    <span className="font-bold text-slate-900">{form.restaurant}</span>.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Schedule Your Personalized Demo
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Restaurant Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Grand Feast"
                        value={form.restaurant}
                        onChange={(e) => setForm({ ...form, restaurant: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+880 17XX-XXXXXX"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="you@restaurant.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Restaurant Type
                      </label>
                      <select
                        value={form.businessType}
                        onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      >
                        <option>Fine Dining Restaurant</option>
                        <option>Cloud / Ghost Kitchen</option>
                        <option>Quick Service (QSR)</option>
                        <option>Cafe / Coffee Shop</option>
                        <option>Bakery &amp; Confectionery</option>
                        <option>Biryani / Kacchi House</option>
                        <option>Franchise / Multi-Branch</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Outlets
                      </label>
                      <select
                        value={form.outlets}
                        onChange={(e) => setForm({ ...form, outlets: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      >
                        <option>1 Outlet</option>
                        <option>2 – 5 Outlets</option>
                        <option>6 – 15 Outlets</option>
                        <option>15+ Outlets</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-brand-500 px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-brand-600"
                  >
                    Book My Free Demo &amp; 14-Day Trial
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
