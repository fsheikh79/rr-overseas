"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Anchor, Lock, Plane, Ship, Truck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch, type UseFormRegister } from "react-hook-form";
import { z } from "zod";
import { SelectField, TextareaField, TextField } from "@/components/forms/Field";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCurrency } from "@/hooks/use-currency";
import { useStoreReady } from "@/hooks/use-store-ready";
import { getCountries, getCountryByCode, getIncoterms } from "@/lib/data";
import { summarizeCart } from "@/lib/pricing";
import { estimateShipping } from "@/lib/shipping";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useOrdersStore } from "@/store/orders";
import { DemoNote } from "./DemoNote";

const schema = z.object({
  company: z.string().trim().min(2, "Please enter your company name"),
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().min(1, "Please enter your email").email("Please enter a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Please enter a valid phone number, e.g. +971 50 123 4567"),
  line1: z.string().trim().min(3, "Please enter your street address"),
  line2: z.string().trim().optional(),
  city: z.string().trim().min(2, "Please enter your city"),
  region: z.string().trim().min(2, "Please enter your state or province"),
  postalCode: z.string().trim().min(3, "Please enter your postal code"),
  country: z.string().min(1, "Please choose a destination country"),
  mode: z.enum(["sea", "air"]),
  incoterm: z.enum(["EXW", "FOB", "CIF"]),
  notes: z.string().trim().max(500, "Please keep notes under 500 characters").optional(),
});
type Values = z.infer<typeof schema>;

