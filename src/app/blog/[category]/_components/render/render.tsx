import "server-only";

import { draftMode } from "next/headers";
import type { FC } from "react";
import { BlogFilters } from "@/components/blog-filters";
import { BlogGrid } from "@/components/blog-grid";
import { PageHeader } from "@/components/page-header";
import {
  getBlogCategoryArchive,
  getBlogIndexArchive,
  getBlogTags,
  getFeaturedBlogCategories,
} from "@/lib/blog";
import { formatCategoryLabel } from "@/lib/format-category-label";
import { buildBlogCategoryJsonLd, serializeJsonLd } from "@/lib/seo";

type RenderProps = {
  category: string;
  page?: number;
};

export const Render: FC<RenderProps> = async ({ category, page = 1 }) => {
  const { isEnabled } = await draftMode();
  const version = isEnabled ? "draft" : "published";
  const [archive, index, tags] = await Promise.all([
    getBlogCategoryArchive({ category, page, version }),
    getBlogIndexArchive({ page: 1, version }),
    getBlogTags(version),
  ]);

  const jsonLd = serializeJsonLd(
    buildBlogCategoryJsonLd({
      category,
      page: archive.pagination.page,
      stories: archive.stories,
    }),
  );

  return (
    <main id="main">
      <script type="application/ld+json">{jsonLd}</script>
      <PageHeader
        eyebrow={`BLOG ARCHIVE  /  ${archive.pagination.total} POSTS`}
        title={`${formatCategoryLabel(category)} notes.`}
        filters={
          <BlogFilters
            categories={getFeaturedBlogCategories(index.categories, category)}
            total={index.pagination.total}
            activeSlug={category}
          />
        }
      />
      <BlogGrid
        stories={archive.stories}
        pagination={archive.pagination}
        pathname={`/blog/${category}`}
      />
      <span className="sr-only">{tags.length} categories</span>
    </main>
  );
};
