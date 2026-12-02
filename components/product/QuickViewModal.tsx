"use client";

import { Sheet } from "@/components/ui/Sheet";
import { getProducts } from "@/lib/data";
import { useUiStore } from "@/store/ui";
import { ProductOverview } from "./ProductOverview";

/** Product quick view, opened from any product card. */
export default function QuickViewModal() {
  const id = useUiStore((s) => s.quickViewId);
  const close = useUiStore((s) => s.closeQuickView);
  const product = getProducts().find((p) => p.id === id);
  return (
    <Sheet open={Boolean(product)} onClose={close} title="Quick view" variant="center">
      {product && <ProductOverview key={product.id} product={product} mode="quick" />}
    </Sheet>
  );
}
