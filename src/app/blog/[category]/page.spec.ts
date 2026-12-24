import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

const {
  draftModeMock,
  getBlogTagsMock,
  getArticleBySlugMock,
  getDefaultStoryCategoryMock,
  notFoundMock,
  redirectMock,
} = vi.hoisted(() => ({
  draftModeMock: vi.fn(),
  getBlogTagsMock: vi.fn(),
  getArticleBySlugMock: vi.fn(),
  getDefaultStoryCategoryMock: vi.fn(() => "ai"),
  notFoundMock: vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
  redirectMock: vi.fn((href: string) => {
    throw new Error(`REDIRECT:${href}`);
  }),
}));

vi.mock("next/headers", () => ({
  draftMode: draftModeMock,
}));

vi.mock("next/navigation", () => ({
  notFound: notFoundMock,
  redirect: redirectMock,
  permanentRedirect: redirectMock,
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

vi.mock("./_components/render/render", () => ({
  Render: () => null,
}));

import Page from "./page";

const pageProps = (category: string) => ({
  params: Promise.resolve({ category }),
  searchParams: Promise.resolve({}),
});

describe("/blog/[category] route", () => {
  beforeEach(() => {
    draftModeMock.mockReset();
    getBlogTagsMock.mockReset();
    getArticleBySlugMock.mockReset();
    notFoundMock.mockClear();
    redirectMock.mockClear();
    draftModeMock.mockResolvedValue({ isEnabled: false });
    getBlogTagsMock.mockResolvedValue([{ slug: "ai", count: 1 }]);
    getDefaultStoryCategoryMock.mockReturnValue("ai");
  });

  it("renders a known category archive", async () => {
    await expect(Page(pageProps("ai"))).resolves.toBeTruthy();
    expect(getArticleBySlugMock).not.toHaveBeenCalled();
    expect(notFoundMock).not.toHaveBeenCalled();
    expect(redirectMock).not.toHaveBeenCalled();
  });

  it("permanently redirects the next-js archive to nextjs", async () => {
    await expect(Page(pageProps("next-js"))).rejects.toThrow(
      "REDIRECT:/blog/nextjs",
    );
    expect(redirectMock).toHaveBeenCalledWith("/blog/nextjs");
  });

  it("redirects a bare article slug to the canonical category URL", async () => {
    getArticleBySlugMock.mockResolvedValue({
      id: 1,
      name: "MCP tools",
      slug: "mcp-tools-as-processes",
      full_slug: "blog/mcp-tools-as-processes",
      first_published_at: "2020-01-01T00:00:00.000Z",
      content: { component: "article" },
    });

    await expect(Page(pageProps("mcp-tools-as-processes"))).rejects.toThrow(
      "REDIRECT:/blog/ai/mcp-tools-as-processes",
    );
    expect(redirectMock).toHaveBeenCalledWith(
      "/blog/ai/mcp-tools-as-processes",
    );
  });

  it("returns not found for an unknown category that is not an article", async () => {
    getArticleBySlugMock.mockResolvedValue(null);

    await expect(Page(pageProps("missing-category"))).rejects.toThrow(
      "NOT_FOUND",
    );
    expect(notFoundMock).toHaveBeenCalledOnce();
  });
});
