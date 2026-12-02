"use client";

import { getCurrency } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useCurrencyStore } from "@/store/currency";

/** Returns the active currency plus a formatter for INR amounts. */
export function useCurrency() {
  const code = useCurrencyStore((s) => s.code);
  const currency = getCurrency(code);
  return { currency, format: (amountINR: number) => formatPrice(amountINR, currency) };
}
