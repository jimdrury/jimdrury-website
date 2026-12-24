import { describe, expect, it, vi } from "vitest";

vi.mock("@/environment", () => ({
  environment: {
    STORYBLOK_ACCESS_TOKEN: "test-token",
    STORYBLOK_SPACE_ID: "12345",
    STORYBLOK_WEBHOOK_SECRET: "webhook-secret",
  },
}));

vi.mock("./_components/projects-page/projects-page", () => ({
  ProjectsPage: () => null,
}));

vi.mock("@/lib/blog", () => ({
  getDefaultStoryCategory: vi.fn(() => undefined),
}));

vi.mock("@/lib/read-time", () => ({
  estimateWordCount: () => 0,
}));

vi.mock("@/storyblok/blog-listings-utils", () => ({
  getFeaturedImageAsset: vi.fn(() => null),
  parseStoryblokImageDimensions: vi.fn(() => null),
}));

import { metadata } from "./page";

describe("projects page metadata", () => {
  it("publishes a canonical URL, long description, and social image", () => {
    expect(metadata.title).toBe("Projects");
    expect(String(metadata.description).length).toBeGreaterThanOrEqual(50);
    expect(metadata.alternates).toEqual({
      canonical: "/projects",
      types: { "application/rss+xml": "/blog/rss.xml" },
    });
    expect(metadata.openGraph).toMatchObject({
      images: [{ url: "/projects/opengraph-image", alt: "Projects" }],
    });
  });
});
