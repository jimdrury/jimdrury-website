import { describe, expect, it } from "vitest";
import {
  isLowPowerAuroraClient,
  shouldPauseAuroraLoop,
  shouldUseStaticAuroraFrame,
} from "./aurora-playback";

describe("aurora playback", () => {
  it("uses a static frame for reduced motion and low-power clients", () => {
    expect(
      shouldUseStaticAuroraFrame({ reducedMotion: true, lowPower: false }),
    ).toBe(true);
    expect(
      shouldUseStaticAuroraFrame({ reducedMotion: false, lowPower: true }),
    ).toBe(true);
    expect(
      shouldUseStaticAuroraFrame({ reducedMotion: false, lowPower: false }),
    ).toBe(false);
  });

  it("pauses the loop when hidden, offscreen, static, or reduced motion", () => {
    expect(
      shouldPauseAuroraLoop({
        reducedMotion: false,
        documentHidden: true,
        offscreen: false,
        lowPower: false,
      }),
    ).toBe(true);
    expect(
      shouldPauseAuroraLoop({
        reducedMotion: false,
        documentHidden: false,
        offscreen: true,
        lowPower: false,
      }),
    ).toBe(true);
    expect(
      shouldPauseAuroraLoop({
        reducedMotion: false,
        documentHidden: false,
        offscreen: false,
        lowPower: false,
      }),
    ).toBe(false);
  });

  it("treats save-data, few cores, and narrow viewports as low power", () => {
    expect(isLowPowerAuroraClient({ saveData: true })).toBe(true);
    expect(isLowPowerAuroraClient({ hardwareConcurrency: 4 })).toBe(true);
    expect(isLowPowerAuroraClient({ viewportWidth: 390 })).toBe(true);
    expect(
      isLowPowerAuroraClient({
        hardwareConcurrency: 8,
        viewportWidth: 1280,
      }),
    ).toBe(false);
  });
});
