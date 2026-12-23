import { beforeEach, describe, expect, it, vi } from "vitest";

const { draftModeMock, getBlogTagsMock, getBlogCategoryArchiveMock } =
  vi.hoisted(() => ({
    draftModeMock: vi.fn(),
    getBlogTagsMock: vi.fn(),
    getBlogCategoryArchiveMock: vi.fn(),
  }));

vi.mock("next/headers", () => ({
  draftMode: draftModeMock,
}));

vi.mock("@/lib/blog", () => ({
  getBlogTags: getBlogTagsMock,
  getBlogCategoryArchive: getBlogCategoryArchiveMock,
  parsePageParam: (page: string | undefined) => {
    const parsed = Number.parseInt(page ?? "1", 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      return 1;
    }
    return parsed;
  },
}));

import { resolveCategoryPaginationPage } from "./resolve-category-pagination-page";

describe("resolveCategoryPaginationPage", () => {
  beforeEach(() => {
    draftModeMock.mockReset();
    getBlogTagsMock.mockReset();
    getBlogCategoryArchiveMock.mockReset();
    draftModeMock.mockResolvedValue({ isEnabled: false });
    getBlogTagsMock.mockResolvedValue([{ slug: "ai", count: 20 }]);
    getBlogCategoryArchiveMock.mockResolvedValue({
      stories: [],
      pagination: {
        page: 2,
        pageSize: 9,
        total: 20,
        totalPages: 3,
        hasPrevious: true,
        hasNext: true,
      },
    });
  });

  it("accepts a later page of a known category", async () => {
    await expect(
      resolveCategoryPaginationPage({ category: "ai", page: "2" }),
    ).resolves.toEqual({ pageNumber: 2, isValid: true });
  });

  it("rejects page 1 so the archive can redirect to the category root", async () => {
    await expect(
      resolveCategoryPaginationPage({ category: "ai", page: "1" }),
    ).resolves.toEqual({ pageNumber: 1, isValid: false });
    expect(getBlogCategoryArchiveMock).not.toHaveBeenCalled();
  });

  it("rejects a page past the last category page", async () => {
    await expect(
      resolveCategoryPaginationPage({ category: "ai", page: "4" }),
    ).resolves.toEqual({ pageNumber: 4, isValid: false });
  });
});
