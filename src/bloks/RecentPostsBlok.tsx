import "server-only";
import { draftMode } from "next/headers";
import Link from "next/link";
import type { FC } from "react";
import { BlogCard } from "@/components/blog-card";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import {
  formatStoryDate,
  getBlogIndexArchive,
  getDefaultStoryCategory,
  getFeaturedImageAsset,
  getStoryDateTime,
} from "@/lib/blog";
import { cropBlogCardImage } from "@/lib/blog-card-image";
import { formatCategoryLabel } from "@/lib/format-category-label";
import { estimateReadTime } from "@/lib/read-time";
import { getArticlesWithPath } from "@/lib/seo";
import { type SbBlokData, storyblokEditable } from "@/storyblok/lib";

type RecentPostsBlokData = SbBlokData & {
  title?: string;
  count?: number | string;
};

type RecentPostsBlokProps = {
  blok: RecentPostsBlokData;
};

const parseCount = (value: unknown): number => {
  const parsed =
    typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number.parseInt(value, 10)
        : Number.NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 5;
};

export const RecentPostsBlok: FC<RecentPostsBlokProps> = async ({ blok }) => {
  const title = blok.title?.trim() || "Recent posts";
  const count = parseCount(blok.count);

  const { isEnabled } = await draftMode();
  const { stories } = await getBlogIndexArchive({
    page: 1,
    version: isEnabled ? "draft" : "published",
  });

  const recentStories = getArticlesWithPath(stories).slice(0, count);

  if (recentStories.length === 0) {
    return null;
  }

  const [lead, ...rail] = recentStories;
  const leadImage = getFeaturedImageAsset(lead.story.content?.featured_image);
  const leadCrop = cropBlogCardImage(leadImage, "magazine");
  const leadDate = formatStoryDate(lead.story);
  const leadCategory = getDefaultStoryCategory(lead.story);
  const leadRead = estimateReadTime(lead.story.content?.body);

  return (
    <section
      {...storyblokEditable(blok)}
      className="w-full bg-[var(--bg-deep)] py-16 duo:py-9 lg:py-[88px]"
    >
      <div
        className={`flex flex-col gap-12 duo:flex-row duo:gap-12 lg:gap-[60px] ${HERO_CONTENT_INNER_CLASS}`}
      >
        <BlogCard
          className="duo:min-w-0 duo:flex-1 lg:w-[816px] lg:flex-none"
          density="magazine"
          href={lead.path}
          title={lead.story.name}
          excerpt={lead.story.content.excerpt}
          date={[
            "LATEST BLOG",
            leadDate,
            `${Math.max(1, leadRead)} MIN READ`,
            leadCategory ? formatCategoryLabel(leadCategory) : undefined,
          ]
            .filter(Boolean)
            .join("  /  ")}
          dateTime={getStoryDateTime(lead.story)}
          imageSrc={leadCrop?.src}
          imageAlt={leadImage?.alt || lead.story.name}
          imageWidth={leadCrop?.width}
          imageHeight={leadCrop?.height}
          imageLoading="eager"
          imageFetchPriority="high"
          category={undefined}
        />
        <aside className="relative flex w-full flex-col duo:w-[420px] duo:shrink-0 duo:pl-9 lg:w-[420px]">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-0 hidden w-px bg-[var(--border-subtle)] duo:block"
          />
          <div className="mb-3 flex items-center justify-between pb-3">
            <p className="font-[family-name:var(--font-jetbrains)] text-[14px] font-semibold tracking-[1.4px] text-[var(--text-accent-aa)]">
              {title}
            </p>
            <span className="rounded-full bg-[var(--bg-canvas)] px-2.5 py-1 font-[family-name:var(--font-jetbrains)] text-[12px] text-[var(--text-secondary)]">
              {rail.length}
            </span>
          </div>
          <ol className="flex flex-col">
            {rail.map(({ story, path }, index) => {
              const featuredImage = getFeaturedImageAsset(
                story.content?.featured_image,
              );
              const imageCrop = cropBlogCardImage(featuredImage, "compact");
              return (
                <li
                  key={story.uuid}
                  className="border-t border-[var(--border-subtle)] py-3"
                >
                  <BlogCard
                    density="compact"
                    href={path}
                    title={story.name}
                    category={getDefaultStoryCategory(story) ?? undefined}
                    date={formatStoryDate(story)}
                    dateTime={getStoryDateTime(story)}
                    imageSrc={imageCrop?.src}
                    imageAlt={featuredImage?.alt || story.name}
                    imageWidth={imageCrop?.width}
                    imageHeight={imageCrop?.height}
                    imageLoading={index < 2 ? "eager" : "lazy"}
                    indexLabel={String(index + 2).padStart(2, "0")}
                  />
                </li>
              );
            })}
          </ol>
          <Link
            href="/blog"
            className="mt-4 inline-flex h-11 items-center justify-center rounded-[8px] outline outline-1 outline-[var(--border-subtle)] font-[family-name:var(--font-instrument)] text-[15px] font-semibold text-[var(--text-primary)] hover:text-[var(--text-accent-aa)] focus-visible:focus-ring-sm"
          >
            View all posts →
          </Link>
        </aside>
      </div>
    </section>
  );
};
