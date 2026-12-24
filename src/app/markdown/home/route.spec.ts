/** @vitest-environment node */

import { describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  draftMode: vi.fn(async () => ({ isEnabled: false })),
}));

vi.mock("@/lib/storyblok-story", () => ({
  fetchStoryBySlug: vi.fn(async () => ({
    name: "Home",
    content: {
      component: "page",
      body: [
        {
          _uid: "hero-1",
          component: "typography",
          content: "Jim writes about Next.js.",
        },
      ],
    },
  })),
}));

vi.mock("@/lib/blog", () => ({
  getDefaultStoryCategory: vi.fn(() => "ai"),
  getStoryDateTime: vi.fn(),
  formatStoryDate: vi.fn(),
}));

import { GET } from "./route";

describe("homepage markdown route", () => {
  it("returns markdown for the home story", async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    await expect(response.text()).resolves.toContain("# Home");
  });
});
