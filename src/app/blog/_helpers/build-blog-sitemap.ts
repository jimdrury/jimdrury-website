import type { MetadataRoute } from "next";
import {
  canonicalizeBlogTag,
  REQUIRED_TAG_ARCHIVES,
  shouldIndexTagArchive,
} from "@/lib/canonical-blog-tag";
import { getArticleCanonicalUrl, SITE_ORIGIN } from "@/lib/seo";
import type { BlogStory } from "@/storyblok/blog-listings-utils";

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
  const tagCounts = new Map<string, number>();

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

    const seen = new Set<string>();
    for (const rawTag of story.tag_list ?? []) {
      const tag = canonicalizeBlogTag(rawTag);
      if (!tag || seen.has(tag)) {
        continue;
      }
      seen.add(tag);
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
      tagLastModified.set(
        tag,
        laterDate(tagLastModified.get(tag), lastModified),
      );
    }
  }

  for (const [tag, lastModified] of tagLastModified) {
    const count = tagCounts.get(tag) ?? 0;
    if (!shouldIndexTagArchive(tag, count)) {
      continue;
    }

    entries.push({
      url: `${SITE_ORIGIN}/blog/${encodeURIComponent(tag)}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  return entries;
};
