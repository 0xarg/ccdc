import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Admissions & Tuition",
  description:
    "Start your enrollment journey at Columbia College DC with admissions requirements, forms, tuition, and student funding resources.",
  path: "/admissions",
});

export default function AdmissionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
