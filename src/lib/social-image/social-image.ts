export const SOCIAL_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const SOCIAL_IMAGE_PNG_CONTENT_TYPE = "image/png";
export const SOCIAL_IMAGE_SITE_LABEL = "jimdrury.co.uk";
export const SOCIAL_IMAGE_FONT_FAMILY = "Bricolage Grotesque";

export const SOCIAL_IMAGE_COLORS = {
  indigoDeep: "#0b1026",
  indigoMid: "#181c47",
  indigoLift: "#1f1d54",
  title: "#fe6700",
  site: "#fffaf3",
  accent: "#fe6700",
} as const;

export const SOCIAL_IMAGE_PADDING = 72;
export const SOCIAL_IMAGE_TITLE_MAX_WIDTH =
  SOCIAL_IMAGE_SIZE.width - SOCIAL_IMAGE_PADDING * 2;
export const SOCIAL_IMAGE_TITLE_MAX_HEIGHT = 430;
export const SOCIAL_IMAGE_SITE_SIZE = 30;

export const SOCIAL_IMAGE_BACKGROUND = `linear-gradient(160deg, ${SOCIAL_IMAGE_COLORS.indigoDeep} 0%, ${SOCIAL_IMAGE_COLORS.indigoMid} 52%, ${SOCIAL_IMAGE_COLORS.indigoLift} 100%)`;
