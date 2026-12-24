import { createSocialImageResponse } from "@/lib/social-image/create-social-image-response";
import {
  SOCIAL_IMAGE_PNG_CONTENT_TYPE,
  SOCIAL_IMAGE_SIZE,
} from "@/lib/social-image/social-image";

export const alt = "Projects";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = SOCIAL_IMAGE_PNG_CONTENT_TYPE;

const OpenGraphImage = async () => {
  return createSocialImageResponse({ title: "Projects" });
};

export default OpenGraphImage;
