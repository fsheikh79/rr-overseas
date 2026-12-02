"use client";

import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { QuantityInput } from "@/components/product/QuantityInput";
import { useCurrency } from "@/hooks/use-currency";
import { packsForMoq, type CartLine } from "@/lib/pricing";
import { useCartStore } from "@/store/cart";

/** One cart row: image, name, size, quantity stepper, remove and line total. */
export function CartLineItem({ line }: { line: CartLine }) {
  const { format } = useCurrency();
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const { product, variant } = line;
  const image = product.images[variant.imageIndex] ?? product.images[0];
  const discounted = line.unitPriceINR < line.listPriceINR;

  return (
    <li className="flex gap-4 py-4">
      <Link
        href={`/products/${product.slug}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-pale sm:h-24 sm:w-24"
        tabIndex={-1}
        aria-hidden
      >
        <Image src={image.src} alt="" fill sizes="96px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/products/${product.slug}`}
              className="font-heading font-semibold text-forest hover:underline"
            >
              {product.name}
            </Link>
            <p className="text-xs text-muted">
              {variant.label} · {format(line.unitPriceINR)} per pack
              {discounted && (
                <>
                  {" "}
                  <s>{format(line.listPriceINR)}</s>
                </>
              )}
            </p>
          </div>
          <p className="shrink-0 font-semibold text-forest">{format(line.lineTotalINR)}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <QuantityInput
            label={`Quantity of ${product.name}, ${variant.label}`}
            hideLabel
            value={line.quantity}
            onChange={(q) => updateQuantity(variant.id, q)}
            step={Math.max(1, Math.round(packsForMoq(product, variant) / 10))}
          />
          <button
            type="button"
            onClick={() => removeItem(variant.id)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-pale hover:text-forest"
            aria-label={`Remove ${product.name}, ${variant.label}`}
          >
            <Trash2 aria-hidden className="h-4 w-4" />
          </button>
        </div>
      </div>
    </li>
  );
}
