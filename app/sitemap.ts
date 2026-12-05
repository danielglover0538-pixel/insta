
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://insta-42j6-eight.vercel.app";

  const pages = [
    "",
    "/about",
    "/privacy",
    "/terms",
    "/contact",
  ];

  return pages.map((page) => ({
    url: `${siteUrl.replace(/\/$/, "")}${page}`,
    lastModified: "2026-12-05",
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.5,
  }));
}
