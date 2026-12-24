import "server-only";

import { draftMode } from "next/headers";
import { MARKDOWN_CONTENT_TYPE } from "@/lib/accept-markdown";
import { renderPageMarkdown } from "@/lib/article-markdown";
import { getBlogIndexArchive } from "@/lib/blog";
import { MARKDOWN_NOT_FOUND_BODY } from "@/lib/markdown-not-found";
import { getArticlesWithPath } from "@/lib/seo";
import {
  renderPostListMarkdown,
  renderProjectsMarkdown,
} from "@/lib/static-page-markdown";
import { fetchStoryBySlug } from "@/lib/storyblok-story";

const GET = async () => {
  const { isEnabled } = await draftMode();
  const version = isEnabled ? "draft" : "published";
  const story = await fetchStoryBySlug({
    slug: "home",
    version,
  });

  if (!story) {
    return new Response(MARKDOWN_NOT_FOUND_BODY, {
      status: 404,
      headers: {
        "content-type": MARKDOWN_CONTENT_TYPE,
      },
    });
  }

  const { stories } = await getBlogIndexArchive({ page: 1, version });
  const posts = getArticlesWithPath(stories)
    .slice(0, 8)
    .map(({ story: article, path }) => ({
      title: article.name,
      path,
    }));
  const projects = renderProjectsMarkdown().replace(
    /^# Projects\n+/,
    "## Projects\n\n",
  );
  const markdown = `${renderPageMarkdown(story).trim()}\n\n${renderPostListMarkdown("Recent posts", posts)}\n${projects}`;

  return new Response(markdown, {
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
