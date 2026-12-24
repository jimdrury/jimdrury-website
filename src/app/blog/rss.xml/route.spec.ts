/** @vitest-environment node */

import { describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock("@/storyblok/blog-listings", () => ({
  getAllArticles: vi.fn(async () => [
    {
      id: 1,
      name: "MCP tools as processes",
      slug: "mcp-tools-as-processes",
      full_slug: "blog/mcp-tools-as-processes",
      tag_list: ["ai"],
      first_published_at: "2026-09-07T09:00:00.000Z",
      content: { component: "article", excerpt: "Hello" },
    },
  ]),
}));

vi.mock("@/lib/blog", () => ({
  getDefaultStoryCategory: vi.fn(() => "ai"),
}));

vi.mock("@/lib/read-time", () => ({
  estimateWordCount: () => 0,
}));

vi.mock("@/storyblok/blog-listings-utils", async () => {
  const actual = await vi.importActual<
    typeof import("@/storyblok/blog-listings-utils")
  >("@/storyblok/blog-listings-utils");

  return {
    ...actual,
    getFeaturedImageAsset: () => null,
    parseStoryblokImageDimensions: () => null,
  };
});

import { GET } from "./route";

describe("blog RSS route", () => {
  it("returns an RSS document", async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain(
      "application/rss+xml",
    );
    await expect(response.text()).resolves.toContain('<rss version="2.0">');
  });
});
