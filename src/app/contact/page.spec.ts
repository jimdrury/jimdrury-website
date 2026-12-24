import { describe, expect, it } from "vitest";
import { metadata } from "./page";

describe("contact page metadata", () => {
  it("publishes a canonical URL, description, and social image", () => {
    expect(metadata.title).toBe("Contact");
    expect(String(metadata.description).length).toBeGreaterThanOrEqual(50);
    expect(metadata.alternates).toEqual({
      canonical: "/contact",
      types: { "application/rss+xml": "/blog/rss.xml" },
    });
    expect(metadata.openGraph).toMatchObject({
      images: [{ url: "/opengraph-image" }],
    });
  });
});
