/** @vitest-environment node */

import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("markdown not-found route", () => {
  it("returns a 404 markdown body with recovery links", async () => {
    const response = await GET();

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("text/markdown");
    expect(response.headers.get("x-robots-tag")).toBe("noindex");
    await expect(response.text()).resolves.toContain("/sitemap.xml");
  });
});
