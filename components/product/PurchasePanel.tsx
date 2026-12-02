"use client";

import { AlertCircle, CheckCircle2, FileText, ShoppingBag, TrendingDown } from "lucide-react";
import Link from "next/link";
import type { RefObject } from "react";
import { useAddToCart } from "@/hooks/use-add-to-cart";
import { useCurrency } from "@/hooks/use-currency";
import {
  formatMoq,
  moqQuantity,
  packsForMoq,
  tierDiscount,
  tierFor,
  unitPriceFor,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { Product, Variant } from "@/types";
import { CompareButton, WishlistButton } from "./ProductActions";
import { QuantityInput } from "./QuantityInput";
import { ShareButton } from "./ShareButton";

interface PurchasePanelProps {
  product: Product;
  variant: Variant;
  onVariantChange: (variant: Variant) => void;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  /** Observed by the sticky add-to-cart bar. */
  addButtonRef?: RefObject<HTMLButtonElement | null>;
}

/** Quote link pre-filled with product, size and quantity. */
export const quoteHref = (product: Product, variant: Variant, quantity: number) =>
  `/quote?product=${product.slug}&variant=${variant.id}&qty=${quantity}`;

export function PurchasePanel({
  product,
  variant,
  onVariantChange,
  quantity,
  onQuantityChange,
  addButtonRef,
}: PurchasePanelProps) {
  const { format } = useCurrency();
  const addToCart = useAddToCart();
  const ordered = moqQuantity(product, variant, quantity);
  const unitPrice = unitPriceFor(product, variant, ordered);
  const tier = tierFor(product, ordered);
  const nextTier = product.bulkPricing.find((t) => t.minQty > ordered);
  const meetsMoq = ordered >= product.moq;
  const moqPacks = packsForMoq(product, variant);

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-forest">
          Size: <span className="font-normal text-ink">{variant.label}</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((v) => (
            <label
              key={v.id}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-gold",
                v.id === variant.id
                  ? "border-forest bg-forest text-white"
                  : "border-gold/40 bg-white text-forest hover:border-forest",
                !v.inStock && "opacity-50",
              )}
            >
              <input
                type="radio"
                name={`variant-${product.id}`}
                value={v.id}
                checked={v.id === variant.id}
                disabled={!v.inStock}
                onChange={() => onVariantChange(v)}
                className="sr-only"
              />
              {v.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-heading text-3xl font-semibold text-forest">
            {format(unitPrice)}
          </span>
          {unitPrice < variant.priceINR ? (
            <s className="text-sm text-muted">
              <span className="sr-only">List price </span>
              {format(variant.priceINR)}
            </s>
          ) : (
            variant.compareAtPriceINR && (
              <s className="text-sm text-muted">
                <span className="sr-only">Was </span>
                {format(variant.compareAtPriceINR)}
              </s>
            )
          )}
          <span className="text-sm text-muted">per pack</span>
          {tier && (
            <span className="rounded-full bg-fresh px-2.5 py-0.5 text-xs font-semibold text-forest">
              Bulk {Math.round(tierDiscount(product, tier) * 100)}% off
            </span>
          )}
        </p>
        <p className="mt-1 text-xs text-muted">SKU {variant.sku}</p>
      </div>

      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <QuantityInput
          label="Quantity (packs)"
          value={quantity}
          onChange={onQuantityChange}
          step={Math.max(1, Math.round(moqPacks / 10))}
        />
        <p className="pb-2 text-sm">
          Total{" "}
          <strong className="font-heading text-lg text-forest">
            {format(unitPrice * quantity)}
          </strong>
        </p>
      </div>

      <div
        aria-live="polite"
        className={cn(
          "space-y-1.5 rounded-card p-3 text-sm",
          meetsMoq ? "bg-pale text-forest" : "bg-trust text-ink",
        )}
      >
        <p className="flex items-start gap-2">
          {meetsMoq ? (
            <CheckCircle2 aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
          ) : (
            <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" />
          )}
          <span>
            MOQ {formatMoq(product)} ({moqPacks.toLocaleString("en-IN")} × {variant.label}).{" "}
            {meetsMoq
              ? "Your quantity meets the minimum order."
              : `Add ${formatMoq(product, product.moq - ordered)} more, or request samples through a quote.`}
          </span>
        </p>
        {nextTier && (
          <p className="flex items-start gap-2">
            <TrendingDown aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
            Order {formatMoq(product, nextTier.minQty)} for{" "}
            {Math.round(tierDiscount(product, nextTier) * 100)}% off.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          ref={addButtonRef}
          type="button"
          onClick={() => addToCart(product.id, variant.id, quantity)}
          disabled={!variant.inStock}
          className="btn-gold flex-1 py-3 text-base disabled:opacity-60"
        >
          <ShoppingBag aria-hidden className="h-5 w-5" /> Add to Cart
        </button>
        <Link
          href={quoteHref(product, variant, quantity)}
          className="btn-green flex-1 py-3 text-base"
        >
          <FileText aria-hidden className="h-5 w-5" /> Request Quote
        </Link>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted">
        <WishlistButton product={product} />
        <CompareButton product={product} />
        <ShareButton title={product.name} path={`/products/${product.slug}`} />
        <span className="ml-1">Save, compare or share</span>
      </div>
    </div>
  );
}
