import type { Metadata } from "next";
import { Source_Sans_3, Crimson_Pro, Oswald } from 'next/font/google';
import "./globals.css";
import { siteConfig } from "@/lib/seo";

const sans = Source_Sans_3({ subsets: ['latin'], variable: '--font-sans' });
const serif = Crimson_Pro({ subsets: ['latin'], variable: '--font-serif' });
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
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
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const videoUrl =
    "https://pub-fb6fab5030804954ab86da323c27d523.r2.dev/ccdc_draft_1_lowbitrate_1080.mp4";

  return (
    <html lang="en">
      <head>
        {/* Preconnect to R2 CDN for faster video connection */}
        <link rel="preconnect" href="https://pub-fb6fab5030804954ab86da323c27d523.r2.dev" />
        <link rel="dns-prefetch" href="https://pub-fb6fab5030804954ab86da323c27d523.r2.dev" />
        {/* Preload hero video - starts download before React hydrates */}
        <link rel="preload" href={videoUrl} as="video" type="video/mp4" />
      </head>
      <body
        className={`${sans.variable} ${serif.variable} ${oswald.variable} antialiased `}
      >
        {children}
      </body>
    </html>
  );
}
