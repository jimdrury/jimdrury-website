import { SOCIAL_IMAGE_JPEG_CONTENT_TYPE } from "@/lib/encode-social-image";
import { SOCIAL_IMAGE_SIZE } from "@/lib/social-image/social-image";
import { renderArticleSocialImage } from "./_helpers/render-article-social-image";

export const alt = "Article";
export const size = SOCIAL_IMAGE_SIZE;
export const contentType = SOCIAL_IMAGE_JPEG_CONTENT_TYPE;

type TwitterImageProps = Pick<PageProps<"/blog/[category]/[slug]">, "params">;
type TwitterImageFn = (props: TwitterImageProps) => Promise<Response>;

const TwitterImage: TwitterImageFn = async ({ params }) => {
  const { slug } = await params;
  return renderArticleSocialImage({ slug });
};

export default TwitterImage;
