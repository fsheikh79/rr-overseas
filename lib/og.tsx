import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const OG_SIZE = { width: 1200, height: 630 };

interface OgCardProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Path of a local JPEG/PNG under /public shown on the right. */
  image?: string;
}

/** Reads a /public image as a data URI so the card renders fully at build time. */
async function localImage(src: string) {
  const file = await readFile(path.join(process.cwd(), "public", src));
  const type = src.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${file.toString("base64")}`;
}

/** Branded 1200×630 social card: cream panel, green band, gold rules. */
export async function ogCard({ eyebrow, title, subtitle, image }: OgCardProps) {
  const img = image ? await localImage(image) : null;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "linear-gradient(135deg, #CDE6A5 0%, #E8F2C8 50%, #F3F8E2 100%)",
        fontFamily: "serif",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              background: "#0B4A26",
              border: "3px solid #C9A227",
              color: "#E2C35A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            RR
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 700, color: "#0B4A26" }}>
              {siteConfig.name}
            </span>
            <span style={{ fontSize: 18, color: "#856710", letterSpacing: 2 }}>
              {siteConfig.tagline.toUpperCase()}
            </span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, color: "#856710", fontStyle: "italic" }}>{eyebrow}</span>
          <div style={{ width: 96, height: 2, background: "#C9A227", margin: "14px 0 18px" }} />
          <span
            style={{
              fontSize: title.length > 48 ? 52 : 64,
              fontWeight: 700,
              color: "#0B4A26",
              lineHeight: 1.1,
            }}
          >
            {title}
          </span>
          {subtitle && (
            <span style={{ marginTop: 18, fontSize: 26, color: "#1F2A22", lineHeight: 1.35 }}>
              {subtitle}
            </span>
          )}
        </div>
        <span style={{ fontSize: 20, color: "#5C6B60" }}>
          {new URL(siteConfig.url).host} · {siteConfig.location}
        </span>
      </div>
      {img && (
        <div
          style={{
            width: 470,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(90deg, #0B4A26 0%, #0F5B31 100%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser */}
          <img
            src={img}
            alt=""
            width={380}
            height={380}
            style={{ borderRadius: 24, border: "4px solid #C9A227", objectFit: "cover" }}
          />
        </div>
      )}
    </div>,
    OG_SIZE,
  );
}
