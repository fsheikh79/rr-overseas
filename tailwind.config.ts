import type { Config } from "tailwindcss";

/** Design tokens from CLAUDE.md. Mirrored as CSS variables in app/globals.css. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#0B4A26",
        deep: "#0F5B31",
        leaf: "#3FA535",
        fresh: "#CDE6A5",
        pale: "#F3F8E2",
        gold: {
          DEFAULT: "#C9A227",
          light: "#E2C35A",
          dark: "#A8841A",
          // Accessible gold for small text on light backgrounds (AA 4.5:1+).
          ink: "#856710",
        },
        cream: "#FBF8F0",
        trust: "#F6F1E3",
        ink: "#1F2A22",
        muted: "#5C6B60",
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "Georgia", "serif"],
        tagline: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-lora)", "Georgia", "serif"],
      },
      backgroundImage: {
        hero: "linear-gradient(135deg, #CDE6A5 0%, #E8F2C8 50%, #F3F8E2 100%)",
        "gold-btn": "linear-gradient(180deg, #E2C35A 0%, #C9A227 100%)",
        "green-band": "linear-gradient(90deg, #0B4A26 0%, #0F5B31 100%)",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(11, 74, 38, 0.12)",
        "soft-lg": "0 12px 40px rgba(11, 74, 38, 0.12)",
      },
      borderRadius: {
        card: "12px",
      },
      maxWidth: {
        site: "1280px",
      },
    },
  },
};

export default config;
