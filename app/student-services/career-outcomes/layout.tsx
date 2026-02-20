import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Career Outcomes",
  description:
    "Explore Columbia College DC alumni outcomes, employer placements, and graduate success stories.",
  path: "/student-services/career-outcomes",
});

export default function CareerOutcomesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
