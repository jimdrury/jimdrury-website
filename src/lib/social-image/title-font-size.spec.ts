import { describe, expect, it } from "vitest";
import {
  getSocialImageTitleFontSize,
  getSocialImageTitleLineCount,
} from "./title-font-size";

describe("getSocialImageTitleFontSize", () => {
  it.each(["Jim Drury", "Projects", "Contact", "Blog", "About", "About Me"])(
    "uses a huge size for short title %s",
    (title) => {
      expect(getSocialImageTitleFontSize(title)).toBeGreaterThanOrEqual(104);
      expect(getSocialImageTitleFontSize(title)).toBeLessThanOrEqual(136);
    },
  );

  it("scales long titles down so they wrap within four lines", () => {
    const title =
      "Claude Code reads AGENTS.md now. Your CLAUDE.md (and your telemetry settings) can still veto it.";
    const size = getSocialImageTitleFontSize(title);

    expect(size).toBeLessThan(104);
    expect(size).toBeGreaterThanOrEqual(44);
    expect(getSocialImageTitleLineCount(title, size)).toBeLessThanOrEqual(4);
  });

  it("shrinks a single long word so it stays inside the card width", () => {
    const title = "Supercalifragilisticexpialidocious";
    const size = getSocialImageTitleFontSize(title);

    expect(size).toBeLessThan(104);
    expect(size).toBeGreaterThanOrEqual(44);
    expect(title.length * size * 0.58).toBeLessThanOrEqual(1056);
  });

  it("keeps shrinking a very long word until it fits the card", () => {
    const title = "A".repeat(50);
    const size = getSocialImageTitleFontSize(title);

    expect(size).toBeLessThan(44);
    expect(title.length * size * 0.58).toBeLessThanOrEqual(1056);
  });
});
