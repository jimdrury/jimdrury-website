/** @vitest-environment node */

import { describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  draftMode: vi.fn(async () => ({ isEnabled: false })),
}));

vi.mock("@/lib/storyblok-story", () => ({
  fetchStoryBySlug: vi.fn(async () => ({
    name: "Home",
    content: {
      component: "page",
      body: [
        {
          _uid: "hero-1",
          component: "typography",
          content: "Jim writes about Next.js.",
        },
      ],
    },
  })),
}));

vi.mock("@/lib/blog", () => ({
  getBlogIndexArchive: vi.fn(async () => ({ stories: [] })),
  getDefaultStoryCategory: vi.fn(() => "ai"),
  getStoryDateTime: vi.fn(),
  formatStoryDate: vi.fn(),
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

describe("homepage markdown route", () => {
  it("returns markdown for the home story and recent posts", async () => {
    const response = await GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    expect(body).toContain("# Home");
    expect(body).toContain("## Recent posts");
    expect(body).toContain(
      "[WebMCP solves MCP discovery](https://www.jimdrury.co.uk/blog/nextjs/webmcp-solves-mcp-discovery)",
    );
    expect(body).toContain("## Projects");
    expect(body).not.toMatch(/n8n|radarr/i);
  });
});
