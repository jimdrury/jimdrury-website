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
});
