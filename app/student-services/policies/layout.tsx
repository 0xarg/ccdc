import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Student Policies",
  description:
    "Review student policies, standards, and institutional guidelines at Columbia College DC.",
  path: "/student-services/policies",
});

export default function StudentPoliciesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
