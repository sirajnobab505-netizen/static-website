import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Sales & Support",
  description:
    "Contact RestoraPOS ERP sales and onboarding teams in Dhaka (Bangladesh) and Dubai (Global) via phone, email, or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
