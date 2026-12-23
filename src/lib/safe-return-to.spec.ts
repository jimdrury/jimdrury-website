import { describe, expect, it } from "vitest";
import { getSafeReturnTo } from "./safe-return-to";

const REQUEST_ORIGIN = "https://www.jimdrury.co.uk";

describe("getSafeReturnTo", () => {
  it("returns same-origin paths unchanged", () => {
    expect(getSafeReturnTo("/blog/ai/hello", REQUEST_ORIGIN)).toBe(
      "/blog/ai/hello",
    );
  });

  it("falls back to root when returnTo is missing", () => {
    expect(getSafeReturnTo(null, REQUEST_ORIGIN)).toBe("/");
    expect(getSafeReturnTo("", REQUEST_ORIGIN)).toBe("/");
  });

  it("rejects backslash protocol-relative open redirects", () => {
    expect(getSafeReturnTo("/\\evil.com", REQUEST_ORIGIN)).toBe("/");
  });

  it("rejects protocol-relative open redirects", () => {
    expect(getSafeReturnTo("//evil.com", REQUEST_ORIGIN)).toBe("/");
  });

  it("rejects tab-prefixed paths", () => {
    expect(getSafeReturnTo("\t/blog", REQUEST_ORIGIN)).toBe("/");
    expect(getSafeReturnTo("\t//evil.com", REQUEST_ORIGIN)).toBe("/");
  });

  it("rejects paths that contain @", () => {
    expect(getSafeReturnTo("/foo@bar", REQUEST_ORIGIN)).toBe("/");
  });

  it("stays on origin when the sanitized path is used as a redirect base", () => {
    const payloads = ["/\\evil.com", "//evil.com", "\t/blog", "/blog"];

    for (const payload of payloads) {
      const safePath = getSafeReturnTo(payload, REQUEST_ORIGIN);
      expect(new URL(safePath, REQUEST_ORIGIN).origin).toBe(REQUEST_ORIGIN);
    }
  });
});
