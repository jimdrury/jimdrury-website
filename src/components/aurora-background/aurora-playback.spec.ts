import { describe, expect, it } from "vitest";
import {
  shouldPauseAuroraLoop,
  shouldUseStaticAuroraFrame,
} from "./aurora-playback";

describe("aurora playback", () => {
  it("uses a static frame only when reduced motion is preferred", () => {
    expect(shouldUseStaticAuroraFrame({ reducedMotion: true })).toBe(true);
    expect(shouldUseStaticAuroraFrame({ reducedMotion: false })).toBe(false);
  });

  it("keeps the loop running while the canvas is on screen", () => {
    expect(
      shouldPauseAuroraLoop({
        reducedMotion: false,
        documentHidden: false,
        offscreen: false,
      }),
    ).toBe(false);
  });

  it("pauses the loop when hidden, offscreen, or reduced motion", () => {
    expect(
      shouldPauseAuroraLoop({
        reducedMotion: false,
        documentHidden: true,
        offscreen: false,
      }),
    ).toBe(true);
    expect(
      shouldPauseAuroraLoop({
        reducedMotion: false,
        documentHidden: false,
        offscreen: true,
      }),
    ).toBe(true);
    expect(
      shouldPauseAuroraLoop({
        reducedMotion: true,
        documentHidden: false,
        offscreen: false,
      }),
    ).toBe(true);
  });
});
