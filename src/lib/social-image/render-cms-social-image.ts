import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { readCurrentUtcDay } from "@/lib/article-release";
import { canRenderArticleImage } from "@/lib/article-request-gate";
import { getStoryCacheTags } from "@/lib/cache-tags";
import { StoryblokUnavailableError } from "@/lib/storyblok-errors";
import { fetchStoryBySlug } from "@/lib/storyblok-story";
import type { BlogStory } from "@/storyblok/blog-listings-utils";
import { getCmsSocialImageTitle } from "./cms-social-image-title";
import { createSocialImageResponse } from "./create-social-image-response";

type CachedSocialImageStory = {
  name: string;
  content: unknown;
  first_published_at?: string | null;
  published_at?: string | null;
};

type CachedSocialImageResult =
  | { status: "ok"; story: CachedSocialImageStory }
  | { status: "missing" }
  | { status: "unavailable" };

const isArticleSocialImageSlug = (slug: string): boolean => {
  return slug.startsWith("blog/") && slug !== "blog";
};

const isArticleContent = (content: unknown): boolean => {
  return (
    typeof content === "object" &&
    content !== null &&
    "component" in content &&
    content.component === "article"
  );
};

const toArticleStory = (
  slug: string,
  story: CachedSocialImageStory,
): BlogStory => {
  return {
    id: 0,
    name: story.name,
    slug,
    full_slug: slug,
    first_published_at: story.first_published_at,
    published_at: story.published_at,
    content:
      typeof story.content === "object" && story.content !== null
        ? (story.content as BlogStory["content"])
        : {},
  };
};

const fetchPublishedSocialImageStory = async (
  slug: string,
): Promise<CachedSocialImageResult> => {
  "use cache";
  cacheLife("ultraLong");
  cacheTag(...getStoryCacheTags({ slug, version: "published" }));

  try {
    const story = await fetchStoryBySlug({ slug, version: "published" });
    const name = story?.name?.trim();

    if (!story || !name) {
      return { status: "missing" };
    }

    return {
      status: "ok",
      story: {
        name,
        content: story.content,
        first_published_at: story.first_published_at,
        published_at: story.published_at,
      },
    };
  } catch (error) {
    if (error instanceof StoryblokUnavailableError) {
      return { status: "unavailable" };
    }

    throw error;
  }
};

export const renderCmsSocialImage = async (slug: string): Promise<Response> => {
  const normalized = slug.replace(/^\/+|\/+$/g, "");

  if (normalized === "site_settings") {
    return notFound();
  }

  const result = await fetchPublishedSocialImageStory(normalized);

  switch (result.status) {
    case "missing":
      return notFound();
    case "unavailable":
      if (isArticleSocialImageSlug(normalized)) {
        return notFound();
      }

      return createSocialImageResponse({
        title: getCmsSocialImageTitle({ slug: normalized }),
      });
    case "ok":
      if (isArticleContent(result.story.content)) {
        const today = await readCurrentUtcDay();
        if (
          !canRenderArticleImage({
            story: toArticleStory(normalized, result.story),
            draft: false,
            today,
          })
        ) {
          return notFound();
        }
      }

      return createSocialImageResponse({
        title: getCmsSocialImageTitle({
          slug: normalized,
          storyName: result.story.name,
        }),
      });
    default: {
      const exhaustive: never = result;
      throw new Error(`Unhandled social image fetch result: ${exhaustive}`);
    }
  }
};
