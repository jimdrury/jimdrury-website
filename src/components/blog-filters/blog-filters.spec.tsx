import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlogFilters } from "./blog-filters";

const categories = [
  { slug: "ai", label: "AI", count: 12, href: "/blog/ai" },
  { slug: "mcp", label: "MCP", count: 4, href: "/blog/mcp" },
];

describe("BlogFilters", () => {
  it("marks All as the current page on the blog index", () => {
    render(<BlogFilters categories={categories} total={41} />);

    expect(screen.getByRole("link", { name: "All · 41" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "AI" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("marks the active category and keeps archive links", () => {
    render(<BlogFilters categories={categories} total={41} activeSlug="mcp" />);

    expect(screen.getByRole("link", { name: "MCP" })).toHaveAttribute(
      "href",
      "/blog/mcp",
    );
    expect(screen.getByRole("link", { name: "MCP" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
