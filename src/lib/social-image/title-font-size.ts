import {
  SOCIAL_IMAGE_TITLE_MAX_HEIGHT,
  SOCIAL_IMAGE_TITLE_MAX_WIDTH,
} from "./social-image";

const MIN_TITLE_SIZE = 44;
const MAX_TITLE_SIZE = 136;
const MAX_TITLE_LINES = 4;
const TITLE_LINE_HEIGHT = 1.02;
const TITLE_TRACKING = -0.035;
const AVERAGE_GLYPH_WIDTH = 0.58;

const estimateLineCount = (title: string, fontSize: number): number => {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return 1;
  }

  const glyphWidth = fontSize * AVERAGE_GLYPH_WIDTH;
  const spaceWidth = fontSize * 0.33;
  let lines = 1;
  let lineWidth = 0;

  for (const word of words) {
    const wordWidth = Math.max(word.length, 1) * glyphWidth;
    const nextWidth =
      lineWidth === 0 ? wordWidth : lineWidth + spaceWidth + wordWidth;

    if (lineWidth > 0 && nextWidth > SOCIAL_IMAGE_TITLE_MAX_WIDTH) {
      lines += 1;
      lineWidth = wordWidth;
      continue;
    }

    lineWidth = nextWidth;
  }

  return lines;
};

export const getSocialImageTitleFontSize = (title: string): number => {
  const normalized = title.trim();

  for (let size = MAX_TITLE_SIZE; size >= MIN_TITLE_SIZE; size -= 2) {
    const lines = estimateLineCount(normalized, size);
    const blockHeight = lines * size * TITLE_LINE_HEIGHT;

    if (
      lines <= MAX_TITLE_LINES &&
      blockHeight <= SOCIAL_IMAGE_TITLE_MAX_HEIGHT
    ) {
      return size;
    }
  }

  return MIN_TITLE_SIZE;
};

export const getSocialImageTitleLetterSpacing = (fontSize: number): number => {
  return fontSize * TITLE_TRACKING;
};

export const getSocialImageTitleLineCount = (
  title: string,
  fontSize = getSocialImageTitleFontSize(title),
): number => {
  return estimateLineCount(title, fontSize);
};
