import "server-only";

import { draftMode } from "next/headers";
import { MARKDOWN_CONTENT_TYPE } from "@/lib/accept-markdown";
import { getBlogIndexArchive } from "@/lib/blog";
import { getArticlesWithPath } from "@/lib/seo";
import { renderBlogIndexMarkdown } from "@/lib/static-page-markdown";

const GET = async () => {
  const { isEnabled } = await draftMode();
  const { stories } = await getBlogIndexArchive({
    page: 1,
    version: isEnabled ? "draft" : "published",
  });
  const posts = getArticlesWithPath(stories).map(({ story, path }) => ({
    title: story.name,
    path,
  }));

  return new Response(renderBlogIndexMarkdown(posts), {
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
