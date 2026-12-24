import { MARKDOWN_CONTENT_TYPE } from "@/lib/accept-markdown";
import { MARKDOWN_NOT_FOUND_BODY } from "@/lib/markdown-not-found";

const GET = async () => {
  return new Response(MARKDOWN_NOT_FOUND_BODY, {
    status: 404,
    headers: {
      "content-type": MARKDOWN_CONTENT_TYPE,
      "cache-control": "public, max-age=0, must-revalidate",
      "x-robots-tag": "noindex",
      vary: "Accept, Accept-Encoding",
    },
  });
};

export { GET };
