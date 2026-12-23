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
