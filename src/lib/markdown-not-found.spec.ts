import { describe, expect, it } from "vitest";
import { MARKDOWN_NOT_FOUND_BODY } from "./markdown-not-found";

describe("MARKDOWN_NOT_FOUND_BODY", () => {
  it("points agents at the sitemap, llms.txt, and blog", () => {
    expect(MARKDOWN_NOT_FOUND_BODY).toContain("# Not found");
    expect(MARKDOWN_NOT_FOUND_BODY).toContain(
      "https://www.jimdrury.co.uk/sitemap.xml",
    );
    expect(MARKDOWN_NOT_FOUND_BODY).toContain(
      "https://www.jimdrury.co.uk/llms.txt",
    );
    expect(MARKDOWN_NOT_FOUND_BODY).toContain(
      "https://www.jimdrury.co.uk/blog",
    );
  });
});
