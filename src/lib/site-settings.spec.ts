import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock("@/lib/storyblok-story", () => ({
  fetchStoryBySlug: vi.fn(),
}));

import { cacheTag } from "next/cache";
import { fetchStoryBySlug } from "@/lib/storyblok-story";
import { getDefaultSiteSettings, getSiteSettings } from "./site-settings";

describe("getSiteSettings", () => {
  beforeEach(() => {
    vi.mocked(fetchStoryBySlug).mockReset();
    vi.mocked(cacheTag).mockReset();
  });

  it("returns defaults when Storyblok is unavailable without treating that as cached settings", async () => {
    vi.mocked(fetchStoryBySlug).mockRejectedValue(new Error("CMS down"));

    await expect(getSiteSettings("published")).resolves.toEqual(
      getDefaultSiteSettings(),
    );
  });

  it("loads draft settings without the published cache tag", async () => {
    vi.mocked(fetchStoryBySlug).mockResolvedValue({
      name: "Site settings",
      content: {
        component: "site_settings",
        header_links: [{ href: "/blog", label: "Blog" }],
        footer_links: [{ href: "/contact", label: "Contact" }],
        social_links: [
          {
            network: "github",
            label: "GitHub",
            url: "https://github.com/jimdrury",
            in_footer: true,
            on_contact: true,
          },
        ],
        article_end_cta: "Draft CTA",
      },
    });

    const settings = await getSiteSettings("draft");

    expect(fetchStoryBySlug).toHaveBeenCalledWith({
      slug: "site_settings",
      version: "draft",
    });
    expect(cacheTag).not.toHaveBeenCalled();
    expect(settings.articleEndCta).toBe("Draft CTA");
    expect(settings.headerLinks).toEqual([
      { href: "/blog", label: "Blog", footerOnly: false },
    ]);
  });

  it("tags published settings for webhook invalidation", async () => {
    vi.mocked(fetchStoryBySlug).mockResolvedValue(null);

    await getSiteSettings("published");

    expect(cacheTag).toHaveBeenCalledWith("content:site-settings:published");
  });
});
