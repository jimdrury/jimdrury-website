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

vi.mock("@/lib/blog", () => ({
  getBlogIndexArchive: vi.fn(async () => ({ stories: [] })),
  getDefaultStoryCategory: vi.fn(() => "ai"),
}));

vi.mock("@/lib/seo", () => ({
  getArticlesWithPath: vi.fn(() => []),
}));

import { blokMarkdown, renderBlokMarkdown } from "./markdown-renderer";
import { blokComponents } from "./renderer";

describe("blokMarkdown parity", () => {
  it("registers a markdown renderer for every HTML blok", () => {
    expect(Object.keys(blokMarkdown).sort()).toEqual(
      Object.keys(blokComponents).sort(),
    );
  });
});

describe("social_links markdown", () => {
  it("omits profiles hidden from the contact page", async () => {
    const markdown = await renderBlokMarkdown({
      pathname: "/contact",
      story: { name: "Contact", content: { component: "page" } },
      blok: {
        component: "social_links",
        heading: "Profiles",
        links: [
          {
            component: "social_link",
            label: "GitHub",
            url: "https://github.com/jimdrury",
            on_contact: true,
          },
          {
            component: "social_link",
            label: "YouTube",
            url: "https://www.youtube.com/@jim_drury",
            on_contact: false,
          },
        ],
      },
    });

    expect(markdown).toContain("[GitHub](https://github.com/jimdrury)");
    expect(markdown).not.toContain("YouTube");
  });
});
