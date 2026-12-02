import type { Currency, CurrencyCode } from "@/types";

/** Static demo rates (units per 1 INR). Not live market rates. */
export const currencies: Currency[] = [
  { code: "INR", symbol: "₹", label: "Indian Rupee", rateFromINR: 1, locale: "en-IN" },
  { code: "USD", symbol: "$", label: "US Dollar", rateFromINR: 0.012, locale: "en-US" },
  { code: "EUR", symbol: "€", label: "Euro", rateFromINR: 0.011, locale: "de-DE" },
  { code: "AED", symbol: "AED", label: "UAE Dirham", rateFromINR: 0.044, locale: "en-AE" },
];

export const defaultCurrency: CurrencyCode = "INR";
