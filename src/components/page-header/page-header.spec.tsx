import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PageHeader } from "./page-header";

vi.mock("@/components/aurora-background", () => ({
  AuroraBackground: ({ variant }: { variant?: string }) => (
    <div data-testid="aurora-background" data-variant={variant} />
  ),
}));

describe("PageHeader", () => {
  it("defaults the aurora background to hero", () => {
    render(<PageHeader title="Notes" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Notes" }),
    ).toBeVisible();
    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "hero",
    );
  });

  it("passes a custom aurora variant through to the background", () => {
    render(<PageHeader title="Projects" variant="tealAmber" />);

    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "tealAmber",
    );
  });
});
