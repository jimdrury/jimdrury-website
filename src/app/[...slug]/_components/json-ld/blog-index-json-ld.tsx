import "server-only";

import { draftMode } from "next/headers";
import type { FC } from "react";
import { getBlogIndexArchive, getPageFromPathname } from "@/lib/blog";
import { buildBlogIndexJsonLd, serializeJsonLd } from "@/lib/seo";

interface BlogIndexJsonLdProps {
  storySlug: string;
  pathname: string;
}

export const BlogIndexJsonLd: FC<BlogIndexJsonLdProps> = async ({
  storySlug,
  pathname,
}) => {
  if (storySlug !== "blog") {
    return null;
  }

  const { isEnabled } = await draftMode();
  const page = getPageFromPathname(pathname);
  const archive = await getBlogIndexArchive({
    page,
    version: isEnabled ? "draft" : "published",
  });
  const jsonLd = serializeJsonLd(
    buildBlogIndexJsonLd({
      page: archive.pagination.page,
      stories: archive.stories,
    }),
  );

  return <script type="application/ld+json">{jsonLd}</script>;
};
