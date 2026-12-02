import { siteConfig } from "@/config/site";
import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: siteConfig.shortTagline,
    title: `${siteConfig.brand} herbal beauty care`,
    subtitle:
      "Aloe vera gel, bentonite clay, skin and hair care. Wholesale, export and private label.",
  });
}
