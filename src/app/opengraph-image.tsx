import { createSocialImageResponse } from "@/lib/social-image/create-social-image-response";
import {
  SOCIAL_IMAGE_PNG_CONTENT_TYPE,
  SOCIAL_IMAGE_SIZE,
} from "@/lib/social-image/social-image";

export const alt = "Jim Drury";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = SOCIAL_IMAGE_PNG_CONTENT_TYPE;

const OpenGraphImage = async () => {
  return createSocialImageResponse({ title: "Jim Drury" });
};

export default OpenGraphImage;
