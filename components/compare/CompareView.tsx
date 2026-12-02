"use client";

import { GitCompareArrows, Plus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Price } from "@/components/product/Price";
import { Rating } from "@/components/product/Rating";
import { ScrollRegion } from "@/components/ui/ScrollRegion";
import { Skeleton } from "@/components/ui/Skeleton";
import { useStoreReady } from "@/hooks/use-store-ready";
import {
  getCategoryBySlug,
  getCertificationsByIds,
  getProducts,
  getProductsByIds,
  getStartingPrice,
} from "@/lib/data";
import { formatMoq, tierDiscount } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { COMPARE_LIMIT, useCompareStore } from "@/store/compare";
import type { Product } from "@/types";

interface Row {
  label: string;
  /** Comparable text value; differences are detected on this. */
  value: (p: Product) => string;
  /** Optional rich rendering of the cell. */
  render?: (p: Product) => ReactNode;
}

const spec = (p: Product, label: string) => p.specs.find((s) => s.label === label)?.value ?? "–";

const ROWS: Row[] = [
  {
    label: "Price from",
    value: (p) => String(getStartingPrice(p)),
    render: (p) => <Price amountINR={getStartingPrice(p)} />,
  },
  {
    label: "Rating",
    value: (p) => String(p.rating),
    render: (p) => <Rating value={p.rating} count={p.reviewCount} />,
  },
  { label: "Category", value: (p) => getCategoryBySlug(p.categorySlug)?.name ?? "–" },
  { label: "Minimum order", value: (p) => formatMoq(p) },
  { label: "Sizes", value: (p) => p.variants.map((v) => v.label).join(", ") },
  { label: "Form", value: (p) => spec(p, "Form") },
  { label: "Skin type", value: (p) => p.skinTypes.join(", ") },
  { label: "Key ingredients", value: (p) => p.keyIngredients.join(", ") },
  {
    label: "Certifications",
    value: (p) =>
      getCertificationsByIds(p.certificationIds)
        .map((c) => c.shortName)
        .join(", "),
  },
  { label: "Packaging", value: (p) => p.packaging.join(", ") },
  { label: "Shelf life", value: (p) => spec(p, "Shelf life") },
  {
    label: "Best bulk discount",
    value: (p) =>
      `Up to ${Math.round(Math.max(0, ...p.bulkPricing.map((t) => tierDiscount(p, t))) * 100)}% off`,
  },
];

