import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Student Services",
  description:
    "Access Columbia College DC student services including support resources, campus information, and student success tools.",
  path: "/student-services",
});

export default function StudentServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
