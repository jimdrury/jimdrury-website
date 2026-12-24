import type { FC } from "react";
import {
  SOCIAL_IMAGE_BACKGROUND,
  SOCIAL_IMAGE_COLORS,
  SOCIAL_IMAGE_FONT_FAMILY,
  SOCIAL_IMAGE_PADDING,
  SOCIAL_IMAGE_SITE_LABEL,
  SOCIAL_IMAGE_SITE_SIZE,
  SOCIAL_IMAGE_TITLE_MAX_WIDTH,
} from "@/lib/social-image/social-image";
import {
  getSocialImageTitleFontSize,
  getSocialImageTitleLetterSpacing,
} from "@/lib/social-image/title-font-size";

type SocialImageCardProps = {
  title: string;
};

export const SocialImageCard: FC<SocialImageCardProps> = ({ title }) => {
  const fontSize = getSocialImageTitleFontSize(title);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: SOCIAL_IMAGE_BACKGROUND,
        color: SOCIAL_IMAGE_COLORS.site,
        fontFamily: SOCIAL_IMAGE_FONT_FAMILY,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          background:
            "radial-gradient(circle at 16% 18%, rgba(129, 140, 248, 0.28), rgba(11, 16, 38, 0) 46%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          background:
            "radial-gradient(circle at 82% 78%, rgba(99, 102, 241, 0.22), rgba(11, 16, 38, 0) 42%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -40,
          bottom: -80,
          width: 420,
          height: 420,
          display: "flex",
          background:
            "radial-gradient(circle, rgba(254, 103, 0, 0.14), rgba(11, 16, 38, 0) 68%)",
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: SOCIAL_IMAGE_PADDING,
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            maxWidth: SOCIAL_IMAGE_TITLE_MAX_WIDTH,
          }}
        >
          <div
            style={{
              display: "flex",
              color: SOCIAL_IMAGE_COLORS.title,
              fontSize,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: getSocialImageTitleLetterSpacing(fontSize),
            }}
          >
            {title}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 12,
              height: 12,
              borderRadius: 999,
              background: SOCIAL_IMAGE_COLORS.accent,
            }}
          />
          <div
            style={{
              display: "flex",
              width: 56,
              height: 3,
              background: SOCIAL_IMAGE_COLORS.accent,
            }}
          />
          <div
            style={{
              display: "flex",
              color: SOCIAL_IMAGE_COLORS.site,
              fontSize: SOCIAL_IMAGE_SITE_SIZE,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {SOCIAL_IMAGE_SITE_LABEL}
          </div>
        </div>
      </div>
    </div>
  );
};
