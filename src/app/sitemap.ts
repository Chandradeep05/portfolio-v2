import type { MetadataRoute } from "next";
import { FEATURED_PROJECTS } from "@/data/projects";
import { getConfiguredSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getConfiguredSiteUrl() ?? "http://localhost:3000";

  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...FEATURED_PROJECTS.map((project) => ({
      url: `${baseUrl}${project.route}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
