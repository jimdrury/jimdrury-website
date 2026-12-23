import "server-only";
import { format } from "date-fns/format";
import { isValid } from "date-fns/isValid";
import { parseISO } from "date-fns/parseISO";
import { cacheTag } from "next/cache";
import {
  BLOG_SCOPES,
  getBlogCategoryPageTag,
  getBlogDateArchiveTag,
  getBlogIndexPageTag,
  getBlogVersionTag,
} from "@/lib/cache-tags";
import { formatCategoryLabel } from "@/lib/format-category-label";
import {
  applySnapshotCacheLife,
  getArticlesByTag,
  getBlogStoriesSnapshot,
  getBlogTags,
} from "@/storyblok/blog-listings";
import {
  BLOG_ARCHIVE_PAGE_SIZE,
  type BlogStory,
  buildPaginationHref,
  getArticlePublishedAtValue,
  getFeaturedImageAsset,
  getPageFromPathname,
  parsePageParam,
  parseStoryblokImageDimensions,
} from "@/storyblok/blog-listings-utils";

export type { BlogStory } from "@/storyblok/blog-listings-utils";

export type BlogArchivePagination = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
};

export type BlogCategoryLink = {
  slug: string;
  label: string;
  count: number;
  href: string;
};

const normalizeCategory = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[_\s]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
};

const CANONICAL_CATEGORY_PRIORITY = [
  "nextjs",
  "codegen",
  "ai",
  "streaming",
  "innovation",
  "fastify",
  "typescript",
] as const;

const UNTAGGED_STORY_CATEGORY = "general";

export const getStoryCategories = (story: BlogStory): string[] => {
  const categories = (story.tag_list ?? [])
    .map((tag) => normalizeCategory(tag))
    .filter((category) => category.length > 0);

  return [...new Set(categories)];
};

const getStoryDateValue = (story: BlogStory): string | null => {
  return getArticlePublishedAtValue(story);
};

const getDatePrefix = ({
  year,
  month,
  day,
}: {
  year: string;
  month?: string;
  day?: string;
}): string | null => {
  if (!/^\d{4}$/.test(year)) {
    return null;
  }

  const parts = [year];

  if (month !== undefined) {
    if (!/^\d{1,2}$/.test(month)) {
      return null;
    }

    parts.push(month.padStart(2, "0"));
  }

  if (day !== undefined) {
    if (!/^\d{1,2}$/.test(day)) {
      return null;
    }

    parts.push(day.padStart(2, "0"));
  }

  return parts.join("-");
};

const getStoryDatePrefix = (story: BlogStory): string | null => {
  const value = getStoryDateValue(story);
  if (!value || value.length < 10) {
    return null;
  }

  const datePart = value.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(datePart) ? datePart : null;
};

const getStoriesByDatePrefix = async ({
  datePrefix,
  version,
}: {
  datePrefix: string;
  version: "draft" | "published";
}): Promise<BlogStory[]> => {
  "use cache";
  cacheTag(getBlogVersionTag({ scope: BLOG_SCOPES.dateArchive, version }));
  cacheTag(getBlogDateArchiveTag({ datePrefix, version }));

  const snapshot = await getBlogStoriesSnapshot(version);
  applySnapshotCacheLife(snapshot);

  return snapshot.visibleStories.filter((story) => {
    const storyDate = getStoryDatePrefix(story);
    return storyDate ? storyDate.startsWith(datePrefix) : false;
  });
};

export {
  BLOG_ARCHIVE_PAGE_SIZE,
  buildPaginationHref,
  getArticlesByTag,
  getBlogTags,
  getFeaturedImageAsset,
  getPageFromPathname,
  parsePageParam,
  parseStoryblokImageDimensions,
};

export const getStoryDateTime = (story: BlogStory): string | undefined => {
  const value = getStoryDateValue(story);
  if (!value) {
    return undefined;
  }

  const date = parseISO(value);
  return isValid(date) ? value : undefined;
};

