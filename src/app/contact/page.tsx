"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Contact &amp; Sales
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-900">
            Talk to Our Restaurant Tech Specialists
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Need help with hardware setup, NBR Mushak-6.3 configuration, or multi-branch franchise pricing? Reach out directly.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {siteConfig.offices.map((office) => (
              <div
                key={office.country}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <MapPin className="h-4.5 w-4.5 text-brand-600" />
                  {office.country}
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{office.address}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{office.hours}</p>
              </div>
            ))}

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-600" />
                <span className="font-semibold text-slate-800">{siteConfig.phoneBD}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-600" />
                <a href={`mailto:${siteConfig.email}`} className="font-semibold text-slate-800 hover:text-brand-600">
                  {siteConfig.email}
                </a>
              </div>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-600"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp Now
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
              {sent ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-brand-500" />
                  <h2 className="mt-3 text-xl font-extrabold text-slate-900">
                    Message Sent Successfully
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Our sales team will reply within 1 business hour.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Full name"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+880 17XX-XXXXXX"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="owner@restaurant.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      How can we help? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your restaurant, number of branches, or required integrations..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-slate-900 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-600"
                  >
                    Send Inquiry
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
