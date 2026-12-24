/** @vitest-environment node */

import { describe, expect, it, vi } from "vitest";

vi.mock("@/storyblok", () => ({
  getStoryblokApi: () => ({
    get: vi.fn(async () => ({
      data: {
        stories: [
          {
            name: "Home",
            full_slug: "home",
            content: { component: "page" },
          },
        ],
      },
    })),
  }),
  getStoryblokCv: () => 1,
}));

import { GET } from "./route";

describe("llms.txt route", () => {
  it("includes when-to-use guidance for the site topics", async () => {
    const response = await GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("## When to use");
    expect(body).toContain("Next.js, TypeScript, Storyblok, design systems");
    expect(body).toContain("agentic engineering");
    expect(body).toContain(
      "[Projects](https://www.jimdrury.co.uk/projects): Accept: text/markdown",
    );
    expect(body).toContain(
      "[Contact](https://www.jimdrury.co.uk/contact): Accept: text/markdown",
    );
    expect(body).toContain(
      "[Blog](https://www.jimdrury.co.uk/blog): Accept: text/markdown",
    );
    expect(body).toContain(
      "[Sitemap index](https://www.jimdrury.co.uk/sitemap.xml)",
    );
    expect(body).toContain("[Twitter](https://x.com/jim_drury)");
    expect(body.length).toBeLessThan(30_000);
    const withoutMarkdownLinks = body.replace(
      /\[[^\]]+\]\(https?:\/\/[^)]+\)/g,
      "",
    );
    expect(withoutMarkdownLinks).not.toMatch(/https?:\/\//);
  });
});
