import { describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock("@/environment", () => ({
  environment: {
    STORYBLOK_ACCESS_TOKEN: "test-token",
    STORYBLOK_SPACE_ID: "12345",
    STORYBLOK_WEBHOOK_SECRET: "webhook-secret",
  },
}));

vi.mock("@/storyblok", () => ({
  getStoryblokApi: vi.fn(),
  getStoryblokCv: vi.fn(),
}));

vi.mock("@/lib/storyblok-story", () => ({
  fetchStoryBySlug: vi.fn(),
}));

const { getBlogStoriesSnapshotMock, getBlogTagsMock } = vi.hoisted(() => ({
  getBlogStoriesSnapshotMock: vi.fn(),
  getBlogTagsMock: vi.fn(),
}));

vi.mock("@/storyblok/blog-listings", () => ({
  applySnapshotCacheLife: vi.fn(),
  getArticlesByTag: vi.fn(),
  getBlogStoriesSnapshot: getBlogStoriesSnapshotMock,
  getBlogTags: getBlogTagsMock,
}));

describe("getDefaultStoryCategory", () => {
  it("uses a stable category when an article has no tags", async () => {
    const { getDefaultStoryCategory } = await import("./blog");

    expect(
      getDefaultStoryCategory({
        id: 1,
        name: "MCP tools as processes",
        slug: "mcp-tools-as-processes",
        full_slug: "blog/mcp-tools-as-processes",
        tag_list: [],
        content: { component: "article" },
      }),
    ).toBe("general");
  });

  it("prefers the ai tag when several tags are present", async () => {
    const { getDefaultStoryCategory } = await import("./blog");

    expect(
      getDefaultStoryCategory({
        id: 2,
        name: "AI at scale",
        slug: "ai-at-scale-known-cost-not-token-surprise",
        full_slug: "blog/ai-at-scale-known-cost-not-token-surprise",
        tag_list: ["gemini", "ai"],
        content: { component: "article" },
      }),
    ).toBe("ai");
  });
});

describe("getFeaturedBlogCategories", () => {
  const categories = [
    { slug: "ai", label: "AI", count: 10, href: "/blog/ai" },
    { slug: "agents", label: "Agents", count: 8, href: "/blog/agents" },
    { slug: "mcp", label: "MCP", count: 6, href: "/blog/mcp" },
    {
      slug: "typescript",
      label: "TypeScript",
      count: 5,
      href: "/blog/typescript",
    },
    { slug: "nextjs", label: "Next.js", count: 3, href: "/blog/nextjs" },
  ];

  it("keeps the first four categories on the index", async () => {
    const { getFeaturedBlogCategories } = await import("./blog");

    expect(
      getFeaturedBlogCategories(categories).map((item) => item.slug),
    ).toEqual(["ai", "agents", "mcp", "typescript"]);
  });

  it("appends the active category when it is outside the featured set", async () => {
    const { getFeaturedBlogCategories } = await import("./blog");

    expect(
      getFeaturedBlogCategories(categories, "nextjs").map((item) => item.slug),
    ).toEqual(["ai", "agents", "mcp", "typescript", "nextjs"]);
  });
});

const makeStory = (id: number, tag: string) => {
  return {
    id,
    name: `Post ${id}`,
    slug: `post-${id}`,
    full_slug: `blog/post-${id}`,
    tag_list: [tag],
    content: { component: "article" },
  };
};

describe("getBlogCategoryArchive", () => {
  it("reports the full category total and page count", async () => {
    getBlogStoriesSnapshotMock.mockResolvedValue({
      visibleStories: Array.from({ length: 20 }, (_, index) =>
        makeStory(index + 1, "ai"),
      ),
      nextReleaseAt: null,
    });

    const { getBlogCategoryArchive } = await import("./blog");
    const archive = await getBlogCategoryArchive({
      category: "ai",
      page: 1,
      version: "published",
    });

    expect(archive.stories).toHaveLength(9);
    expect(archive.pagination).toMatchObject({
      page: 1,
      total: 20,
      totalPages: 3,
      hasPrevious: false,
      hasNext: true,
    });
  });

  it("returns the requested later page of a category", async () => {
    getBlogStoriesSnapshotMock.mockResolvedValue({
      visibleStories: Array.from({ length: 20 }, (_, index) =>
        makeStory(index + 1, "ai"),
      ),
      nextReleaseAt: null,
    });

    const { getBlogCategoryArchive } = await import("./blog");
    const archive = await getBlogCategoryArchive({
      category: "ai",
      page: 2,
      version: "published",
    });

    expect(archive.stories.map((story) => story.id)).toEqual([
      10, 11, 12, 13, 14, 15, 16, 17, 18,
    ]);
    expect(archive.pagination.page).toBe(2);
  });
});

describe("getBlogCategoryPaginationStaticParams", () => {
  it("lists later pages for categories that need them", async () => {
    getBlogTagsMock.mockResolvedValue([
      { slug: "ai", count: 20 },
      { slug: "mcp", count: 4 },
    ]);

    const { getBlogCategoryPaginationStaticParams } = await import("./blog");

    await expect(getBlogCategoryPaginationStaticParams()).resolves.toEqual([
      { category: "ai", page: "2" },
      { category: "ai", page: "3" },
    ]);
  });
});
