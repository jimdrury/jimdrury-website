import "server-only";
import type { FC } from "react";
import type { CareerHistoryColour } from "@/components/career-history";
import { CareerHistoryItem } from "@/components/career-history";
import { RichText } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryblokRichTextNode,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type CareerHistoryItemBlokData = SbBlokData & {
  from?: string;
  to?: string;
  role?: string;
  company?: string;
  website_url?: string;
  colour?: CareerHistoryColour;
  description?: StoryblokRichTextNode;
};

type CareerHistoryItemBlokProps = StoryRenderProps & {
  blok: CareerHistoryItemBlokData;
};

export const CareerHistoryItemBlok: FC<CareerHistoryItemBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  if (!blok.from || !blok.role || !blok.company || !blok.description) {
    return null;
  }

  return (
    <CareerHistoryItem
      {...storyblokEditable(blok)}
      from={blok.from}
      to={blok.to}
      role={blok.role}
      company={blok.company}
      companyWebsiteUrl={blok.website_url}
      colour={blok.colour}
      description={
        <RichText doc={blok.description} pathname={pathname} story={story} />
      }
    />
  );
};
