import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuroraBackground } from "./aurora-background";

describe("AuroraBackground", () => {
  it("uses the dark indigo fallback behind the hero canvas", () => {
    const { container } = render(<AuroraBackground variant="hero" />);
    const fallback = container.firstElementChild;

    expect(fallback).toHaveStyle({ backgroundColor: "#000f1b" });
    expect(container.querySelector("canvas")).toHaveStyle({
      backgroundColor: "#000f1b",
      opacity: "0",
    });
  });
});
