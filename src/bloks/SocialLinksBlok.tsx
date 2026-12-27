import "server-only";
import type { FC } from "react";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type SocialLinksBlokData = SbBlokData & {
  heading?: string;
  links?: SbBlokData[];
};

type SocialLinksBlokProps = StoryRenderProps & {
  blok: SocialLinksBlokData;
};

export const SocialLinksBlok: FC<SocialLinksBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  const links = (blok.links ?? []).filter((link) => link.on_contact !== false);
  if (links.length === 0) {
    return null;
  }

  return (
    <ul {...storyblokEditable(blok)} className="flex flex-col gap-4">
      {links.map((link) => (
        <BlokRenderer
          blok={link}
          key={link._uid}
          pathname={pathname}
          story={story}
        />
      ))}
    </ul>
  );
};
