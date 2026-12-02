import type { Currency } from "@/types";

/** Joins class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Converts an INR amount into the given currency and formats it. */
export function formatPrice(amountINR: number, currency: Currency) {
  const value = amountINR * currency.rateFromINR;
  return new Intl.NumberFormat(currency.locale, {
    style: "currency",
    currency: currency.code,
    maximumFractionDigits: currency.code === "INR" ? 0 : 2,
  }).format(value);
}

/** Builds a wa.me deep link. */
export function whatsappLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** "2025-09-12" -> "12 Sep 2025" (fixed locale and UTC so server and client agree). */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
