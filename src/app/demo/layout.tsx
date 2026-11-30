import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Free Live Demo & 14-Day Trial",
  description:
    "Schedule a personalized 15-minute live walkthrough of RestoraPOS ERP and start your 14-day full-feature free trial with free menu onboarding.",
  alternates: { canonical: "/demo" },
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
