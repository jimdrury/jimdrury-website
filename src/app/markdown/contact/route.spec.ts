/** @vitest-environment node */

import { describe, expect, it, vi } from "vitest";

vi.mock("@/environment", () => ({
  environment: {
    STORYBLOK_ACCESS_TOKEN: "test-token",
    STORYBLOK_SPACE_ID: "12345",
    STORYBLOK_WEBHOOK_SECRET: "webhook-secret",
  },
}));

vi.mock("next/cache", () => ({
  cacheLife: vi.fn(),
  cacheTag: vi.fn(),
}));

vi.mock("next/headers", () => ({
  draftMode: vi.fn(async () => ({ isEnabled: false })),
}));

vi.mock("@/lib/storyblok-story", () => ({
  fetchStoryBySlug: vi.fn(async () => null),
}));

import { GET } from "./route";

describe("contact markdown route", () => {
  it("returns social and GitHub profiles labelled Twitter", async () => {
    const response = await GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    expect(body).toContain("[Twitter](https://x.com/jim_drury)");
    expect(body).toContain("[GitHub](https://github.com/jimdrury)");
    expect(body).toContain("# Contact");
    expect(body).not.toMatch(/mailto:|tel:/i);
  });
});
