/** @vitest-environment node */

import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("projects markdown route", () => {
  it("returns project markdown without n8n or radarr", async () => {
    const response = await GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    expect(body).toContain("# Projects");
    expect(body).not.toMatch(/n8n|radarr/i);
  });
});
