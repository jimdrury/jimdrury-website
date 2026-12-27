import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { SbBlokData, StoryData } from "@/storyblok/lib";
import { StatStripBlok } from "./StatStripBlok";

vi.mock("@/storyblok/blok-runtime", () => ({
  BlokRenderer: ({ blok }: { blok: SbBlokData }) => (
    <div data-testid={`nested-${blok.component}`}>{String(blok._uid)}</div>
  ),
}));

const aboutStory = {
  name: "About",
  content: { component: "page" },
} as StoryData;

describe("StatStripBlok", () => {
  it("uses the indigo canvas background", () => {
    const { container } = render(
      <StatStripBlok
        blok={{
          _uid: "strip-1",
          component: "stat_strip",
          items: [{ _uid: "stat-1", component: "stat_item" }],
        }}
        pathname="/about"
        story={aboutStory}
      />,
    );

    expect(container.querySelector("section")).toHaveClass(
      "bg-[var(--bg-canvas)]",
    );
  });
});
