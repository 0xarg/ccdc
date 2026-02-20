import type { MetadataRoute } from "next";
import { programs } from "@/lib/cms/content";
import { siteConfig } from "@/lib/seo";
import { newsEvents } from "@/data/newsEvents";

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
  "/news-events",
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

  const newsEventEntries: MetadataRoute.Sitemap = newsEvents.map((item) => ({
    url: `${siteConfig.url}/news-events/${item.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticEntries, ...programEntries, ...newsEventEntries];
}
