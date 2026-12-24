/** @vitest-environment node */

import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("llms.txt route", () => {
  it("includes when-to-use guidance for the site topics", async () => {
    const response = await GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("## When to use");
    expect(body).toContain("Next.js, TypeScript, Storyblok, design systems");
    expect(body).toContain("agentic engineering");
  });
});
