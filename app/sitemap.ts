import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getBlogPosts, getCategories, getProducts } from "@/lib/data";

export const dynamic = "force-static";

const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/products", priority: 0.9 },
  { path: "/export-wholesale", priority: 0.8 },
  { path: "/quality-compliance", priority: 0.7 },
  { path: "/about", priority: 0.7 },
  { path: "/quote", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/blog", priority: 0.6 },
  { path: "/faq", priority: 0.6 },
  { path: "/shipping-policy", priority: 0.3 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/image-credits", priority: 0.1 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteConfig.url).toString();
  return [
    ...STATIC_ROUTES.map(({ path, priority }) => ({ url: url(path), priority })),
    ...getCategories().map((c) => ({ url: url(`/products/category/${c.slug}`), priority: 0.8 })),
    ...getProducts().map((p) => ({
      url: url(`/products/${p.slug}`),
      priority: 0.8,
      images: [url(p.images[0].src)],
    })),
    ...getBlogPosts().map((p) => ({
      url: url(`/blog/${p.slug}`),
      lastModified: p.publishedAt,
      priority: 0.5,
    })),
  ];
}
