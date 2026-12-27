import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { SbBlokData, StoryData } from "@/storyblok/lib";
import { GridItemBlok } from "./GridItemBlok";

vi.mock("@/storyblok/blok-runtime", () => ({
  BlokRenderer: ({ blok }: { blok: SbBlokData }) => (
    <div data-testid={`nested-${blok.component}`}>{String(blok._uid)}</div>
  ),
}));

const aboutStory = {
  name: "About",
  content: { component: "page" },
} as StoryData;

const renderItem = (blok: Parameters<typeof GridItemBlok>[0]["blok"]) => {
  return render(
    <GridItemBlok blok={blok} pathname="/about" story={aboutStory} />,
  );
};

describe("GridItemBlok", () => {
  it("returns null when the body is empty", () => {
    const { container } = renderItem({
      _uid: "item-empty",
      component: "grid_item",
      body: [],
    });

    expect(container).toBeEmptyDOMElement();
  });

  it("stretches a single nested box to the column height", () => {
    const { container } = renderItem({
      _uid: "item-box",
      component: "grid_item",
      col_span_mobile: "12",
      col_span_tablet: "6",
      col_span_desktop: "6",
      body: [{ _uid: "box-1", component: "box" }],
    });

    const column = container.querySelector(".gi-item-box");
    expect(column).toHaveClass("h-full", "[&>*:only-child]:h-full");
    expect(column).not.toHaveClass("flex");
    expect(screen.getByTestId("nested-box")).toHaveTextContent("box-1");
  });

  it("does not stretch a single non-box child", () => {
    const { container } = renderItem({
      _uid: "item-badge",
      component: "grid_item",
      body: [{ _uid: "badge-1", component: "badge" }],
    });

    const column = container.querySelector(".gi-item-badge");
    expect(column).not.toHaveClass("flex");
    expect(column).not.toHaveClass("h-full");
    expect(column).not.toHaveClass("[&>*:only-child]:h-full");
    expect(screen.getByTestId("nested-badge")).toHaveTextContent("badge-1");
  });

  it("keeps stacked body content for multi-child columns", () => {
    renderItem({
      _uid: "item-stack",
      component: "grid_item",
      body: [
        { _uid: "heading-1", component: "typography" },
        { _uid: "events-1", component: "public_events" },
      ],
    });

    expect(screen.getByTestId("nested-typography")).toHaveTextContent(
      "heading-1",
    );
    expect(screen.getByTestId("nested-public_events")).toHaveTextContent(
      "events-1",
    );
    const column = screen.getByTestId("nested-typography").parentElement;
    expect(column).not.toHaveClass("flex");
    expect(column).not.toHaveClass("h-full");
  });
});
