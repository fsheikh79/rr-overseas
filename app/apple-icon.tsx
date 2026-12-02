import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the RR monogram on forest green. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(90deg, #0B4A26 0%, #0F5B31 100%)",
        color: "#E2C35A",
        fontSize: 88,
        fontWeight: 700,
        fontFamily: "serif",
      }}
    >
      RR
    </div>,
    size,
  );
}
