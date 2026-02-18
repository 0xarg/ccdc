import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Accreditation & Affiliations",
  description:
    "View Columbia College DC accreditations, approvals, and institutional affiliations.",
  path: "/about/accreditation",
});

export default function AboutAccreditationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
