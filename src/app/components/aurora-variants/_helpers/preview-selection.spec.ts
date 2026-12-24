import { describe, expect, it } from "vitest";
import { frameMatchesSelection, isPreviewSelection } from "./preview-selection";

describe("preview selection", () => {
  it("accepts only known picker values", () => {
    expect(isPreviewSelection("b")).toBe(true);
    expect(isPreviewSelection("hero")).toBe(false);
  });

  it("shows every frame for all, and the three C frames for Variant C", () => {
    expect(frameMatchesSelection("a", "all")).toBe(true);
    expect(frameMatchesSelection("d", "all")).toBe(true);
    expect(frameMatchesSelection("c-home", "c")).toBe(true);
    expect(frameMatchesSelection("c-projects", "c")).toBe(true);
    expect(frameMatchesSelection("c-contact", "c")).toBe(true);
    expect(frameMatchesSelection("a", "c")).toBe(false);
    expect(frameMatchesSelection("c-projects", "c-projects")).toBe(true);
    expect(frameMatchesSelection("c-home", "c-projects")).toBe(false);
  });
});
