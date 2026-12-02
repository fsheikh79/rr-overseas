"use client";

import { useCurrency } from "@/hooks/use-currency";
import { cn } from "@/lib/utils";

interface PriceProps {
  amountINR: number;
  compareAtINR?: number;
  prefix?: string;
  className?: string;
}

/** Price converted to the selected currency (INR until preferences hydrate). */
export function Price({ amountINR, compareAtINR, prefix, className }: PriceProps) {
  const { format } = useCurrency();
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className="font-semibold text-forest">
        {prefix && <span className="mr-1 text-xs font-normal text-muted">{prefix}</span>}
        {format(amountINR)}
      </span>
      {compareAtINR && compareAtINR > amountINR && (
        <s className="text-xs text-muted">
          <span className="sr-only">Was </span>
          {format(compareAtINR)}
        </s>
      )}
    </span>
  );
}
