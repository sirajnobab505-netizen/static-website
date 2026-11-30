import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { BUSINESS_SOLUTIONS, CORE_MODULES } from "@/data/posData";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteConfig.url}/features`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/demo`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteConfig.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const moduleRoutes: MetadataRoute.Sitemap = CORE_MODULES.map((m) => ({
    url: `${siteConfig.url}/modules/${m.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const solutionRoutes: MetadataRoute.Sitemap = BUSINESS_SOLUTIONS.map((s) => ({
    url: `${siteConfig.url}/solutions/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...moduleRoutes, ...solutionRoutes];
}
