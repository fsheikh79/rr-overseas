import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Horizontally scrollable wrapper (wide tables on small screens). It is
 * focusable and labelled so keyboard users can scroll it with arrow keys.
 */
export function ScrollRegion({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn("overflow-x-auto focus-visible:ring-2 focus-visible:ring-gold", className)}
    >
      {children}
    </div>
  );
}
