import { describe, expect, it } from "vitest";
import { metadata } from "./page";

describe("article-not-found metadata", () => {
  it("noindexes the rewritten missing-page route", () => {
    expect(metadata.title).toBe("Page not found");
    expect(metadata.robots).toEqual({
      index: false,
      follow: false,
    });
  });
});
