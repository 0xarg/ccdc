import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Graduation Requirements",
  description:
    "Review graduation requirements at Columbia College DC, including the SCI form and student satisfaction surveys.",
  path: "/student-services/graduation-requirements",
});

export default function GraduationRequirementsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
