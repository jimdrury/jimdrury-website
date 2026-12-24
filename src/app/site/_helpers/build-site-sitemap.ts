import type { MetadataRoute } from "next";
import { getStaticPagePath, SITE_ORIGIN } from "@/lib/seo";

const REQUIRED_SITE_PATHS = ["/projects", "/contact"] as const;

export const buildSiteSitemap = (
  params: { slug: string[] }[],
): MetadataRoute.Sitemap => {
  const entries: MetadataRoute.Sitemap = params.map(({ slug }) => {
    const path = getStaticPagePath(slug);
    const isHome = path === "/";

    return {
      url: `${SITE_ORIGIN}${path}`,
      changeFrequency: isHome ? "weekly" : "monthly",
      priority: isHome ? 1 : 0.9,
    };
  });

  const seen = new Set(entries.map((entry) => entry.url));
  for (const path of REQUIRED_SITE_PATHS) {
    const url = `${SITE_ORIGIN}${path}`;
    if (!seen.has(url)) {
      entries.push({
        url,
        changeFrequency: "monthly",
        priority: 0.9,
      });
    }
  }

  return entries;
};
