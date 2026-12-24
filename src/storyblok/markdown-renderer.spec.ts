import { describe, expect, it } from "vitest";
import { blokMarkdown } from "./markdown-renderer";
import { blokComponents } from "./renderer";

describe("blokMarkdown parity", () => {
  it("registers a markdown renderer for every HTML blok", () => {
    expect(Object.keys(blokMarkdown).sort()).toEqual(
      Object.keys(blokComponents).sort(),
    );
  });
});
