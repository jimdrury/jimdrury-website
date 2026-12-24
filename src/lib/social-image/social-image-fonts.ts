import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SOCIAL_IMAGE_FONT_FAMILY } from "./social-image";

export type SocialImageFont = {
  name: string;
  data: ArrayBuffer;
  weight: 700 | 800;
  style: "normal";
};

const toArrayBuffer = (file: Buffer): ArrayBuffer => {
  const copy = new Uint8Array(file.byteLength);
  copy.set(file);
  return copy.buffer;
};

const extraBoldFont = readFile(
  join(
    process.cwd(),
    "src/lib/social-image/fonts/BricolageGrotesque96pt-ExtraBold.ttf",
  ),
).then(toArrayBuffer);

const boldFont = readFile(
  join(process.cwd(), "src/lib/social-image/fonts/BricolageGrotesque-Bold.ttf"),
).then(toArrayBuffer);

export const loadSocialImageFonts = async (): Promise<SocialImageFont[]> => {
  const [extraBold, bold] = await Promise.all([extraBoldFont, boldFont]);

  if (extraBold.byteLength === 0 || bold.byteLength === 0) {
    throw new Error("Social image fonts failed to load.");
  }

  return [
    {
      name: SOCIAL_IMAGE_FONT_FAMILY,
      data: extraBold,
      weight: 800,
      style: "normal",
    },
    {
      name: SOCIAL_IMAGE_FONT_FAMILY,
      data: bold,
      weight: 700,
      style: "normal",
    },
  ];
};
