import { describe, expect, it } from "vitest";
import { cropBlogCardImage } from "./blog-card-image";

const asset = {
  filename: "https://a.storyblok.com/f/1/800x600/img.jpg",
  alt: "Cover",
  focus: "120x80",
};

describe("cropBlogCardImage", () => {
  it("returns undefined when the asset has no filename", () => {
    expect(cropBlogCardImage(undefined, "default")).toBeUndefined();
    expect(cropBlogCardImage({ alt: "Missing" }, "default")).toBeUndefined();
  });

  it("crops magazine cards to the lead frame", () => {
    expect(cropBlogCardImage(asset, "magazine")).toEqual({
      src: "https://a.storyblok.com/f/1/800x600/img.jpg/m/1632x820/filters:quality(80):focal(120x80)",
      width: 1632,
      height: 820,
    });
  });

  it("crops compact rail cards to the short strip", () => {
    expect(cropBlogCardImage(asset, "compact")?.src).toContain("/m/768x164/");
  });

  it("crops featured and default cards to their frames", () => {
    expect(cropBlogCardImage(asset, "featured")).toMatchObject({
      width: 1264,
      height: 688,
    });
    expect(cropBlogCardImage(asset, "default")).toMatchObject({
      width: 816,
      height: 458,
    });
  });
});
