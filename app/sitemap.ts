
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!siteUrl) {
    return [];
  }

  const pages = [
    "",
    "/about",
    "/privacy",
    "/terms",
    "/contact",
  ];

  return pages.map((page) => ({
    url: `${siteUrl.replace(/\/$/, "")}${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.5,
  }));
}
