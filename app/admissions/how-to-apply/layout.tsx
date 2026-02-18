import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How to Apply",
  description:
    "Follow Columbia College DC application steps, admissions representative contacts, and required documents for enrollment.",
  path: "/admissions/how-to-apply",
});

export default function HowToApplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
