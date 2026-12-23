import { describe, expect, it } from "vitest";
import { estimateReadTime, estimateWordCount } from "./read-time";

describe("estimateWordCount", () => {
  it("counts words from typography and rich text bloks", () => {
    expect(
      estimateWordCount([
        {
          _uid: "t1",
          component: "typography",
          content: "Hello world from the article",
        },
        {
          _uid: "r1",
          component: "rich_text",
          content: {
            type: "doc",
            content: [
              {
                type: "paragraph",
                content: [{ type: "text", text: "More readable copy" }],
              },
            ],
          },
        },
      ]),
    ).toBe(8);
  });

  it("ignores incomplete blok data", () => {
    expect(
      estimateWordCount([
        { component: "typography", content: "Missing uid" },
        { _uid: "t1", content: "Missing component" },
      ]),
    ).toBe(0);
  });
});

describe("estimateReadTime", () => {
  it("returns at least one minute", () => {
    expect(estimateReadTime(undefined)).toBe(1);
    expect(estimateReadTime([])).toBe(1);
  });

  it("rounds up from the word count", () => {
    const words = Array.from(
      { length: 151 },
      (_, index) => `word${index}`,
    ).join(" ");

    expect(
      estimateReadTime([
        { _uid: "t1", component: "typography", content: words },
      ]),
    ).toBe(2);
  });
});
