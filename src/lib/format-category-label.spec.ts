import { describe, expect, it } from "vitest";
import { formatCategoryLabel } from "./format-category-label";

describe("formatCategoryLabel", () => {
  it("formats known acronyms and product names", () => {
    expect(formatCategoryLabel("ai")).toBe("AI");
    expect(formatCategoryLabel("mcp")).toBe("MCP");
    expect(formatCategoryLabel("nextjs")).toBe("Next.js");
    expect(formatCategoryLabel("typescript")).toBe("TypeScript");
    expect(formatCategoryLabel("xstate")).toBe("XState");
    expect(formatCategoryLabel("agents-md")).toBe("AGENTS.md");
    expect(formatCategoryLabel("webmcp")).toBe("WebMCP");
    expect(formatCategoryLabel("ui")).toBe("UI");
    expect(formatCategoryLabel("okf")).toBe("OKF");
    expect(formatCategoryLabel("rag")).toBe("RAG");
    expect(formatCategoryLabel("ci")).toBe("CI");
    expect(formatCategoryLabel("devops")).toBe("DevOps");
    expect(formatCategoryLabel("dx")).toBe("DX");
    expect(formatCategoryLabel("next-js")).toBe("Next.js");
  });

  it("title-cases ordinary category slugs", () => {
    expect(formatCategoryLabel("agents")).toBe("Agents");
    expect(formatCategoryLabel("design-systems")).toBe("Design Systems");
  });

  it("falls back to General for empty values", () => {
    expect(formatCategoryLabel("   ")).toBe("General");
  });
});
