import { describe, expect, it } from "vitest";
import { getTagArchiveDescription, tagDescriptions } from "./tag-descriptions";

describe("tagDescriptions", () => {
  it("includes the copy-pack archive descriptions and skips next-js", () => {
    expect(tagDescriptions.ai).toBe(
      "My honest take on building with AI, covering coding agents, MCP, Claude Code, evals and the platforms worth your time, with the hype gently punctured.",
    );
    expect(tagDescriptions.nextjs).toContain(
      "Next.js in a world full of AI agents",
    );
    expect(tagDescriptions["next-js"]).toBeUndefined();
    expect(getTagArchiveDescription("AI")).toBe(tagDescriptions.ai);
  });
});
