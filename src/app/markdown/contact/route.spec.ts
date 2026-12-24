/** @vitest-environment node */

import { describe, expect, it } from "vitest";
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
