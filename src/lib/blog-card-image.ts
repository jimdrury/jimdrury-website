import "server-only";

import { sanitizeStoryblokFocusValue } from "@/storyblok/asset-focus";
import { transformStoryblokImage } from "@/storyblok/image-transform";
import type { StoryblokAsset } from "@/storyblok/types";

export type BlogCardImageDensity =
  "default" | "compact" | "featured" | "magazine";

export type CroppedBlogCardImage = {
  src: string;
  width: number;
  height: number;
};

/** 2× the rendered card frames so Storyblok can crop before the browser scales. */
export const BLOG_CARD_IMAGE_CROPS: Record<
  BlogCardImageDensity,
  { width: number; height: number }
> = {
  magazine: { width: 1632, height: 820 },
  compact: { width: 768, height: 164 },
  featured: { width: 1264, height: 688 },
  default: { width: 816, height: 458 },
};

const BLOG_CARD_IMAGE_QUALITY = 80;

export const cropBlogCardImage = (
  asset: StoryblokAsset | undefined,
  density: BlogCardImageDensity,
): CroppedBlogCardImage | undefined => {
  const filename = asset?.filename;
  if (!filename) {
    return undefined;
  }

  const crop = BLOG_CARD_IMAGE_CROPS[density];

  return {
    src: transformStoryblokImage(filename, {
      width: crop.width,
      height: crop.height,
      quality: BLOG_CARD_IMAGE_QUALITY,
      focus: sanitizeStoryblokFocusValue(asset.focus),
    }),
    width: crop.width,
    height: crop.height,
  };
};
