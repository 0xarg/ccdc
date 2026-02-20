import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "International Admissions",
  description:
    "Review international admissions requirements at Columbia College DC, including F-1 and J-1 pathways.",
  path: "/admissions/international-admissions",
});

export default function InternationalAdmissionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
