import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PageHeaderBlok } from "./PageHeaderBlok";

const mocks = vi.hoisted(() => ({
  getBlogIndexArchive: vi.fn(),
}));

vi.mock("next/headers", () => ({
  draftMode: vi.fn(async () => ({ isEnabled: false })),
}));

vi.mock("@/lib/blog", () => ({
  getBlogIndexArchive: mocks.getBlogIndexArchive,
  getFeaturedBlogCategories: vi.fn(() => []),
}));

vi.mock("@/storyblok/renderer", () => ({
  BlokRenderer: () => null,
  RichText: () => null,
}));

vi.mock("@/components/aurora-background", () => ({
  AuroraBackground: () => null,
}));

vi.mock("@/components/blog-filters", () => ({
  BlogFilters: () => <div>All · 42</div>,
}));

describe("PageHeaderBlok", () => {
  beforeEach(() => {
    mocks.getBlogIndexArchive.mockResolvedValue({
      categories: [],
      pagination: { total: 42 },
    });
  });

  it("replaces a stale archive post count with the live listing total", async () => {
    const view = (await PageHeaderBlok({
      blok: {
        _uid: "header-1",
        component: "page_header",
        title: "Notes",
        eyebrow: "BLOG ARCHIVE / 31 POSTS",
        show_filters: true,
      },
      pathname: "/blog",
      story: { content: { component: "page" } },
    })) as ReactElement;

    render(view);

    expect(screen.getByText("BLOG ARCHIVE / 42 POSTS")).toBeInTheDocument();
    expect(screen.queryByText("BLOG ARCHIVE / 31 POSTS")).toBeNull();
  });
});
