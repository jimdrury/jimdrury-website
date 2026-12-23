import { draftMode } from "next/headers";
import {
  getBlogCategoryArchive,
  getBlogTags,
  parsePageParam,
} from "@/lib/blog";

export const resolveCategoryPaginationPage = async ({
  category,
  page,
}: {
  category: string;
  page: string;
}) => {
  const pageNumber = parsePageParam(page);

  if (pageNumber <= 1) {
    return { pageNumber, isValid: false as const };
  }

  const { isEnabled } = await draftMode();
  const version = isEnabled ? "draft" : "published";
  const tags = await getBlogTags(version);
  const known = tags.some((tag) => tag.slug === category);

  if (!known) {
    return { pageNumber, isValid: false as const };
  }

  const archive = await getBlogCategoryArchive({
    category,
    page: pageNumber,
    version,
  });

  if (pageNumber > archive.pagination.totalPages) {
    return { pageNumber, isValid: false as const };
  }

  return { pageNumber, isValid: true as const };
};
