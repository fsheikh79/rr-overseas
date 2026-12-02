"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Sheet } from "@/components/ui/Sheet";
import { useCurrency } from "@/hooks/use-currency";
import { summarizeCart } from "@/lib/pricing";
import { useCartStore } from "@/store/cart";
import { useUiStore } from "@/store/ui";
import { CartLineItem } from "./CartLineItem";
import { DemoNote } from "./DemoNote";
import { MoqNotices } from "./MoqNotices";

/** Slide-in cart opened from the header or after "Add to Cart". */
export default function MiniCart() {
  const open = useUiStore((s) => s.cartOpen);
  const setOpen = useUiStore((s) => s.setCartOpen);
  const items = useCartStore((s) => s.items);
  const { format } = useCurrency();
  const summary = summarizeCart(items);
  const close = () => setOpen(false);

  return (
    <Sheet
      open={open}
      onClose={close}
      title={`Your Cart (${summary.lines.length})`}
      footer={
        summary.lines.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted">Subtotal (before shipping)</span>
              <span className="font-heading text-xl font-semibold text-forest">
                {format(summary.subtotalINR)}
              </span>
            </div>
            {summary.savingsINR > 0 && (
              <p className="text-right text-xs text-leaf">
                Bulk savings {format(summary.savingsINR)}
              </p>
            )}
            <div className="flex gap-3">
              <Link
                href="/cart"
                onClick={close}
                className="flex-1 rounded-full border border-forest/30 px-4 py-2.5 text-center text-sm font-semibold text-forest hover:border-forest"
              >
                View cart
              </Link>
              {summary.meetsAllMoq ? (
                <Link href="/checkout" onClick={close} className="btn-gold flex-1">
                  Checkout
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  className="btn-gold flex-1 cursor-not-allowed opacity-50"
                  title="Meet the minimum order quantity to check out"
                >
                  Checkout
                </span>
              )}
            </div>
            <DemoNote compact />
          </div>
        )
      }
    >
      {summary.lines.length === 0 ? (
        <div className="flex flex-col items-center py-10 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pale">
            <ShoppingBag aria-hidden className="h-7 w-7 text-gold-ink" />
          </span>
          <p className="mt-4 font-heading text-lg text-forest">Your cart is empty</p>
          <p className="mt-1 text-sm text-muted">Add products to build a wholesale order.</p>
          <Link href="/products" onClick={close} className="btn-green mt-6">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <MoqNotices groups={summary.groups} />
          <ul className="divide-y divide-gold/20">
            {summary.lines.map((line) => (
              <CartLineItem key={line.variant.id} line={line} />
            ))}
          </ul>
        </div>
      )}
    </Sheet>
  );
}
