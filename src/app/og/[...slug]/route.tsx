import { renderCmsSocialImage } from "@/lib/social-image/render-cms-social-image";

const GET = async (
  _request: Request,
  context: RouteContext<"/og/[...slug]">,
) => {
  const { slug } = await context.params;
  return renderCmsSocialImage(slug.join("/"));
};

export { GET };
