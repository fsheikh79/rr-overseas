"use client";

import { useCurrency } from "@/hooks/use-currency";
import { formatMoq, tierDiscount } from "@/lib/pricing";
import type { Product } from "@/types";

/** Bulk price per pack for every size at each quantity tier. */
export function TierTable({ product }: { product: Product }) {
  const { format } = useCurrency();
  const tiers = [{ minQty: 0, unitPriceINR: 0 }, ...product.bulkPricing];
  return (
    <div className="overflow-x-auto rounded-card border border-gold/30 bg-white">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <caption className="sr-only">Bulk price per pack by order quantity</caption>
        <thead className="bg-pale text-forest">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              Order quantity
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Discount
            </th>
            {product.variants.map((v) => (
              <th key={v.id} scope="col" className="px-4 py-3 font-semibold">
                {v.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tiers.map((tier, i) => {
            const discount = i === 0 ? 0 : tierDiscount(product, tier);
            const next = tiers[i + 1];
            return (
              <tr key={tier.minQty} className="border-t border-gold/20">
                <th scope="row" className="px-4 py-3 font-medium text-ink">
                  {i === 0
                    ? `Below ${formatMoq(product)} (samples)`
                    : next
                      ? `${formatMoq(product, tier.minQty)} – ${formatMoq(product, next.minQty - 1)}`
                      : `${formatMoq(product, tier.minQty)}+`}
                </th>
                <td className="px-4 py-3 text-muted">
                  {discount ? `${Math.round(discount * 100)}% off` : "List price"}
                </td>
                {product.variants.map((v) => (
                  <td key={v.id} className="px-4 py-3 font-semibold text-forest">
                    {format(Math.round(v.priceINR * (1 - discount)))}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
