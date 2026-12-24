import { SOCIAL_IMAGE_SIZE } from "./social-image";

export const getRouteSocialImages = ({
  canonicalPath,
  alt,
}: {
  canonicalPath: string;
  alt: string;
}): {
  openGraphImage: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  twitterImage: string;
} => {
  const prefix = canonicalPath === "/" ? "" : canonicalPath;

  return {
    openGraphImage: {
      url: `${prefix}/opengraph-image`,
      width: SOCIAL_IMAGE_SIZE.width,
      height: SOCIAL_IMAGE_SIZE.height,
      alt,
    },
    twitterImage: `${prefix}/twitter-image`,
  };
};
