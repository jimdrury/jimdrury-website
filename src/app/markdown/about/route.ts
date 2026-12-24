import "server-only";

import { draftMode } from "next/headers";

import { MARKDOWN_CONTENT_TYPE } from "@/lib/accept-markdown";
import { renderPageMarkdown } from "@/lib/article-markdown";
import { MARKDOWN_NOT_FOUND_BODY } from "@/lib/markdown-not-found";
import { fetchStoryBySlug } from "@/lib/storyblok-story";

const GET = async () => {
  const { isEnabled } = await draftMode();
  const story = await fetchStoryBySlug({
    slug: "about",
    version: isEnabled ? "draft" : "published",
  });

  if (!story) {
    return new Response(MARKDOWN_NOT_FOUND_BODY, {
      status: 404,
      headers: {
        "content-type": MARKDOWN_CONTENT_TYPE,
      },
    });
  }

  return new Response(renderPageMarkdown(story), {
    headers: {
      "content-type": MARKDOWN_CONTENT_TYPE,
      "cache-control": isEnabled
        ? "private, no-store, max-age=0"
        : "public, s-maxage=300, stale-while-revalidate=600",
      vary: "Accept, Accept-Encoding",
    },
  });
};

export { GET };
