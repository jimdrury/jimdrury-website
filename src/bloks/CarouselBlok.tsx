import "server-only";
import type { FC } from "react";
import { Carousel } from "@/components/carousel";
import { BlokRenderer } from "@/storyblok/blok-runtime";
import {
  type SbBlokData,
  type StoryRenderProps,
  storyblokEditable,
} from "@/storyblok/lib";

type CarouselBlokData = SbBlokData & {
  title?: string;
  images?: SbBlokData[];
};

type CarouselBlokProps = StoryRenderProps & {
  blok: CarouselBlokData;
};

export const CarouselBlok: FC<CarouselBlokProps> = ({
  blok,
  pathname,
  story,
}) => {
  if (!blok.title || !blok.images?.length) {
    return null;
  }

  return (
    <Carousel
      {...storyblokEditable(blok)}
      title={blok.title}
      slides={blok.images.map((imageBlok, index) => ({
        id: imageBlok._uid ?? `${blok._uid ?? "carousel"}-slide-${index}`,
        content: (
          <BlokRenderer blok={imageBlok} pathname={pathname} story={story} />
        ),
      }))}
    />
  );
};
