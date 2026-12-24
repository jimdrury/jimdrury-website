import type { MetadataRoute } from "next";
import { getArticleCanonicalUrl, SITE_ORIGIN } from "@/lib/seo";
import type { BlogStory } from "@/storyblok/blog-listings-utils";

const REQUIRED_TAG_ARCHIVES = [
  "agents",
  "mcp",
  "typescript",
  "ai",
  "nextjs",
] as const;

const storyLastModified = (story: BlogStory): string | undefined => {
  const contentUpdated =
    typeof story.content.updated_at === "string"
      ? story.content.updated_at
      : undefined;
  const contentPublished =
    typeof story.content.published_at === "string"
      ? story.content.published_at
      : undefined;

  return (
    contentUpdated ?? contentPublished ?? story.first_published_at ?? undefined
  );
};

const laterDate = (
  left: string | undefined,
  right: string | undefined,
): string | undefined => {
  if (!left) {
    return right;
  }
  if (!right) {
    return left;
  }
  return left >= right ? left : right;
};

export const buildBlogSitemap = (
  stories: readonly BlogStory[],
): MetadataRoute.Sitemap => {
  const entries: MetadataRoute.Sitemap = [];
  const tagLastModified = new Map<string, string | undefined>();

  for (const tag of REQUIRED_TAG_ARCHIVES) {
    tagLastModified.set(tag, undefined);
  }

  for (const story of stories) {
    const url = getArticleCanonicalUrl(story);
    const lastModified = storyLastModified(story);

    if (url) {
      entries.push({
        url,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }

    for (const rawTag of story.tag_list ?? []) {
      const tag = rawTag.trim().toLowerCase();
      if (!tag) {
        continue;
      }
      tagLastModified.set(
        tag,
        laterDate(tagLastModified.get(tag), lastModified),
      );
    }
  }

  for (const [tag, lastModified] of tagLastModified) {
    entries.push({
      url: `${SITE_ORIGIN}/blog/${encodeURIComponent(tag)}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  return entries;
};
