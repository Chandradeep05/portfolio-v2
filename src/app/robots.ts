import type { MetadataRoute } from "next";
import { getConfiguredSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const configuredBaseUrl = getConfiguredSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    ...(configuredBaseUrl ? { sitemap: `${configuredBaseUrl}/sitemap.xml` } : {}),
  };
}
