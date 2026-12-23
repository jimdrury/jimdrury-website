import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroQuote } from "./hero-quote";

describe("HeroQuote", () => {
  it("renders the homepage banner with a full-post link", () => {
    render(
      <HeroQuote
        quote="Enterprise design systems spent years policing pixels."
        citation="Jim Drury"
        citation_context="Your design system was always a behaviour spec."
        href="/blog/ai/design-system-was-always-a-behaviour-spec"
      />,
    );

    expect(
      screen.getByText(
        "Enterprise design systems spent years policing pixels.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Jim Drury")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Read the full post →" }),
    ).toHaveAttribute(
      "href",
      "/blog/ai/design-system-was-always-a-behaviour-spec",
    );
    expect(
      screen.getByRole("link", { name: "Read the full post →" }),
    ).toHaveClass("rounded-[var(--radius-8)]");
  });
});
