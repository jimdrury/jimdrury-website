import { describe, expect, it } from "vitest";
import {
  INTERNAL_HTML_VARY_HEADER,
  isInternalHtmlVaryPass,
  isNegotiatedHtmlPath,
} from "./html-vary";

describe("isNegotiatedHtmlPath", () => {
  it("covers the HTML routes that negotiate Markdown", () => {
    expect(isNegotiatedHtmlPath("/")).toBe(true);
    expect(isNegotiatedHtmlPath("/about")).toBe(true);
    expect(isNegotiatedHtmlPath("/projects")).toBe(true);
    expect(isNegotiatedHtmlPath("/contact")).toBe(true);
    expect(isNegotiatedHtmlPath("/blog")).toBe(true);
    expect(
      isNegotiatedHtmlPath("/blog/nextjs/webmcp-solves-mcp-discovery"),
    ).toBe(true);
  });

  it("skips markdown, image, and asset routes", () => {
    expect(isNegotiatedHtmlPath("/blog/ai/example/markdown")).toBe(false);
    expect(isNegotiatedHtmlPath("/blog/ai/example/opengraph-image")).toBe(
      false,
    );
    expect(isNegotiatedHtmlPath("/llms.txt")).toBe(false);
    expect(isNegotiatedHtmlPath("/blog/ai")).toBe(false);
    expect(isNegotiatedHtmlPath("/blog/page/2")).toBe(false);
    expect(isNegotiatedHtmlPath("/blog/ai/page/2")).toBe(false);
  });
});

describe("isInternalHtmlVaryPass", () => {
  it("detects the internal replay header", () => {
    expect(
      isInternalHtmlVaryPass(new Headers({ [INTERNAL_HTML_VARY_HEADER]: "1" })),
    ).toBe(true);
    expect(isInternalHtmlVaryPass(new Headers())).toBe(false);
  });
});
