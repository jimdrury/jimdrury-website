import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  fetchStoryBySlugMock,
  notFoundMock,
  createSocialImageResponseMock,
  readCurrentUtcDayMock,
} = vi.hoisted(() => ({
  fetchStoryBySlugMock: vi.fn(),
  notFoundMock: vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
  createSocialImageResponseMock: vi.fn(
    async ({ title }: { title: string }) => ({
      title,
    }),
  ),
  readCurrentUtcDayMock: vi.fn(async () => "2026-12-24"),
}));

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  notFound: notFoundMock,
}));

vi.mock("@/lib/cache-tags", () => ({
  getStoryCacheTags: vi.fn(() => ["story"]),
}));

vi.mock("@/lib/storyblok-story", () => ({
  fetchStoryBySlug: fetchStoryBySlugMock,
}));

vi.mock("@/lib/article-release", () => ({
  readCurrentUtcDay: readCurrentUtcDayMock,
}));

vi.mock("./create-social-image-response", () => ({
  createSocialImageResponse: createSocialImageResponseMock,
}));

import { StoryblokUnavailableError } from "@/lib/storyblok-errors";
import { renderCmsSocialImage } from "./render-cms-social-image";

describe("renderCmsSocialImage", () => {
  beforeEach(() => {
    fetchStoryBySlugMock.mockReset();
    notFoundMock.mockClear();
    createSocialImageResponseMock.mockClear();
    readCurrentUtcDayMock.mockReset();
    readCurrentUtcDayMock.mockResolvedValue("2026-12-24");
  });

  it("uses About Me from the CMS story", async () => {
    fetchStoryBySlugMock.mockResolvedValue({
      name: "About Me",
      content: { component: "page" },
    });

    await renderCmsSocialImage("about");

    expect(createSocialImageResponseMock).toHaveBeenCalledWith({
      title: "About Me",
    });
  });

  it("returns not found for a missing legal story", async () => {
    fetchStoryBySlugMock.mockResolvedValue(null);

    await expect(renderCmsSocialImage("legal/privacy-policy")).rejects.toThrow(
      "NOT_FOUND",
    );
  });

  it("falls back to a slug title when Storyblok is unavailable", async () => {
    fetchStoryBySlugMock.mockRejectedValue(
      new StoryblokUnavailableError({
        message: "unavailable",
        status: 503,
        slug: "about",
        version: "published",
        cause: new Error("network"),
      }),
    );

    await renderCmsSocialImage("about");

    expect(createSocialImageResponseMock).toHaveBeenCalledWith({
      title: "About",
    });
    expect(notFoundMock).not.toHaveBeenCalled();
  });

  it("hides unreleased article titles", async () => {
    fetchStoryBySlugMock.mockResolvedValue({
      name: "Embargoed title",
      content: { component: "article" },
      first_published_at: "2099-01-01T00:00:00.000Z",
    });

    await expect(renderCmsSocialImage("blog/embargoed-title")).rejects.toThrow(
      "NOT_FOUND",
    );
    expect(createSocialImageResponseMock).not.toHaveBeenCalled();
  });

  it("does not invent an article title when Storyblok is unavailable", async () => {
    fetchStoryBySlugMock.mockRejectedValue(
      new StoryblokUnavailableError({
        message: "unavailable",
        status: 503,
        slug: "blog/embargoed-title",
        version: "published",
        cause: new Error("network"),
      }),
    );

    await expect(renderCmsSocialImage("blog/embargoed-title")).rejects.toThrow(
      "NOT_FOUND",
    );
    expect(createSocialImageResponseMock).not.toHaveBeenCalled();
  });
});
