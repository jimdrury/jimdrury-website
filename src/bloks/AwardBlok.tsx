import "server-only";
import type { FC } from "react";
import { Award } from "@/components/award";
import { RichText } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryblokRichTextNode,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type AwardBlokData = SbBlokData & {
  year?: string;
  title?: string;
  company?: string;
  description?: StoryblokRichTextNode;
};

type AwardBlokProps = StoryRenderProps & {
  blok: AwardBlokData;
};

export const AwardBlok: FC<AwardBlokProps> = ({ blok, pathname, story }) => {
  if (!blok.title) {
    return null;
  }

  return (
    <Award
      {...storyblokEditable(blok)}
      year={blok.year}
      title={blok.title}
      company={blok.company}
    >
      {blok.description && (
        <RichText doc={blok.description} pathname={pathname} story={story} />
      )}
    </Award>
  );
};
