import type { MetadataRoute } from "next"
import { indexableProjects } from "./data/projects"
import { SITE_UPDATED, SITE_URL } from "@/lib/site"

const LEGAL_UPDATED = "2026-06-01"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_UPDATED)

  const projectPages: MetadataRoute.Sitemap = indexableProjects().map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: p.tier === "flagship" || p.fullstackGroup === "client" ? 0.9 : p.status === "live" || p.status === "completed" ? 0.7 : 0.5,
  }))

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...projectPages,
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(LEGAL_UPDATED),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(LEGAL_UPDATED),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ]
}
