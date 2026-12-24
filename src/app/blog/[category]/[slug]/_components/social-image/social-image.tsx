import "server-only";

import type { FC } from "react";

export const socialImageSize = {
  width: 1200,
  height: 630,
};

export const socialImageContentType = "image/jpeg";
export const socialImageAlt = "Featured article preview";

type SocialImagePayload = {
  title: string;
  excerpt: string;
  featuredImageUrl?: string;
};

const clamp = (value: string, maxLength: number): string => {
  const normalized = value.trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
};

export const toSocialImagePayload = ({
  title,
  excerpt,
  featuredImageUrl,
}: SocialImagePayload): SocialImagePayload => {
  return {
    title: clamp(title, 96),
    excerpt: clamp(excerpt, 180),
    featuredImageUrl,
  };
};

export const SocialImage: FC<SocialImagePayload> = ({
  title,
  excerpt,
  featuredImageUrl,
}) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#000f1b",
        color: "#fffaf3",
        position: "relative",
        overflow: "hidden",
        fontFamily: "sans-serif",
      }}
    >
      {featuredImageUrl && (
        // biome-ignore lint/performance/noImgElement: next/og ImageResponse renders with standard img tags.
        <img
          src={featuredImageUrl}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0, 15, 27, 0.25), rgba(0, 15, 27, 0.88))",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 32,
          display: "flex",
          padding: "10px 16px",
          background: "#000f1b",
          border: "1px solid #16616e",
          color: "#fe6700",
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: "-0.02em",
        }}
      >
        JIMDRURY.
      </div>
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          maxWidth: "1080px",
          marginTop: "80px",
          marginLeft: "40px",
          marginRight: "40px",
          flexDirection: "column",
          gap: "20px",
          padding: "34px 38px",
          background: "#001d29",
          border: "1px solid #16616e",
          color: "#fffaf3",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 62,
            fontWeight: 500,
            lineHeight: 0.95,
            textWrap: "balance",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 600,
            lineHeight: 1.2,
            color: "#cdeff5",
          }}
        >
          {excerpt}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 32,
          bottom: 28,
          display: "flex",
          padding: "8px 14px",
          background: "#fe6700",
          border: "1px solid #fe6700",
          color: "#000000",
          fontSize: 16,
          fontWeight: 500,
          letterSpacing: "0.08em",
        }}
      >
        Article
      </div>
    </div>
  );
};
