import { renderCmsSocialImage } from "@/lib/social-image/render-cms-social-image";
import {
  SOCIAL_IMAGE_PNG_CONTENT_TYPE,
  SOCIAL_IMAGE_SIZE,
} from "@/lib/social-image/social-image";

export const alt = "About Me";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = SOCIAL_IMAGE_PNG_CONTENT_TYPE;

const OpenGraphImage = async () => {
  return renderCmsSocialImage("about");
};

export default OpenGraphImage;
