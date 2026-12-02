"use client";

import { ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCurrency } from "@/hooks/use-currency";
import { useStoreReady } from "@/hooks/use-store-ready";
import { summarizeCart } from "@/lib/pricing";
import { useCartStore } from "@/store/cart";
import { CartLineItem } from "./CartLineItem";
import { DemoNote } from "./DemoNote";
import { MoqNotices } from "./MoqNotices";

export function CartView() {
  const ready = useStoreReady(useCartStore);
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const { format, currency } = useCurrency();

  if (!ready) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]" aria-busy="true">
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
      </div>
    );
  }

  const summary = summarizeCart(items);
  if (summary.lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center rounded-card bg-white px-6 py-14 text-center shadow-soft">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pale">
          <ShoppingBag aria-hidden className="h-7 w-7 text-gold-ink" />
        </span>
        <h2 className="mt-4 text-2xl">Your cart is empty</h2>
        <p className="mt-2 text-sm text-muted">
          Add products at wholesale quantities, or request a quote for samples.
        </p>
        <Link href="/products" className="btn-green mt-6">
          Browse products <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-4">
        <MoqNotices groups={summary.groups} />
        <div className="rounded-card bg-white px-5 shadow-soft">
          <ul className="divide-y divide-gold/20">
            {summary.lines.map((line) => (
              <CartLineItem key={line.variant.id} line={line} />
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap justify-between gap-3 text-sm">
          <Link href="/products" className="font-semibold text-forest hover:underline">
            ← Continue shopping
          </Link>
          <button
            type="button"
            onClick={clear}
            className="text-muted hover:text-forest hover:underline"
          >
            Clear cart
          </button>
        </div>
      </div>

      <aside aria-labelledby="cart-summary" className="space-y-4 lg:sticky lg:top-28">
        <div className="rounded-card bg-white p-5 shadow-soft">
          <h2 id="cart-summary" className="text-xl">
            Order summary
          </h2>
          <dl className="mt-4 space-y-2 text-sm">
            <Row label="List price" value={format(summary.listTotalINR)} />
            {summary.savingsINR > 0 && (
              <Row label="Bulk tier savings" value={`− ${format(summary.savingsINR)}`} accent />
            )}
            <Row label="Net weight" value={`${summary.netWeightKg.toLocaleString("en-IN")} kg`} />
            <Row label="Shipping" value="Calculated at checkout" />
            <div className="flex items-baseline justify-between border-t border-gold/30 pt-3">
              <dt className="font-semibold text-forest">Subtotal</dt>
              <dd className="font-heading text-2xl font-semibold text-forest">
                {format(summary.subtotalINR)}
              </dd>
            </div>
          </dl>
          <p className="mt-1 text-right text-xs text-muted">
            Prices in {currency.label} (demo rates)
          </p>
          {summary.meetsAllMoq ? (
            <Link href="/checkout" className="btn-gold mt-5 w-full py-3">
              Proceed to checkout <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          ) : (
            <p className="mt-5 rounded-full bg-trust px-4 py-3 text-center text-xs text-ink">
              Meet the minimum order quantity above to check out.
            </p>
          )}
        </div>
        <DemoNote />
      </aside>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className={accent ? "font-semibold text-leaf" : "text-ink"}>{value}</dd>
    </div>
  );
}
