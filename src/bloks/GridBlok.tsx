import "server-only";
import type { FC } from "react";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type GridGap = "none" | "sm" | "md" | "lg" | "xl";

type GridBlokData = SbBlokData & {
  items?: SbBlokData[];
  columns?: SbBlokData[];
  gap?: GridGap;
};

type GridBlokProps = StoryRenderProps & {
  blok: GridBlokData;
};

const gapValues: Record<GridGap, string> = {
  none: "0",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
};

const stretchColumnClassName = "col-span-12 min-w-0 empty:hidden md:col-span-6";
const fillBoxClassName = "h-full [&>*:only-child]:mb-0 [&>*:only-child]:h-full";

export const GridBlok: FC<GridBlokProps> = ({ blok, pathname, story }) => {
  const items = blok.items ?? blok.columns ?? [];
  const gap = blok.gap ?? "md";

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      {...storyblokEditable(blok)}
      className="grid grid-cols-12 items-stretch"
      style={{ gap: gapValues[gap] }}
    >
      {items.map((nestedBlok) => {
        if (nestedBlok.component === "grid_item") {
          return (
            <BlokRenderer
              blok={nestedBlok}
              key={nestedBlok._uid}
              pathname={pathname}
              story={story}
            />
          );
        }

        return (
          <div
            className={
              nestedBlok.component === "box"
                ? `${stretchColumnClassName} ${fillBoxClassName}`
                : stretchColumnClassName
            }
            key={nestedBlok._uid}
          >
            <BlokRenderer blok={nestedBlok} pathname={pathname} story={story} />
          </div>
        );
      })}
    </div>
  );
};
