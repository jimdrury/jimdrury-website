import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound, permanentRedirect } from "next/navigation";
import type { FC } from "react";
import { getBlogTags } from "@/lib/blog";
import { buildArticleMetadata, buildBlogCategoryMetadata } from "@/lib/seo";
import { getArticleBySlug } from "@/storyblok/blog-listings";
import { Render } from "./_components/render/render";
import { resolveCategoryRoute } from "./_helpers/resolve-category-route";

export const generateStaticParams = async () => {
  const tags = await getBlogTags("published");
  if (tags.length === 0) {
    return [{ category: "ai" }];
  }

  return tags.map((tag) => ({ category: tag.slug }));
};

export const generateMetadata = async ({
  params,
}: PageProps<"/blog/[category]">): Promise<Metadata> => {
  const { category } = await params;
  const { isEnabled } = await draftMode();
  const decision = await resolveCategoryRoute({
    category,
    draft: isEnabled,
  });

  switch (decision.type) {
    case "archive":
      return buildBlogCategoryMetadata({ category, page: 1 });
    case "redirect": {
      const story = await getArticleBySlug({
        slug: category,
        version: isEnabled ? "draft" : "published",
      });
      return story ? buildArticleMetadata(story) : {};
    }
    case "not-found":
      return {
        title: "Page not found",
        robots: { index: false, follow: false },
      };
    default: {
      const unreachable: never = decision;
      return unreachable;
    }
  }
};

const Page: FC<PageProps<"/blog/[category]">> = async ({ params }) => {
  const { category } = await params;
  const { isEnabled } = await draftMode();
  const decision = await resolveCategoryRoute({
    category,
    draft: isEnabled,
  });

  switch (decision.type) {
    case "archive":
      return <Render category={category} />;
    case "redirect":
      return permanentRedirect(decision.href);
    case "not-found":
      return notFound();
    default: {
      const unreachable: never = decision;
      return unreachable;
    }
  }
};

export default Page;
