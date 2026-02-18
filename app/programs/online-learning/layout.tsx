import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Online Learning",
  description:
    "Learn about fully online and hybrid programs at Columbia College DC and how to access courses through Canvas.",
  path: "/programs/online-learning",
});

export default function OnlineLearningLayout({ children }: { children: React.ReactNode }) {
  return children;
}