export const formatStoryDate = (story: BlogStory): string | undefined => {
  const value = getStoryDateValue(story);
  if (!value) {
    return undefined;
  }

  const date = parseISO(value);
  if (!isValid(date)) {
    return undefined;
  }

  const utcDateOnly = value.slice(0, 10);
  const calendarDate = parseISO(utcDateOnly);
  return isValid(calendarDate)
    ? format(calendarDate, "MMM d, yyyy")
    : undefined;
};

export const getDefaultStoryCategory = (story: BlogStory): string | null => {
  const categories = getStoryCategories(story);

  if (categories.length === 0) {
    return UNTAGGED_STORY_CATEGORY;
  }

  if (categories.length === 1) {
    return categories[0];
  }

  for (const preferredCategory of CANONICAL_CATEGORY_PRIORITY) {
    if (categories.includes(preferredCategory)) {
      return preferredCategory;
    }
  }

  return categories[0];
};

export const getPublishedArticleParams = async (): Promise<
  { category: string; slug: string }[]
> => {
  const { visibleStories: stories } = await getBlogStoriesSnapshot("published");
  const params: { category: string; slug: string }[] = [];

  for (const story of stories) {
    const category = getDefaultStoryCategory(story);
    if (!category) {
      continue;
    }

    params.push({ category, slug: story.slug });
  }

  if (params.length === 0) {
    return [{ category: "nextjs", slug: "placeholder" }];
  }

  return params;
};

export const getBlogPaginationStaticParams = async (): Promise<
  { page: string }[]
> => {
  const { visibleStories: stories } = await getBlogStoriesSnapshot("published");
  const totalPages = Math.max(
    1,
    Math.ceil(stories.length / BLOG_ARCHIVE_PAGE_SIZE),
  );
  const params: { page: string }[] = [];

  for (let page = 2; page <= totalPages; page += 1) {
    params.push({ page: String(page) });
  }

  if (params.length === 0) {
    return [{ page: "2" }];
  }

  return params;
};

export const getBlogCategoryPaginationStaticParams = async (): Promise<
  { category: string; page: string }[]
> => {
  const tags = await getBlogTags("published");
  const params: { category: string; page: string }[] = [];

  for (const tag of tags) {
    const totalPages = Math.ceil(tag.count / BLOG_ARCHIVE_PAGE_SIZE);
    for (let page = 2; page <= totalPages; page += 1) {
      params.push({ category: tag.slug, page: String(page) });
    }
  }

  if (params.length === 0) {
    return [{ category: "ai", page: "2" }];
  }

  return params;
};

export const getDateArchive = async ({
  year,
  month,
  day,
  page,
  version,
}: {
  year: string;
  month?: string;
  day?: string;
  page: number;
  version: "draft" | "published";
}): Promise<{ stories: BlogStory[]; pagination: BlogArchivePagination }> => {
  const datePrefix = getDatePrefix({ year, month, day });
  const currentPage = Number.isFinite(page) ? Math.max(1, Math.trunc(page)) : 1;

  if (!datePrefix) {
    return {
      stories: [],
      pagination: {
        page: currentPage,
        pageSize: BLOG_ARCHIVE_PAGE_SIZE,
        total: 0,
        totalPages: 1,
        hasPrevious: currentPage > 1,
        hasNext: false,
      },
    };
  }

  const stories = await getStoriesByDatePrefix({
    datePrefix,
    version,
  });
  const total = stories.length;
  const totalPages = Math.max(1, Math.ceil(total / BLOG_ARCHIVE_PAGE_SIZE));
  const boundedPage = Math.min(currentPage, totalPages);
  const startIndex = (boundedPage - 1) * BLOG_ARCHIVE_PAGE_SIZE;
  const pagedStories = stories.slice(
    startIndex,
    startIndex + BLOG_ARCHIVE_PAGE_SIZE,
  );

  return {
    stories: pagedStories,
    pagination: {
      page: boundedPage,
      pageSize: BLOG_ARCHIVE_PAGE_SIZE,
      total,
      totalPages,
      hasPrevious: boundedPage > 1,
      hasNext: boundedPage < totalPages,
    },
  };
};

