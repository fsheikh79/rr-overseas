import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetaInput {
  title: string;
  description?: string;
  /** Path for the canonical URL and og:url, e.g. "/about". */
  path?: string;
  type?: "website" | "article";
  /** Social image URL; defaults to the site-wide card. */
  image?: string;
  /** Keep transactional pages (cart, checkout…) out of search results. */
  noIndex?: boolean;
  openGraph?: Metadata["openGraph"];
}

/**
 * Consistent per-page metadata: title, description, canonical, Open Graph and
 * Twitter card. Social images come from the nearest opengraph-image file.
 */
export function pageMetadata({
  title,
  description = siteConfig.description,
  path,
  type = "website",
  noIndex,
  image = "/opengraph-image",
  openGraph,
}: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  // Pages that set openGraph lose the inherited image, so it is always set here.
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    ...(path && { alternates: { canonical: path } }),
    openGraph: {
      type,
      siteName: siteConfig.name,
      locale: "en_IN",
      title: fullTitle,
      description,
      ...(path && { url: path }),
      images,
      ...openGraph,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
    ...(noIndex && { robots: { index: false, follow: true } }),
  };
}
