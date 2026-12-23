import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { BlogStory } from "@/storyblok/blog-listings-utils";
import { TableOfContents } from "./table-of-contents";

const storyWithHeadings = {
  id: 1,
  name: "Story",
  slug: "story",
  full_slug: "blog/story",
  content: {
    component: "article",
    body: [
      {
        _uid: "uid-h2",
        component: "typography",
        as: "h2",
        content: "Getting Started",
      },
      {
        _uid: "uid-h3",
        component: "typography",
        as: "h3",
        content: "Install Details",
      },
      {
        _uid: "uid-h2-2",
        component: "typography",
        as: "h2",
        content: "Next Steps",
      },
    ],
  },
} as BlogStory;

describe("TableOfContents", () => {
  it("renders the numbered rail heading and h2 links by default", () => {
    render(<TableOfContents story={storyWithHeadings} />);

    expect(screen.getByRole("heading", { name: "ON THIS PAGE" })).toHaveClass(
      "font-[family-name:var(--font-jetbrains)]",
    );
    expect(screen.getByText("ON THIS PAGE · 2 sections")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /Getting Started/ }),
    ).toHaveLength(2);
    expect(screen.getAllByText("01").length).toBeGreaterThan(0);
    expect(screen.queryByRole("link", { name: /Install Details/ })).toBeNull();
  });

  it("includes deeper headings when maxHeadingLevel allows them", () => {
    render(<TableOfContents maxHeadingLevel="h3" story={storyWithHeadings} />);

    expect(
      screen.getAllByRole("link", { name: /Install Details/ }).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText("ON THIS PAGE · 3 sections")).toBeInTheDocument();
  });
});
