import "server-only";

import { buildRssFeed, RSS_CONTENT_TYPE } from "@/lib/rss";
import { getAllArticles } from "@/storyblok/blog-listings";

const GET = async () => {
  const stories = await getAllArticles("published");

  return new Response(buildRssFeed(stories), {
    headers: {
      "content-type": RSS_CONTENT_TYPE,
      "cache-control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
};

export { GET };
