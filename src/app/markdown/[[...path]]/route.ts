import "server-only";

import {
  renderMarkdownNotFound,
  renderStoryMarkdownResponse,
} from "@/lib/storyblok-markdown";

const GET = async (
  _request: Request,
  context: { params: Promise<{ path?: string[] }> },
) => {
  const { path } = await context.params;
  const slug = path?.join("/") ?? "home";

  if (!slug) {
    return renderMarkdownNotFound();
  }

  return renderStoryMarkdownResponse(slug);
};

export { GET };
