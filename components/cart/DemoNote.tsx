import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

/** Reminder that cart and checkout are a demo: nothing is charged or sent. */
export function DemoNote({ compact }: { compact?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 rounded-card border border-dashed border-gold/60 bg-trust text-ink",
        compact ? "p-2.5 text-xs" : "p-4 text-sm",
      )}
    >
      <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" />
      <span>
        <strong className="text-forest">Demo mode:</strong> no real payment is taken and no order is
        sent. Your cart is saved only in this browser.
      </span>
    </p>
  );
}
