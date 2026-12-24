/** @vitest-environment node */

import { describe, expect, it, vi } from "vitest";

vi.mock("@/environment", () => ({
  environment: {
    STORYBLOK_ACCESS_TOKEN: "test-token",
    STORYBLOK_SPACE_ID: "12345",
    STORYBLOK_WEBHOOK_SECRET: "webhook-secret",
  },
}));

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock("next/headers", () => ({
  draftMode: vi.fn(async () => ({ isEnabled: false })),
}));

vi.mock("@/lib/blog", () => ({
  getBlogIndexArchive: vi.fn(async () => ({
    stories: [
      {
        name: "WebMCP solves MCP discovery",
        slug: "webmcp-solves-mcp-discovery",
      },
    ],
  })),
}));

vi.mock("@/lib/seo", () => ({
  getArticlesWithPath: vi.fn(() => [
    {
      story: { name: "WebMCP solves MCP discovery" },
      path: "/blog/nextjs/webmcp-solves-mcp-discovery",
    },
  ]),
}));

import { GET } from "./route";

describe("blog markdown route", () => {
  it("returns a markdown list of posts", async () => {
    const response = await GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    expect(body).toContain("# Blog");
    expect(body).toContain(
      "[WebMCP solves MCP discovery](https://www.jimdrury.co.uk/blog/nextjs/webmcp-solves-mcp-discovery)",
    );
  });
});
