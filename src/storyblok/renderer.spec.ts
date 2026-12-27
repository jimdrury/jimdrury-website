import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const BLOK_DIR = join(import.meta.dirname, "../bloks");

describe("Storyblok renderer module graph", () => {
  it("keeps blok modules from importing the renderer registry", () => {
    const offenders = readdirSync(BLOK_DIR)
      .filter((name) => name.endsWith(".tsx") && !name.endsWith(".spec.tsx"))
      .filter((name) =>
        readFileSync(join(BLOK_DIR, name), "utf8").includes(
          "@/storyblok/renderer",
        ),
      );

    expect(offenders).toEqual([]);
  });

  it("loads the renderer registry on pages that render bloks directly", () => {
    const pages = [
      join(
        import.meta.dirname,
        "../app/contact/_components/contact-page/contact-page.tsx",
      ),
      join(
        import.meta.dirname,
        "../app/projects/_components/projects-page/projects-page.tsx",
      ),
    ];

    for (const page of pages) {
      expect(readFileSync(page, "utf8")).toContain(
        'import "@/storyblok/renderer"',
      );
    }
  });
});