export const getBlogIndexArchive = async ({
  page,
  version,
}: {
  page: number;
  version: "draft" | "published";
}): Promise<{
  stories: BlogStory[];
  pagination: BlogArchivePagination;
  categories: BlogCategoryLink[];
}> => {
  "use cache";
  cacheTag(getBlogVersionTag({ scope: BLOG_SCOPES.index, version }));
  cacheTag(getBlogIndexPageTag({ page, version }));

  const snapshot = await getBlogStoriesSnapshot(version);
  applySnapshotCacheLife(snapshot);
  const allStories = snapshot.visibleStories;
  const total = allStories.length;
  const totalPages = Math.max(1, Math.ceil(total / BLOG_ARCHIVE_PAGE_SIZE));
  const boundedPage = Math.min(Math.max(1, Math.trunc(page)), totalPages);
  const startIndex = (boundedPage - 1) * BLOG_ARCHIVE_PAGE_SIZE;
  const stories = allStories.slice(
    startIndex,
    startIndex + BLOG_ARCHIVE_PAGE_SIZE,
  );

  const categories = (await getBlogTags(version)).map((tag) => {
    return {
      slug: tag.slug,
      label: formatCategoryLabel(tag.slug),
      count: tag.count,
      href: `/blog/${tag.slug}`,
    };
  });

  return {
    stories,
    pagination: {
      page: boundedPage,
      pageSize: BLOG_ARCHIVE_PAGE_SIZE,
      total,
      totalPages,
      hasPrevious: boundedPage > 1,
      hasNext: boundedPage < totalPages,
    },
    categories,
  };
};

const FEATURED_BLOG_FILTER_COUNT = 4;

export const getFeaturedBlogCategories = (
  categories: BlogCategoryLink[],
  activeSlug?: string,
): BlogCategoryLink[] => {
  const featured = categories.slice(0, FEATURED_BLOG_FILTER_COUNT);
  if (
    activeSlug &&
    !featured.some((category) => category.slug === activeSlug)
  ) {
    const active = categories.find((category) => category.slug === activeSlug);
    if (active) {
      return [...featured, active];
    }
  }

  return featured;
};

export const getBlogCategoryArchive = async ({
  category,
  page,
  version,
}: {
  category: string;
  page: number;
  version: "draft" | "published";
}): Promise<{
  stories: BlogStory[];
  pagination: BlogArchivePagination;
}> => {
  "use cache";
  cacheTag(getBlogVersionTag({ scope: BLOG_SCOPES.category, version }));
  cacheTag(getBlogCategoryPageTag({ category, page, version }));

  const snapshot = await getBlogStoriesSnapshot(version);
  applySnapshotCacheLife(snapshot);

  const normalizedCategory = category.trim();
  const taggedStories = snapshot.visibleStories.filter((story) => {
    return (story.tag_list ?? []).some((storyTag) => {
      return storyTag.trim() === normalizedCategory;
    });
  });
  const total = taggedStories.length;
  const totalPages = Math.max(1, Math.ceil(total / BLOG_ARCHIVE_PAGE_SIZE));
  const currentPage = Number.isFinite(page) ? Math.max(1, Math.trunc(page)) : 1;
  const boundedPage = Math.min(currentPage, totalPages);
  const startIndex = (boundedPage - 1) * BLOG_ARCHIVE_PAGE_SIZE;
  const stories = taggedStories.slice(
    startIndex,
    startIndex + BLOG_ARCHIVE_PAGE_SIZE,
  );

  return {
    stories,
    pagination: {
      page: boundedPage,
      pageSize: BLOG_ARCHIVE_PAGE_SIZE,
      total,
      totalPages,
      hasPrevious: boundedPage > 1,
      hasNext: boundedPage < totalPages,
    },
  };
};
