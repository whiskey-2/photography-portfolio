import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/projects";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/projects`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];

  const slugs = await getAllSlugs();
  const projectEntries: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${SITE_URL}/projects/${slug}`,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...base, ...projectEntries];
}
