import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { getStoryCacheTags } from "@/lib/cache-tags";
import { StoryblokUnavailableError } from "@/lib/storyblok-errors";
import { fetchStoryBySlug } from "@/lib/storyblok-story";
import { getCmsSocialImageTitle } from "./cms-social-image-title";
import { createSocialImageResponse } from "./create-social-image-response";

const fetchPublishedStoryName = async (
  slug: string,
): Promise<string | null> => {
  "use cache";
  cacheLife("ultraLong");
  cacheTag(...getStoryCacheTags({ slug, version: "published" }));

  const story = await fetchStoryBySlug({ slug, version: "published" });
  return story?.name ?? null;
};

export const renderCmsSocialImage = async (slug: string): Promise<Response> => {
  const normalized = slug.replace(/^\/+|\/+$/g, "");

  if (normalized === "site_settings") {
    notFound();
  }

  try {
    const storyName = await fetchPublishedStoryName(normalized);

    if (!storyName) {
      notFound();
    }

    return createSocialImageResponse({
      title: getCmsSocialImageTitle({
        slug: normalized,
        storyName,
      }),
    });
  } catch (error) {
    if (error instanceof StoryblokUnavailableError) {
      return createSocialImageResponse({
        title: getCmsSocialImageTitle({ slug: normalized }),
      });
    }

    throw error;
  }
};
