import type { Metadata } from "next";

export const siteConfig = {
  name: "Columbia College DC",
  shortName: "CCDC",
  description:
    "Columbia College DC offers career-focused associate degree and certificate programs, global education programs, and student support services.",
  url: "https://www.ccdc.edu",
  ogImage: "/logo.svg",
  locale: "en_US",
};

const toAbsoluteUrl = (path: string) => {
  if (!path.startsWith("/")) return `${siteConfig.url}/${path}`;
  return `${siteConfig.url}${path}`;
};

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export const pageMetadata = ({
  title,
  description,
  path,
  keywords,
}: PageMetaInput): Metadata => ({
  title,
  description,
  keywords,
  alternates: {
    canonical: path,
  },
  openGraph: {
    title,
    description,
    url: toAbsoluteUrl(path),
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [siteConfig.ogImage],
  },
});
