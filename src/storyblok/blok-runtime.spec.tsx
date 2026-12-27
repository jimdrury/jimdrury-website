import { render, screen } from "@testing-library/react";
import type { FC } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import type {
  BlokRendererProps,
  RichTextProps,
  SbBlokData,
  StoryData,
} from "@/storyblok/lib";
import {
  BlokRenderer,
  RichText,
  registerBlokRuntime,
  resetBlokRuntime,
} from "./blok-runtime";

const StubBlokRenderer: FC<BlokRendererProps> = ({ blok }) => (
  <div>blok:{blok.component}</div>
);

const StubRichText: FC<RichTextProps> = ({ doc }) => <div>rich:{doc.type}</div>;

const story = {
  name: "About",
  content: { component: "page" },
} as StoryData;

const pageBlok = {
  _uid: "page-1",
  component: "page",
} as SbBlokData;

describe("blok runtime", () => {
  beforeEach(() => {
    resetBlokRuntime();
  });

  it("throws when a nested blok renders before the renderer registers", () => {
    expect(() =>
      render(<BlokRenderer blok={pageBlok} pathname="/about" story={story} />),
    ).toThrow("Storyblok blok runtime is not registered.");
  });

  it("renders nested bloks and rich text through the registered runtime", () => {
    registerBlokRuntime({
      BlokRenderer: StubBlokRenderer,
      RichText: StubRichText,
    });

    render(
      <>
        <BlokRenderer blok={pageBlok} pathname="/about" story={story} />
        <RichText
          doc={{ type: "doc", content: [] }}
          pathname="/about"
          story={story}
        />
      </>,
    );

    expect(screen.getByText("blok:page")).toBeInTheDocument();
    expect(screen.getByText("rich:doc")).toBeInTheDocument();
  });
});
