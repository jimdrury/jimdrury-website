import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BlogGrid } from "./blog-grid";

vi.mock("@/lib/blog", () => ({
  buildPaginationHref: (pathname: string, page: number) =>
    page > 1 ? `${pathname}/page/${page}` : pathname,
  formatStoryDate: () => "19 Nov 2026",
  getDefaultStoryCategory: () => "ai",
  getFeaturedImageAsset: () => undefined,
  getStoryDateTime: () => "2026-11-19",
}));

vi.mock("@/lib/seo", () => ({
  getArticlesWithPath: (stories: Array<{ name: string }>) =>
    stories.map((story) => ({
      story,
      path: `/blog/ai/${story.name}`,
    })),
}));

const pagination = {
  page: 1,
  pageSize: 9,
  total: 0,
  totalPages: 1,
  hasPrevious: false,
  hasNext: false,
};

describe("BlogGrid", () => {
  it("paints the lighter background across the full band", () => {
    const { container } = render(
      <BlogGrid stories={[]} pagination={pagination} pathname="/blog" />,
    );

    const band = container.firstElementChild;
    expect(band).toHaveClass("w-full", "bg-[var(--bg-deep)]");
    expect(band).not.toHaveClass("max-w-[1440px]");
    expect(band?.firstElementChild).toHaveClass("max-w-[1440px]");
    expect(screen.getByText("No posts found.")).toBeInTheDocument();
  });

  it("links later category pages through the archive path", () => {
    render(
      <BlogGrid
        stories={[
          {
            id: 1,
            name: "first-post",
            slug: "first-post",
            full_slug: "blog/first-post",
            content: { component: "article" },
          } as never,
        ]}
        pagination={{
          page: 1,
          pageSize: 9,
          total: 20,
          totalPages: 3,
          hasPrevious: false,
          hasNext: true,
        }}
        pathname="/blog/ai"
      />,
    );

    expect(screen.getByRole("link", { name: "2" })).toHaveAttribute(
      "href",
      "/blog/ai/page/2",
    );
    expect(screen.getByRole("link", { name: "2" })).toHaveClass(
      "min-h-6",
      "min-w-6",
    );
    expect(screen.getByRole("link", { name: /Older posts/ })).toHaveAttribute(
      "href",
      "/blog/ai/page/2",
    );
    expect(screen.getByText(/Showing 1 of 20 posts/)).toBeInTheDocument();
  });
});
