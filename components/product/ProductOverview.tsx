"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCategoryBySlug } from "@/lib/data";
import { packsForMoq } from "@/lib/pricing";
import { useRecentlyViewedStore } from "@/store/recently-viewed";
import type { Product, Variant } from "@/types";
import { ProductGallery } from "./ProductGallery";
import { PurchasePanel } from "./PurchasePanel";
import { Rating } from "./Rating";
import { StickyAddToCart } from "./StickyAddToCart";

interface ProductOverviewProps {
  product: Product;
  /** "page": product detail page; "quick": inside the quick-view modal. */
  mode?: "page" | "quick";
  initialVariantId?: string;
}

/** Gallery + purchase options, sharing the selected variant and quantity. */
export function ProductOverview({
  product,
  mode = "page",
  initialVariantId,
}: ProductOverviewProps) {
  const isPage = mode === "page";
  const initial = product.variants.find((v) => v.id === initialVariantId) ?? product.variants[0];
  const [variant, setVariant] = useState<Variant>(initial);
  const [quantity, setQuantity] = useState(() => packsForMoq(product, initial));
  const [mediaIndex, setMediaIndex] = useState(initial.imageIndex);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const addRecent = useRecentlyViewedStore((s) => s.add);
  const category = getCategoryBySlug(product.categorySlug);

  useEffect(() => {
    if (isPage) addRecent(product.id);
  }, [isPage, addRecent, product.id]);

  const changeVariant = (next: Variant) => {
    setVariant(next);
    setMediaIndex(next.imageIndex);
    setQuantity(packsForMoq(product, next));
  };

  const Heading = isPage ? "h1" : "p";

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <ProductGallery
        product={product}
        index={mediaIndex}
        onIndexChange={setMediaIndex}
        priority={isPage}
        sizes={isPage ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 640px) 400px, 100vw"}
      />
      <div>
        {category && (
          <Link
            href={`/products/category/${category.slug}`}
            className="text-xs font-semibold tracking-wider text-gold-ink uppercase hover:underline"
          >
            {category.name}
          </Link>
        )}
        <Heading
          className={
            isPage
              ? "mt-2 font-heading text-3xl font-bold text-forest sm:text-4xl"
              : "mt-1 font-heading text-2xl font-semibold text-forest"
          }
        >
          {product.name}
        </Heading>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Rating value={product.rating} count={product.reviewCount} />
          {product.badges?.map((badge) => (
            <span
              key={badge}
              className="rounded-full bg-pale px-2.5 py-0.5 text-xs font-semibold text-forest"
            >
              {badge}
            </span>
          ))}
        </div>
        <p className="mt-4 text-ink">{product.shortDescription}</p>
        <div className="mt-6">
          <PurchasePanel
            product={product}
            variant={variant}
            onVariantChange={changeVariant}
            quantity={quantity}
            onQuantityChange={setQuantity}
            addButtonRef={addButtonRef}
          />
        </div>
        {!isPage && (
          <Link
            href={`/products/${product.slug}`}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
          >
            View full details <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        )}
      </div>
      {isPage && (
        <StickyAddToCart
          product={product}
          variant={variant}
          quantity={quantity}
          targetRef={addButtonRef}
        />
      )}
    </div>
  );
}
