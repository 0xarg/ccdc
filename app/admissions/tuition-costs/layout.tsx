import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tuition & Costs",
  description:
    "Review tuition rates, additional fees, cancellation policy, and payment-related information for Columbia College DC programs.",
  path: "/admissions/tuition-costs",
});

export default function TuitionCostsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
