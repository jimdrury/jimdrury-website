import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AuroraVariantsShowcase } from "./aurora-variants-showcase";

vi.mock("@/components/aurora-background", () => ({
  AuroraBackground: () => null,
}));

describe("AuroraVariantsShowcase", () => {
  it("renders every preview variant and labels the Twitter profile", () => {
    render(<AuroraVariantsShowcase />);

    expect(
      screen.getByRole("heading", { name: "Aurora header variants" }),
    ).toBeInTheDocument();
    expect(document.getElementById("variant-baseline")).not.toBeNull();
    expect(document.getElementById("variant-a")).not.toBeNull();
    expect(document.getElementById("variant-b")).not.toBeNull();
    expect(document.getElementById("variant-c")).not.toBeNull();
    expect(document.getElementById("variant-d")).not.toBeNull();

    const twitterLinks = screen.getAllByRole("link", { name: "Twitter" });
    expect(twitterLinks.length).toBeGreaterThan(0);
    for (const link of twitterLinks) {
      expect(link).toHaveAttribute("href", "https://x.com/jim_drury");
    }

    expect(screen.queryByRole("link", { name: /@/ })).toBeNull();
    expect(document.body.textContent).not.toMatch(
      /mailto:|tel:|@jimdrury\.co\.uk/,
    );
    expect(document.body.textContent).not.toMatch(/\bX\b/);
  });
});
