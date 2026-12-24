import { describe, expect, it } from "vitest";
import {
  findPageHeaderBlok,
  hasRenderablePageHeader,
} from "./find-page-header-blok";

describe("findPageHeaderBlok", () => {
  it("returns the first page_header nested in a story", () => {
    const header = findPageHeaderBlok({
      name: "Projects",
      content: {
        component: "page",
        body: [
          { _uid: "copy-1", component: "typography", content: "Intro" },
          {
            _uid: "header-1",
            component: "page_header",
            title: "Projects",
            variant: "tealAmber",
          },
        ],
      },
    });

    expect(header).toMatchObject({
      component: "page_header",
      title: "Projects",
      variant: "tealAmber",
    });
    expect(hasRenderablePageHeader(header)).toBe(true);
  });

  it("returns null when the story has no page_header", () => {
    expect(
      findPageHeaderBlok({
        name: "Contact",
        content: { component: "page", body: [] },
      }),
    ).toBeNull();
    expect(hasRenderablePageHeader(null)).toBe(false);
  });
});
