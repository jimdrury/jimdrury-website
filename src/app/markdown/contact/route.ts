import "server-only";

import { MARKDOWN_CONTENT_TYPE } from "@/lib/accept-markdown";
import { renderContactMarkdown } from "@/lib/static-page-markdown";

const GET = async () => {
  return new Response(renderContactMarkdown(), {
    headers: {
      "content-type": MARKDOWN_CONTENT_TYPE,
      "cache-control": "public, s-maxage=300, stale-while-revalidate=600",
      vary: "Accept, Accept-Encoding",
    },
  });
};

export { GET };
