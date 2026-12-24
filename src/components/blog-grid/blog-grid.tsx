import Link from "next/link";
import type { FC } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import { BlogCard, type BlogCardDensity } from "@/components/blog-card";
import { Button } from "@/components/button";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { Typography } from "@/components/typography";
import {
  type BlogArchivePagination,
  type BlogStory,
  buildPaginationHref,
  formatStoryDate,
  getDefaultStoryCategory,
  getFeaturedImageAsset,
  getStoryDateTime,
} from "@/lib/blog";
import { cropBlogCardImage } from "@/lib/blog-card-image";
import { getArticlesWithPath } from "@/lib/seo";
import { cn } from "@/lib/utils";

type BlogGridProps = {
  stories: BlogStory[];
  pagination: BlogArchivePagination;
  pathname: string;
  density?: BlogCardDensity;
  hidePagination?: boolean;
  viewAllHref?: string;
};

const getVisiblePages = (
  page: number,
  totalPages: number,
  windowSize: number,
): number[] => {
  if (totalPages <= windowSize) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const half = Math.floor(windowSize / 2);
  const start = Math.max(1, Math.min(page - half, totalPages - windowSize + 1));
  return Array.from({ length: windowSize }, (_, index) => start + index);
};

export const BlogGrid: FC<BlogGridProps> = ({
  stories,
  pagination,
  pathname,
  density = "default",
  hidePagination = false,
  viewAllHref,
}) => {
  const isCompact = density === "compact";
  const listedStories = getArticlesWithPath(stories);
  const visiblePages = getVisiblePages(
    pagination.page,
    pagination.totalPages,
    5,
  );
  const [featured, ...rest] = listedStories;
  const showFeatured = !isCompact && pagination.page === 1 && featured;
  const featuredImage = showFeatured
    ? getFeaturedImageAsset(featured.story.content.featured_image)
    : undefined;
  const featuredCrop = cropBlogCardImage(
    featuredImage,
    isCompact ? "compact" : "featured",
  );

  return (
    <div className="w-full bg-[var(--bg-deep)]">
      <div className={cn("py-12", HERO_CONTENT_INNER_CLASS)}>
        {listedStories.length === 0 ? (
          <Typography asChild size="lg">
            <p>No posts found.</p>
          </Typography>
        ) : (
          <>
            {showFeatured ? (
              <BlogCard
                className="mb-10 border-b border-[var(--border-subtle)] pb-10"
                density="featured"
                indexLabel="01"
                href={featured.path}
                title={featured.story.name}
                excerpt={featured.story.content.excerpt}
                date={formatStoryDate(featured.story)}
                dateTime={getStoryDateTime(featured.story)}
                imageSrc={featuredCrop?.src}
                imageAlt={featuredImage?.alt || featured.story.name}
                imageWidth={featuredCrop?.width}
                imageHeight={featuredCrop?.height}
                imageLoading="eager"
                imageFetchPriority="high"
                category={getDefaultStoryCategory(featured.story) ?? undefined}
              />
            ) : null}
            <section className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
              {(showFeatured ? rest : listedStories).map(
                ({ story, path }, index) => {
                  const cardImage = getFeaturedImageAsset(
                    story.content.featured_image,
                  );
                  const imageCrop = cropBlogCardImage(cardImage, density);

                  return (
                    <BlogCard
                      key={story.id}
                      href={path}
                      title={story.name}
                      excerpt={story.content.excerpt}
                      date={formatStoryDate(story)}
                      dateTime={getStoryDateTime(story)}
                      imageSrc={imageCrop?.src}
                      imageAlt={cardImage?.alt || story.name}
                      imageWidth={imageCrop?.width}
                      imageHeight={imageCrop?.height}
                      imageLoading={index < 3 ? "eager" : "lazy"}
                      imageFetchPriority={index === 0 ? "high" : "auto"}
                      category={getDefaultStoryCategory(story) ?? undefined}
                      density={density}
                      indexLabel={String(
                        (showFeatured ? index + 2 : index + 1) +
                          (pagination.page - 1) * pagination.pageSize,
                      ).padStart(2, "0")}
                    />
                  );
                },
              )}
            </section>
          </>
        )}

        {viewAllHref ? (
          <div className="mt-8 flex justify-center lg:mt-10">
            <Button asChild variant="secondary">
              <Link href={viewAllHref}>
                View all posts
                <FaArrowRight aria-hidden className="size-3" />
              </Link>
            </Button>
          </div>
        ) : null}

        {!hidePagination && !isCompact && pagination.totalPages > 1 ? (
          <nav
            className="mt-16 flex w-full flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] py-10"
            aria-label="Pagination"
          >
            <p className="font-[family-name:var(--font-instrument)] text-[15px] text-[var(--text-secondary)]">
              Page {pagination.page} of {pagination.totalPages}
              <span aria-hidden> · </span>
              Showing {listedStories.length} of {pagination.total} posts
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {pagination.hasPrevious ? (
                <Button asChild variant="tertiary" size="small">
                  <Link
                    href={buildPaginationHref(pathname, pagination.page - 1)}
                  >
                    <FaArrowLeft aria-hidden className="size-3" />
                    Newer posts
                  </Link>
                </Button>
              ) : null}
              {visiblePages.map((pageNumber) => {
                const isCurrent = pageNumber === pagination.page;
                return (
                  <Link
                    key={`blog-grid-page-${pageNumber}`}
                    href={buildPaginationHref(pathname, pageNumber)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={
                      isCurrent
                        ? "inline-flex min-h-6 min-w-6 items-center justify-center px-1 font-[family-name:var(--font-jetbrains)] text-[14px] font-bold text-[var(--text-headline)]"
                        : "inline-flex min-h-6 min-w-6 items-center justify-center px-1 font-[family-name:var(--font-jetbrains)] text-[14px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }
                  >
                    {pageNumber}
                  </Link>
                );
              })}
              {pagination.hasNext ? (
                <Button asChild variant="tertiary" size="small">
                  <Link
                    href={buildPaginationHref(pathname, pagination.page + 1)}
                  >
                    Older posts
                    <FaArrowRight aria-hidden className="size-3" />
                  </Link>
                </Button>
              ) : null}
            </div>
          </nav>
        ) : null}
      </div>
    </div>
  );
};
