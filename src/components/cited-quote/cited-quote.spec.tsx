import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CitedQuote } from "./cited-quote";

describe("CitedQuote", () => {
  it("renders the quote, citation, and cited-post badge", () => {
    render(
      <CitedQuote
        quote="You and I don't need the same interfaces."
        citation="shadcn (@shadcn)"
        citation_context="15 Nov 2026, on X"
      />,
    );

    expect(
      screen.getByText("You and I don't need the same interfaces."),
    ).toBeInTheDocument();
    expect(screen.getByText("shadcn (@shadcn)")).toBeInTheDocument();
    expect(screen.getByText(/15 Nov 2026, on X/)).toBeInTheDocument();
    expect(screen.getByText("CITED POST")).toBeInTheDocument();
  });

  it("links the cited-post badge when href is provided", () => {
    render(
      <CitedQuote
        quote="Quoted line"
        citation="Author"
        href="https://x.com/example/status/1"
      />,
    );

    expect(screen.getByRole("link", { name: "CITED POST" })).toHaveAttribute(
      "href",
      "https://x.com/example/status/1",
    );
  });

  it("omits citation context when it is not provided", () => {
    const { container } = render(
      <CitedQuote quote="Quoted line" citation="Author" />,
    );

    expect(container.querySelector("figcaption")?.textContent).toBe(
      "— AuthorCITED POST",
    );
  });

  it("keeps a long citation from collapsing the cited-post badge", () => {
    render(
      <CitedQuote
        quote="Quoted line"
        citation="Interoperable Context"
        citation_context="Open letter from OpenAI, Microsoft, NVIDIA and Notion, 7 December 2026"
      />,
    );

    expect(screen.getByText("CITED POST")).toBeInTheDocument();
    expect(
      screen.getByText(/Open letter from OpenAI, Microsoft, NVIDIA and Notion/),
    ).toBeInTheDocument();
  });
});