/** Side-by-side comparison of up to four products, highlighting rows that differ. */
export function CompareView() {
  const ready = useStoreReady(useCompareStore);
  const ids = useCompareStore((s) => s.ids);
  const remove = useCompareStore((s) => s.remove);
  const toggle = useCompareStore((s) => s.toggle);
  const clear = useCompareStore((s) => s.clear);
  const [highlight, setHighlight] = useState(true);
  const [onlyDiff, setOnlyDiff] = useState(false);
  const addId = useId();

  if (!ready) return <Skeleton className="h-[30rem]" />;

  const products = getProductsByIds(ids);
  if (products.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center rounded-card bg-white px-6 py-14 text-center shadow-soft">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pale">
          <GitCompareArrows aria-hidden className="h-7 w-7 text-gold-ink" />
        </span>
        <h2 className="mt-4 text-2xl">Nothing to compare yet</h2>
        <p className="mt-2 text-sm text-muted">
          Use the compare button on up to {COMPARE_LIMIT} products to see them side by side.
        </p>
        <Link href="/products" className="btn-green mt-6">
          Browse products
        </Link>
      </div>
    );
  }

  const differs = (row: Row) => new Set(products.map(row.value)).size > 1;
  const rows = onlyDiff ? ROWS.filter(differs) : ROWS;
  const available = getProducts().filter((p) => !ids.includes(p.id));
  const emptySlots = COMPARE_LIMIT - products.length;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4 text-sm">
          <Toggle checked={highlight} onChange={setHighlight} label="Highlight differences" />
          <Toggle checked={onlyDiff} onChange={setOnlyDiff} label="Show only differences" />
        </div>
        <button
          type="button"
          onClick={clear}
          className="text-sm text-muted hover:text-forest hover:underline"
        >
          Clear all
        </button>
      </div>

      <ScrollRegion label="Product comparison" className="rounded-card bg-white shadow-soft">
        <table className="w-full min-w-[40rem] table-fixed border-collapse text-sm">
          <caption className="sr-only">
            Comparison of {products.map((p) => p.name).join(", ")}
          </caption>
          <colgroup>
            <col className="w-36 sm:w-44" />
            {Array.from({ length: COMPARE_LIMIT }, (_, i) => (
              <col key={i} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <td className="sticky left-0 z-10 bg-white p-4 align-bottom text-xs text-muted">
                {products.length} of {COMPARE_LIMIT} products
              </td>
              {products.map((p) => (
                <th key={p.id} scope="col" className="relative p-4 text-left align-top font-normal">
                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    className="absolute top-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-muted shadow-soft hover:text-forest"
                    aria-label={`Remove ${p.name} from compare`}
                  >
                    <X aria-hidden className="h-4 w-4" />
                  </button>
                  <Link href={`/products/${p.slug}`} className="group block">
                    <span className="relative block aspect-square overflow-hidden rounded-lg bg-pale">
                      <Image
                        src={p.images[0].src}
                        alt=""
                        fill
                        sizes="200px"
                        className="object-cover"
                      />
                    </span>
                    <span className="mt-3 block font-heading text-base font-semibold text-forest group-hover:underline">
                      {p.name}
                    </span>
                  </Link>
                </th>
              ))}
              {emptySlots > 0 && (
                <td colSpan={emptySlots} className="p-4 align-middle">
                  <div className="flex h-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gold/40 p-4 text-center">
                    <Plus aria-hidden className="h-6 w-6 text-gold-ink" />
                    <label htmlFor={addId} className="text-sm font-semibold text-forest">
                      Add a product
                    </label>
                    <select
                      id={addId}
                      value=""
                      onChange={(e) => e.target.value && toggle(e.target.value)}
                      className="w-full max-w-56 rounded-full border border-gold/40 bg-white px-3 py-2 text-sm"
                    >
                      <option value="">Choose…</option>
                      {available.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const different = highlight && differs(row);
              return (
                <tr key={row.label} className="border-t border-gold/20">
                  <th
                    scope="row"
                    className={cn(
                      "sticky left-0 z-10 p-4 text-left font-semibold text-forest",
                      different ? "bg-trust" : "bg-white",
                    )}
                  >
                    {row.label}
                    {different && (
                      <span className="mt-0.5 block text-[0.7rem] font-normal text-gold-ink">
                        Differs
                      </span>
                    )}
                  </th>
                  {products.map((p) => (
                    <td
                      key={p.id}
                      className={cn("p-4 align-top text-ink", different && "bg-trust/60")}
                    >
                      {row.render ? row.render(p) : row.value(p)}
                    </td>
                  ))}
                  {emptySlots > 0 && <td colSpan={emptySlots} />}
                </tr>
              );
            })}
            <tr className="border-t border-gold/20">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-white p-4 text-left font-semibold text-forest"
              >
                <span className="sr-only">Actions</span>
              </th>
              {products.map((p) => (
                <td key={p.id} className="p-4">
                  <Link href={`/quote?product=${p.slug}`} className="btn-green w-full px-3 text-xs">
                    Request Quote
                  </Link>
                </td>
              ))}
              {emptySlots > 0 && <td colSpan={emptySlots} />}
            </tr>
          </tbody>
        </table>
      </ScrollRegion>
      {rows.length === 0 && (
        <p className="mt-4 text-center text-sm text-muted">These products match on every row.</p>
      )}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-forest">
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="relative h-6 w-10 rounded-full bg-forest/20 transition-colors peer-checked:bg-forest peer-focus-visible:ring-2 peer-focus-visible:ring-gold after:absolute after:top-1 after:left-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-4"
      />
      {label}
    </label>
  );
}
