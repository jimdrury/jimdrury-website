import { describe, expect, it } from "vitest";
import { AURORA_VARIANT_UNIFORMS } from "@/components/aurora-background";
import {
  contrastRatio,
  hexToRgb,
  sampleSwirlContrast,
} from "./aurora-contrast";

describe("aurora variant contrast", () => {
  it("keeps Variant A ink at or above WCAG AA on the brightest and darkest swirls", () => {
    const sample = sampleSwirlContrast({
      uniforms: AURORA_VARIANT_UNIFORMS.tonalOrange,
      inks: {
        navy: "#000f1b",
        black: "#000000",
      },
    });

    expect(sample.worstByInk.navy).toBeGreaterThanOrEqual(4.5);
    expect(sample.worstByInk.black).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps Variant B ink at or above WCAG AA on the #fe6700 scrim", () => {
    const scrim = hexToRgb("#fe6700");

    expect(contrastRatio(hexToRgb("#000f1b"), scrim)).toBeGreaterThanOrEqual(
      4.5,
    );
    expect(contrastRatio(hexToRgb("#000000"), scrim)).toBeGreaterThanOrEqual(
      4.5,
    );
  });
});
