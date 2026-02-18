import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Programs",
  description:
    "Explore Columbia College DC academic programs, including associate degrees, certificates, global education, online learning, and faculty.",
  path: "/programs",
});

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
