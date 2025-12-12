import type { MetadataRoute } from "next"

import { profile, projects } from "@/data/profile"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.website.replace(/\/+$/, "")
  const now = new Date()

  const staticRoutes = ["", "/projects", "/about", "/resume", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
  }))

  const projectRoutes = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: now,
  }))

  return [...staticRoutes, ...projectRoutes]
}
