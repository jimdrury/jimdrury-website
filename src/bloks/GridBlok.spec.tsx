import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { SbBlokData, StoryData } from "@/storyblok/lib";
import { GridBlok } from "./GridBlok";

vi.mock("@/storyblok/blok-runtime", () => ({
  BlokRenderer: ({ blok }: { blok: SbBlokData }) =>
    blok.component === "image" ? null : (
      <div data-testid={`nested-${blok.component}`}>{String(blok._uid)}</div>
    ),
}));

const articleStory = {
  name: "The Bible according to Jimothy",
  content: { component: "article" },
} as StoryData;

const renderGrid = (blok: Parameters<typeof GridBlok>[0]["blok"]) => {
  return render(
    <GridBlok
      blok={blok}
      pathname="/blog/the-bible-according-to-jimothy"
      story={articleStory}
    />,
  );
};

describe("GridBlok", () => {
  it("returns null when there are no items", () => {
    const { container } = renderGrid({
      _uid: "grid-empty",
      component: "grid",
      items: [],
    });

    expect(container).toBeEmptyDOMElement();
  });

  it("renders grid_item children without an extra column wrapper", () => {
    const { container } = renderGrid({
      _uid: "grid-items",
      component: "grid",
      items: [
        { _uid: "item-1", component: "grid_item" },
        { _uid: "item-2", component: "grid_item" },
      ],
    });

    expect(screen.getByText("item-1")).toBeInTheDocument();
    expect(container.querySelector(".col-span-12")).toBeNull();
    expect(container.querySelector(".grid")).toHaveClass("items-stretch");
  });

  it("places direct children such as box in stretched equal-height columns", () => {
    const { container } = renderGrid({
      _uid: "grid-boxes",
      component: "grid",
      items: [
        { _uid: "box-1", component: "box" },
        { _uid: "box-2", component: "box" },
      ],
    });

    const columns = container.querySelectorAll(".col-span-12");
    expect(columns).toHaveLength(2);
    for (const column of columns) {
      expect(column).toHaveClass(
        "col-span-12",
        "h-full",
        "md:col-span-6",
        "empty:hidden",
        "[&>*:only-child]:h-full",
      );
      expect(column).not.toHaveClass("flex");
    }
    expect(screen.getAllByTestId("nested-box")[0]).toHaveTextContent("box-1");
    expect(screen.getAllByTestId("nested-box")[1]).toHaveTextContent("box-2");
  });

  it("keeps intrinsic sizing for non-box direct children", () => {
    const { container } = renderGrid({
      _uid: "grid-badge",
      component: "grid",
      items: [{ _uid: "badge-1", component: "badge" }],
    });

    const column = container.querySelector(".col-span-12");
    expect(column).toHaveClass("col-span-12", "md:col-span-6", "empty:hidden");
    expect(column).not.toHaveClass("h-full");
    expect(column).not.toHaveClass("flex");
    expect(column).not.toHaveClass("[&>*:only-child]:h-full");
    expect(screen.getByTestId("nested-badge")).toHaveTextContent("badge-1");
  });

  it("hides a direct child column when the nested blok renders nothing", () => {
    const { container } = renderGrid({
      _uid: "grid-empty-child",
      component: "grid",
      items: [
        { _uid: "image-empty", component: "image" },
        { _uid: "box-1", component: "box" },
      ],
    });

    const columns = container.querySelectorAll(".col-span-12");
    expect(columns).toHaveLength(2);
    expect(columns[0]).toBeEmptyDOMElement();
    expect(columns[0]).toHaveClass("empty:hidden");
    expect(screen.getByTestId("nested-box")).toHaveTextContent("box-1");
  });

  it("falls back to the legacy columns field", () => {
    renderGrid({
      _uid: "grid-legacy",
      component: "grid",
      columns: [{ _uid: "box-legacy", component: "box" }],
    });

    expect(screen.getByTestId("nested-box")).toHaveTextContent("box-legacy");
  });
});
