import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SimilarArticles } from "./similar-articles";

describe("SimilarArticles", () => {
  it("returns null when there are no items", () => {
    const { container } = render(<SimilarArticles items={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("renders a card grid for each item", () => {
    render(
      <SimilarArticles
        items={[
          {
            href: "/blog/nextjs/webmcp",
            title: "WebMCP",
            excerpt: "Discovery without an install.",
            publishedAt: "September 19, 2026",
            dateTime: "2026-09-19",
            imageSrc: "/hero.jpg",
            imageAlt: "Toolbox",
            category: "nextjs",
          },
        ]}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Similar posts" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("article")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(
      screen.getByText("September 19, 2026").closest("time"),
    ).toHaveAttribute("datetime", "2026-09-19");
    expect(screen.getByRole("link", { name: /WebMCP/ })).toHaveAttribute(
      "href",
      "/blog/nextjs/webmcp",
    );
  });

  it("uses a three-column grid for the cards", () => {
    render(
      <SimilarArticles
        items={[
          {
            href: "/blog/nextjs/one",
            title: "One",
          },
          {
            href: "/blog/nextjs/two",
            title: "Two",
          },
        ]}
      />,
    );

    expect(screen.getByRole("list")).toHaveClass(
      "grid",
      "grid-cols-1",
      "md:grid-cols-2",
      "lg:grid-cols-3",
    );
  });
});
