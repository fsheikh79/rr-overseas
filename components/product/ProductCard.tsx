"use client";

import { FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getCategoryBySlug, getStartingPrice } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { Price } from "./Price";
import { CompareButton, QuickViewButton, WishlistButton } from "./ProductActions";
import { Rating } from "./Rating";

interface ProductCardProps {
  product: Product;
  /** Heading level for the product name (h3 inside a titled section). */
  headingLevel?: "h2" | "h3";
  sizes?: string;
  /** Eager, high-priority first image (only for a page's LCP card). */
  priority?: boolean;
  className?: string;
}

/**
 * Reusable product card.
 * - Fine pointers: hovering swaps to the second image.
 * - Touch: tapping the image cycles through images; the name and button navigate.
 */
export function ProductCard({
  product,
  headingLevel: Heading = "h3",
  sizes = "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw",
  priority = false,
  className,
}: ProductCardProps) {
  const [current, setCurrent] = useState(0);
  // Only the first image loads up front; the hover image loads once the
  // pointer or focus reaches the card, and others as they are tapped through.
  const [warm, setWarm] = useState(false);
  const href = `/products/${product.slug}`;
  const images = product.images;
  const category = getCategoryBySlug(product.categorySlug);
  const cheapest = product.variants.reduce((a, b) => (b.priceINR < a.priceINR ? b : a));

  return (
    <article
      onPointerEnter={() => setWarm(true)}
      onFocus={() => setWarm(true)}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-card bg-white shadow-soft transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-pale">
        {images.map((img, i) =>
          i === 0 || i === current || (i === 1 && warm) ? (
            <Image
              key={img.src}
              src={img.src}
              alt={i === 0 ? img.alt : ""}
              fill
              sizes={sizes}
              priority={priority && i === 0}
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className={cn(
                "object-cover transition-[opacity,transform] duration-500 group-hover:scale-[1.03]",
                i === current ? "opacity-100" : "opacity-0",
                i === 1 && current === 0 && "pointer-fine:group-hover:opacity-100",
              )}
            />
          ) : null,
        )}

        {/* Fine pointer: whole image links to the product. */}
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden
          className="absolute inset-0 pointer-coarse:hidden"
        />
        {/* Touch: tap cycles images. */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setCurrent((c) => (c + 1) % images.length)}
            aria-label={`Show next image of ${product.name} (${current + 1} of ${images.length})`}
            className="absolute inset-0 hidden pointer-coarse:block"
          />
        )}

        {product.badges && product.badges.length > 0 && (
          <ul className="pointer-events-none absolute top-3 left-3 flex flex-col items-start gap-1.5">
            {product.badges.slice(0, 2).map((badge) => (
              <li
                key={badge}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide shadow-soft",
                  badge === "New" ? "bg-fresh text-forest" : "bg-forest text-white",
                )}
              >
                {badge}
              </li>
            ))}
          </ul>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <WishlistButton product={product} />
          <CompareButton product={product} />
          <QuickViewButton product={product} />
        </div>

        {images.length > 1 && (
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-2 hidden justify-center gap-1.5 pointer-coarse:flex"
          >
            {images.map((img, i) => (
              <span
                key={img.src}
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  i === current ? "bg-forest" : "bg-forest/30",
                )}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {category && (
          <p className="text-[0.7rem] font-semibold tracking-wider text-gold-ink uppercase">
            {category.name}
          </p>
        )}
        <Heading className="mt-1 font-heading text-base leading-snug font-semibold">
          <Link href={href} className="hover:text-leaf focus-visible:text-leaf">
            {product.name}
          </Link>
        </Heading>
        <div className="mt-1.5">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
          <Price
            amountINR={getStartingPrice(product)}
            compareAtINR={cheapest.compareAtPriceINR}
            prefix="From"
          />
          <span className="text-xs text-muted">
            MOQ {product.moq.toLocaleString("en-IN")} {product.moqUnit}
          </span>
        </div>
        <div className="mt-auto pt-4">
          <Link
            href={`/quote?product=${product.slug}`}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-forest/25 px-4 py-2 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
          >
            <FileText aria-hidden className="h-4 w-4" />
            Request Quote
            <span className="sr-only"> for {product.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
