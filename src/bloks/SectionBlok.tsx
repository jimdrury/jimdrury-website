import "server-only";
import type { FC } from "react";
import {
  Section,
  type SectionBackground,
  type SectionMaxWidth,
  type SectionPadding,
} from "@/components/section";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type SectionBlokData = SbBlokData & {
  max_width?: SectionMaxWidth;
  background?: SectionBackground;
  padding_top?: SectionPadding;
  padding_bottom?: SectionPadding;
  body?: SbBlokData[];
};

type SectionBlokProps = StoryRenderProps & {
  blok: SectionBlokData;
};

export const SectionBlok: FC<SectionBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  return (
    <Section
      {...storyblokEditable(blok)}
      maxWidth={blok.max_width}
      background={blok.background}
      paddingTop={blok.padding_top}
      paddingBottom={blok.padding_bottom}
    >
      {blok.body?.map((nestedBlok) => (
        <BlokRenderer
          blok={nestedBlok}
          key={nestedBlok._uid}
          pathname={pathname}
          story={story}
        />
      ))}
    </Section>
  );
};
