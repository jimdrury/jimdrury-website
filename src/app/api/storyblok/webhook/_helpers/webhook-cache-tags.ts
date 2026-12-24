import {
  getBlogArticleSlugTag,
  getBlogListingVersionTags,
  getHomePageTag,
  getPublishedPagesTag,
  getSiteSettingsTag,
  getStorySlugVersionTag,
} from "@/lib/cache-tags";
import { BLOG_PREFIX } from "@/storyblok/blog-listings-utils";

const PUBLISHED = "published" as const;
const DRAFT = "draft" as const;
const BLOG_LISTING_STORY_SLUG = BLOG_PREFIX.replace(/\/$/, "");

const getSharedWebhookTags = (): string[] => {
  return [
    getHomePageTag(),
    getPublishedPagesTag(),
    getSiteSettingsTag(PUBLISHED),
    getSiteSettingsTag(DRAFT),
    getStorySlugVersionTag({
      slug: BLOG_LISTING_STORY_SLUG,
      version: PUBLISHED,
    }),
    getStorySlugVersionTag({
      slug: BLOG_LISTING_STORY_SLUG,
      version: DRAFT,
    }),
    ...getBlogListingVersionTags(PUBLISHED),
    ...getBlogListingVersionTags(DRAFT),
  ];
};

export const getWebhookRevalidationTags = (fullSlug?: string): string[] => {
  const tags = new Set<string>(getSharedWebhookTags());

  if (!fullSlug) {
    return [...tags];
  }

  const normalizedSlug = fullSlug.replace(/\/$/, "");
  tags.add(
    getStorySlugVersionTag({ slug: normalizedSlug, version: PUBLISHED }),
  );
  tags.add(getStorySlugVersionTag({ slug: normalizedSlug, version: DRAFT }));

  if (normalizedSlug.startsWith(BLOG_PREFIX)) {
    const articleSlug = normalizedSlug.slice(BLOG_PREFIX.length);
    if (articleSlug) {
      tags.add(
        getBlogArticleSlugTag({ slug: articleSlug, version: PUBLISHED }),
      );
      tags.add(getBlogArticleSlugTag({ slug: articleSlug, version: DRAFT }));
    }
  }

  return [...tags];
};
