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

import { ProjectsPage } from "./projects-page";

describe("ProjectsPage", () => {
  beforeEach(() => {
    mocks.fetchStoryBySlug.mockResolvedValue(null);
  });

  it("leads with the Storyblok component schema project and verified facts", async () => {
    render(await ProjectsPage({}));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Projects",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "@jimdrury/storyblok-component-schema",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /agent native source control backed infrastructure as code/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: "GitHub: jimdrury/jimdrury-component-schema",
      }),
    ).toHaveAttribute(
      "href",
      "https://github.com/jimdrury/jimdrury-component-schema",
    );
    expect(
      screen.getByRole("link", { name: "virginmediao2-storyblok-sdk" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/jimdrury/virginmediao2-storyblok-sdk",
    );
    expect(screen.getByRole("link", { name: "ng-storyblok" })).toHaveAttribute(
      "href",
      "https://github.com/jimdrury/ng-storyblok",
    );
    expect(screen.queryByRole("link", { name: "n8n-nodes-radarr" })).toBeNull();
    expect(document.body.textContent).not.toMatch(/n8n-nodes-radarr/);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "tealAmber",
    );
  });

  it("uses the Storyblok page_header variant and does not double-render headers", async () => {
    mocks.fetchStoryBySlug.mockResolvedValue({
      name: "Projects",
      content: {
        component: "page",
        body: [
          {
            _uid: "header-1",
            component: "page_header",
            eyebrow: "PROJECTS",
            title: "Projects",
            variant: "indigoCopper",
          },
        ],
      },
    });

    render(await ProjectsPage({}));

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "indigoCopper",
    );
  });

  it("keeps the local tealAmber header when Storyblok is unavailable", async () => {
    mocks.fetchStoryBySlug.mockRejectedValue(
      new StoryblokUnavailableError({
        message: "Storyblok request failed for projects (published)",
        status: 503,
        slug: "projects",
        version: "published",
        cause: new Error("unavailable"),
      }),
    );

    render(await ProjectsPage({}));

    expect(
      screen.getByRole("heading", { level: 1, name: "Projects" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("aurora-background")).toHaveAttribute(
      "data-variant",
      "tealAmber",
    );
  });
});
