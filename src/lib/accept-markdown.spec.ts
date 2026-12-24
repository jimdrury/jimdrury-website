import { describe, expect, it } from "vitest";
import { appendAcceptVary, prefersMarkdown } from "./accept-markdown";

describe("prefersMarkdown", () => {
  it("matches an explicit markdown Accept header", () => {
    expect(prefersMarkdown("text/markdown")).toBe(true);
  });

  it("does not match a browser HTML Accept header", () => {
    expect(
      prefersMarkdown(
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      ),
    ).toBe(false);
  });

  it("prefers markdown when it has a higher quality than HTML", () => {
    expect(prefersMarkdown("text/html;q=0.8, text/markdown;q=1")).toBe(true);
  });

  it("keeps HTML when markdown is lower quality", () => {
    expect(prefersMarkdown("text/markdown;q=0.5, text/html")).toBe(false);
  });
});

describe("appendAcceptVary", () => {
  it("adds Accept and Accept-Encoding without dropping existing tokens", () => {
    const headers = new Headers({
      vary: "rsc, next-router-state-tree",
    });

    appendAcceptVary(headers);

    expect(headers.get("vary")).toBe(
      "rsc, next-router-state-tree, Accept, Accept-Encoding",
    );
  });
});
