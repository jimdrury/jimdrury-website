import type { FC } from "react";

export const defaultSocialImageSize = {
  width: 1200,
  height: 630,
};

export const defaultSocialImageContentType = "image/png";
export const defaultSocialImageAlt = "Jim Drury";

export const DefaultSocialImage: FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#000f1b",
        color: "#fffaf3",
        padding: "56px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignSelf: "flex-start",
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: "-0.03em",
        }}
      >
        JIMDRURY
        <span style={{ color: "#fe6700" }}>.</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          maxWidth: "920px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            color: "#fe6700",
          }}
        >
          Head of Platform Innovation
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 600,
            lineHeight: 1.25,
            color: "#cdeff5",
          }}
        >
          Next.js, TypeScript, and agentic engineering
        </div>
      </div>
    </div>
  );
};
