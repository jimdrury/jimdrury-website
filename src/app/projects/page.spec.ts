import { describe, expect, it } from "vitest";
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
      images: [{ url: "/opengraph-image" }],
    });
  });
});
