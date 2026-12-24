import { beforeEach, describe, expect, it, vi } from "vitest";

const { getBlogTagsMock, getArticleBySlugMock, getDefaultStoryCategoryMock } =
  vi.hoisted(() => ({
    getBlogTagsMock: vi.fn(),
    getArticleBySlugMock: vi.fn(),
    getDefaultStoryCategoryMock: vi.fn(() => "ai"),
  }));

vi.mock("@/lib/blog", () => ({
  getBlogTags: getBlogTagsMock,
  getDefaultStoryCategory: getDefaultStoryCategoryMock,
}));

vi.mock("@/storyblok/blog-listings", () => ({
  getArticleBySlug: getArticleBySlugMock,
}));

vi.mock("@/lib/article-release", () => ({
  readCurrentUtcDay: vi.fn(async () => "2026-10-12"),
}));

import { resolveCategoryRoute } from "./resolve-category-route";

describe("resolveCategoryRoute", () => {
  beforeEach(() => {
    getBlogTagsMock.mockReset();
    getArticleBySlugMock.mockReset();
    getDefaultStoryCategoryMock.mockReturnValue("ai");
    getBlogTagsMock.mockResolvedValue([{ slug: "ai", count: 3 }]);
  });

  it("redirects the next-js archive alias to nextjs", async () => {
    await expect(
      resolveCategoryRoute({ category: "next-js", draft: false }),
    ).resolves.toEqual({
      type: "alias-redirect",
      href: "/blog/nextjs",
    });
    expect(getBlogTagsMock).not.toHaveBeenCalled();
  });

  it("keeps known category archives on the category route", async () => {
    await expect(
      resolveCategoryRoute({ category: "ai", draft: false }),
    ).resolves.toEqual({ type: "archive" });
    expect(getArticleBySlugMock).not.toHaveBeenCalled();
  });

  it("redirects a released bare article slug to the canonical URL", async () => {
    getArticleBySlugMock.mockResolvedValue({
      id: 1,
      name: "MCP tools",
      slug: "mcp-tools-as-processes",
      full_slug: "blog/mcp-tools-as-processes",
      first_published_at: "2020-01-01T00:00:00.000Z",
      content: { component: "article" },
    });

    await expect(
      resolveCategoryRoute({
        category: "mcp-tools-as-processes",
        draft: false,
      }),
    ).resolves.toEqual({
      type: "redirect",
      href: "/blog/ai/mcp-tools-as-processes",
    });
  });

  it("hides an unreleased bare article slug", async () => {
    getArticleBySlugMock.mockResolvedValue({
      id: 1,
      name: "Scheduled",
      slug: "devin-dreaming-agent-memory-review-the-writes",
      full_slug: "blog/devin-dreaming-agent-memory-review-the-writes",
      first_published_at: "2099-01-01T00:00:00.000Z",
      content: { component: "article" },
    });

    await expect(
      resolveCategoryRoute({
        category: "devin-dreaming-agent-memory-review-the-writes",
        draft: false,
      }),
    ).resolves.toEqual({ type: "not-found" });
  });
});
