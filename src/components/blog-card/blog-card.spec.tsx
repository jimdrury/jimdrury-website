import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlogCard } from "./blog-card";

describe("BlogCard", () => {
  it("renders a read more link when href is provided", () => {
    render(<BlogCard title="Test Post" href="/blog/test" />);

    const link = screen.getByRole("link", {
      name: /Test Post/,
    });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/blog/test");
    expect(screen.getByText("Test Post")).toBeInTheDocument();
  });

  it("renders date when provided", () => {
    render(
      <BlogCard title="Post" date="April 1, 2025" dateTime="2025-04-01" />,
    );

    const time = screen.getByText("April 1, 2025");
    expect(time).toBeInTheDocument();
    expect(time.closest("time")).toHaveAttribute("datetime", "2025-04-01");
  });

  it("renders excerpt when provided", () => {
    render(<BlogCard title="Post" excerpt="A short summary" />);

    expect(
      document.querySelector('meta[itemProp="description"]'),
    ).toHaveAttribute("content", "A short summary");
  });

  it("does not render date or excerpt when omitted", () => {
    const { container } = render(<BlogCard title="Post" />);

    expect(container.querySelector("time")).toBeNull();
    expect(container.querySelector('meta[itemProp="description"]')).toBeNull();
  });

  it("renders as article when href is omitted", () => {
    render(<BlogCard title="Post" />);

    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(
      <BlogCard title="Post" href="/blog/post" className="custom-class" />,
    );

    expect(screen.getByRole("article")).toHaveClass("custom-class");
  });

  it("renders as a blog posting article", () => {
    render(<BlogCard title="Post" />);

    expect(screen.getByRole("article")).toHaveAttribute(
      "itemType",
      "https://schema.org/BlogPosting",
    );
  });

  it("renders custom children instead of default card content", () => {
    render(<BlogCard title="Post">Custom content</BlogCard>);

    expect(screen.getByText("Custom content")).toBeInTheDocument();
    expect(screen.queryByText("Post")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Read more about/i })).toBeNull();
  });

  it("renders image with fallback alt and default dimensions", () => {
    render(<BlogCard title="With image" imageSrc="/hero.jpg" />);

    const image = screen.getByRole("img", { name: "With image" });
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("width", "1600");
    expect(image).toHaveAttribute("height", "1000");
  });

  it("renders image with explicit image props", () => {
    render(
      <BlogCard
        title="With image"
        imageSrc="/hero.jpg"
        imageAlt="Custom alt"
        imageWidth={1200}
        imageHeight={630}
        imageLoading="eager"
        imageFetchPriority="high"
      />,
    );

    const image = screen.getByRole("img", { name: "Custom alt" });
    expect(image).toHaveAttribute("width", "1200");
    expect(image).toHaveAttribute("height", "630");
    expect(image).toHaveAttribute("loading", "eager");
    expect(image).toHaveAttribute("fetchpriority", "high");
  });

  it("renders category as an overlay when image is present", () => {
    render(
      <BlogCard title="With image" imageSrc="/hero.jpg" category="Design" />,
    );

    expect(screen.getByText("Design")).toBeInTheDocument();
  });

  it("renders category when provided", () => {
    render(<BlogCard title="No image" category="Design" />);

    expect(screen.getByText("Design")).toBeInTheDocument();
  });

  it("compact density keeps the excerpt in metadata", () => {
    render(
      <BlogCard
        title="Compact Post"
        href="/blog/compact"
        excerpt="A short summary"
        density="compact"
      />,
    );

    expect(
      document.querySelector('meta[itemProp="description"]'),
    ).toHaveAttribute("content", "A short summary");
  });

  it("compact density makes the whole card a single title link", () => {
    render(
      <BlogCard title="Compact Post" href="/blog/compact" density="compact" />,
    );

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/blog/compact");
    expect(links[0]).toHaveAccessibleName(/Compact Post/);
  });

  it("clamps the featured excerpt to four lines", () => {
    const { container } = render(
      <BlogCard
        title="A very long title that should clamp"
        excerpt="A longer excerpt that can wrap across four lines."
        density="featured"
      />,
    );

    expect(container.querySelector(".line-clamp-4")).toBeInTheDocument();
  });
});
