"use client";

import { ChevronDown } from "lucide-react";
import { getCurrencies } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useCurrencyStore } from "@/store/currency";
import type { CurrencyCode } from "@/types";

interface CurrencySwitcherProps {
  /** "dark" for use on the green top bar, "light" on white surfaces. */
  variant?: "light" | "dark";
  className?: string;
}

/** Native select for accessibility; styled as a compact pill. */
export function CurrencySwitcher({ variant = "light", className }: CurrencySwitcherProps) {
  const code = useCurrencyStore((s) => s.code);
  const setCurrency = useCurrencyStore((s) => s.setCurrency);

  return (
    <label className={cn("relative inline-flex shrink-0 items-center", className)}>
      <span className="sr-only">Currency</span>
      <select
        value={code}
        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
        className={cn(
          "cursor-pointer appearance-none rounded-full border py-1 pr-7 pl-3 text-xs font-semibold",
          variant === "dark"
            ? "border-gold/60 bg-transparent text-white hover:border-gold-light [&>option]:text-ink"
            : "border-gold/50 bg-white text-forest hover:border-gold",
        )}
      >
        {getCurrencies().map((c) => (
          <option key={c.code} value={c.code}>
            {c.code === "AED" ? c.code : `${c.code} ${c.symbol}`}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        className={cn(
          "pointer-events-none absolute right-2 h-3.5 w-3.5",
          variant === "dark" ? "text-gold-light" : "text-gold-dark",
        )}
      />
    </label>
  );
}
