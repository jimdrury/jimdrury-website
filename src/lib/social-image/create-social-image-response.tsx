import "server-only";

import { ImageResponse } from "next/og";
import { SocialImageCard } from "@/components/social-image-card/social-image-card";
import { SOCIAL_IMAGE_SIZE } from "./social-image";
import { loadSocialImageFonts } from "./social-image-fonts";

export const createSocialImageResponse = async ({
  title,
}: {
  title: string;
}): Promise<ImageResponse> => {
  const fonts = await loadSocialImageFonts();

  return new ImageResponse(<SocialImageCard title={title} />, {
    ...SOCIAL_IMAGE_SIZE,
    fonts,
  });
};
