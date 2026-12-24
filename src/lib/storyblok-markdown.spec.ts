import { beforeEach, describe, expect, it, vi } from "vitest";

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

vi.mock("@/lib/storyblok-story", () => ({
  fetchStoryBySlug: vi.fn(),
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

import { fetchStoryBySlug } from "@/lib/storyblok-story";
import { renderStoryMarkdownResponse } from "./storyblok-markdown";

describe("renderStoryMarkdownResponse", () => {
  beforeEach(() => {
    vi.mocked(fetchStoryBySlug).mockReset();
  });

  it("returns not found for unreleased published articles", async () => {
    vi.mocked(fetchStoryBySlug).mockResolvedValue({
      name: "Scheduled",
      slug: "scheduled-article",
      full_slug: "blog/scheduled-article",
      first_published_at: "2099-01-01T00:00:00.000Z",
      published_at: "2099-01-01T00:00:00.000Z",
      content: { component: "article", body: [] },
    });

    const response = await renderStoryMarkdownResponse(
      "blog/scheduled-article",
    );

    expect(response.status).toBe(404);
  });

  it("returns not found for the site settings story", async () => {
    const response = await renderStoryMarkdownResponse("site_settings");

    expect(response.status).toBe(404);
    expect(fetchStoryBySlug).not.toHaveBeenCalled();
  });

  it("strips a custom recent posts heading before appending the homepage list", async () => {
    vi.mocked(fetchStoryBySlug).mockResolvedValue({
      name: "Home",
      content: {
        component: "page",
        body: [
          {
            _uid: "copy-1",
            component: "typography",
            content: "Jim writes about Next.js.",
          },
          {
            _uid: "posts-1",
            component: "recent_posts",
            title: "Latest writing",
            count: 8,
          },
        ],
      },
    });

    const response = await renderStoryMarkdownResponse("home");
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("Jim writes about Next.js.");
    expect(body).toContain("## Recent posts");
    expect(body).not.toContain("## Latest writing");
    expect(body.match(/## Recent posts/g)).toHaveLength(1);
  });
});
