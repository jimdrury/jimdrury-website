import { describe, expect, it, vi } from "vitest";

vi.mock("next/og", () => ({
  ImageResponse: class ImageResponse {
    constructor(
      public readonly element: unknown,
      public readonly options: unknown,
    ) {}
  },
}));

vi.mock("@/lib/social-image/create-social-image-response", () => ({
  createSocialImageResponse: vi.fn(async ({ title }: { title: string }) => ({
    title,
  })),
}));

import OpenGraphImage, { alt } from "./opengraph-image";

describe("root opengraph image route", () => {
  it("renders the Jim Drury card with a matching alt", async () => {
    const { createSocialImageResponse } = await import(
      "@/lib/social-image/create-social-image-response"
    );

    await OpenGraphImage();

    expect(alt).toBe("Jim Drury");
    expect(createSocialImageResponse).toHaveBeenCalledWith({
      title: "Jim Drury",
    });
  });
});
