import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ErrorPage from "./error";

describe("ErrorPage", () => {
  it("exposes the skip-link target on the main landmark", () => {
    render(<ErrorPage error={new Error("boom")} retry={vi.fn()} />);

    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
  });
});
