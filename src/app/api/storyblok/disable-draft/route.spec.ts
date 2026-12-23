/** @vitest-environment node */

import { beforeEach, describe, expect, it, vi } from "vitest";

const { cookiesMock, draftModeMock, disableMock } = vi.hoisted(() => ({
  cookiesMock: vi.fn(),
  draftModeMock: vi.fn(),
  disableMock: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: cookiesMock,
  draftMode: draftModeMock,
}));

vi.mock("@/environment", () => ({
  environment: {
    STORYBLOK_ACCESS_TOKEN: "test-preview-token",
    STORYBLOK_SPACE_ID: "12345",
  },
}));

import { GET } from "./route";

describe("GET /api/storyblok/disable-draft", () => {
  beforeEach(() => {
    cookiesMock.mockReset();
    draftModeMock.mockReset();
    disableMock.mockReset();
    draftModeMock.mockResolvedValue({ disable: disableMock });
  });

  it("returns 401 when the draft cookie is missing", async () => {
    cookiesMock.mockResolvedValue({
      get: () => undefined,
    });

    const response = await GET(
      new Request("https://www.jimdrury.co.uk/api/storyblok/disable-draft"),
    );

    expect(response.status).toBe(401);
    expect(disableMock).not.toHaveBeenCalled();
  });

  it("disables draft mode and clears the preview cookie", async () => {
    cookiesMock.mockResolvedValue({
      get: () => ({ value: "preview-id" }),
    });

    const response = await GET(
      new Request(
        "https://www.jimdrury.co.uk/api/storyblok/disable-draft?returnTo=/blog",
      ),
    );

    expect(disableMock).toHaveBeenCalledOnce();
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "https://www.jimdrury.co.uk/blog",
    );
    expect(response.cookies.get("__prerender_bypass")?.value).toBe("");
  });
});
