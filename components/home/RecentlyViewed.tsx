"use client";

import { useHydrated } from "@/hooks/use-hydrated";
import { getProductsByIds } from "@/lib/data";
import { useRecentlyViewedStore } from "@/store/recently-viewed";
import { ProductCarousel } from "./ProductCarousel";

/** Shown only when the visitor has viewed products (stored in localStorage). */
export function RecentlyViewed({ title, excludeId }: { title: string; excludeId?: string }) {
  const hydrated = useHydrated();
  const ids = useRecentlyViewedStore((s) => s.ids);
  if (!hydrated) return null;
  const products = getProductsByIds(ids.filter((id) => id !== excludeId));
  if (products.length === 0) return null;
  return (
    <ProductCarousel
      id="recently-viewed"
      title={title}
      subtitle="Pick up where you left off"
      products={products}
    />
  );
}
