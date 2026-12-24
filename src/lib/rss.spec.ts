import { describe, expect, it, vi } from "vitest";
import { buildRssFeed } from "./rss";

vi.mock("@/lib/blog", () => {
  return {
    getDefaultStoryCategory: vi.fn(() => "ai"),
  };
});

vi.mock("@/lib/read-time", () => {
  return {
    estimateWordCount: () => 0,
  };
});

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

describe("buildRssFeed", () => {
  it("emits RSS items using first publication dates", () => {
    const xml = buildRssFeed([
      {
        id: 1,
        name: "MCP tools as processes",
        slug: "mcp-tools-as-processes",
        full_slug: "blog/mcp-tools-as-processes",
        tag_list: ["ai"],
        first_published_at: "2026-09-07T09:00:00.000Z",
        published_at: "2026-12-24T00:15:19.853Z",
        content: {
          component: "article",
          excerpt: "How MCP tools behave as processes.",
        },
      },
    ]);

    expect(xml).toContain('<rss version="2.0">');
    expect(xml).toContain(
      "<link>https://www.jimdrury.co.uk/blog/ai/mcp-tools-as-processes</link>",
    );
    expect(xml).toContain("<pubDate>Mon, 07 Sep 2026 09:00:00 GMT</pubDate>");
    expect(xml).not.toContain("24 Dec 2026");
  });
});
