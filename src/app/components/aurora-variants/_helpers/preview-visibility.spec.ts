import { describe, expect, it } from "vitest";
import { shouldHideAuroraVariantsPreview } from "./preview-visibility";

describe("shouldHideAuroraVariantsPreview", () => {
  it("hides the showcase on production deploys and keeps preview deploys visible", () => {
    expect(shouldHideAuroraVariantsPreview("production")).toBe(true);
    expect(shouldHideAuroraVariantsPreview("preview")).toBe(false);
    expect(shouldHideAuroraVariantsPreview("development")).toBe(false);
    expect(shouldHideAuroraVariantsPreview(undefined)).toBe(false);
  });
});
