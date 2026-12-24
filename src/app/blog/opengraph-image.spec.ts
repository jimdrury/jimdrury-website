import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/social-image/create-social-image-response", () => ({
  createSocialImageResponse: vi.fn(async ({ title }: { title: string }) => ({
    title,
  })),
}));

import OpenGraphImage, { alt } from "./opengraph-image";

describe("blog opengraph image route", () => {
  it("renders the Blog card", async () => {
    const { createSocialImageResponse } = await import(
      "@/lib/social-image/create-social-image-response"
    );

    await OpenGraphImage();

    expect(alt).toBe("Blog");
    expect(createSocialImageResponse).toHaveBeenCalledWith({ title: "Blog" });
  });
});
