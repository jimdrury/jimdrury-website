import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ArticleAuthor } from "./article-author";

describe("ArticleAuthor", () => {
  it("renders the author name and role", () => {
    render(<ArticleAuthor />);

    expect(screen.getByText("Jim Drury")).toBeInTheDocument();
    expect(
      screen.getByText("Head of Platform Innovation, VMO2"),
    ).toBeInTheDocument();
  });
});
