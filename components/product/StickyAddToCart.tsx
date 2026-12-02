"use client";

import { ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type RefObject } from "react";
import { useAddToCart } from "@/hooks/use-add-to-cart";
import { useCurrency } from "@/hooks/use-currency";
import { moqQuantity, unitPriceFor } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { Product, Variant } from "@/types";

interface StickyAddToCartProps {
  product: Product;
  variant: Variant;
  quantity: number;
  /** The bar shows once this button has scrolled out of view. */
  targetRef: RefObject<HTMLButtonElement | null>;
}

/** Bottom bar with the current selection, shown after the main button scrolls away. */
export function StickyAddToCart({ product, variant, quantity, targetRef }: StickyAddToCartProps) {
  const [visible, setVisible] = useState(false);
  const { format } = useCurrency();
  const addToCart = useAddToCart();
  const unitPrice = unitPriceFor(product, variant, moqQuantity(product, variant, quantity));
  const image = product.images[variant.imageIndex] ?? product.images[0];

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef]);

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-white/95 shadow-soft-lg backdrop-blur transition-[transform,opacity] duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-site items-center gap-3 px-4 py-3 pr-20 sm:px-6 sm:pr-24 lg:px-8">
        <Image
          src={image.src}
          alt=""
          width={48}
          height={48}
          className="hidden h-12 w-12 rounded-lg object-cover sm:block"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-sm font-semibold text-forest sm:text-base">
            {product.name}
          </p>
          <p className="truncate text-xs text-muted">
            {variant.label} · {quantity.toLocaleString("en-IN")} packs ·{" "}
            <strong className="text-forest">{format(unitPrice * quantity)}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product.id, variant.id, quantity)}
          className="btn-gold shrink-0 px-4 sm:px-6"
        >
          <ShoppingBag aria-hidden className="h-4 w-4" />
          <span className="hidden min-[380px]:inline">Add to Cart</span>
          <span className="sr-only min-[380px]:hidden">Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
