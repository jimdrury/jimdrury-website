import "server-only";
import type { FC } from "react";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type GridSpan =
  "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12";

type GridItemBlokData = SbBlokData & {
  body?: SbBlokData[];
  col_span_mobile?: GridSpan;
  col_span_tablet?: GridSpan;
  col_span_desktop?: GridSpan;
};

type GridItemBlokProps = StoryRenderProps & {
  blok: GridItemBlokData;
};

const toGridColumn = (span: string): string => `span ${span} / span ${span}`;

export const GridItemBlok: FC<GridItemBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  const mobileSpan = blok.col_span_mobile ?? "12";
  const tabletSpan = blok.col_span_tablet ?? "6";
  const desktopSpan = blok.col_span_desktop ?? "4";
  const body = blok.body ?? [];
  const scopeClass = `gi-${blok._uid}`;
  const fillsBox = body.length === 1 && body[0]?.component === "box";

  if (body.length === 0) {
    return null;
  }

  return (
    <>
      <style>
        {`.${scopeClass}{grid-column:${toGridColumn(mobileSpan)}}@media(min-width:768px){.${scopeClass}{grid-column:${toGridColumn(tabletSpan)}}}@media(min-width:1024px){.${scopeClass}{grid-column:${toGridColumn(desktopSpan)}}}`}
      </style>
      <div
        {...storyblokEditable(blok)}
        className={
          fillsBox
            ? `${scopeClass} h-full min-w-0 [&>*:only-child]:mb-0 [&>*:only-child]:h-full`
            : scopeClass
        }
      >
        {body.map((nestedBlok) => (
          <BlokRenderer
            blok={nestedBlok}
            key={nestedBlok._uid}
            pathname={pathname}
            story={story}
          />
        ))}
      </div>
    </>
  );
};
