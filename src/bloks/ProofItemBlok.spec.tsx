import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProofItemBlok } from "./ProofItemBlok";

describe("ProofItemBlok", () => {
  it("renders visually hidden proof text for nested Storyblok editing", () => {
    render(
      <ProofItemBlok
        blok={{
          _uid: "proof-1",
          component: "proof_item",
          label: "Talks",
          value: "40+",
        }}
      />,
    );

    expect(screen.getByText("Talks 40+")).toHaveClass("sr-only");
  });

  it("returns null when the proof item is incomplete", () => {
    const { container } = render(
      <ProofItemBlok
        blok={{
          _uid: "proof-1",
          component: "proof_item",
          label: "Talks",
        }}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
