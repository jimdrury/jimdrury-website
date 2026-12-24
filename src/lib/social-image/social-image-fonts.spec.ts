import { describe, expect, it } from "vitest";
import { SOCIAL_IMAGE_FONT_FAMILY } from "./social-image";
import { loadSocialImageFonts } from "./social-image-fonts";

describe("loadSocialImageFonts", () => {
  it("loads local Bricolage Grotesque TTF files for Satori", async () => {
    const fonts = await loadSocialImageFonts();

    expect(fonts).toHaveLength(2);
    expect(fonts.map((font) => font.weight).sort()).toEqual([700, 800]);
    expect(fonts.every((font) => font.name === SOCIAL_IMAGE_FONT_FAMILY)).toBe(
      true,
    );

    for (const font of fonts) {
      const bytes = new Uint8Array(font.data);
      expect(bytes.byteLength).toBeGreaterThan(1000);
      expect(Array.from(bytes.slice(0, 4))).toEqual([0, 1, 0, 0]);
    }
  });
});
