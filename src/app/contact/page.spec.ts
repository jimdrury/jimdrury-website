import { describe, expect, it, vi } from "vitest";

vi.mock("@/environment", () => ({
  environment: {
    STORYBLOK_ACCESS_TOKEN: "test-token",
    STORYBLOK_SPACE_ID: "12345",
    STORYBLOK_WEBHOOK_SECRET: "webhook-secret",
  },
}));

vi.mock("./_components/contact-page/contact-page", () => ({
  ContactPage: () => null,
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

describe("contact page metadata", () => {
  it("publishes a canonical URL, description, and social image", () => {
    expect(metadata.title).toBe("Contact");
    expect(metadata.description).toBe(
      "Get in touch with Jim Drury about speaking, workshops, collaboration, Storyblok, Next.js and agentic engineering, via GitHub, LinkedIn, Twitter or YouTube.",
    );
    expect(String(metadata.description).length).toBe(155);
    expect(metadata.alternates).toEqual({
      canonical: "/contact",
      types: { "application/rss+xml": "/blog/rss.xml" },
    });
    expect(metadata.openGraph).toMatchObject({
      images: [{ url: "/contact/opengraph-image", alt: "Contact" }],
    });
  });
});
