import { describe, expect, it } from "vitest";
import { contrastRatio } from "./contrast";
import { SOCIAL_IMAGE_COLORS } from "./social-image";

describe("social image contrast", () => {
  it.each([
    SOCIAL_IMAGE_COLORS.indigoDeep,
    SOCIAL_IMAGE_COLORS.indigoMid,
    SOCIAL_IMAGE_COLORS.indigoLift,
  ])("keeps burnt-orange titles at strong contrast on %s", (background) => {
    expect(
      contrastRatio(SOCIAL_IMAGE_COLORS.title, background),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps the site label readable on the deep indigo stop", () => {
    expect(
      contrastRatio(SOCIAL_IMAGE_COLORS.site, SOCIAL_IMAGE_COLORS.indigoDeep),
    ).toBeGreaterThanOrEqual(4.5);
  });
});
