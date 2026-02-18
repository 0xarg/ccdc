import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAFSA & FAQ",
  description:
    "Find FAFSA guidance and frequently asked questions for prospective and current Columbia College DC students.",
  path: "/admissions/fafsa-faq",
});

export default function FafsaFaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
