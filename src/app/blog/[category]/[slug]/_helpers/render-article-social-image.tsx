import "server-only";

import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { readCurrentUtcDay } from "@/lib/article-release";
import { canRenderArticleImage } from "@/lib/article-request-gate";
import { encodeSocialImageJpeg } from "@/lib/encode-social-image";
import { createSocialImageResponse } from "@/lib/social-image/create-social-image-response";
import { getArticleBySlug } from "@/storyblok/blog-listings";

export const renderArticleSocialImage = async ({
  slug,
}: {
  slug: string;
}): Promise<Response> => {
  const { isEnabled } = await draftMode();
  const version = isEnabled ? "draft" : "published";
  const story = await getArticleBySlug({ slug, version });
  const today = story && !isEnabled ? await readCurrentUtcDay() : "";

  if (!story || !canRenderArticleImage({ story, draft: isEnabled, today })) {
    notFound();
  }

  return encodeSocialImageJpeg(
    await createSocialImageResponse({ title: story.name }),
  );
};
