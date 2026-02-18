import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Faculty",
  description:
    "Meet the Columbia College DC faculty and learn about their industry and teaching expertise across disciplines.",
  path: "/programs/faculty",
});

export default function FacultyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
