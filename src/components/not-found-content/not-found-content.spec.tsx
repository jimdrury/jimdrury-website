import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NotFoundContent } from "./not-found-content";

describe("NotFoundContent", () => {
  it("renders the missing-page heading and home link", () => {
    render(<NotFoundContent />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
  });
});
