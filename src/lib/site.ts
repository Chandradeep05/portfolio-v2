/**
 * Resolves the configured public site URL from explicit environment configuration
 * (`NEXT_PUBLIC_SITE_URL`) or automatic Vercel deployment variables, avoiding invented domains.
 */
export function getConfiguredSiteUrl(): string | null {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/\/+$/, "")}`;
  }

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) {
    return `https://${vercelPreview.replace(/\/+$/, "")}`;
  }

  return null;
}

export function getMetadataBaseUrl(): URL {
  return new URL(getConfiguredSiteUrl() ?? "http://localhost:3000");
}
