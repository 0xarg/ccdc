import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Program Finder",
  description:
    "Search Columbia College DC programs by study type, start dates, career path, and online availability.",
  path: "/programs/finder",
});

export default function ProgramFinderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
