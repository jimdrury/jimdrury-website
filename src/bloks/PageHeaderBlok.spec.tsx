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

vi.mock("@/storyblok/blok-runtime", () => ({
  BlokRenderer: () => null,
  RichText: () => null,
}));

vi.mock("@/components/aurora-background", () => ({
  AuroraBackground: ({ variant }: { variant?: string }) => (
    <div data-testid="aurora-background" data-variant={variant} />
  ),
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
    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "hero",
    );
  });

  it("passes a valid Storyblok variant through to PageHeader", async () => {
    const view = (await PageHeaderBlok({
      blok: {
        _uid: "header-2",
        component: "page_header",
        title: "Projects",
        variant: "tealAmber",
      },
      pathname: "/projects",
      story: { content: { component: "page" } },
    })) as ReactElement;

    render(view);

    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "tealAmber",
    );
  });

  it("falls back to hero when the variant is missing or unknown", async () => {
    const missing = (await PageHeaderBlok({
      blok: {
        _uid: "header-3",
        component: "page_header",
        title: "Contact",
      },
      pathname: "/contact",
      story: { content: { component: "page" } },
    })) as ReactElement;

    const { rerender } = render(missing);

    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "hero",
    );

    const unknown = (await PageHeaderBlok({
      blok: {
        _uid: "header-4",
        component: "page_header",
        title: "Contact",
        variant: "sunset",
      },
      pathname: "/contact",
      story: { content: { component: "page" } },
    })) as ReactElement;

    rerender(unknown);

    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "hero",
    );
  });
});