/** Demo order number, e.g. RRO-261202-48213. */
const orderNumber = () => {
  const d = new Date();
  const ymd = [d.getFullYear() % 100, d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("");
  return `RRO-${ymd}-${Math.floor(10000 + Math.random() * 90000)}`;
};

export function CheckoutView() {
  const router = useRouter();
  const ready = useStoreReady(useCartStore);
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clear);
  const setLastOrder = useOrdersStore((s) => s.setLastOrder);
  const { format, currency } = useCurrency();
  const [placing, setPlacing] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { mode: "sea", incoterm: "CIF", country: "" },
  });
  const [countryCode, mode, incoterm] = useWatch({
    control,
    name: ["country", "mode", "incoterm"],
  });

  if (!ready || placing) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem]" aria-busy="true">
        <Skeleton className="h-[40rem]" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  const summary = summarizeCart(items);
  if (summary.lines.length === 0 || !summary.meetsAllMoq) {
    return (
      <div className="mx-auto max-w-lg rounded-card bg-white px-6 py-12 text-center shadow-soft">
        <h2 className="text-2xl">
          {summary.lines.length === 0 ? "Your cart is empty" : "Minimum order not met"}
        </h2>
        <p className="mt-2 text-sm text-muted">
          {summary.lines.length === 0
            ? "Add products to your cart before checking out."
            : "Some products are below their minimum order quantity. Update your cart to continue."}
        </p>
        <Link href={summary.lines.length === 0 ? "/products" : "/cart"} className="btn-green mt-6">
          {summary.lines.length === 0 ? "Browse products" : "Back to cart"}
        </Link>
      </div>
    );
  }

  const country = getCountryByCode(countryCode);
  const shipping = estimateShipping({
    netWeightKg: summary.netWeightKg,
    goodsINR: summary.subtotalINR,
    region: country?.region,
    mode,
    incoterm,
  });
  const totalINR = summary.subtotalINR + shipping.totalINR;

  const onSubmit = async (values: Values) => {
    await new Promise((r) => setTimeout(r, 700));
    setPlacing(true);
    setLastOrder({
      number: orderNumber(),
      placedAt: new Date().toISOString(),
      currency: currency.code,
      contact: {
        company: values.company,
        name: values.name,
        email: values.email,
        phone: values.phone,
      },
      address: {
        line1: values.line1,
        line2: values.line2,
        city: values.city,
        region: values.region,
        postalCode: values.postalCode,
        country: getCountryByCode(values.country)?.name ?? values.country,
      },
      shipping: { mode: values.mode, incoterm: values.incoterm, transitDays: shipping.transitDays },
      lines: summary.lines.map((l) => ({
        name: l.product.name,
        variant: l.variant.label,
        quantity: l.quantity,
        lineTotalINR: l.lineTotalINR,
      })),
      totals: { subtotalINR: summary.subtotalINR, shippingINR: shipping.totalINR, totalINR },
    });
    clearCart();
    router.push("/checkout/confirmation");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]"
    >
      <div className="space-y-6">
        <Panel step={1} title="Contact details">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Company name"
              required
              autoComplete="organization"
              registration={register("company")}
              error={errors.company?.message}
            />
            <TextField
              label="Full name"
              required
              autoComplete="name"
              registration={register("name")}
              error={errors.name?.message}
            />
            <TextField
              label="Email"
              required
              type="email"
              autoComplete="email"
              registration={register("email")}
              error={errors.email?.message}
            />
            <TextField
              label="Phone / WhatsApp"
              required
              type="tel"
              autoComplete="tel"
              registration={register("phone")}
              error={errors.phone?.message}
            />
          </div>
        </Panel>

        <Panel step={2} title="Delivery address">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              className="sm:col-span-2"
              label="Street address"
              required
              autoComplete="address-line1"
              registration={register("line1")}
              error={errors.line1?.message}
            />
            <TextField
              className="sm:col-span-2"
              label="Apartment, unit, building"
              autoComplete="address-line2"
              registration={register("line2")}
              error={errors.line2?.message}
            />
            <TextField
              label="City"
              required
              autoComplete="address-level2"
              registration={register("city")}
              error={errors.city?.message}
            />
            <TextField
              label="State / province"
              required
              autoComplete="address-level1"
              registration={register("region")}
              error={errors.region?.message}
            />
            <TextField
              label="Postal code"
              required
              autoComplete="postal-code"
              registration={register("postalCode")}
              error={errors.postalCode?.message}
            />
            <SelectField
              label="Country"
              required
              autoComplete="country"
              placeholder="Choose a country"
              options={getCountries()
                .map((c) => ({ value: c.code, label: c.name }))
                .sort((a, b) => a.label.localeCompare(b.label))}
              registration={register("country")}
              error={errors.country?.message}
            />
          </div>
        </Panel>

        <Panel step={3} title="Shipping">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-forest">Freight mode</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <ChoiceCard
                register={register}
                name="mode"
                value="sea"
                checked={mode === "sea"}
                icon={<Ship className="h-5 w-5" />}
                title="Sea freight"
                text="Lowest cost for bulk orders"
              />
              <ChoiceCard
                register={register}
                name="mode"
                value="air"
                checked={mode === "air"}
                icon={<Plane className="h-5 w-5" />}
                title="Air freight"
                text="Fastest, for urgent or small orders"
              />
            </div>
          </fieldset>
          <fieldset className="mt-5">
            <legend className="mb-2 text-sm font-semibold text-forest">Incoterms</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {getIncoterms().map((term) => (
                <ChoiceCard
                  key={term.code}
                  register={register}
                  name="incoterm"
                  value={term.code}
                  checked={incoterm === term.code}
                  icon={
                    term.code === "EXW" ? (
                      <Truck className="h-5 w-5" />
                    ) : (
                      <Anchor className="h-5 w-5" />
                    )
                  }
                  title={`${term.code}: ${term.name}`}
                  text={term.description}
                />
              ))}
            </div>
          </fieldset>
          <TextareaField
            className="mt-5"
            label="Order notes"
            rows={3}
            placeholder="Labelling, documents, preferred port…"
            registration={register("notes")}
            error={errors.notes?.message}
          />
        </Panel>

        <Panel step={4} title="Payment">
          <p className="flex items-start gap-2 text-sm text-ink">
            <Lock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" />
            Export orders are paid by bank transfer (T/T) or Letter of Credit against a proforma
            invoice. Nothing is charged online.
          </p>
          <div className="mt-4">
            <DemoNote />
          </div>
        </Panel>
      </div>

      <aside aria-labelledby="checkout-summary" className="space-y-4 lg:sticky lg:top-28">
        <div className="rounded-card bg-white p-5 shadow-soft">
          <h2 id="checkout-summary" className="text-xl">
            Order summary
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {summary.lines.map((l) => (
              <li key={l.variant.id} className="flex justify-between gap-3">
                <span className="min-w-0">
                  <span className="block truncate font-medium text-forest">{l.product.name}</span>
                  <span className="text-xs text-muted">
                    {l.variant.label} × {l.quantity.toLocaleString("en-IN")}
                  </span>
                </span>
                <span className="shrink-0">{format(l.lineTotalINR)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-gold/30 pt-4 text-sm">
            <SummaryRow label="Goods subtotal" value={format(summary.subtotalINR)} />
            <SummaryRow
              label={`Gross weight (est.)`}
              value={`${shipping.grossWeightKg.toLocaleString("en-IN")} kg`}
            />
            <SummaryRow
              label="Inland haulage to port"
              value={shipping.inlandINR ? format(shipping.inlandINR) : "Buyer arranges"}
            />
            <SummaryRow
              label={`${mode === "sea" ? "Sea" : "Air"} freight${shipping.port ? ` to ${shipping.port}` : ""}`}
              value={
                incoterm !== "CIF"
                  ? "Buyer arranges"
                  : country
                    ? format(shipping.freightINR)
                    : "Choose a country"
              }
            />
            <SummaryRow
              label="Marine insurance"
              value={incoterm === "CIF" ? format(shipping.insuranceINR) : "Buyer arranges"}
            />
            {shipping.transitDays && (
              <SummaryRow label="Estimated transit" value={`${shipping.transitDays} days`} />
            )}
            <div className="flex items-baseline justify-between border-t border-gold/30 pt-3">
              <dt className="font-semibold text-forest">Total ({incoterm})</dt>
              <dd className="font-heading text-2xl font-semibold text-forest">
                {format(totalINR)}
              </dd>
            </div>
          </dl>
          <p className="mt-1 text-xs text-muted">
            Static demo estimate in {currency.label}; final freight is confirmed on the proforma
            invoice.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-gold mt-5 w-full py-3 disabled:opacity-70"
          >
            {isSubmitting ? "Placing order…" : "Place demo order"}
          </button>
          {Object.keys(errors).length > 0 && (
            <p role="alert" className="mt-3 text-center text-xs font-medium text-red-700">
              Please fix the highlighted fields.
            </p>
          )}
        </div>
      </aside>
    </form>
  );
}

function Panel({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={`checkout-step-${step}`}
      className="rounded-card bg-white p-5 shadow-soft sm:p-6"
    >
      <h2 id={`checkout-step-${step}`} className="mb-5 flex items-center gap-3 text-xl">
        <span
          aria-hidden
          className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-btn font-body text-sm text-white"
        >
          {step}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right text-ink">{value}</dd>
    </div>
  );
}

interface ChoiceCardProps {
  register: UseFormRegister<Values>;
  name: "mode" | "incoterm";
  value: string;
  checked: boolean;
  icon: React.ReactNode;
  title: string;
  text: string;
}

function ChoiceCard({ register, name, value, checked, icon, title, text }: ChoiceCardProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer gap-3 rounded-card border p-3 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-gold",
        checked ? "border-forest bg-pale" : "border-gold/40 bg-white hover:border-forest/50",
      )}
    >
      <input type="radio" value={value} className="sr-only" {...register(name)} />
      <span aria-hidden className={cn("mt-0.5", checked ? "text-forest" : "text-gold-ink")}>
        {icon}
      </span>
      <span>
        <span className="block text-sm font-semibold text-forest">{title}</span>
        <span className="block text-xs text-muted">{text}</span>
      </span>
    </label>
  );
}
