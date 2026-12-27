import "server-only";
import { draftMode } from "next/headers";
import type { FC } from "react";

import { resolveAuroraVariant } from "@/components/aurora-background/aurora-variant";
import { BlogFilters } from "@/components/blog-filters";
import { PageHeader } from "@/components/page-header";
import { withArchivePostCount } from "@/lib/archive-eyebrow";
import { getBlogIndexArchive, getFeaturedBlogCategories } from "@/lib/blog";
import { BlokRenderer, RichText } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryblokRichTextNode,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

export type PageHeaderBlokData = SbBlokData & {
  eyebrow?: string;
  badge?: SbBlokData[];
  title?: string;
  subtitle?: StoryblokRichTextNode;
  show_filters?: boolean;
  variant?: string;
};

type PageHeaderBlokProps = StoryRenderProps & {
  blok: PageHeaderBlokData;
};

const hasRichTextContent = (
  doc: StoryblokRichTextNode | undefined,
): doc is StoryblokRichTextNode => {
  if (doc?.type !== "doc") return false;
  const content = doc.content;
  if (!Array.isArray(content) || content.length === 0) return false;
  return content.some((node) => {
    if (!("content" in node) || !Array.isArray(node.content)) {
      return false;
    }

    return node.content.some(
      (child) =>
        "text" in child &&
        typeof child.text === "string" &&
        child.text.length > 0,
    );
  });
};

export const PageHeaderBlok: FC<PageHeaderBlokProps> = async ({
  blok,
  pathname,
  story,
}) => {
  if (!blok.title) {
    return null;
  }

  const subtitle = hasRichTextContent(blok.subtitle) ? (
    <RichText doc={blok.subtitle} pathname={pathname} story={story} />
  ) : null;
  const badge = blok.badge?.map((nestedBlok) => (
    <BlokRenderer
      blok={nestedBlok}
      key={nestedBlok._uid}
      pathname={pathname}
      story={story}
    />
  ));

  let filters = null;
  let eyebrow = blok.eyebrow;
  if (blok.show_filters) {
    const { isEnabled } = await draftMode();
    const archive = await getBlogIndexArchive({
      page: 1,
      version: isEnabled ? "draft" : "published",
    });
    eyebrow = withArchivePostCount(blok.eyebrow, archive.pagination.total);
    filters = (
      <BlogFilters
        categories={getFeaturedBlogCategories(archive.categories)}
        total={archive.pagination.total}
      />
    );
  }

  return (
    <div {...storyblokEditable(blok)}>
      <PageHeader
        eyebrow={eyebrow}
        badge={badge}
        title={blok.title}
        subtitle={subtitle}
        filters={filters}
        variant={resolveAuroraVariant(blok.variant)}
      />
    </div>
  );
};
