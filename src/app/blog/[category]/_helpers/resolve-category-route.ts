import "server-only";

import { readCurrentUtcDay } from "@/lib/article-release";
import { isUnreleasedArticleStory } from "@/lib/article-request-gate";
import { getBlogTags, getDefaultStoryCategory } from "@/lib/blog";
import { getCanonicalBlogTagRedirect } from "@/lib/canonical-blog-tag";
import { getArticleBySlug } from "@/storyblok/blog-listings";

export type CategoryRouteDecision =
  | { type: "archive" }
  | { type: "redirect"; href: string }
  | { type: "alias-redirect"; href: string }
  | { type: "not-found" };

export const resolveCategoryRoute = async ({
  category,
  draft,
}: {
  category: string;
  draft: boolean;
}): Promise<CategoryRouteDecision> => {
  const version = draft ? "draft" : "published";
  const alias = getCanonicalBlogTagRedirect(category);
  if (alias) {
    return { type: "alias-redirect", href: `/blog/${alias}` };
  }

  const tags = await getBlogTags(version);
  const known = tags.some((tag) => tag.slug === category);

  if (known) {
    return { type: "archive" };
  }

  const story = await getArticleBySlug({ slug: category, version });
  if (!story) {
    return { type: "not-found" };
  }

  if (!draft && isUnreleasedArticleStory(story, await readCurrentUtcDay())) {
    return { type: "not-found" };
  }

  const canonicalCategory = getDefaultStoryCategory(story);
  if (!canonicalCategory) {
    return { type: "not-found" };
  }

  return {
    type: "redirect",
    href: `/blog/${canonicalCategory}/${story.slug}`,
  };
};
