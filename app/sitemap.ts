import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { serviceSlugs } from "@/content/services";

/** Public routes for Google Search Console / indexing. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = [
    "",
    "/home-slider",
    "/projects",
    "/commercial",
    "/residential",
    "/services",
    "/about",
    "/quote",
    ...serviceSlugs.map((s) => `/services/${s}`),
  ];

  return base.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/projects" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/quote" || path === "/projects" ? 0.9 : 0.7,
  }));
}
