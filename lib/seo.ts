import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

/**
 * Build per-page Metadata for App Router pages.
 * Enables Google indexing with title, description, canonical, and Open Graph.
 */
export function pageMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const fullTitle = title.includes(siteConfig.shortName)
    ? title
    : `${title} | ${siteConfig.shortName}`;

  return {
    title: fullTitle,
    description,
    // Production pages are indexable; 404 stays noindex.
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_CA",
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/media/hero-poster.webp`,
          width: 1920,
          height: 1080,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

/** Organization JSON-LD for the root layout (rich results). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
  };
}
