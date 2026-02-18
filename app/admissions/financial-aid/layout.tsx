import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Financial Aid",
  description:
    "Learn about financial aid options, eligibility, and student funding support at Columbia College DC.",
  path: "/admissions/financial-aid",
});

export default function FinancialAidLayout({ children }: { children: React.ReactNode }) {
  return children;
}
