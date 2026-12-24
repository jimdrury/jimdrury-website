import { describe, expect, it } from "vitest";
import {
  cleanSocialImageTitle,
  getCmsSocialImageTitle,
} from "./cms-social-image-title";

describe("getCmsSocialImageTitle", () => {
  it("uses the branded home title", () => {
    expect(getCmsSocialImageTitle({ slug: "home", storyName: "Home" })).toBe(
      "Jim Drury",
    );
  });

  it("prefers About Me when the story uses that name", () => {
    expect(
      getCmsSocialImageTitle({ slug: "about", storyName: "About Me" }),
    ).toBe("About Me");
  });

  it("falls back to a clean slug title when Storyblok is unavailable", () => {
    expect(getCmsSocialImageTitle({ slug: "legal/privacy-policy" })).toBe(
      "Privacy Policy",
    );
  });

  it("strips a site-name suffix from CMS titles", () => {
    expect(cleanSocialImageTitle("Work | Jim Drury")).toBe("Work");
  });
});
