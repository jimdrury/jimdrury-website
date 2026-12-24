import { describe, expect, it } from "vitest";
import { withArchivePostCount } from "./archive-eyebrow";

describe("withArchivePostCount", () => {
  it("replaces a stale CMS post count with the live archive total", () => {
    expect(withArchivePostCount("BLOG ARCHIVE / 31 POSTS", 42)).toBe(
      "BLOG ARCHIVE / 42 POSTS",
    );
  });

  it("builds a default archive label when the eyebrow is missing", () => {
    expect(withArchivePostCount(undefined, 42)).toBe(
      "BLOG ARCHIVE  /  42 POSTS",
    );
  });
});
