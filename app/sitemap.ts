import type { MetadataRoute } from "next";
import { programs } from "@/lib/cms/content";
import { siteConfig } from "@/lib/seo";

const staticRoutes = [
  "/",
  "/about",
  "/about/accreditation",
  "/about/mou",
  "/admissions",
  "/admissions/tuition-costs",
  "/admissions/how-to-apply",
  "/admissions/financial-aid",
  "/admissions/fafsa-faq",
  "/programs",
  "/programs/finder",
  "/programs/global-education",
  "/programs/online-learning",
  "/programs/faculty",
  "/student-services",
  "/student-services/policies",
  "/calendar",
  "/contact",
  "/alumni",
  "/privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));

  const programEntries: MetadataRoute.Sitemap = programs.map((program) => ({
    url: `${siteConfig.url}/program/${program.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...programEntries];
}
