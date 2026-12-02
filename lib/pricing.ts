import { getProductsByIds, getStartingPrice, getVariant } from "@/lib/data";
import type { PriceTier, Product, Variant } from "@/types";

/*
 * Wholesale pricing rules (demo):
 * - MOQ and bulk tiers are counted per product across all its variants, in the
 *   product's `moqUnit` (packs for "units", net kg for "kg").
 * - A tier is a discount off each variant's list price; its size is taken from
 *   the tier's unit price relative to the product's starting price.
 */

/** Quantity in the product's MOQ unit for `packs` packs of `variant`. */
export const moqQuantity = (product: Product, variant: Variant, packs: number) =>
  product.moqUnit === "kg" ? packs * variant.weightKg : packs;

/** Fewest packs of `variant` that alone meet the product MOQ. */
export const packsForMoq = (product: Product, variant: Variant) =>
  product.moqUnit === "kg" ? Math.ceil(product.moq / variant.weightKg) : product.moq;

/** Fractional discount (0-1) a tier gives off list price. */
export const tierDiscount = (product: Product, tier: PriceTier) =>
  Math.max(0, 1 - tier.unitPriceINR / getStartingPrice(product));

/** Highest tier reached by `quantity` (in moqUnit), or undefined below MOQ. */
export const tierFor = (product: Product, quantity: number) =>
  [...product.bulkPricing]
    .sort((a, b) => b.minQty - a.minQty)
    .find((tier) => quantity >= tier.minQty);

/** Unit price of a pack after the tier discount for `quantity` (in moqUnit). */
export const unitPriceFor = (product: Product, variant: Variant, quantity: number) => {
  const tier = tierFor(product, quantity);
  return tier ? Math.round(variant.priceINR * (1 - tierDiscount(product, tier))) : variant.priceINR;
};

/** Display string for a quantity in the product's MOQ unit. */
export const formatMoq = (product: Product, quantity = product.moq) =>
  `${Number(quantity.toFixed(2)).toLocaleString("en-IN")} ${product.moqUnit === "kg" ? "kg" : "units"}`;

export interface LineInput {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface CartLine {
  product: Product;
  variant: Variant;
  quantity: number;
  unitPriceINR: number;
  listPriceINR: number;
  lineTotalINR: number;
  weightKg: number;
}

export interface ProductGroup {
  product: Product;
  /** Total in moqUnit across this product's lines. */
  quantity: number;
  meetsMoq: boolean;
  /** Extra moqUnit needed to reach MOQ (0 when met). */
  shortfall: number;
  tier?: PriceTier;
}

export interface CartSummary {
  lines: CartLine[];
  groups: ProductGroup[];
  subtotalINR: number;
  listTotalINR: number;
  savingsINR: number;
  netWeightKg: number;
  meetsAllMoq: boolean;
}

/** Prices cart items with MOQ checks and tier discounts. Unknown items are dropped. */
export function summarizeCart(items: LineInput[]): CartSummary {
  const products = getProductsByIds([...new Set(items.map((i) => i.productId))]);
  const groups: ProductGroup[] = products.map((product) => {
    const quantity = items
      .filter((i) => i.productId === product.id)
      .reduce((sum, i) => {
        const variant = getVariant(product, i.variantId);
        return variant ? sum + moqQuantity(product, variant, i.quantity) : sum;
      }, 0);
    return {
      product,
      quantity,
      meetsMoq: quantity >= product.moq,
      shortfall: Math.max(0, product.moq - quantity),
      tier: tierFor(product, quantity),
    };
  });

  const lines: CartLine[] = items.flatMap((item) => {
    const group = groups.find((g) => g.product.id === item.productId);
    const variant = group && getVariant(group.product, item.variantId);
    if (!group || !variant) return [];
    const unitPriceINR = unitPriceFor(group.product, variant, group.quantity);
    return [
      {
        product: group.product,
        variant,
        quantity: item.quantity,
        unitPriceINR,
        listPriceINR: variant.priceINR,
        lineTotalINR: unitPriceINR * item.quantity,
        weightKg: variant.weightKg * item.quantity,
      },
    ];
  });

  const subtotalINR = lines.reduce((s, l) => s + l.lineTotalINR, 0);
  const listTotalINR = lines.reduce((s, l) => s + l.listPriceINR * l.quantity, 0);
  return {
    lines,
    groups,
    subtotalINR,
    listTotalINR,
    savingsINR: listTotalINR - subtotalINR,
    netWeightKg: lines.reduce((s, l) => s + l.weightKg, 0),
    meetsAllMoq: groups.every((g) => g.meetsMoq),
  };
}
