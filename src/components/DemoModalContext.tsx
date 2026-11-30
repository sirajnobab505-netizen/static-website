"use client";

import React, { createContext, useContext, useState } from "react";
import { CheckCircle2, Sparkles, X } from "lucide-react";

interface DemoModalContextValue {
  openDemoModal: (planName?: string) => void;
  closeDemoModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue>({
  openDemoModal: () => {},
  closeDemoModal: () => {},
});

export function useDemoModal() {
  return useContext(DemoModalContext);
}

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>("Pro Plan");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    restaurant: "",
    phone: "",
    email: "",
    outlets: "1 Outlet",
  });

  const openDemoModal = (planName?: string) => {
    if (planName) setSelectedPlan(planName);
    setSubmitted(false);
    setIsOpen(true);
  };

  const closeDemoModal = () => setIsOpen(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <DemoModalContext.Provider value={{ openDemoModal, closeDemoModal }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          onClick={closeDemoModal}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 bg-brand-50/70 px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 id="demo-modal-title" className="text-base font-bold text-slate-900">
                    Book Your Free Live Demo
                  </h3>
                  <p className="text-xs text-slate-600">
                    Includes 14-day full access &bull; {selectedPlan}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDemoModal}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">
                    Demo Request Received!
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you, <span className="font-semibold text-slate-900">{formData.name || "there"}</span>. Our RestoraPOS ERP specialist will reach out via WhatsApp/Phone within 30 minutes to set up your live sandbox for{" "}
                    <span className="font-semibold text-slate-900">{formData.restaurant || "your restaurant"}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={closeDemoModal}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
                  >
                    Back to Website
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Tanvir Ahmed"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Restaurant / Brand Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Grand Feast Dining"
                        value={formData.restaurant}
                        onChange={(e) => setFormData({ ...formData, restaurant: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+880 17XX-XXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700">
                        Work Email
                      </label>
                      <input
                        type="email"
                        placeholder="owner@restaurant.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Number of Outlets
                    </label>
                    <select
                      value={formData.outlets}
                      onChange={(e) => setFormData({ ...formData, outlets: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    >
                      <option>1 Outlet</option>
                      <option>2 – 5 Outlets</option>
                      <option>6 – 15 Outlets</option>
                      <option>15+ Franchise / Enterprise</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-600"
                  >
                    Schedule Free Demo &amp; 14-Day Trial
                  </button>

                  <p className="text-center text-xs text-slate-500">
                    No credit card required &bull; Includes live POS, KDS &amp; Mushak-6.3 walkthrough
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </DemoModalContext.Provider>
  );
}
