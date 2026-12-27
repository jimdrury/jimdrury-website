import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { SbBlokData, StoryData } from "@/storyblok/lib";
import { ContentBandBlok } from "./ContentBandBlok";

vi.mock("@/storyblok/blok-runtime", () => ({
  BlokRenderer: ({ blok }: { blok: SbBlokData }) => (
    <div data-testid={`nested-${blok.component}`}>{String(blok._uid)}</div>
  ),
}));

const blogStory = {
  name: "Blog",
  content: { component: "page" },
} as StoryData;

describe("ContentBandBlok", () => {
  it("lets a blog grid band run edge to edge", () => {
    const { container } = render(
      <ContentBandBlok
        blok={{
          _uid: "band-1",
          component: "content_band",
          background: "none",
          body: [{ _uid: "grid-1", component: "blog_grid" }],
        }}
        pathname="/blog"
        story={blogStory}
      />,
    );

    expect(screen.getByTestId("nested-blog_grid")).toHaveTextContent("grid-1");
    expect(container.querySelector(".max-w-\\[1440px\\]")).toBeNull();
    expect(container.querySelector("section")).toBeNull();
  });

  it("keeps ordinary content bands inset", () => {
    const { container } = render(
      <ContentBandBlok
        blok={{
          _uid: "band-2",
          component: "content_band",
          background: "none",
          body: [{ _uid: "copy-1", component: "rich_text" }],
        }}
        pathname="/about"
        story={blogStory}
      />,
    );

    expect(screen.getByTestId("nested-rich_text")).toHaveTextContent("copy-1");
    expect(container.querySelector("section")).not.toBeNull();
    expect(container.innerHTML).toContain("max-w-[1440px]");
  });
});
