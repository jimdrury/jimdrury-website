import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import type { FC } from "react";
import { getBlogCategoryPaginationStaticParams, getBlogTags } from "@/lib/blog";
import {
  canonicalizeBlogTag,
  getCanonicalBlogTagRedirect,
  shouldIndexTagArchive,
} from "@/lib/canonical-blog-tag";
import { buildBlogCategoryMetadata } from "@/lib/seo";
import { Render } from "../../_components/render/render";
import { resolveCategoryPaginationPage } from "./_helpers/resolve-category-pagination-page";

export const generateStaticParams = async () => {
  return getBlogCategoryPaginationStaticParams();
};

export const generateMetadata = async ({
  params,
}: PageProps<"/blog/[category]/page/[page]">): Promise<Metadata> => {
  const { category, page } = await params;
  const canonical = getCanonicalBlogTagRedirect(category);
  if (canonical) {
    return {
      title: "Redirecting",
      robots: { index: false, follow: true },
    };
  }

  const resolved = await resolveCategoryPaginationPage({ category, page });

  if (!resolved.isValid) {
    return {};
  }

  const { isEnabled } = await draftMode();
  const tags = await getBlogTags(isEnabled ? "draft" : "published");
  const slug = canonicalizeBlogTag(category);
  const count = tags.find((tag) => tag.slug === slug)?.count ?? 0;

  return buildBlogCategoryMetadata({
    category: slug,
    page: resolved.pageNumber,
    indexable: shouldIndexTagArchive(slug, count),
  });
};

const Page: FC<PageProps<"/blog/[category]/page/[page]">> = async ({
  params,
}) => {
  const { category, page } = await params;
  const canonical = getCanonicalBlogTagRedirect(category);
  if (canonical) {
    const pageNumber = Number.parseInt(page, 10);
    return permanentRedirect(
      Number.isFinite(pageNumber) && pageNumber > 1
        ? `/blog/${canonical}/page/${pageNumber}`
        : `/blog/${canonical}`,
    );
  }

  const resolved = await resolveCategoryPaginationPage({ category, page });

  if (!resolved.isValid) {
    if (resolved.pageNumber <= 1) {
      redirect(`/blog/${category}`);
    }

    return notFound();
  }

  return <Render category={category} page={resolved.pageNumber} />;
};

export default Page;
