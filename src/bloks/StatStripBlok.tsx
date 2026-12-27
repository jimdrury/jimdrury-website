import "server-only";
import type { FC } from "react";
import { HERO_CONTENT_INNER_CLASS } from "@/components/hero";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type StatStripBlokData = SbBlokData & {
  items?: SbBlokData[];
};

type StatStripBlokProps = StoryRenderProps & {
  blok: StatStripBlokData;
};

export const StatStripBlok: FC<StatStripBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  const items = blok.items ?? [];
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      {...storyblokEditable(blok)}
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-9"
    >
      <div
        className={`flex flex-col gap-8 md:flex-row md:items-center md:justify-between ${HERO_CONTENT_INNER_CLASS}`}
      >
        {items.map((item) => (
          <BlokRenderer
            blok={item}
            key={item._uid}
            pathname={pathname}
            story={story}
          />
        ))}
      </div>
    </section>
  );
};
