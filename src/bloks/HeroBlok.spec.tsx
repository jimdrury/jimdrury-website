import { render, screen } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";
import type { SbBlokData, StoryData } from "@/storyblok/lib";
import { HeroBlok } from "./HeroBlok";

vi.mock("next/image", () => ({
  default: ({
    alt,
    ...props
  }: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) => (
    // biome-ignore lint/performance/noImgElement: next/image mock for unit tests
    <img alt={alt} {...props} />
  ),
}));

vi.mock("@/storyblok/blok-runtime", () => ({
  BlokRenderer: ({ blok }: { blok: SbBlokData }) => (
    <span>{String(blok._uid)}</span>
  ),
}));

const homeStory = {
  name: "Home",
  content: { component: "page" },
} as StoryData;

const renderHero = (blok: Parameters<typeof HeroBlok>[0]["blok"]) => {
  return render(<HeroBlok blok={blok} pathname="/" story={homeStory} />);
};

const portraitSrc =
  "https://a.storyblok.com/f/291093583118629/1348x1348/d76f7ae056/profile-picture.jpg";

describe("HeroBlok", () => {
  it("crops compact portraits to the compact hero frame", () => {
    renderHero({
      component: "hero",
      density: "compact",
      title: [{ _uid: "title-1", component: "typography" }],
      blurb: [{ _uid: "blurb-1", component: "rich_text" }],
      portrait: {
        filename: portraitSrc,
        alt: "Jim Drury speaking into a microphone.",
      },
    });

    const image = screen.getByRole("img", {
      name: "Jim Drury speaking into a microphone.",
    });
    expect(image.getAttribute("src")).toContain("/m/1280x840/");
    expect(image).toHaveAttribute("width", "1280");
    expect(image).toHaveAttribute("height", "840");
  });

  it("crops default portraits to the hero plate", () => {
    renderHero({
      component: "hero",
      title: [{ _uid: "title-1", component: "typography" }],
      blurb: [{ _uid: "blurb-1", component: "rich_text" }],
      portrait: {
        filename: portraitSrc,
        alt: "Jim Drury speaking into a microphone.",
      },
    });

    const image = screen.getByRole("img", {
      name: "Jim Drury speaking into a microphone.",
    });
    expect(image.getAttribute("src")).toContain("/m/1280x1104/");
    expect(image).toHaveAttribute("width", "1280");
    expect(image).toHaveAttribute("height", "1104");
  });
});
