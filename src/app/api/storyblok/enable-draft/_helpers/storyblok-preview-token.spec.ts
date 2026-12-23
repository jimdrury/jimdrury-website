import crypto from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { isValidStoryblokToken } from "./storyblok-preview-token";

vi.mock("@/environment", () => ({
  environment: {
    STORYBLOK_ACCESS_TOKEN: "test-preview-token",
    STORYBLOK_SPACE_ID: "12345",
  },
}));

const SPACE_ID = "12345";
const ACCESS_TOKEN = "test-preview-token";

const hashToken = (timestamp: string): string => {
  return crypto
    .createHash("sha1")
    .update(`${SPACE_ID}:${ACCESS_TOKEN}:${timestamp}`)
    .digest("hex");
};

const currentTimestamp = (): string => {
  return String(Math.floor(Date.now() / 1000));
};

describe("isValidStoryblokToken", () => {
  it("accepts a current, correctly hashed token", () => {
    const timestamp = currentTimestamp();

    expect(
      isValidStoryblokToken({
        spaceId: SPACE_ID,
        token: hashToken(timestamp),
        timestamp,
      }),
    ).toBe(true);
  });

  it("returns false for wrong-length tokens without throwing", () => {
    const timestamp = currentTimestamp();

    expect(() => {
      expect(
        isValidStoryblokToken({
          spaceId: SPACE_ID,
          token: "short",
          timestamp,
        }),
      ).toBe(false);
    }).not.toThrow();

    expect(() => {
      expect(
        isValidStoryblokToken({
          spaceId: SPACE_ID,
          token: `${hashToken(timestamp)}aa`,
          timestamp,
        }),
      ).toBe(false);
    }).not.toThrow();
  });
});
