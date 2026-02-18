import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Alumni",
  description:
    "Explore alumni outcomes and success stories from Columbia College DC graduates.",
  path: "/alumni",
});

export default function AlumniLayout({ children }: { children: React.ReactNode }) {
  return children;
}
