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
        {
          _uid: "band-1",
          component: "content_band",
          body: [
            {
              _uid: "grid-1",
              component: "grid",
              items: [
                {
                  _uid: "item-1",
                  component: "grid_item",
                  body: [
                    {
                      _uid: "events-1",
                      component: "public_events",
                      events: [
                        {
                          _uid: "event-1",
                          component: "public_event",
                          title: "MACH X Amsterdam",
                          description: "Talk on agentic engineering.",
                          event_date: "2026-09-29",
                          organizer: "MACH Alliance",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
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
    const body = await response.text();
    expect(body).toContain("# About");
    expect(body).toContain("## Speaking");
    expect(body).toContain("**MACH X Amsterdam**");
  });
});
