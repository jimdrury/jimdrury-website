import { render, screen } from "@testing-library/react";
import type { ImgHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";
import { Hero } from "./hero";

vi.mock("next/image", () => ({
  default: ({
    alt,
    ...props
  }: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) => (
    // biome-ignore lint/performance/noImgElement: next/image mock for unit tests
    <img alt={alt} {...props} />
  ),
}));

describe("Hero", () => {
  it("keeps the default portrait on the cropped image aspect ratio", () => {
    render(
      <Hero
        title="Award-winning creative technologist and speaker"
        blurb="Head of Platform Innovation at Virgin Media O2."
        portraitSrc="/portrait.jpg"
        portraitAlt="Jim Drury speaking on stage"
      />,
    );

    expect(
      screen.getByRole("img", { name: "Jim Drury speaking on stage" }),
    ).toHaveClass("aspect-[1280/1104]", "h-auto", "w-full", "object-cover");
    expect(
      screen.getByRole("img", { name: "Jim Drury speaking on stage" }),
    ).toHaveAttribute(
      "sizes",
      "(min-width: 1024px) 640px, (min-width: 951px) 420px, (min-width: 768px) calc(90vw - 5rem), calc(100vw - 2.5rem)",
    );
  });

  it("keeps the compact portrait on the compact crop aspect ratio", () => {
    render(
      <Hero
        title="Award-winning creative technologist and speaker"
        blurb="Head of Platform Innovation at Virgin Media O2."
        portraitSrc="/portrait.jpg"
        portraitAlt="Jim Drury speaking on stage"
        density="compact"
      />,
    );

    expect(
      screen.getByRole("img", { name: "Jim Drury speaking on stage" }),
    ).toHaveClass("aspect-[1280/840]", "h-auto", "w-full", "object-cover");
  });
});
