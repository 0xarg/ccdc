import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Academic Calendar",
  description:
    "View Columbia College DC calendar events, academic deadlines, holidays, and program dates.",
  path: "/calendar",
});

export default function CalendarLayout({ children }: { children: React.ReactNode }) {
  return children;
}
