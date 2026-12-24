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

vi.mock("@/storyblok", () => ({
  getStoryblokApi: () => ({
    get: vi.fn(async () => ({
      data: {
        stories: [
          {
            name: "Home",
            full_slug: "home",
            content: { component: "page" },
          },
          {
            name: "Released article",
            slug: "released-article",
            full_slug: "blog/released-article",
            tag_list: ["ai"],
            first_published_at: "2026-01-01T00:00:00.000Z",
            published_at: "2026-01-01T00:00:00.000Z",
            content: { component: "article" },
          },
          {
            name: "Unreleased article",
            slug: "unreleased-article",
            full_slug: "blog/unreleased-article",
            tag_list: ["ai"],
            first_published_at: "2099-01-01T00:00:00.000Z",
            published_at: "2099-01-01T00:00:00.000Z",
            content: { component: "article" },
          },
          {
            name: "Site settings",
            full_slug: "site_settings",
            content: { component: "site_settings" },
          },
        ],
      },
    })),
  }),
  getStoryblokCv: () => 1,
}));

import { GET } from "./route";

describe("llms.txt route", () => {
  it("includes when-to-use guidance for the site topics", async () => {
    const response = await GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("## When to use");
    expect(body).toContain("Next.js, TypeScript, Storyblok, design systems");
    expect(body).toContain("agentic engineering");
    expect(body).toContain(
      "[Projects](https://www.jimdrury.co.uk/projects): Accept: text/markdown",
    );
    expect(body).toContain(
      "[Contact](https://www.jimdrury.co.uk/contact): Accept: text/markdown",
    );
    expect(body).toContain(
      "[Blog](https://www.jimdrury.co.uk/blog): Accept: text/markdown",
    );
    expect(body).toContain(
      "[Sitemap index](https://www.jimdrury.co.uk/sitemap.xml)",
    );
    expect(body).toContain("[Twitter](https://x.com/jim_drury)");
    expect(body).toContain(
      "[Released article](https://www.jimdrury.co.uk/blog/ai/released-article)",
    );
    expect(body).not.toContain("Unreleased article");
    expect(body).not.toContain("/blog/unreleased-article");
    expect(body).not.toContain("site_settings");
    expect(body.length).toBeLessThan(30_000);
    const withoutMarkdownLinks = body.replace(
      /\[[^\]]+\]\(https?:\/\/[^)]+\)/g,
      "",
    );
    expect(withoutMarkdownLinks).not.toMatch(/https?:\/\//);
  });
});
