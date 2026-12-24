import { describe, expect, it } from "vitest";
import {
  canonicalizeBlogTag,
  getCanonicalBlogTagRedirect,
  isIndexableTagArchive,
  MIN_INDEXABLE_TAG_POSTS,
  shouldIndexTagArchive,
} from "./canonical-blog-tag";

describe("canonicalizeBlogTag", () => {
  it("aliases next-js onto nextjs", () => {
    expect(canonicalizeBlogTag("next-js")).toBe("nextjs");
    expect(canonicalizeBlogTag("Next JS")).toBe("nextjs");
    expect(canonicalizeBlogTag("nextjs")).toBe("nextjs");
  });

  it("normalizes ordinary tag slugs", () => {
    expect(canonicalizeBlogTag(" Agents_MD ")).toBe("agents-md");
  });
});

describe("getCanonicalBlogTagRedirect", () => {
  it("returns the canonical slug for aliased archives", () => {
    expect(getCanonicalBlogTagRedirect("next-js")).toBe("nextjs");
  });

  it("returns null when the slug is already canonical", () => {
    expect(getCanonicalBlogTagRedirect("nextjs")).toBeNull();
    expect(getCanonicalBlogTagRedirect("ai")).toBeNull();
  });

  it("returns the lowercase slug for noncanonical casing", () => {
    expect(getCanonicalBlogTagRedirect("AI")).toBe("ai");
    expect(getCanonicalBlogTagRedirect("Next.js")).toBe("nextjs");
  });
});

describe("isIndexableTagArchive", () => {
  it("indexes archives with at least two posts", () => {
    expect(MIN_INDEXABLE_TAG_POSTS).toBe(2);
    expect(isIndexableTagArchive(1)).toBe(false);
    expect(isIndexableTagArchive(2)).toBe(true);
  });
});

describe("shouldIndexTagArchive", () => {
  it("keeps required archives indexable and noindexes thin tags", () => {
    expect(shouldIndexTagArchive("ai", 1)).toBe(true);
    expect(shouldIndexTagArchive("ui", 1)).toBe(false);
    expect(shouldIndexTagArchive("xstate", 2)).toBe(true);
  });
});
