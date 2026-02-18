import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Global Education Programs",
  description:
    "Discover Columbia College DC global education opportunities, including J-1 pathways and international student options.",
  path: "/programs/global-education",
});

export default function GlobalEducationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
