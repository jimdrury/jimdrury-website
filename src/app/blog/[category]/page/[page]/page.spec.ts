import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  resolveCategoryPaginationPageMock,
  notFoundMock,
  redirectMock,
  permanentRedirectMock,
} = vi.hoisted(() => ({
  resolveCategoryPaginationPageMock: vi.fn(),
  notFoundMock: vi.fn(() => {
    throw new Error("NOT_FOUND");
  }),
  redirectMock: vi.fn((href: string) => {
    throw new Error(`REDIRECT:${href}`);
  }),
  permanentRedirectMock: vi.fn((href: string) => {
    throw new Error(`PERMANENT_REDIRECT:${href}`);
  }),
}));

vi.mock("next/navigation", () => ({
  notFound: notFoundMock,
  redirect: redirectMock,
  permanentRedirect: permanentRedirectMock,
}));

vi.mock("./_helpers/resolve-category-pagination-page", () => ({
  resolveCategoryPaginationPage: resolveCategoryPaginationPageMock,
}));

vi.mock("../../_components/render/render", () => ({
  Render: () => null,
}));

vi.mock("@/lib/blog", () => ({
  getBlogCategoryPaginationStaticParams: vi.fn(async () => [
    { category: "ai", page: "2" },
  ]),
}));

vi.mock("@/lib/seo", () => ({
  buildBlogCategoryMetadata: vi.fn(() => ({ title: "Blog category: AI" })),
}));

import Page from "./page";

const pageProps = (category: string, page: string) => ({
  params: Promise.resolve({ category, page }),
  searchParams: Promise.resolve({}),
});

describe("/blog/[category]/page/[page] route", () => {
  beforeEach(() => {
    resolveCategoryPaginationPageMock.mockReset();
    notFoundMock.mockClear();
    redirectMock.mockClear();
    permanentRedirectMock.mockClear();
  });

  it("renders a valid later category page", async () => {
    resolveCategoryPaginationPageMock.mockResolvedValue({
      pageNumber: 2,
      isValid: true,
    });

    await expect(Page(pageProps("ai", "2"))).resolves.toBeTruthy();
    expect(notFoundMock).not.toHaveBeenCalled();
    expect(redirectMock).not.toHaveBeenCalled();
  });

  it("redirects page 1 to the category archive", async () => {
    resolveCategoryPaginationPageMock.mockResolvedValue({
      pageNumber: 1,
      isValid: false,
    });

    await expect(Page(pageProps("ai", "1"))).rejects.toThrow(
      "REDIRECT:/blog/ai",
    );
    expect(redirectMock).toHaveBeenCalledWith("/blog/ai");
  });

  it("permanently redirects noncanonical tag casing to the lowercase page", async () => {
    await expect(Page(pageProps("AI", "2"))).rejects.toThrow(
      "PERMANENT_REDIRECT:/blog/ai/page/2",
    );
    expect(permanentRedirectMock).toHaveBeenCalledWith("/blog/ai/page/2");
    expect(resolveCategoryPaginationPageMock).not.toHaveBeenCalled();
  });

  it("returns not found for a page past the last category page", async () => {
    resolveCategoryPaginationPageMock.mockResolvedValue({
      pageNumber: 9,
      isValid: false,
    });

    await expect(Page(pageProps("ai", "9"))).rejects.toThrow("NOT_FOUND");
    expect(notFoundMock).toHaveBeenCalledOnce();
  });
});
