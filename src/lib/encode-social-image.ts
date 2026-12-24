import "server-only";

import sharp from "sharp";

export const SOCIAL_IMAGE_JPEG_QUALITY = 78;
export const SOCIAL_IMAGE_JPEG_CONTENT_TYPE = "image/jpeg";

export const encodeSocialImageJpeg = async (
  image: Response,
): Promise<Response> => {
  const png = Buffer.from(await image.arrayBuffer());
  const jpeg = await sharp(png)
    .jpeg({ quality: SOCIAL_IMAGE_JPEG_QUALITY, mozjpeg: true })
    .toBuffer();

  const headers = new Headers(image.headers);
  headers.set("content-type", SOCIAL_IMAGE_JPEG_CONTENT_TYPE);
  headers.delete("content-length");

  return new Response(jpeg, {
    status: image.status,
    headers,
  });
};
