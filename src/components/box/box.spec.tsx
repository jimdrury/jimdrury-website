import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Box } from "./box";

describe("Box", () => {
  it("renders children", () => {
    render(<Box>Callout</Box>);

    expect(screen.getByText("Callout")).toBeInTheDocument();
  });

  it("makes nested headings bold with space beneath them", () => {
    render(
      <Box data-testid="box">
        <h3>Title</h3>
      </Box>,
    );

    expect(screen.getByTestId("box")).toHaveClass(
      "[&_:is(h1,h2,h3,h4,h5,h6)]:mb-4",
      "[&_:is(h1,h2,h3,h4,h5,h6)]:font-bold",
    );
  });

  it("uses on-action-primary tokens for a yellow background", () => {
    render(
      <Box backgroundColour="yellow" data-testid="box">
        Callout
      </Box>,
    );

    expect(screen.getByTestId("box")).toHaveClass(
      "bg-[var(--action-primary)]",
      "text-[var(--action-primary-text)]",
      "[--text-primary:var(--action-primary-text)]",
      "[--text-accent-aa:var(--bg-void)]",
      "[--inline-code-bg:var(--bg-void)]",
      "[--inline-code-fg:var(--action-secondary)]",
      "[&_:not(pre)>code]:bg-[var(--bg-void)]",
      "[&_:not(pre)>code]:text-[var(--action-secondary)]",
      "[&_strong]:text-[var(--action-primary-text)]",
    );
  });

  it("does not apply white text on a yellow background", () => {
    render(
      <Box backgroundColour="yellow" data-testid="box" textColour="white">
        Callout
      </Box>,
    );

    expect(screen.getByTestId("box")).not.toHaveClass("text-white");
    expect(screen.getByTestId("box")).toHaveClass(
      "text-[var(--action-primary-text)]",
    );
  });
});
