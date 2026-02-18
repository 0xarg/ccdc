import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Memorandum of Understanding",
  description:
    "Explore Columbia College DC partner institutions and memorandum of understanding (MOU) collaborations.",
  path: "/about/mou",
});

export default function AboutMouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
