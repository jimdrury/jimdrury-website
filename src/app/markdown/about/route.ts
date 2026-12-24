import "server-only";

import { renderStoryMarkdownResponse } from "@/lib/storyblok-markdown";

const GET = async () => {
  return renderStoryMarkdownResponse("about");
};

export { GET };
