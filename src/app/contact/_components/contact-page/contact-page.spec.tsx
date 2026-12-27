import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { StoryblokUnavailableError } from "@/lib/storyblok-errors";

const mocks = vi.hoisted(() => ({
  fetchStoryBySlug: vi.fn(),
}));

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

vi.mock("@/app/[...slug]/_helpers/story", () => ({
  fetchStoryBySlug: mocks.fetchStoryBySlug,
}));

vi.mock("@/lib/blog", () => ({
  getBlogIndexArchive: vi.fn(async () => ({
    categories: [],
    pagination: { total: 0 },
  })),
  getFeaturedBlogCategories: vi.fn(() => []),
}));

vi.mock("@/components/aurora-background", () => ({
  AuroraBackground: ({ variant }: { variant?: string }) => (
    <div data-testid="aurora-background" data-variant={variant} />
  ),
}));

vi.mock("@/storyblok/blok-runtime", () => ({
  BlokRenderer: () => null,
  RichText: () => null,
}));

vi.mock("@/storyblok/renderer", () => ({
  BlokRenderer: () => null,
  RichText: () => null,
}));

import { ContactPage } from "./contact-page";

describe("ContactPage", () => {
  beforeEach(() => {
    mocks.fetchStoryBySlug.mockResolvedValue(null);
  });

  it("lists only social and GitHub profiles", async () => {
    render(await ContactPage({}));

    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/jimdrury",
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/jimdrury",
    );
    expect(screen.getByRole("link", { name: "Twitter" })).toHaveAttribute(
      "href",
      "https://x.com/jim_drury",
    );
    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@jim_drury",
    );
    expect(screen.queryByRole("link", { name: /@/ })).toBeNull();
    expect(document.body.textContent).not.toMatch(/mailto:|@jimdrury\.co\.uk/);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
    expect(
      screen.getByText(/If you're organising a conference/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "What I'm happy to hear about" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/It's still Twitter, by the way/),
    ).toBeInTheDocument();
    expect((document.body.textContent ?? "").length).toBeGreaterThanOrEqual(
      500,
    );
    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "indigoCopper",
    );
  });

  it("uses the Storyblok page_header variant and does not double-render headers", async () => {
    mocks.fetchStoryBySlug.mockResolvedValue({
      name: "Contact",
      content: {
        component: "page",
        body: [
          {
            _uid: "header-1",
            component: "page_header",
            eyebrow: "CONTACT",
            title: "Contact",
            variant: "tealAmber",
          },
        ],
      },
    });

    render(await ContactPage({}));

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "tealAmber",
    );
    expect(screen.getByRole("link", { name: "Twitter" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^X$/ })).toBeNull();
  });

  it("keeps the local indigoCopper header when Storyblok is unavailable", async () => {
    mocks.fetchStoryBySlug.mockRejectedValue(
      new StoryblokUnavailableError({
        message: "Storyblok request failed for contact (published)",
        status: 503,
        slug: "contact",
        version: "published",
        cause: new Error("unavailable"),
      }),
    );

    render(await ContactPage({}));

    expect(
      screen.getByRole("heading", { level: 1, name: "Contact" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "indigoCopper",
    );
    expect(screen.getByRole("link", { name: "Twitter" })).toBeInTheDocument();
  });
});
