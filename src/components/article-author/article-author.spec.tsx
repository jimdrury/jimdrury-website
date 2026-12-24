import { render, screen } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";
import { ArticleAuthor } from "./article-author";

vi.mock("next/image", () => ({
  default: ({
    alt,
    ...props
  }: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) => (
    // biome-ignore lint/performance/noImgElement: next/image mock for unit tests
    <img alt={alt} {...props} />
  ),
}));

describe("ArticleAuthor", () => {
  it("renders the author name and role", () => {
    render(<ArticleAuthor />);

    expect(screen.getByText("Jim Drury")).toBeInTheDocument();
    expect(
      screen.getByText("Head of Platform Innovation, VMO2"),
    ).toBeInTheDocument();
    expect(screen.getByRole("presentation")).toHaveAttribute("sizes", "52px");
  });
});
