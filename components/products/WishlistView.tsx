"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { useStoreReady } from "@/hooks/use-store-ready";
import { getProductsByIds } from "@/lib/data";
import { useWishlistStore } from "@/store/wishlist";
import { ProductGrid } from "./ProductGrid";

export function WishlistView() {
  const ready = useStoreReady(useWishlistStore);
  const ids = useWishlistStore((s) => s.ids);
  const clear = useWishlistStore((s) => s.clear);

  if (!ready) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true">
        {[0, 1, 2].map((i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const products = getProductsByIds(ids);
  if (products.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center rounded-card bg-white px-6 py-14 text-center shadow-soft">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pale">
          <Heart aria-hidden className="h-7 w-7 text-gold-ink" />
        </span>
        <h2 className="mt-4 text-2xl">Your wishlist is empty</h2>
        <p className="mt-2 text-sm text-muted">
          Tap the heart on any product to save it here for later.
        </p>
        <Link href="/products" className="btn-green mt-6">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-muted">
          {products.length === 1 ? "1 saved product" : `${products.length} saved products`}
        </p>
        <button
          type="button"
          onClick={clear}
          className="text-sm text-muted hover:text-forest hover:underline"
        >
          Clear wishlist
        </button>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
