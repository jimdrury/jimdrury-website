import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const AppleIcon = () => {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#000f1b",
        borderRadius: 0,
        fontFamily: "sans-serif",
        fontSize: 92,
        fontWeight: 700,
        color: "#fe6700",
      }}
    >
      jd
    </div>,
    { ...size },
  );
};

export default AppleIcon;
