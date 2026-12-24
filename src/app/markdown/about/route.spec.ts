/** @vitest-environment node */

import { describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  draftMode: vi.fn(async () => ({ isEnabled: false })),
}));

vi.mock("@/lib/storyblok-story", () => ({
  fetchStoryBySlug: vi.fn(async () => ({
    name: "About",
    content: {
      component: "page",
      body: [
        {
          _uid: "copy-1",
          component: "typography",
          content: "Speaker, Creator, Strategist and Technologist.",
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

describe("about markdown route", () => {
  it("returns markdown for the about story", async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    await expect(response.text()).resolves.toContain("# About");
  });
});
