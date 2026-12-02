"use client";

import { Eye, GitCompareArrows, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { COMPARE_LIMIT, useCompareStore } from "@/store/compare";
import { toast } from "@/store/toast";
import { useUiStore } from "@/store/ui";
import { useWishlistStore } from "@/store/wishlist";
import type { Product } from "@/types";

const iconButton =
  "flex h-9 w-9 items-center justify-center rounded-full border bg-white/95 shadow-soft transition-transform hover:scale-105";

export function WishlistButton({ product, className }: { product: Product; className?: string }) {
  const active = useWishlistStore((s) => s.ids.includes(product.id));
  const toggle = useWishlistStore((s) => s.toggle);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={
        active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
      }
      onClick={() => {
        toggle(product.id);
        toast({
          tone: "success",
          message: active ? "Removed from wishlist" : "Added to wishlist",
          action: active ? undefined : { label: "View", href: "/wishlist" },
        });
      }}
      className={cn(
        iconButton,
        active ? "border-gold text-gold-ink" : "border-gold/30 text-forest",
        className,
      )}
    >
      <Heart aria-hidden className={cn("h-4 w-4", active && "fill-current")} />
    </button>
  );
}

export function CompareButton({ product, className }: { product: Product; className?: string }) {
  const active = useCompareStore((s) => s.ids.includes(product.id));
  const toggle = useCompareStore((s) => s.toggle);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from compare` : `Add ${product.name} to compare`}
      onClick={() => {
        const ok = toggle(product.id);
        if (!ok) {
          toast({
            tone: "warning",
            message: `You can compare up to ${COMPARE_LIMIT} products. Remove one first.`,
            action: { label: "Compare", href: "/compare" },
          });
        } else {
          toast({
            tone: "success",
            message: active ? "Removed from compare" : "Added to compare",
            action: active ? undefined : { label: "Compare", href: "/compare" },
          });
        }
      }}
      className={cn(
        iconButton,
        active ? "border-gold bg-gold text-white" : "border-gold/30 text-forest",
        className,
      )}
    >
      <GitCompareArrows aria-hidden className="h-4 w-4" />
    </button>
  );
}

export function QuickViewButton({ product, className }: { product: Product; className?: string }) {
  const open = useUiStore((s) => s.openQuickView);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`Quick view: ${product.name}`}
      onClick={() => open(product.id)}
      className={cn(iconButton, "border-gold/30 text-forest", className)}
    >
      <Eye aria-hidden className="h-4 w-4" />
    </button>
  );
}
