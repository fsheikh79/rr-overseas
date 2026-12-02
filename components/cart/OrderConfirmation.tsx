"use client";

import { CheckCircle2, FileText, Mail, Package } from "lucide-react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/Skeleton";
import { useStoreReady } from "@/hooks/use-store-ready";
import { formatPrice } from "@/lib/utils";
import { getCurrency } from "@/lib/data";
import { useOrdersStore } from "@/store/orders";
import { DemoNote } from "./DemoNote";

export function OrderConfirmation() {
  const ready = useStoreReady(useOrdersStore);
  const order = useOrdersStore((s) => s.lastOrder);

  if (!ready) return <Skeleton className="mx-auto h-96 max-w-2xl" />;
  if (!order) {
    return (
      <div className="mx-auto max-w-lg rounded-card bg-white px-6 py-12 text-center shadow-soft">
        <h2 className="text-2xl">No recent order</h2>
        <p className="mt-2 text-sm text-muted">Orders you place in this browser appear here.</p>
        <Link href="/products" className="btn-green mt-6">
          Browse products
        </Link>
      </div>
    );
  }

  // Shown in the currency the order was placed in.
  const format = (inr: number) => formatPrice(inr, getCurrency(order.currency));
  const placed = new Date(order.placedAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-card bg-white p-6 text-center shadow-soft sm:p-10">
        <CheckCircle2 aria-hidden className="mx-auto h-14 w-14 text-leaf" />
        <h2 className="mt-4 text-3xl">Thank you, {order.contact.name.split(" ")[0]}!</h2>
        <p className="mt-2 text-muted">Your demo order has been placed.</p>
        <p className="mt-5 inline-flex flex-col items-center rounded-card border border-gold/40 bg-pale px-6 py-3">
          <span className="text-xs tracking-wider text-muted uppercase">Order number</span>
          <span className="font-heading text-2xl font-semibold tracking-wide text-forest">
            {order.number}
          </span>
        </p>
        <p className="mt-3 text-xs text-muted">Placed {placed}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section aria-labelledby="order-items" className="rounded-card bg-white p-5 shadow-soft">
          <h3 id="order-items" className="text-lg">
            Items
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {order.lines.map((l) => (
              <li key={`${l.name}-${l.variant}`} className="flex justify-between gap-3">
                <span>
                  {l.name}
                  <span className="block text-xs text-muted">
                    {l.variant} × {l.quantity.toLocaleString("en-IN")}
                  </span>
                </span>
                <span className="shrink-0">{format(l.lineTotalINR)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1 border-t border-gold/30 pt-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Goods</dt>
              <dd>{format(order.totals.subtotalINR)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping ({order.shipping.incoterm})</dt>
              <dd>{format(order.totals.shippingINR)}</dd>
            </div>
            <div className="flex justify-between font-semibold text-forest">
              <dt>Total</dt>
              <dd>{format(order.totals.totalINR)}</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="order-delivery" className="rounded-card bg-white p-5 shadow-soft">
          <h3 id="order-delivery" className="text-lg">
            Delivery
          </h3>
          <address className="mt-3 text-sm not-italic">
            <strong className="text-forest">{order.contact.company}</strong>
            <br />
            {order.address.line1}
            {order.address.line2 && (
              <>
                <br />
                {order.address.line2}
              </>
            )}
            <br />
            {order.address.city}, {order.address.region} {order.address.postalCode}
            <br />
            {order.address.country}
          </address>
          <p className="mt-3 text-sm">
            {order.shipping.mode === "sea" ? "Sea" : "Air"} freight, {order.shipping.incoterm}
            {order.shipping.transitDays && `, about ${order.shipping.transitDays} days in transit`}
          </p>
        </section>
      </div>

      <section aria-labelledby="next-steps" className="rounded-card bg-white p-5 shadow-soft">
        <h3 id="next-steps" className="text-lg">
          What happens next
        </h3>
        <ol className="mt-3 grid gap-4 text-sm sm:grid-cols-3">
          {[
            {
              icon: Mail,
              text: `We confirm stock and freight by email to ${order.contact.email}.`,
            },
            { icon: FileText, text: "You receive a proforma invoice with payment details." },
            { icon: Package, text: "Production, QC and dispatch with full export documents." },
          ].map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-2">
              <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" />
              {text}
            </li>
          ))}
        </ol>
      </section>

      <DemoNote />
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/products" className="btn-green">
          Continue browsing
        </Link>
        <Link href="/contact" className="btn-gold">
          Talk to our export team
        </Link>
      </div>
    </div>
  );
}
