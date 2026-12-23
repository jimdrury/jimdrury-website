import { beforeEach, describe, expect, it, vi } from "vitest";

const { draftModeMock } = vi.hoisted(() => ({
  draftModeMock: vi.fn(),
}));

vi.mock("next/headers", () => ({
  draftMode: draftModeMock,
}));

vi.mock("@/storyblok/preview/story-preview-render", () => ({
  StoryPreviewRender: () => null,
}));

vi.mock("@/storyblok/renderer", () => ({
  REGISTERED_BLOK_COMPONENTS: new Set(["article", "page"]),
}));

import { renderStoryPreview } from "./render-story-preview";

const story = {
  id: 42,
  name: "About",
  slug: "about",
  full_slug: "about",
  content: { component: "page" },
};

describe("renderStoryPreview", () => {
  beforeEach(() => {
    draftModeMock.mockReset();
    draftModeMock.mockResolvedValue({ isEnabled: true });
  });

  it("renders a matching registered story in draft mode", async () => {
    await expect(renderStoryPreview(story, "/about", 42)).resolves.toBeTruthy();
  });

  it("rejects a story whose id does not match the preview session", async () => {
    await expect(renderStoryPreview(story, "/about", 7)).resolves.toBeNull();
  });

  it("rejects an unregistered root component", async () => {
    await expect(
      renderStoryPreview(
        { ...story, content: { component: "not-a-blok" } },
        "/about",
        42,
      ),
    ).resolves.toBeNull();
  });
});
