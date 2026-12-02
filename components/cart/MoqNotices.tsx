"use client";

import { AlertCircle } from "lucide-react";
import { formatMoq, type ProductGroup } from "@/lib/pricing";
import { useCartStore } from "@/store/cart";

/** Lists products below MOQ, each with a one-click fix. */
export function MoqNotices({ groups }: { groups: ProductGroup[] }) {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const below = groups.filter((g) => !g.meetsMoq);
  if (below.length === 0) return null;

  /** Tops up the first line of the product with enough packs to reach MOQ. */
  const topUp = (group: ProductGroup) => {
    const item = items.find((i) => i.productId === group.product.id);
    const variant = group.product.variants.find((v) => v.id === item?.variantId);
    if (!item || !variant) return;
    const perPack = group.product.moqUnit === "kg" ? variant.weightKg : 1;
    updateQuantity(variant.id, item.quantity + Math.ceil(group.shortfall / perPack));
  };

  return (
    <div role="alert" className="space-y-2 rounded-card bg-trust p-4 text-sm">
      <p className="flex items-center gap-2 font-semibold text-forest">
        <AlertCircle aria-hidden className="h-4 w-4 text-gold-ink" />
        Minimum order quantity not met
      </p>
      <ul className="space-y-2">
        {below.map((g) => (
          <li key={g.product.id} className="flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-forest">{g.product.name}</strong>:{" "}
              {formatMoq(g.product, g.quantity)} of {formatMoq(g.product)} minimum
            </span>
            <button
              type="button"
              onClick={() => topUp(g)}
              className="rounded-full border border-forest/30 bg-white px-3 py-1 text-xs font-semibold text-forest hover:border-forest"
            >
              Add {formatMoq(g.product, g.shortfall)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
