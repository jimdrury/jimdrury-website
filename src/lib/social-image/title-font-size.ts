import {
  SOCIAL_IMAGE_TITLE_MAX_HEIGHT,
  SOCIAL_IMAGE_TITLE_MAX_WIDTH,
} from "./social-image";

const MIN_TITLE_SIZE = 44;
const MIN_WORD_FIT_SIZE = 16;
const MAX_TITLE_SIZE = 136;
const MAX_TITLE_LINES = 4;
const TITLE_LINE_HEIGHT = 1.02;
const TITLE_TRACKING = -0.035;
const AVERAGE_GLYPH_WIDTH = 0.58;

const getGlyphWidth = (fontSize: number): number => {
  return fontSize * AVERAGE_GLYPH_WIDTH;
};

const wordFitsWidth = (word: string, fontSize: number): boolean => {
  return (
    Math.max(word.length, 1) * getGlyphWidth(fontSize) <=
    SOCIAL_IMAGE_TITLE_MAX_WIDTH
  );
};

const estimateLineCount = (title: string, fontSize: number): number => {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return 1;
  }

  const glyphWidth = getGlyphWidth(fontSize);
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

const titleFitsCard = (title: string, fontSize: number): boolean => {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.some((word) => !wordFitsWidth(word, fontSize))) {
    return false;
  }

  const lines = estimateLineCount(title, fontSize);
  const blockHeight = lines * fontSize * TITLE_LINE_HEIGHT;

  return (
    lines <= MAX_TITLE_LINES && blockHeight <= SOCIAL_IMAGE_TITLE_MAX_HEIGHT
  );
};

export const getSocialImageTitleFontSize = (title: string): number => {
  const normalized = title.trim();

  for (let size = MAX_TITLE_SIZE; size >= MIN_TITLE_SIZE; size -= 2) {
    if (titleFitsCard(normalized, size)) {
      return size;
    }
  }

  const words = normalized.split(/\s+/).filter(Boolean);
  if (words.some((word) => !wordFitsWidth(word, MIN_TITLE_SIZE))) {
    for (let size = MIN_TITLE_SIZE - 2; size >= MIN_WORD_FIT_SIZE; size -= 2) {
      if (words.every((word) => wordFitsWidth(word, size))) {
        return size;
      }
    }

    return MIN_WORD_FIT_SIZE;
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
